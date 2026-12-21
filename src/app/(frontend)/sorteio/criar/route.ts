import { NextResponse } from 'next/server'
import { payload } from '@/lib/payload'
import { limparTexto, papelOrganizador, sortear, tokenDe } from '@/lib/sorteio'

const TIPOS = ['amigo-secreto', 'amigo-chocolate', 'junino', 'empresa']
const num = (v: unknown) => {
  const n = Number(v)
  return v === '' || v == null || !Number.isFinite(n) || n < 0 ? undefined : Math.round(n)
}

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ erro: 'Pedido inválido.' }, { status: 400 })
  }
  const titulo = limparTexto(body.titulo, 80)
  const nomes = (Array.isArray(body.nomes) ? body.nomes : []).map((n) => limparTexto(n, 40)).filter(Boolean)
  if (!titulo) return NextResponse.json({ erro: 'Dê um nome ao grupo.' }, { status: 400 })
  if (nomes.length < 3 || nomes.length > 50)
    return NextResponse.json({ erro: 'O sorteio precisa de 3 a 50 participantes.' }, { status: 400 })
  const repetidos = nomes.filter((n, i) => nomes.findIndex((m) => m.toLowerCase() === n.toLowerCase()) !== i)
  if (repetidos.length)
    return NextResponse.json(
      { erro: `Nome repetido: ${repetidos[0]}. Acrescente uma inicial para diferenciar.` },
      { status: 400 },
    )
  const valorMinimo = num(body.valorMinimo)
  const valorMaximo = num(body.valorMaximo)
  if (valorMinimo != null && valorMaximo != null && valorMinimo > valorMaximo)
    return NextResponse.json({ erro: 'O valor mínimo está maior que o máximo.' }, { status: 400 })
  const data = typeof body.dataRevelacao === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.dataRevelacao) ? body.dataRevelacao : undefined

  const p = await payload()
  const doc = await p.create({
    collection: 'sorteios',
    overrideAccess: true,
    data: {
      titulo,
      tipo: TIPOS.includes(String(body.tipo)) ? (String(body.tipo) as 'amigo-secreto') : 'amigo-secreto',
      valorMinimo,
      valorMaximo,
      dataRevelacao: data ? `${data}T12:00:00.000Z` : undefined,
      regras: limparTexto(body.regras, 500) || undefined,
      participantes: nomes.map((nome) => ({ nome })),
      pares: sortear(nomes.length),
    },
  })
  return NextResponse.json({ url: `/sorteio/${doc.id}/organizar?c=${tokenDe(doc.id, papelOrganizador)}` })
}
