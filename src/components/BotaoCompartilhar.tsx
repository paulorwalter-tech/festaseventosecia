'use client'

import { useRef, useState } from 'react'

type Props = { titulo: string; url: string; arte: string }

// Abre o compartilhamento do aparelho já com a arte (é o caminho para o Instagram, que não aceita link direto).
// Onde o navegador não compartilha arquivos, baixa a imagem.
export function BotaoCompartilhar({ titulo, url, arte }: Props) {
  const arquivo = useRef<File | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const [aviso, setAviso] = useState('')

  async function compartilhar() {
    setOcupado(true)
    setAviso('')
    try {
      if (!arquivo.current) {
        const r = await fetch(arte)
        if (!r.ok) throw new Error('arte')
        arquivo.current = new File([await r.blob()], 'festas-eventos-e-cia.png', { type: 'image/png' })
      }
      const dados = { files: [arquivo.current], text: `${titulo} ${url}` }
      if (navigator.canShare?.(dados)) {
        await navigator.share(dados)
      } else {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(arquivo.current)
        a.download = arquivo.current.name
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
        setAviso('Imagem baixada. Agora é só postar no Instagram.')
      }
    } catch (e) {
      const nome = (e as Error).name
      // O iPhone pode exigir um toque novo quando a imagem demora a carregar; ela já ficou guardada.
      if (nome === 'NotAllowedError') setAviso('A imagem está pronta. Toque de novo para compartilhar.')
      else if (nome !== 'AbortError') setAviso('Não deu para preparar a imagem. Tente de novo.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <>
      <button type="button" className="botao secundario" onClick={compartilhar} disabled={ocupado}>
        {ocupado ? 'Preparando…' : 'Compartilhar com imagem'}
      </button>
      {aviso ? (
        <p className="aviso" role="status">
          {aviso}
        </p>
      ) : null}
    </>
  )
}
