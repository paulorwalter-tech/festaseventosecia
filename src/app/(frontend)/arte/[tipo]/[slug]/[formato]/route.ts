import { FORMATOS, desenharArte, type Arte, type Formato } from '@/lib/arte'
import { desenhoDe } from '@/lib/desenhos'
import { payload } from '@/lib/payload'

type Props = { params: Promise<{ tipo: string; slug: string; formato: string }> }

const GERAL = { nome: 'rua-em-festa', fundo: '#2438a6' }

const PAGINAS: Record<string, Arte> = {
  sorteio: {
    titulo: 'Sorteio de Amigo Secreto grátis',
    apoio: 'Sem papelzinho e sem pedir e-mail. Cada pessoa recebe um link secreto.',
    desenho: { nome: 'bilhete', fundo: '#2438a6' },
  },
  calendario: {
    titulo: 'Calendário de festas dos próximos 3 anos',
    apoio: 'Carnaval, Páscoa, festas juninas, Natal e Réveillon: todas as datas na sua agenda.',
    desenho: { nome: 'rua-em-festa', fundo: '#f9be3a' },
  },
}

async function buscar(tipo: string, slug: string): Promise<Arte | null> {
  if (tipo === 'pagina') return Object.hasOwn(PAGINAS, slug) ? PAGINAS[slug] : null
  const p = await payload()
  if (tipo === 'guia') {
    const r = await p.find({
      collection: 'guias',
      where: { and: [{ slug: { equals: slug } }, { publicado: { equals: true } }] },
      limit: 1,
      depth: 1,
    })
    const g = r.docs[0]
    if (!g) return null
    const o = typeof g.ocasiao === 'object' ? g.ocasiao : null
    return {
      titulo: g.titulo,
      apoio: o?.nome ?? '',
      itens: g.checklist?.map((c) => c.item),
      desenho: desenhoDe(o) ?? GERAL,
      sobrio: Boolean(o?.semAnuncios),
    }
  }
  if (tipo === 'ocasiao') {
    const r = await p.find({ collection: 'ocasioes', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
    const o = r.docs[0]
    if (!o) return null
    return { titulo: o.nome, apoio: o.descricao ?? '', desenho: desenhoDe(o) ?? GERAL, sobrio: Boolean(o.semAnuncios) }
  }
  return null
}

export async function GET(_: Request, { params }: Props) {
  const { tipo, slug, formato } = await params
  if (!Object.hasOwn(FORMATOS, formato)) return new Response('Não encontrado', { status: 404 })
  const arte = await buscar(tipo, slug)
  if (!arte) return new Response('Não encontrado', { status: 404 })
  return desenharArte(arte, formato as Formato)
}
