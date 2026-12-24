import type { Metadata } from 'next'
import Link from 'next/link'

const EMAIL = 'contato@festaseventosecia.com.br'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com o Festas, Eventos e Cia: dúvidas, sugestões, correções e parcerias.',
}

export default function Contato() {
  return (
    <article className="artigo">
      <h1>Contato</h1>
      <p>
        Escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
      <h2>Sobre o que falar com a gente</h2>
      <ul>
        <li>Dúvidas e sugestões de guias ou de ocasiões que ainda não estão no site</li>
        <li>Correções de informação em algum guia</li>
        <li>Fornecedores de festas e eventos que querem aparecer no site</li>
        <li>Parcerias e anúncios</li>
        <li>Pedidos sobre os seus dados pessoais (veja a <Link href="/politica-de-privacidade">política de privacidade</Link>)</li>
      </ul>
    </article>
  )
}
