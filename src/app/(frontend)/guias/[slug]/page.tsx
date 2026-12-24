import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { LinkExterno } from '@/components/LinkExterno'
import { ShareBox } from '@/components/ShareBox'
import { payload } from '@/lib/payload'
import { metaSocial } from '@/lib/social'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

async function buscar(slug: string) {
  const p = await payload()
  const r = await p.find({
    collection: 'guias',
    where: { and: [{ slug: { equals: slug } }, { publicado: { equals: true } }] },
    limit: 1,
    depth: 1,
  })
  return r.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await buscar((await params).slug)
  if (!g) return {}
  return metaSocial({
    titulo: g.titulo,
    descricao: g.resumo,
    caminho: `/guias/${g.slug}`,
    arte: `guia/${g.slug}`,
    publicadoEm: g.dataPublicacao,
  })
}

export default async function Guia({ params }: Props) {
  const g = await buscar((await params).slug)
  if (!g) notFound()
  const ocasiao = typeof g.ocasiao === 'object' ? g.ocasiao : null
  // Área de luto: sem links de parceiros (docs/REGRAS.md).
  const luto = Boolean(ocasiao?.semAnuncios)
  const mostrarParceiros = Boolean(g.linksParceiros?.length) && !luto
  return (
    <article className={luto ? 'artigo homenagem' : 'artigo'}>
      <div className="abertura">
        <div>
          <p className="migalha">
            <Link href="/guias">Guias</Link>
            {ocasiao ? (
              <>
                {' · '}
                <Link href={`/ocasioes/${ocasiao.slug}`}>{ocasiao.nome}</Link>
              </>
            ) : null}
          </p>
          <h1>{g.titulo}</h1>
          <p className="resumo">{g.resumo}</p>
        </div>
        {luto ? <img src="/ilustracoes/vela.svg" alt="" width={240} height={150} /> : null}
      </div>
      <RichText data={g.conteudo} />
      {g.checklist?.length ? (
        <section className="checklist">
          <h2>Checklist</h2>
          <ul>
            {g.checklist.map((c) => (
              <li key={c.id}>
                <label>
                  <input type="checkbox" /> {c.item}
                </label>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {mostrarParceiros ? (
        <section className="parceiros">
          <h2>Onde encontrar</h2>
          <ul>
            {g.linksParceiros!.map((l) => (
              <li key={l.id}>
                <LinkExterno href={l.url} parceiro>
                  {l.rotulo}
                </LinkExterno>
              </li>
            ))}
          </ul>
          <p className="aviso">
            Links de parceiros: se você comprar por eles, o site pode receber uma comissão, sem custo a mais para você.{' '}
            <Link href="/links-de-parceiros">Saiba mais</Link>.
          </p>
        </section>
      ) : null}
      {g.fontes?.length ? (
        <section>
          <h2>Fontes</h2>
          <ul>
            {g.fontes.map((f) => (
              <li key={f.id}>{f.url ? <LinkExterno href={f.url}>{f.nome}</LinkExterno> : f.nome}</li>
            ))}
          </ul>
        </section>
      ) : null}
      <ShareBox titulo={g.titulo} caminho={`/guias/${g.slug}`} arte={`guia/${g.slug}`} sobrio={luto} />
    </article>
  )
}
