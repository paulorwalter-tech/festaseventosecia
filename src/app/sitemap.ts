import type { MetadataRoute } from 'next'
import { SITE_URL, payload } from '@/lib/payload'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const p = await payload()
  const [ocasioes, guias, cidades] = await Promise.all([
    p.find({ collection: 'ocasioes', limit: 500, depth: 0 }),
    p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 2000, depth: 0 }),
    p.find({ collection: 'cidades', limit: 100, depth: 0 }),
  ])
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/guias` },
    { url: `${SITE_URL}/cidades` },
    { url: `${SITE_URL}/sorteio` },
    { url: `${SITE_URL}/calendario` },
    { url: `${SITE_URL}/sobre` },
    { url: `${SITE_URL}/contato` },
    ...ocasioes.docs.map((o) => ({ url: `${SITE_URL}/ocasioes/${o.slug}` })),
    ...guias.docs.map((g) => ({ url: `${SITE_URL}/guias/${g.slug}`, lastModified: g.updatedAt })),
    ...cidades.docs.map((c) => ({ url: `${SITE_URL}/cidades/${c.slug}` })),
  ]
}
