import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ApagarSorteio } from '@/components/ApagarSorteio'
import { ShareBox } from '@/components/ShareBox'
import { SITE_URL, payload } from '@/lib/payload'
import { ROTULO_TIPO, apagarEm, brl, papelOrganizador, papelParticipante, tokenDe, tokenOk } from '@/lib/sorteio'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Seu sorteio', robots: { index: false, follow: false } }

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }

export default async function Organizar({ params, searchParams }: Props) {
  const { id } = await params
  const { c } = await searchParams
  if (!/^\d+$/.test(id) || !tokenOk(id, papelOrganizador, c)) notFound()
  const p = await payload()
  const s = await p.findByID({ collection: 'sorteios', id, overrideAccess: true, depth: 0 }).catch(() => null)
  if (!s || apagarEm(s) < new Date()) notFound()
  const viram = s.participantes.filter((pt) => pt.viu).length
  const faixa = [brl(s.valorMinimo), brl(s.valorMaximo)].filter(Boolean).join(' a ')

  return (
    <div className="artigo">
      <p className="migalha">{ROTULO_TIPO[s.tipo]}</p>
      <h1>{s.titulo}</h1>
      <p className="resumo">
        Sorteio feito! Mande a cada pessoa o link dela. Guarde esta página: ela é o seu acesso de organizador.
      </p>
      {faixa ? <p>Valor combinado: {faixa}.</p> : null}
      <p>
        {viram} de {s.participantes.length} já abriram o link.
      </p>
      <ul className="lista-links">
        {s.participantes.map((pt, i) => {
          const url = `${SITE_URL}/sorteio/${s.id}/p/${i}?c=${tokenDe(s.id, papelParticipante(i))}`
          const msg = encodeURIComponent(
            `Oi, ${pt.nome}! Seu ${ROTULO_TIPO[s.tipo]} de "${s.titulo}" foi sorteado. Veja quem você tirou (só você vê): ${url}`,
          )
          return (
            <li key={pt.id ?? i}>
              <strong>{pt.nome}</strong> {pt.viu ? <span className="aviso">(já abriu)</span> : null}
              <br />
              <a className="botao pequeno" href={`https://wa.me/?text=${msg}`} target="_blank" rel="noopener noreferrer">
                Enviar pelo WhatsApp
              </a>{' '}
              <span className="aviso">ou copie: {url}</span>
            </li>
          )
        })}
      </ul>
      <p className="aviso">
        Não abra os links dos outros: ao abrir, você vê quem a pessoa tirou e o sorteio perde a graça.
      </p>
      <p className="aviso">
        Este sorteio fica guardado até {apagarEm(s).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })} e
        depois é apagado sozinho.
      </p>
      <ApagarSorteio id={s.id} c={String(c)} />
      <ShareBox titulo="Faça o sorteio do seu Amigo Secreto de graça:" caminho="/sorteio" arte="pagina/sorteio" />
    </div>
  )
}
