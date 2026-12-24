import type { Metadata } from 'next'
import Link from 'next/link'
import { payload } from '@/lib/payload'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'Links',
  description: 'O guia da semana, o sorteio de Amigo Secreto e o contato para fornecedores.',
  alternates: { canonical: '/links' },
}

// Página do link do perfil no Instagram: usar festaseventosecia.com.br/links?de=instagram.
// Guias de luto e homenagens não entram aqui (docs/REGRAS.md).
export default async function Links() {
  const p = await payload()
  const guias = await p.find({
    collection: 'guias',
    where: { and: [{ publicado: { equals: true } }, { 'ocasiao.semAnuncios': { not_equals: true } }] },
    sort: '-dataPublicacao',
    limit: 4,
    depth: 0,
  })
  return (
    <div className="artigo">
      <h1>Por onde começar</h1>
      <div className="pilha">
        <Link href="/sorteio" className="botao vermelho">
          Fazer o sorteio de Amigo Secreto
        </Link>
        {guias.docs.map((g) => (
          <Link key={g.id} href={`/guias/${g.slug}`} className="botao">
            {g.titulo}
          </Link>
        ))}
        <Link href="/guias" className="botao secundario">
          Ver todos os guias
        </Link>
        <Link href="/contato" className="botao secundario">
          Sou fornecedor e quero aparecer no site
        </Link>
      </div>
    </div>
  )
}
