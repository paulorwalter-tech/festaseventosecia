import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FormDesejos } from '@/components/FormDesejos'
import { ShareBox } from '@/components/ShareBox'
import { payload } from '@/lib/payload'
import { ROTULO_TIPO, apagarEm, brl, papelParticipante, tokenOk } from '@/lib/sorteio'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Quem você tirou', robots: { index: false, follow: false } }

type Props = { params: Promise<{ id: string; i: string }>; searchParams: Promise<{ c?: string }> }

export default async function Participante({ params, searchParams }: Props) {
  const { id, i: iStr } = await params
  const { c } = await searchParams
  const i = Number(iStr)
  if (!/^\d+$/.test(id) || !Number.isInteger(i) || !tokenOk(id, papelParticipante(i), c)) notFound()
  const p = await payload()
  const s = await p.findByID({ collection: 'sorteios', id, overrideAccess: true, depth: 0 }).catch(() => null)
  const pares = (s?.pares ?? []) as number[]
  if (!s || apagarEm(s) < new Date() || !s.participantes[i] || pares[i] == null) notFound()
  const eu = s.participantes[i]
  const tirei = s.participantes[pares[i]]
  if (!eu.viu) {
    const participantes = s.participantes.map((pt, k) => (k === i ? { ...pt, viu: true } : pt))
    await p.update({ collection: 'sorteios', id, overrideAccess: true, data: { participantes } })
  }
  const faixa = [brl(s.valorMinimo), brl(s.valorMaximo)].filter(Boolean).join(' a ')
  const data = s.dataRevelacao ? new Date(s.dataRevelacao).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : ''

  return (
    <div className="artigo">
      <p className="migalha">
        {ROTULO_TIPO[s.tipo]} · {s.titulo}
      </p>
      <h1>{eu.nome}, você tirou:</h1>
      <p className="revelacao">{tirei.nome}</p>
      {tirei.desejos ? (
        <section className="checklist">
          <h2>Lista de desejos de {tirei.nome}</h2>
          <p>{tirei.desejos}</p>
        </section>
      ) : (
        <p className="aviso">{tirei.nome} ainda não escreveu a lista de desejos. Volte a este link mais perto da data.</p>
      )}
      {faixa || data || s.regras ? (
        <section>
          <h2>Combinados do grupo</h2>
          <ul>
            {faixa ? <li>Valor: {faixa}</li> : null}
            {data ? <li>Revelação: {data}</li> : null}
            {s.regras ? <li>{s.regras}</li> : null}
          </ul>
        </section>
      ) : null}
      <FormDesejos id={String(s.id)} i={i} c={String(c)} inicial={eu.desejos ?? ''} />
      <p>
        Sem ideia de presente? Veja o <Link href="/ocasioes/amigo-secreto">guia de Amigo Secreto</Link>.
      </p>
      <ShareBox titulo="Faça o sorteio do seu Amigo Secreto de graça:" caminho="/sorteio" arte="pagina/sorteio" />
    </div>
  )
}
