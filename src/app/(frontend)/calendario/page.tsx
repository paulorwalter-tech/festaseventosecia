import type { Metadata } from 'next'
import Link from 'next/link'
import { ShareBox } from '@/components/ShareBox'
import { ANO, DATAS, hojeBrasil, mesDe, nomeMes, proximas, rotulo } from '@/lib/calendario'

export const revalidate = 3600
export const metadata: Metadata = {
  title: `Calendário de festas e datas comemorativas ${ANO}`,
  description: `Carnaval, Páscoa, Dia das Mães, festas juninas, Dia dos Pais, Dia das Crianças, Natal e Réveillon: as datas de ${ANO} para planejar sua festa com antecedência.`,
}

export default function Calendario() {
  const hoje = hojeBrasil()
  const prox = proximas(3, hoje)
  const meses = Array.from(new Set(DATAS.map((d) => mesDe(d.data))))
  return (
    <div className="artigo">
      <h1>Calendário de festas {ANO}</h1>
      <p className="resumo">
        As datas que reúnem família, amigos e colegas ao longo do ano. Planeje com antecedência e coloque todas na sua
        agenda de uma vez.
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

      {meses.map((m) => (
        <section key={m}>
          <h2>{nomeMes(m)[0].toUpperCase() + nomeMes(m).slice(1)}</h2>
          <ul className="calendario">
            {DATAS.filter((d) => mesDe(d.data) === m).map((d) => (
              <Item key={d.data + d.nome} d={d} passou={(d.fim || d.data) < hoje} />
            ))}
          </ul>
        </section>
      ))}

      <ShareBox titulo="Calendário de festas do ano, para planejar com antecedência:" caminho="/calendario" arte="pagina/calendario" />
    </div>
  )
}

function Item({ d, passou }: { d: (typeof DATAS)[number]; passou?: boolean }) {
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
