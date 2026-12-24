import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Links de parceiros' }

export default function LinksDeParceiros() {
  return (
    <article className="artigo">
      <h1>Links de parceiros</h1>
      <p>
        O Festas, Eventos e Cia é gratuito. Para se manter, alguns guias trazem links de lojas, hospedagens e serviços parceiros.
        Se você comprar ou reservar por esses links, o site pode receber uma comissão, sem nenhum custo a mais para você.
      </p>
      <p>
        Os links aparecem sempre identificados como de parceiros. As recomendações dos guias não dependem de comissão, e
        a área de despedidas e homenagens não tem links de parceiros nem anúncios.
      </p>
    </article>
  )
}
