import type { Metadata } from 'next'
import { Figtree, Gabarito } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Consentimento, LinkPreferenciasCookies } from '@/components/Consentimento'
import { Marca } from '@/components/Marca'
import { ContarVisita } from '@/components/ContarVisita'
import { SITE_URL } from '@/lib/payload'
import './globals.css'

// next/font baixa as fontes no build e serve do nosso domínio: o navegador do visitante não fala com o Google.
const titulo = Gabarito({ subsets: ['latin'], variable: '--fonte-titulo', display: 'swap' })
const texto = Figtree({ subsets: ['latin'], variable: '--fonte-texto', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Festas, Eventos e Cia', template: '%s · Festas, Eventos e Cia' },
  description:
    'Tudo para a sua festa ou evento, do chá revelação à missa de sétimo dia: guias, checklists, ideias e fornecedores nas capitais do Brasil.',
  // A capa padrão é opengraph-image.png, nesta pasta. Páginas com capa própria usam metaSocial (src/lib/social.ts).
  openGraph: {
    type: 'website',
    siteName: 'Festas, Eventos e Cia',
    locale: 'pt_BR',
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <header className="topo">
          <div className="wrap">
            <Link href="/" className="marca" aria-label="Festas, Eventos e Cia, página inicial">
              <Marca />
            </Link>
            <nav aria-label="Principal">
              <Link href="/#ocasioes">Ocasiões</Link>
              <Link href="/sorteio">Amigo Secreto</Link>
              <Link href="/guias">Guias</Link>
              <Link href="/calendario">Calendário</Link>
              <Link href="/cidades">Cidades</Link>
            </nav>
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="rodape">
          <div className="wrap">
            <div className="marca">
              <Marca />
            </div>
            <nav aria-label="Rodapé">
              <Link href="/sobre">Sobre</Link>
              <Link href="/contato">Contato</Link>
              <Link href="/politica-de-privacidade">Política de privacidade</Link>
              <Link href="/links-de-parceiros">Links de parceiros</Link>
              <LinkPreferenciasCookies />
            </nav>
            <p>festaseventosecia.com.br</p>
          </div>
        </footer>
        <ContarVisita />
        <Consentimento adsenseClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT} />
      </body>
    </html>
  )
}
