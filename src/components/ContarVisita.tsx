'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { origemDe, type Origem } from '@/lib/visitas'

// Vive só na memória da página aberta: serve para somar à rede certa as páginas seguintes da mesma visita.
let origem: Origem | undefined

export function ContarVisita() {
  const caminho = usePathname()
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return
    // Páginas secretas do sorteio nunca saem do navegador.
    if (caminho.startsWith('/sorteio/')) return
    origem ??= origemDe(new URL(window.location.href), document.referrer)
    fetch('/visita', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ caminho, origem }),
      keepalive: true,
    }).catch(() => {})
  }, [caminho])
  return null
}
