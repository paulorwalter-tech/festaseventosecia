import { NextResponse } from 'next/server'
import { payload } from '@/lib/payload'
import { papelOrganizador, tokenOk } from '@/lib/sorteio'

// O organizador apaga o sorteio inteiro (nomes, desejos e pares) quando quiser.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const id = String(body.id ?? '')
  if (!/^\d+$/.test(id) || !tokenOk(id, papelOrganizador, body.c))
    return NextResponse.json({ erro: 'Link inválido.' }, { status: 403 })
  const p = await payload()
  await p.delete({ collection: 'sorteios', id, overrideAccess: true }).catch(() => null)
  return NextResponse.json({ ok: true })
}
