import { readFile } from 'fs/promises'
import path from 'path'
import { ImageResponse } from 'next/og'

// Artes para compartilhar: capa do link, Pin e story. Só usam texto que já é público no site.
export const FORMATOS = {
  capa: { width: 1200, height: 630 },
  pin: { width: 1000, height: 1500 },
  story: { width: 1080, height: 1920 },
} as const
export type Formato = keyof typeof FORMATOS

export type Arte = {
  titulo: string
  apoio: string
  itens?: string[]
  desenho: { nome: string; fundo: string }
  sobrio?: boolean
}

const ler = (...p: string[]) => readFile(path.join(process.cwd(), ...p))
const svg = async (...p: string[]) => `data:image/svg+xml;base64,${(await ler(...p)).toString('base64')}`

let fontes: ReturnType<typeof carregarFontes> | undefined
async function carregarFontes() {
  const [t, a] = await Promise.all([
    ler('src/assets/fontes/gabarito-latin-800-normal.woff'),
    ler('src/assets/fontes/figtree-latin-600-normal.woff'),
  ])
  return [
    { name: 'Gabarito', data: t, weight: 800 as const, style: 'normal' as const },
    { name: 'Figtree', data: a, weight: 600 as const, style: 'normal' as const },
  ]
}

// Títulos longos encolhem para caber.
const tamanho = (titulo: string, base: number) =>
  Math.round(base * (titulo.length > 60 ? 0.72 : titulo.length > 42 ? 0.84 : titulo.length > 24 ? 1 : 1.2))

export async function desenharArte(arte: Arte, formato: Formato) {
  const { width, height } = FORMATOS[formato]
  const sobrio = Boolean(arte.sobrio)
  const [ilustracao, marca, fonts] = await Promise.all([
    svg('public/ilustracoes', `${arte.desenho.nome}.svg`),
    svg('public/marca', sobrio ? 'logo-homenagens.svg' : 'logo-fundo-azul.svg'),
    (fontes ??= carregarFontes()),
  ])
  const fundo = sobrio ? '#d9dee6' : '#2438a6'
  const tinta = sobrio ? '#2c3743' : '#ffffff'
  const deitada = formato === 'capa'
  const base = deitada ? 72 : formato === 'pin' ? 84 : 96
  const margem = deitada ? 56 : 72
  // No story, o Instagram cobre o topo e o pé com os próprios botões.
  const folga = formato === 'story' ? 220 : 0
  const itens = deitada ? [] : (arte.itens ?? []).slice(0, 4)

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: deitada ? 'row-reverse' : 'column',
          width: '100%',
          height: '100%',
          background: fundo,
          color: tinta,
          fontFamily: 'Figtree',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            background: arte.desenho.fundo,
            width: deitada ? 500 : width,
            height: deitada ? height : (width * 5) / 8 + folga,
            overflow: 'hidden',
          }}
        >
          {/* O desenho é 8:5; na capa ele cobre a altura e corta as laterais. */}
          <img src={ilustracao} alt="" width={deitada ? (height * 8) / 5 : width} height={deitada ? height : (width * 5) / 8} />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            padding: margem,
            paddingBottom: margem + folga,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontFamily: 'Gabarito', fontWeight: 800, fontSize: tamanho(arte.titulo, base), lineHeight: 1.06, textWrap: 'balance' }}>
              {arte.titulo}
            </div>
            {itens.length ? (
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 36 }}>
                {itens.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', marginBottom: 18, fontSize: 38, lineHeight: 1.2 }}>
                    <div style={{ width: 32, height: 32, marginRight: 20, border: `4px solid ${tinta}`, flexShrink: 0 }} />
                    <div style={{ display: 'flex', flex: 1 }}>{item}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ marginTop: 24, fontSize: deitada ? 30 : 42, lineHeight: 1.3 }}>{arte.apoio}</div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <img src={marca} alt="" width={deitada ? 203 : 270} height={deitada ? 60 : 80} />
            {deitada ? null : <div style={{ fontSize: 30 }}>festaseventosecia.com.br</div>}
          </div>
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: await fonts,
      // O título de um guia pode mudar: um dia na borda, sem o "immutable" de um ano que é o padrão.
      headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' },
    },
  )
}
