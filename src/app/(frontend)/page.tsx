import Link from 'next/link'
import { FAMILIA_ORDEM, FAMILIA_ROTULO, payload } from '@/lib/payload'

export const revalidate = 300

export default async function Home() {
  const p = await payload()
  const [ocasioes, guias, cidades] = await Promise.all([
    p.find({ collection: 'ocasioes', limit: 200, sort: 'ordem', depth: 0 }),
    p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 6, sort: '-dataPublicacao', depth: 1 }),
    p.find({ collection: 'cidades', limit: 100, sort: 'nome', depth: 0 }),
  ])

  return (
    <>
      <section className="hero">
        <h1>Tudo para a sua festa ou evento, do chá revelação à missa de sétimo dia</h1>
        <p>
          Guias práticos, checklists, ideias e, em breve, os fornecedores da sua cidade. De graça, para famílias,
          amigos e empresas.
        </p>
        <p>
          <Link href="/sorteio" className="botao">
            Fazer o sorteio do Amigo Secreto
          </Link>
        </p>
      </section>

      <section id="ocasioes">
        {FAMILIA_ORDEM.map((f) => {
          const itens = ocasioes.docs.filter((o) => o.familia === f)
          if (!itens.length) return null
          return (
            <div key={f} className={`familia-${f}`}>
              <h2>{FAMILIA_ROTULO[f]}</h2>
              <div className="grade">
                {itens.map((o) => (
                  <Link key={o.id} href={`/ocasioes/${o.slug}`} className="cartao">
                    <h3>{o.nome}</h3>
                    {o.descricao ? <p>{o.descricao}</p> : null}
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {guias.docs.length ? (
        <section>
          <h2>Guias recentes</h2>
          <div className="grade">
            {guias.docs.map((g) => (
              <Link key={g.id} href={`/guias/${g.slug}`} className="cartao">
                <h3>{g.titulo}</h3>
                <p>{g.resumo}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2>Nas capitais e nas maiores cidades do Brasil</h2>
        <div className="chips">
          {cidades.docs.map((c) => (
            <Link key={c.id} href={`/cidades/${c.slug}`} className="chip">
              {c.nome}
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
