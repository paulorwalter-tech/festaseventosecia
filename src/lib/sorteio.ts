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

// Restrições "quem não pode tirar quem" (casais, irmãos): pares de posições, nos dois sentidos.
// Tenta primeiro uma corrente única (Sattolo); se as restrições não deixarem, aceita qualquer
// sorteio em que ninguém tire a si mesmo. Devolve null quando não há sorteio possível.
export function sortearComRestricoes(n: number, proibidos: [number, number][]): number[] | null {
  const veta = new Set(proibidos.flatMap(([a, b]) => [`${a}>${b}`, `${b}>${a}`]))
  const ok = (p: number[]) => p.every((j, i) => j !== i && !veta.has(`${i}>${j}`))
  for (let t = 0; t < 3000; t++) {
    const p = sortear(n)
    if (ok(p)) return p
  }
  for (let t = 0; t < 20000; t++) {
    const p = Array.from({ length: n }, (_, i) => i)
    for (let i = n - 1; i > 0; i--) {
      const j = randomInt(0, i + 1)
      ;[p[i], p[j]] = [p[j], p[i]]
    }
    if (ok(p)) return p
  }
  return null
}

// Prazo de guarda (LGPD): o sorteio é apagado 90 dias depois da revelação, ou 90 dias depois de criado
// quando não tem data. O organizador também pode apagar antes.
export const DIAS_GUARDA = 90
export const apagarEm = (s: { dataRevelacao?: string | null; createdAt: string }) => {
  const base = new Date(s.dataRevelacao || s.createdAt)
  return new Date(base.getTime() + DIAS_GUARDA * 86_400_000)
}

// Freio simples contra abuso, sem guardar IP: contagem em memória por hash do endereço, que some
// quando a função reinicia. Não é cadastro nem estatística.
// Uma tabela por chave: a contagem de visitas não pode esvaziar a do sorteio.
const tabelas = new Map<string, Map<string, { n: number; ate: number }>>()
export function passouDoLimite(req: Request, chave: string, max: number, minutos: number) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local'
  const k = createHmac('sha256', segredo()).update(`${chave}:${ip}`).digest('base64url').slice(0, 16)
  const agora = Date.now()
  const janelas = tabelas.get(chave) ?? new Map<string, { n: number; ate: number }>()
  tabelas.set(chave, janelas)
  const j = janelas.get(k)
  if (!j || j.ate < agora) {
    if (janelas.size > 5000) janelas.clear()
    janelas.set(k, { n: 1, ate: agora + minutos * 60_000 })
    return false
  }
  j.n++
  return j.n > max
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
