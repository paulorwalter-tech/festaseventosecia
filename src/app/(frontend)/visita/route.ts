import { sql } from '@payloadcms/db-postgres'
import { payload } from '@/lib/payload'
import { passouDoLimite } from '@/lib/sorteio'
import { PAGINAS_FIXAS, origemValida } from '@/lib/visitas'

const ROBOS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp\//i
const COLECOES = { guias: 'guias', ocasioes: 'ocasioes', cidades: 'cidades' } as const
const vazio = () => new Response(null, { status: 204 })

export async function POST(req: Request) {
  const h = req.headers
  if (h.get('dnt') === '1' || h.get('sec-gpc') === '1' || ROBOS.test(h.get('user-agent') ?? 'bot')) return vazio()
  if (passouDoLimite(req, 'visita', 300, 10)) return vazio()
  const corpo = (await req.json().catch(() => null)) as { caminho?: unknown; origem?: unknown } | null
  const caminho = corpo?.caminho
  const origem = corpo?.origem
  if (typeof caminho !== 'string' || !origemValida(origem)) return new Response(null, { status: 400 })

  const p = await payload()
  // Só páginas que existem: ninguém enche a tabela com endereços inventados.
  if (!PAGINAS_FIXAS.includes(caminho)) {
    const m = /^\/(guias|ocasioes|cidades)\/([a-z0-9-]{1,120})$/.exec(caminho)
    if (!m) return vazio()
    const colecao = COLECOES[m[1] as keyof typeof COLECOES]
    const publico = colecao === 'guias' ? [{ publicado: { equals: true } }] : []
    const r = await p.count({ collection: colecao, where: { and: [{ slug: { equals: m[2] } }, ...publico] } })
    if (!r.totalDocs) return vazio()
  }
  const dia = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })
  await p.db.drizzle.execute(sql`
    INSERT INTO "visitas" ("dia", "caminho", "origem", "total") VALUES (${dia}, ${caminho}, ${origem}, 1)
    ON CONFLICT ("dia", "caminho", "origem")
    DO UPDATE SET "total" = "visitas"."total" + 1, "updated_at" = now()`)
  return vazio()
}
