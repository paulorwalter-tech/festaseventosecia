'use client'

import { useState } from 'react'

export function FormDesejos({ id, i, c, inicial }: { id: string; i: number; c: string; inicial: string }) {
  const [texto, setTexto] = useState(inicial)
  const [estado, setEstado] = useState<'' | 'salvando' | 'salvo' | 'erro'>('')

  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    setEstado('salvando')
    const r = await fetch('/sorteio/desejos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, i, c, desejos: texto }),
    })
    setEstado(r.ok ? 'salvo' : 'erro')
  }

  return (
    <form onSubmit={salvar} className="formulario">
      <label>
        Sua lista de desejos (quem tirou você vai ver)
        <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={4} maxLength={500} />
      </label>
      <button className="botao" type="submit" disabled={estado === 'salvando'}>
        {estado === 'salvando' ? 'Salvando…' : 'Salvar minha lista'}
      </button>
      {estado === 'salvo' ? <span className="aviso"> Lista salva.</span> : null}
      {estado === 'erro' ? <span className="erro"> Não foi possível salvar. Tente de novo.</span> : null}
    </form>
  )
}
