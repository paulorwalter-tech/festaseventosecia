import Link from 'next/link'

// Ocasiões que já têm desenho próprio em public/ilustracoes. As outras usam o símbolo da marca.
const DESENHOS = ['pascoa', 'cha-revelacao', 'festa-infantil', 'missa-de-setimo-dia']

type Props = {
  guia: { slug?: string | null; titulo: string; resumo: string }
  ocasiao?: { slug?: string | null; semAnuncios?: boolean | null } | null
}

export function CartaoGuia({ guia, ocasiao }: Props) {
  const desenho = DESENHOS.find((d) => d === ocasiao?.slug) ?? (ocasiao?.semAnuncios ? 'missa-de-setimo-dia' : null)
  return (
    <Link href={`/guias/${guia.slug}`} className="guia">
      {desenho ? (
        <img src={`/ilustracoes/${desenho}.svg`} alt="" width={320} height={200} loading="lazy" />
      ) : (
        <span className="guia-simbolo" aria-hidden="true">
          <svg viewBox="0 0 88 100">
            <path fill="var(--azul)" d="M0 0H30V100L15 85L0 100Z" />
            <path fill="var(--vermelho)" d="M35 0H88L73 15L88 30H35Z" />
            <path fill="#fff" d="M35 35H74L59 50L74 65H35Z" />
          </svg>
        </span>
      )}
      <h3>{guia.titulo}</h3>
      <p>{guia.resumo}</p>
    </Link>
  )
}
