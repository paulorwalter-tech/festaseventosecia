import type { Metadata } from 'next'
import Link from 'next/link'
import { payload } from '@/lib/payload'

export const revalidate = 300
export const metadata: Metadata = { title: 'Guias e checklists', description: 'Guias práticos e checklists para organizar festas e eventos.' }

export default async function Guias() {
  const p = await payload()
  const guias = await p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 200, sort: '-dataPublicacao', depth: 0 })
  return (
    <>
      <h1>Guias e checklists</h1>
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
        <p>Os primeiros guias estão sendo preparados.</p>
      )}
    </>
  )
}
