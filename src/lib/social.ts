import type { Metadata } from 'next'

type Pagina = {
  titulo: string
  descricao?: string
  caminho: string
  /** Trecho do meio de /arte/<tipo>/<slug>/<formato>. */
  arte: string
  /** Só para guias: marca a página como artigo (Rich Pin do Pinterest). */
  publicadoEm?: string | null
}

// Título, descrição, capa e endereço oficial que Facebook, WhatsApp e Pinterest leem. O endereço oficial (canonical)
// junta as versões com ?de=instagram, ?de=pinterest etc. numa página só para o Google.
export function metaSocial({ titulo, descricao, caminho, arte, publicadoEm }: Pagina): Metadata {
  const comum = {
    siteName: 'Festas, Eventos e Cia',
    locale: 'pt_BR',
    title: titulo,
    description: descricao,
    url: caminho,
    images: [{ url: `/arte/${arte}/capa`, width: 1200, height: 630, alt: titulo }],
  }
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph:
      publicadoEm === undefined
        ? { type: 'website', ...comum }
        : { type: 'article', publishedTime: publicadoEm ?? undefined, ...comum },
    twitter: { card: 'summary_large_image' },
  }
}
