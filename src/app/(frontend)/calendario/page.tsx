import type { Metadata } from 'next'
import Link from 'next/link'
import { ShareBox } from '@/components/ShareBox'
import { type Data, anosDaJanela, datasDoAno, hojeBrasil, mesDe, nomeMes, proximas, rotulo } from '@/lib/calendario'

// Revalida a cada hora: as "próximas datas" e a janela de três anos andam sozinhas.
export const revalidate = 3600

export function generateMetadata(): Metadata {
  const anos = anosDaJanela()
  return {
    title: `Calendário de festas e datas comemorativas ${anos[0]} a ${anos[2]}`,
    description: `Carnaval, Páscoa, Dia das Mães, festas juninas, Dia dos Pais, Dia das Crianças, Natal e Réveillon: as datas de ${anos.join(', ')} para planejar sua festa com antecedência.`,
  }
}

export default function Calendario() {
  const hoje = hojeBrasil()
  const anos = anosDaJanela(hoje)
  const prox = proximas(3, hoje)
  return (
    <div className="artigo">
      <h1>
        Calendário de festas {anos[0]} a {anos[2]}
      </h1>
      <p className="resumo">
        As datas que reúnem família, amigos e colegas nos próximos três anos. Planeje com antecedência e coloque todas
        na sua agenda de uma vez.
      </p>
      <p>
        <a className="botao" href="/calendario.ics" download>
          Adicionar todas à minha agenda
        </a>
      </p>
      <p className="aviso">
        Funciona no Google Agenda, no iPhone e no Outlook. O arquivo é o mesmo para todo mundo: não pedimos nenhum dado
        seu.
      </p>
      <nav className="chips" aria-label="Anos">
        {anos.map((a) => (
          <a key={a} href={`#ano-${a}`} className="chip">
            {a}
          </a>
        ))}
      </nav>

      {prox.length ? (
        <>
          <h2>Próximas datas</h2>
          <ul className="calendario destaque">
            {prox.map((d) => (
              <Item key={d.data + d.nome} d={d} />
            ))}
          </ul>
        </>
      ) : null}

      {anos.map((a) => {
        const datas = datasDoAno(a)
        const meses = Array.from(new Set(datas.map((d) => mesDe(d.data))))
        return (
          <section key={a} id={`ano-${a}`}>
            <h2>{a}</h2>
            {meses.map((m) => (
              <div key={m}>
                <h3>{nomeMes(m)[0].toUpperCase() + nomeMes(m).slice(1)}</h3>
                <ul className="calendario">
                  {datas
                    .filter((d) => mesDe(d.data) === m)
                    .map((d) => (
                      <Item key={d.data + d.nome} d={d} passou={(d.fim || d.data) < hoje} />
                    ))}
                </ul>
              </div>
            ))}
          </section>
        )
      })}

      <ShareBox titulo="Calendário de festas dos próximos três anos:" caminho="/calendario" arte="pagina/calendario" />
    </div>
  )
}

function Item({ d, passou }: { d: Data; passou?: boolean }) {
  return (
    <li className={passou ? 'passou' : undefined}>
      <strong>{d.nome}</strong> <span className="quando">{rotulo(d)}</span>
      <br />
      {d.dica}{' '}
      {d.ocasiao ? <Link href={`/ocasioes/${d.ocasiao}`}>Ver ideias e guias</Link> : null}
      {d.sorteio ? (
        <>
          {d.ocasiao ? ' · ' : null}
          <Link href="/sorteio">Fazer o sorteio</Link>
        </>
      ) : null}
    </li>
  )
}
