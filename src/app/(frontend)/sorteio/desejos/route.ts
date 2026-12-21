import { NextResponse } from 'next/server'
import { payload } from '@/lib/payload'
import { limparTexto, papelParticipante, tokenOk } from '@/lib/sorteio'

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const id = String(body.id ?? '')
  const i = Number(body.i)
  if (!/^\d+$/.test(id) || !Number.isInteger(i) || !tokenOk(id, papelParticipante(i), body.c))
    return NextResponse.json({ erro: 'Link inválido.' }, { status: 403 })
  const p = await payload()
  const s = await p.findByID({ collection: 'sorteios', id, overrideAccess: true, depth: 0 }).catch(() => null)
  if (!s || !s.participantes?.[i]) return NextResponse.json({ erro: 'Sorteio não encontrado.' }, { status: 404 })
  const participantes = s.participantes.map((pt, k) => (k === i ? { ...pt, desejos: limparTexto(body.desejos, 500) } : pt))
  await p.update({ collection: 'sorteios', id, overrideAccess: true, data: { participantes } })
  return NextResponse.json({ ok: true })
}
