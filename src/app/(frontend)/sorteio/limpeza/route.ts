import { NextResponse } from 'next/server'
import { payload } from '@/lib/payload'
import { DIAS_GUARDA } from '@/lib/sorteio'

// Rotina diária (vercel.json → crons): apaga os sorteios vencidos (ver apagarEm em src/lib/sorteio.ts).
// A Vercel manda "Authorization: Bearer <CRON_SECRET>"; sem a variável, a rota não roda.
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const segredo = process.env.CRON_SECRET
  if (!segredo || req.headers.get('authorization') !== `Bearer ${segredo}`)
    return NextResponse.json({ erro: 'Não autorizado.' }, { status: 401 })
  const limite = new Date(Date.now() - DIAS_GUARDA * 86_400_000).toISOString()
  const p = await payload()
  const r = await p.delete({
    collection: 'sorteios',
    overrideAccess: true,
    where: {
      or: [
        { dataRevelacao: { less_than: limite } },
        { and: [{ dataRevelacao: { exists: false } }, { createdAt: { less_than: limite } }] },
      ],
    },
  })
  return NextResponse.json({ apagados: r.docs.length, erros: r.errors.length })
}
