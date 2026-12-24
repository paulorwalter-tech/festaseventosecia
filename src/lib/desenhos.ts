// Ocasiões que já têm desenho próprio em public/ilustracoes, com a cor de fundo de cada um.
const FUNDO: Record<string, string> = {
  pascoa: '#f59dbb',
  'cha-revelacao': '#f9be3a',
  'festa-infantil': '#8fb6ea',
  'missa-de-setimo-dia': '#d9dee6',
}

type Ocasiao = { slug?: string | null; semAnuncios?: boolean | null } | null | undefined

export function desenhoDe(ocasiao: Ocasiao): { nome: string; fundo: string } | null {
  const slug = ocasiao?.slug ?? ''
  const nome = slug in FUNDO ? slug : ocasiao?.semAnuncios ? 'missa-de-setimo-dia' : null
  return nome ? { nome, fundo: FUNDO[nome] } : null
}
