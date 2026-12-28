import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hojeBrasil, proximas, rotulo } from '@/lib/calendario'
import { proximasLocais } from '@/lib/cidadesLocais'
import { payload } from '@/lib/payload'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

async function buscar(slug: string) {
  const p = await payload()
  const r = await p.find({ collection: 'cidades', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  return r.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await buscar((await params).slug)
  return c ? { title: `Festas e eventos em ${c.nome}`, description: `Ideias, guias e fornecedores para festas e eventos em ${c.nome} (${c.uf}).` } : {}
}

export default async function Cidade({ params }: Props) {
  const c = await buscar((await params).slug)
  if (!c) notFound()
  const p = await payload()
  const [ocasioes, guias] = await Promise.all([
    p.find({ collection: 'ocasioes', limit: 200, sort: 'ordem', depth: 0 }),
    p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 6, sort: '-dataPublicacao', depth: 0 }),
  ])
  const hoje = hojeBrasil()
  const locais = proximasLocais(c.slug, hoje)
  const datas = proximas(3, hoje)
  return (
    <div className="artigo">
      <p className="migalha">
        <Link href="/cidades">Cidades</Link> · {c.uf}
      </p>
      <h1>Festas e eventos em {c.nome}</h1>
      <p className="resumo">
        O guia de fornecedores de {c.nome} está sendo montado: buffets, salões, decoração, fotografia, bolos e muito
        mais. Enquanto isso, veja os guias por ocasião.
      </p>
      <h2>Próximas datas</h2>
      <ul className="calendario destaque">
        {datas.map((d) => (
          <li key={d.data + d.nome}>
            <strong>{d.nome}</strong> <span className="quando">{rotulo(d)}</span>
            <br />
            {d.dica}
          </li>
        ))}
      </ul>
      {locais.length ? (
        <>
          <h2>Datas de {c.nome}</h2>
          <ul className="calendario">
            {locais.map((d) => (
              <li key={d.mmdd}>
                <strong>{d.nome}</strong>{' '}
                <span className="quando">{rotulo({ data: d.data, nome: d.nome, dica: d.dica })}</span>
                <br />
                {d.dica}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p>
        <Link href="/calendario">Ver o calendário completo</Link>
      </p>
      {guias.docs.length ? (
        <>
          <h2>Guias para organizar a sua festa</h2>
          <ul>
            {guias.docs.map((g) => (
              <li key={g.id}>
                <Link href={`/guias/${g.slug}`}>{g.titulo}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <h2>Ocasiões</h2>
      <div className="chips">
        {ocasioes.docs.map((o) => (
          <Link key={o.id} href={`/ocasioes/${o.slug}`} className="chip">
            {o.nome}
          </Link>
        ))}
      </div>
      <p className="aviso">
        Tem um buffet, salão, confeitaria ou outro negócio de festas em {c.nome}?{' '}
        <Link href="/contato">Fale com a gente</Link> para aparecer no guia quando ele abrir.
      </p>
    </div>
  )
}
