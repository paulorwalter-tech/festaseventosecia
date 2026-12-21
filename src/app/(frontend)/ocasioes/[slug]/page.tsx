import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FAMILIA_ROTULO, payload } from '@/lib/payload'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

async function buscar(slug: string) {
  const p = await payload()
  const r = await p.find({ collection: 'ocasioes', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  return r.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await buscar((await params).slug)
  return o ? { title: o.nome, description: o.descricao || undefined } : {}
}

export default async function Ocasiao({ params }: Props) {
  const o = await buscar((await params).slug)
  if (!o) notFound()
  const p = await payload()
  const guias = await p.find({
    collection: 'guias',
    where: { and: [{ ocasiao: { equals: o.id } }, { publicado: { equals: true } }] },
    limit: 50,
    depth: 0,
  })
  return (
    <div className="artigo">
      <p className="migalha">
        <Link href="/">Início</Link> · {FAMILIA_ROTULO[o.familia]}
      </p>
      <h1>{o.nome}</h1>
      {o.descricao ? <p className="resumo">{o.descricao}</p> : null}
      {['amigo-secreto', 'pascoa', 'festa-junina', 'confraternizacao-de-empresa'].includes(o.slug) ? (
        <p>
          <Link
            href={`/sorteio?tipo=${({ pascoa: 'amigo-chocolate', 'festa-junina': 'junino', 'confraternizacao-de-empresa': 'empresa' } as Record<string, string>)[o.slug] ?? 'amigo-secreto'}`}
            className="botao"
          >
            Fazer o sorteio
          </Link>
        </p>
      ) : null}
      {guias.docs.length ? (
        <div className="grade">
          {guias.docs.map((g) => (
            <Link key={g.id} href={`/guias/${g.slug}`} className="cartao">
              <h3>{g.titulo}</h3>
              <p>{g.resumo}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p>Os primeiros guias desta ocasião estão sendo preparados.</p>
      )}
    </div>
  )
}
