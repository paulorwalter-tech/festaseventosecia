import { NextResponse } from 'next/server'
import { payload } from '@/lib/payload'
import { limparTexto, papelOrganizador, passouDoLimite, sortearComRestricoes, tokenDe } from '@/lib/sorteio'

const TIPOS = ['amigo-secreto', 'amigo-chocolate', 'junino', 'empresa']
const num = (v: unknown) => {
  const n = Number(v)
  return v === '' || v == null || !Number.isFinite(n) || n < 0 ? undefined : Math.round(n)
}

export async function POST(req: Request) {
  if (passouDoLimite(req, 'criar', 20, 60))
    return NextResponse.json({ erro: 'Muitos sorteios em pouco tempo. Tente de novo daqui a uma hora.' }, { status: 429 })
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

  // "Ana = Bruno": os dois não se tiram. Uma dupla por linha.
  const chave = (n: string) => n.toLowerCase()
  const posicao = new Map(nomes.map((n, i) => [chave(n), i]))
  const proibidos: [number, number][] = []
  for (const linha of String(body.restricoes ?? '').split('\n').slice(0, 50)) {
    if (!linha.trim()) continue
    const partes = linha.split(/=|,|;| e /i).map((x) => limparTexto(x, 40)).filter(Boolean)
    if (partes.length !== 2)
      return NextResponse.json({ erro: `Não entendi a restrição "${limparTexto(linha, 60)}". Use uma dupla por linha, como Ana = Bruno.` }, { status: 400 })
    const [a, b] = partes.map((x) => posicao.get(chave(x)))
    if (a == null || b == null)
      return NextResponse.json({ erro: `A restrição "${partes.join(' = ')}" tem um nome que não está na lista de participantes.` }, { status: 400 })
    if (a !== b) proibidos.push([a, b])
  }
  const pares = sortearComRestricoes(nomes.length, proibidos)
  if (!pares)
    return NextResponse.json({ erro: 'Com essas restrições não há sorteio possível. Tire uma das duplas ou inclua mais gente.' }, { status: 400 })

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
      pares,
    },
  })
  return NextResponse.json({ url: `/sorteio/${doc.id}/organizar?c=${tokenDe(doc.id, papelOrganizador)}` })
}
