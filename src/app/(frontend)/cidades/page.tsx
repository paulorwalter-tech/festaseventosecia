import type { Metadata } from 'next'
import Link from 'next/link'
import { payload } from '@/lib/payload'

export const revalidate = 300
export const metadata: Metadata = { title: 'Cidades', description: 'Festas e eventos nas capitais e nas maiores cidades do Brasil.' }

export default async function Cidades() {
  const p = await payload()
  const cidades = await p.find({ collection: 'cidades', limit: 100, sort: 'nome', depth: 0 })
  return (
    <>
      <h1>Cidades</h1>
      <p>O Festas, Eventos e Cia atende as 27 capitais, Guarulhos e Campinas.</p>
      <div className="chips">
        {cidades.docs.map((c) => (
          <Link key={c.id} href={`/cidades/${c.slug}`} className="chip">
            {c.nome} ({c.uf})
          </Link>
        ))}
      </div>
    </>
  )
}
