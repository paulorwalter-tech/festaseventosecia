import { createHmac, randomInt, timingSafeEqual } from 'crypto'

// Links secretos sem guardar segredo no banco: token = HMAC(PAYLOAD_SECRET, id:papel).
const segredo = () => {
  const s = process.env.PAYLOAD_SECRET
  if (!s) throw new Error('PAYLOAD_SECRET ausente')
  return s
}

export const tokenDe = (id: string | number, papel: string) =>
  createHmac('sha256', segredo()).update(`sorteio:${id}:${papel}`).digest('base64url').slice(0, 24)

export const tokenOk = (id: string | number, papel: string, recebido: string | undefined | null) => {
  if (!recebido) return false
  const a = Buffer.from(tokenDe(id, papel))
  const b = Buffer.from(String(recebido))
  return a.length === b.length && timingSafeEqual(a, b)
}

export const papelOrganizador = 'org'
export const papelParticipante = (i: number) => `p${i}`

// Algoritmo de Sattolo: permutação em um único ciclo, então ninguém tira a si mesmo
// e a corrente passa por todos.
export function sortear(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = randomInt(0, i)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Texto livre: sem links, e-mails ou números longos (mesma ideia do cleanText do HUB RBM).
export const limparTexto = (s: unknown, max: number) =>
  String(s ?? '')
    .replace(/https?:\/\/\S+|www\.\S+/gi, '')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/\d{6,}/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

export const ROTULO_TIPO: Record<string, string> = {
  'amigo-secreto': 'Amigo Secreto',
  'amigo-chocolate': 'Amigo Chocolate',
  junino: 'Amigo Secreto junino',
  empresa: 'Amigo Secreto da empresa',
}

export const brl = (v?: number | null) =>
  v == null ? '' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
