'use client'

import { useState } from 'react'

export function FormSorteio({ tipoInicial = 'amigo-secreto' }: { tipoInicial?: string }) {
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErro('')
    const f = new FormData(e.currentTarget)
    const nomes = String(f.get('nomes') || '')
      .split('\n')
      .map((n) => n.trim())
      .filter(Boolean)
    setEnviando(true)
    try {
      const r = await fetch('/sorteio/criar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo: f.get('titulo'),
          tipo: f.get('tipo'),
          valorMinimo: f.get('valorMinimo'),
          valorMaximo: f.get('valorMaximo'),
          dataRevelacao: f.get('dataRevelacao'),
          regras: f.get('regras'),
          restricoes: f.get('restricoes'),
          nomes,
        }),
      })
      const j = await r.json()
      if (!r.ok) throw new Error(j.erro || 'Não foi possível criar o sorteio.')
      window.location.href = j.url
    } catch (err) {
      setErro((err as Error).message)
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} className="formulario">
      <label>
        Nome do grupo
        <input name="titulo" required maxLength={80} placeholder="Ex.: Família Silva 2027" />
      </label>
      <label>
        Tipo
        <select name="tipo" defaultValue={tipoInicial}>
          <option value="amigo-secreto">Amigo Secreto</option>
          <option value="amigo-chocolate">Amigo Chocolate (Páscoa)</option>
          <option value="junino">Amigo Secreto junino</option>
          <option value="empresa">Amigo Secreto da empresa</option>
        </select>
      </label>
      <div className="linha">
        <label>
          Valor mínimo (R$)
          <input name="valorMinimo" type="number" min={0} step={1} />
        </label>
        <label>
          Valor máximo (R$)
          <input name="valorMaximo" type="number" min={0} step={1} />
        </label>
        <label>
          Data da revelação
          <input name="dataRevelacao" type="date" />
        </label>
      </div>
      <label>
        Participantes: um primeiro nome por linha (de 3 a 50)
        <textarea name="nomes" required rows={8} placeholder={'Ana\nBruno\nCarla'} />
      </label>
      <label>
        Quem não pode tirar quem (opcional): uma dupla por linha
        <textarea name="restricoes" rows={2} placeholder={'Ana = Bruno'} />
      </label>
      <label>
        Combinados do grupo (opcional)
        <textarea name="regras" rows={3} maxLength={500} placeholder="Ex.: presente até R$ 50; revelação no almoço de Páscoa" />
      </label>
      <p className="aviso">
        Não pedimos e-mail nem telefone de ninguém. Você recebe um link secreto para cada participante e manda pelo
        WhatsApp. O sorteio é apagado 90 dias depois da revelação, e você pode apagar antes.
      </p>
      {erro ? <p className="erro">{erro}</p> : null}
      <button className="botao" type="submit" disabled={enviando}>
        {enviando ? 'Sorteando…' : 'Fazer o sorteio'}
      </button>
    </form>
  )
}
