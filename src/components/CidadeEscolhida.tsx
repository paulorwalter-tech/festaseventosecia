'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

// Mostra a cidade escolhida na página inicial. Lê o endereço no navegador para a página da ocasião seguir em cache.
export function CidadeEscolhida({ cidades }: { cidades: { slug: string; nome: string }[] }) {
  const slug = useSearchParams().get('cidade')
  const c = cidades.find((x) => x.slug === slug)
  if (!c) return null
  return (
    <p className="aviso">
      Você escolheu <Link href={`/cidades/${c.slug}`}>{c.nome}</Link>. O guia de fornecedores da cidade está sendo montado.
    </p>
  )
}
