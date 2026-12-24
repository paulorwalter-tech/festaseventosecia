import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { CartaoGuia } from '@/components/CartaoGuia'
import { CidadeEscolhida } from '@/components/CidadeEscolhida'
import { FAMILIA_ROTULO, payload } from '@/lib/payload'
import { metaSocial } from '@/lib/social'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

async function buscar(slug: string) {
  const p = await payload()
  const r = await p.find({ collection: 'ocasioes', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  return r.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await buscar((await params).slug)
  if (!o) return {}
  return metaSocial({
    titulo: o.nome,
    descricao: o.descricao || undefined,
    caminho: `/ocasioes/${o.slug}`,
    arte: `ocasiao/${o.slug}`,
  })
}

export default async function Ocasiao({ params }: Props) {
  const o = await buscar((await params).slug)
  if (!o) notFound()
  const p = await payload()
  const [guias, cidades] = await Promise.all([
    p.find({
      collection: 'guias',
      where: { and: [{ ocasiao: { equals: o.id } }, { publicado: { equals: true } }] },
      limit: 50,
      depth: 0,
    }),
    p.find({ collection: 'cidades', limit: 100, sort: 'nome', depth: 0 }),
  ])
  return (
    <div className={o.semAnuncios ? 'artigo homenagem' : 'artigo'}>
      <p className="migalha">
        <Link href="/">Início</Link> · {FAMILIA_ROTULO[o.familia]}
      </p>
      <h1>{o.nome}</h1>
      {o.descricao ? <p className="resumo">{o.descricao}</p> : null}
      <Suspense>
        <CidadeEscolhida cidades={cidades.docs.map((c) => ({ slug: c.slug, nome: c.nome }))} />
      </Suspense>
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
        <div className="guias">
          {guias.docs.map((g) => (
            <CartaoGuia key={g.id} guia={g} ocasiao={o} />
          ))}
        </div>
      ) : (
        <p>Os primeiros guias desta ocasião estão sendo preparados.</p>
      )}
    </div>
  )
}
