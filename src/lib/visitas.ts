// Contagem de visitas sem cookies, sem IP e sem identificar ninguém: só somas por dia, página e origem.
export const ORIGENS = [
  { label: 'Instagram', value: 'instagram' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Pinterest', value: 'pinterest' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Botão Compartilhar', value: 'compartilhar' },
  { label: 'Busca (Google e outros)', value: 'busca' },
  { label: 'Outro site', value: 'outro' },
  { label: 'Direto', value: 'direto' },
] as const
export type Origem = (typeof ORIGENS)[number]['value']

export const origemValida = (o: unknown): o is Origem => ORIGENS.some((x) => x.value === o)

const SITES: [RegExp, Origem][] = [
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.me)$/, 'facebook'],
  [/(^|\.)(pinterest\.[a-z.]+|pin\.it)$/, 'pinterest'],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, 'whatsapp'],
  [/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com)$/, 'busca'],
]

// Primeiro o link marcado (?de=instagram), depois o site de onde a pessoa veio.
export function origemDe(endereco: URL, referencia: string): Origem {
  const de = endereco.searchParams.get('de')
  if (origemValida(de)) return de
  let site: string
  try {
    site = new URL(referencia).hostname
  } catch {
    return 'direto'
  }
  if (site === endereco.hostname) return 'direto'
  return SITES.find(([r]) => r.test(site))?.[1] ?? 'outro'
}

export const PAGINAS_FIXAS = [
  '/',
  '/guias',
  '/cidades',
  '/sorteio',
  '/links',
  '/sobre',
  '/contato',
  '/links-de-parceiros',
  '/politica-de-privacidade',
]
