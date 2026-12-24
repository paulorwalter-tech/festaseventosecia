'use client'

import { useState } from 'react'

export function ApagarSorteio({ id, c }: { id: number | string; c: string }) {
  const [estado, setEstado] = useState<'' | 'confirmar' | 'apagando' | 'apagado' | 'erro'>('')
  async function apagar() {
    setEstado('apagando')
    const r = await fetch('/sorteio/apagar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, c }),
    }).catch(() => null)
    setEstado(r?.ok ? 'apagado' : 'erro')
  }
  if (estado === 'apagado') return <p>Sorteio apagado. Os links não funcionam mais.</p>
  if (estado === 'confirmar' || estado === 'apagando')
    return (
      <p>
        Apagar o sorteio, os nomes e as listas de desejos? Não dá para desfazer.{' '}
        <button className="botao pequeno" onClick={apagar} disabled={estado === 'apagando'}>
          Sim, apagar
        </button>{' '}
        <button className="link-botao" onClick={() => setEstado('')}>
          Cancelar
        </button>
      </p>
    )
  return (
    <p>
      <button className="link-botao" onClick={() => setEstado('confirmar')}>
        Apagar este sorteio agora
      </button>
      {estado === 'erro' ? <span className="erro"> Não foi possível apagar. Tente de novo.</span> : null}
    </p>
  )
}
