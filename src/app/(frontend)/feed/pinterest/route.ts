import { SITE_URL, payload } from '@/lib/payload'

export const revalidate = 3600

const xml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!)

type Item = { titulo: string; resumo: string; caminho: string; arte: string; data?: string | null }

// RSS que o Pinterest lê para criar Pins sozinho (help.pinterest.com/en-gb/node/1616; ele não aceita Atom).
// Só entra guia publicado, ou seja, já aprovado pelo Paulo. Luto e homenagens ficam de fora (docs/REGRAS.md).
export async function GET() {
  const p = await payload()
  const guias = await p.find({
    collection: 'guias',
    where: { and: [{ publicado: { equals: true } }, { 'ocasiao.semAnuncios': { not_equals: true } }] },
    sort: '-dataPublicacao',
    limit: 100,
    depth: 0,
  })
  const itens: Item[] = [
    ...guias.docs.map((g) => ({
      titulo: g.titulo,
      resumo: g.resumo,
      caminho: `/guias/${g.slug}`,
      arte: `guia/${g.slug}`,
      data: g.dataPublicacao,
    })),
    {
      titulo: 'Sorteio de Amigo Secreto online e grátis',
      resumo: 'Faça o sorteio sem papelzinho e sem pedir e-mail: cada pessoa recebe um link secreto e deixa a lista de desejos.',
      caminho: '/sorteio',
      arte: 'pagina/sorteio',
    },
  ]
  const corpo = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>Festas, Eventos e Cia</title>
<link>${xml(SITE_URL)}</link>
<description>Guias e checklists para festas e eventos</description>
<language>pt-br</language>
${itens
  .map(
    (i) => `<item>
<title>${xml(i.titulo)}</title>
<description>${xml(i.resumo)}</description>
<link>${xml(`${SITE_URL}${i.caminho}?de=pinterest`)}</link>
<guid isPermaLink="false">${xml(`${SITE_URL}${i.caminho}`)}</guid>
${i.data ? `<pubDate>${new Date(i.data).toUTCString()}</pubDate>\n` : ''}<media:content url="${xml(`${SITE_URL}/arte/${i.arte}/pin`)}" type="image/png" medium="image" width="1000" height="1500" />
</item>`,
  )
  .join('\n')}
</channel>
</rss>
`
  return new Response(corpo, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
