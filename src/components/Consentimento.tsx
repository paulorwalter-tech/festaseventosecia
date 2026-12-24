'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

// Aviso de cookies (LGPD). Nenhum script ou cookie de publicidade antes do "Aceitar".
// A escolha fica só no navegador, com a data, e muda pelo link "Preferências de cookies" do rodapé.
const CHAVE = 'hubfestas-consentimento-cookies'
type Escolha = { valor: 'aceito' | 'recusado'; em: string }

const ler = (): Escolha | null => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) || 'null')
  } catch {
    return null
  }
}

export function Consentimento({ adsenseClient }: { adsenseClient?: string }) {
  // undefined = ainda lendo o navegador (não mostra nada); null = sem escolha (mostra o aviso)
  const [escolha, setEscolha] = useState<Escolha | null | undefined>(undefined)

  useEffect(() => {
    setEscolha(ler())
    const reabrir = () => setEscolha(null)
    window.addEventListener('hubfestas:preferencias-cookies', reabrir)
    return () => window.removeEventListener('hubfestas:preferencias-cookies', reabrir)
  }, [])

  const decidir = (valor: Escolha['valor']) => {
    const anterior = ler()
    const e = { valor, em: new Date().toISOString() }
    localStorage.setItem(CHAVE, JSON.stringify(e))
    setEscolha(e)
    // Quem aceitou e agora recusou: recarrega para descarregar o script de anúncios já carregado.
    if (valor === 'recusado' && anterior?.valor === 'aceito') window.location.reload()
  }

  return (
    <>
      {escolha?.valor === 'aceito' && adsenseClient ? (
        // Só o script. Anúncios aparecem apenas onde a página puser um espaço (nunca em telas de confiança nem na
        // área de despedidas). Os "anúncios automáticos" ficam desligados no painel do AdSense.
        <Script
          id="adsense"
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
        />
      ) : null}
      {escolha === null ? (
        <div className="cookies" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
          <p>
            Usamos cookies de parceiros de publicidade para manter o Festas, Eventos e Cia gratuito. Você escolhe se aceita. Veja a{' '}
            <a href="/politica-de-privacidade">política de privacidade</a>.
          </p>
          <div className="cookies-botoes">
            <button type="button" className="botao" onClick={() => decidir('aceito')}>
              Aceitar
            </button>
            <button type="button" className="botao secundario" onClick={() => decidir('recusado')}>
              Recusar
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export function LinkPreferenciasCookies() {
  return (
    <button
      type="button"
      className="link-botao"
      onClick={() => window.dispatchEvent(new Event('hubfestas:preferencias-cookies'))}
    >
      Preferências de cookies
    </button>
  )
}
