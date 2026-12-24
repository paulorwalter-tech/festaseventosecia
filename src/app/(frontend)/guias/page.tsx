import type { Metadata } from 'next'
import { CartaoGuia } from '@/components/CartaoGuia'
import { payload } from '@/lib/payload'

export const revalidate = 300
export const metadata: Metadata = { title: 'Guias e checklists', description: 'Guias práticos e checklists para organizar festas e eventos.' }

export default async function Guias() {
  const p = await payload()
  const guias = await p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 200, sort: '-dataPublicacao', depth: 1 })
  return (
    <>
      <h1>Guias e checklists</h1>
      {guias.docs.length ? (
        <div className="guias">
          {guias.docs.map((g) => (
            <CartaoGuia key={g.id} guia={g} ocasiao={typeof g.ocasiao === 'object' ? g.ocasiao : null} />
          ))}
        </div>
      ) : (
        <p>Os primeiros guias estão sendo preparados.</p>
      )}
    </>
  )
}
