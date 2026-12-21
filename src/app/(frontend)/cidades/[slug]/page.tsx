import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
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
  const ocasioes = await p.find({ collection: 'ocasioes', limit: 200, sort: 'ordem', depth: 0 })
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
      <div className="chips">
        {ocasioes.docs.map((o) => (
          <Link key={o.id} href={`/ocasioes/${o.slug}`} className="chip">
            {o.nome}
          </Link>
        ))}
      </div>
    </div>
  )
}
