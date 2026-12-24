import Link from 'next/link'
import { CartaoGuia } from '@/components/CartaoGuia'
import { FAMILIA_ORDEM, FAMILIA_ROTULO, payload } from '@/lib/payload'

export const revalidate = 300

export default async function Home() {
  const p = await payload()
  const [ocasioes, guias, cidades] = await Promise.all([
    p.find({ collection: 'ocasioes', limit: 200, sort: 'ordem', depth: 0 }),
    p.find({ collection: 'guias', where: { publicado: { equals: true } }, limit: 8, sort: '-dataPublicacao', depth: 1 }),
    p.find({ collection: 'cidades', limit: 100, sort: ['onda', '-capital', 'nome'], depth: 0 }),
  ])
  const familias = FAMILIA_ORDEM.map((f) => ({ f, itens: ocasioes.docs.filter((o) => o.familia === f) })).filter(
    ({ itens }) => itens.length,
  )

  return (
    <div className="inicio">
      <section className="faixa hero">
        <div className="wrap duas">
          <div>
            <h1>Tudo para a sua festa ou evento</h1>
            <p>
              Do chá revelação à missa de sétimo dia: guias, checklists, sorteio e ideias, de graça, para famílias,
              amigos e empresas.
            </p>
          </div>
          <form action="/organizar" className="busca">
            <label>
              O que você vai organizar?
              <select name="ocasiao">
                {familias.map(({ f, itens }) => (
                  <optgroup key={f} label={FAMILIA_ROTULO[f]}>
                    {itens.map((o) => (
                      <option key={o.id} value={o.slug}>
                        {o.nome}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label>
              Em qual cidade?
              <select name="cidade">
                {cidades.docs.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="botao vermelho">
              Começar a organizar
            </button>
          </form>
        </div>
        <img
          className="rua"
          src="/ilustracoes/rua-em-festa.svg"
          alt="Rua em festa: casas coloridas, bandeirinhas e uma mesa com bolo, flores e presente"
          width={1600}
          height={460}
        />
      </section>

      <section id="ocasioes" className="faixa">
        <div className="wrap">
          <h2>Escolha a ocasião</h2>
          <div className="bandeiras">
            {familias.map(({ f, itens }) => (
              <section key={f} className={`bandeira familia-${f}`}>
                <h3>{FAMILIA_ROTULO[f]}</h3>
                <ul>
                  {itens.map((o) => (
                    <li key={o.id}>
                      <Link href={`/ocasioes/${o.slug}`}>{o.nome}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="faixa rosa">
        <div className="wrap duas">
          <div>
            <h2>Sorteio de Amigo Secreto, sem papelzinho</h2>
            <p>
              Você digita os nomes e manda um link secreto para cada pessoa pelo WhatsApp. Ninguém tira o próprio nome, e
              todos podem deixar uma lista de desejos. Não pedimos e-mail nem telefone de ninguém.
            </p>
            <Link href="/sorteio" className="botao">
              Fazer o sorteio
            </Link>
          </div>
          <img
            className="bilhete"
            src="/ilustracoes/bilhete.svg"
            alt="Bilhete do sorteio: Bruno, você tirou Ana"
            width={400}
            height={340}
            loading="lazy"
          />
        </div>
      </section>

      {guias.docs.length ? (
        <section className="faixa">
          <div className="wrap">
            <h2>Guias para organizar passo a passo</h2>
            <div className="guias">
              {guias.docs.map((g) => (
                <CartaoGuia key={g.id} guia={g} ocasiao={typeof g.ocasiao === 'object' ? g.ocasiao : null} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="faixa azul">
        <div className="wrap duas topo-alinhado">
          <div>
            <h2>Nas 27 capitais, em Guarulhos e em Campinas</h2>
            <p>
              Em breve, cada cidade terá seus fornecedores: espaços, buffets, decoração, música, foto e muito mais.
            </p>
          </div>
          <ul className="cidades">
            {cidades.docs.map((c) => (
              <li key={c.id}>
                <Link href={`/cidades/${c.slug}`}>{c.nome}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
