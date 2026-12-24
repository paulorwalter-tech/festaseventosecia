import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre o Festas, Eventos e Cia',
  description: 'O que é o Festas, Eventos e Cia, para quem ele é feito e como se mantém gratuito.',
}

export default function Sobre() {
  return (
    <article className="artigo">
      <h1>Sobre o Festas, Eventos e Cia</h1>
      <p>
        O Festas, Eventos e Cia reúne num só lugar guias práticos, checklists e ferramentas grátis para organizar
        os momentos que reúnem as pessoas: do chá revelação ao aniversário, do casamento ao amigo secreto, e também as
        despedidas, como a missa de sétimo dia.
      </p>
      <h2>Para quem é</h2>
      <p>
        Para quem está organizando uma festa ou uma cerimônia em qualquer cidade do Brasil e quer um roteiro claro,
        sem complicação. Começamos pelas capitais e pelas cidades com mais de 1 milhão de habitantes.
      </p>
      <h2>O que você encontra</h2>
      <ul>
        <li>
          <Link href="/guias">Guias e checklists</Link> por ocasião, escritos em linguagem simples.
        </li>
        <li>
          <Link href="/sorteio">Sorteio de Amigo Secreto</Link> online, grátis e sem cadastro.
        </li>
        <li>
          <Link href="/cidades">Páginas por cidade</Link>, com o que é preciso saber em cada lugar.
        </li>
      </ul>
      <h2>Como o site se mantém</h2>
      <p>
        O conteúdo é gratuito. O site se mantém com anúncios e com <Link href="/links-de-parceiros">links de
        parceiros</Link>, sempre identificados. A área de despedidas e homenagens não tem anúncios nem links de parceiros.
      </p>
      <p>
        Dúvidas, sugestões ou correções: <Link href="/contato">fale com a gente</Link>.
      </p>
    </article>
  )
}
