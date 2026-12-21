import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Consentimento, LinkPreferenciasCookies } from '@/components/Consentimento'
import { SITE_URL } from '@/lib/payload'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'HUB Festas, Eventos e Cia', template: '%s · HUB Festas' },
  description:
    'Tudo para a sua festa ou evento, do chá revelação à missa de sétimo dia: guias, checklists, ideias e fornecedores nas capitais do Brasil.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <div className="wrap">
            <Link href="/" className="marca">
              HUB <span>Festas</span>, Eventos e Cia
            </Link>
            <nav>
              <Link href="/#ocasioes">Ocasiões</Link>
              <Link href="/sorteio">Sorteio de Amigo Secreto</Link>
              <Link href="/guias">Guias</Link>
              <Link href="/cidades">Cidades</Link>
            </nav>
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="rodape">
          <div className="wrap">
            <p>
              <Link href="/sobre">Sobre</Link>
              <Link href="/contato">Contato</Link>
              <Link href="/politica-de-privacidade">Política de privacidade</Link>
              <Link href="/links-de-parceiros">Links de parceiros</Link>
              <LinkPreferenciasCookies />
            </p>
            <p>HUB Festas, Eventos e Cia · festaseventosecia.com.br</p>
          </div>
        </footer>
        <Consentimento adsenseClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT} />
      </body>
    </html>
  )
}
