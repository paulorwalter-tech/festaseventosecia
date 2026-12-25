// Dados de base: as 29 praças do plano e as ocasiões. Roda quantas vezes quiser: só cria o que falta.
// Usado por npm run seed (desenvolvimento) e pela migração de conteúdo (produção).
import type { Payload, PayloadRequest } from 'payload'
import { guias } from './guias'
import { paraLexical } from './lexical'

const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Onda = ordem da campanha ativa (docs/PLANO.md). Capitais + Guarulhos e Campinas (IBGE 2025).
const cidades: [string, string, number, boolean][] = [
  ['São Paulo', 'SP', 1, true], ['Guarulhos', 'SP', 1, false], ['Campinas', 'SP', 1, false],
  ['Rio de Janeiro', 'RJ', 2, true], ['Belo Horizonte', 'MG', 2, true], ['Brasília', 'DF', 2, true],
  ['Curitiba', 'PR', 2, true], ['Porto Alegre', 'RS', 2, true], ['Goiânia', 'GO', 2, true],
  ['Fortaleza', 'CE', 3, true], ['Salvador', 'BA', 3, true], ['Recife', 'PE', 3, true],
  ['Manaus', 'AM', 3, true], ['Belém', 'PA', 3, true], ['São Luís', 'MA', 3, true],
  ['Maceió', 'AL', 4, true], ['Natal', 'RN', 4, true], ['Teresina', 'PI', 4, true],
  ['João Pessoa', 'PB', 4, true], ['Aracaju', 'SE', 4, true], ['Campo Grande', 'MS', 4, true],
  ['Cuiabá', 'MT', 4, true], ['Florianópolis', 'SC', 4, true], ['Vitória', 'ES', 4, true],
  ['Porto Velho', 'RO', 4, true], ['Rio Branco', 'AC', 4, true], ['Macapá', 'AP', 4, true],
  ['Boa Vista', 'RR', 4, true], ['Palmas', 'TO', 4, true],
]

type Familia = 'comecos' | 'marcos' | 'celebracoes' | 'despedidas'
const ocasioes: [string, Familia, string][] = [
  ['Chá de bebê', 'comecos', 'Lista de enxoval, brincadeiras e cardápio para receber o bebê.'],
  ['Chá revelação', 'comecos', 'Ideias para revelar o sexo do bebê com segurança e criatividade.'],
  ['Batizado', 'comecos', 'Cerimônia, padrinhos, lembrancinhas e a recepção depois.'],
  ['Primeiro aniversário', 'comecos', 'Temas, bolo e a festa do primeiro ano.'],
  ['Festa infantil', 'comecos', 'Temas, buffet, animação e lista de convidados.'],
  ['Festa de 15 anos', 'marcos', 'Valsa, vestido, salão e o cronograma da noite.'],
  ['Formatura', 'marcos', 'Colação, baile e a festa da família.'],
  ['Noivado', 'marcos', 'Pedido, festa e anúncio aos amigos.'],
  ['Chá de panela', 'marcos', 'Lista de presentes, brincadeiras e cardápio.'],
  ['Casamento', 'marcos', 'Do orçamento ao grande dia, com checklist mês a mês.'],
  ['Bodas', 'marcos', 'Comemorações de aniversário de casamento, ano a ano.'],
  ['Aposentadoria', 'marcos', 'Homenagens e festas para uma nova fase.'],
  ['Aniversário', 'celebracoes', 'Festas em casa, em salão ou num restaurante.'],
  ['Amigo Secreto', 'celebracoes', 'Sorteio online, regras, lista de desejos e ideias de presente.'],
  ['Natal', 'celebracoes', 'Ceia, decoração e o encontro da família.'],
  ['Réveillon', 'celebracoes', 'Festa da virada em casa, na praia ou fora da cidade.'],
  ['Carnaval', 'celebracoes', 'Festas e blocos, fantasias e roteiros.'],
  ['Páscoa', 'celebracoes', 'Amigo Chocolate, almoço e caça aos ovos.'],
  ['Festa junina', 'celebracoes', 'Arraiá em casa, na escola ou na empresa.'],
  ['Dia das Mães', 'celebracoes', 'Almoço em família, homenagem e presentes para o segundo domingo de maio.'],
  ['Halloween', 'celebracoes', 'Fantasias, decoração e festa temática.'],
  ['Confraternização de empresa', 'celebracoes', 'Festa de fim de ano, integração e sorteio para a equipe.'],
  ['Velório e sepultamento', 'despedidas', 'O que fazer nas primeiras horas, com calma e informação prática.'],
  ['Missa de sétimo dia', 'despedidas', 'Como organizar, avisar e receber a família e os amigos.'],
  ['Cerimônia de memória', 'despedidas', 'Homenagens e encontros para lembrar quem partiu.'],
]

export async function semear(payload: Payload, req?: Partial<PayloadRequest>) {
  let novos = 0
  for (const [nome, uf, onda, capital] of cidades) {
    const s = slug(nome)
    const ja = await payload.find({ collection: 'cidades', where: { slug: { equals: s } }, limit: 1, req })
    if (ja.totalDocs) continue
    await payload.create({ collection: 'cidades', data: { nome, slug: s, uf, onda, capital }, req })
    novos++
  }
  for (const [i, [nome, familia, descricao]] of ocasioes.entries()) {
    const s = slug(nome)
    const ja = await payload.find({ collection: 'ocasioes', where: { slug: { equals: s } }, limit: 1, req })
    if (ja.totalDocs) continue
    await payload.create({
      collection: 'ocasioes',
      data: { nome, slug: s, familia, descricao, ordem: (i + 1) * 10, semAnuncios: familia === 'despedidas' },
      req,
    })
    novos++
  }
  // Guias aprovados pelo Paulo (24 e 25/12/2026). Não sobrescreve guia já existente.
  for (const g of guias) {
    const ja = await payload.find({ collection: 'guias', where: { slug: { equals: g.slug } }, limit: 1, req })
    if (ja.totalDocs) continue
    const oc = await payload.find({ collection: 'ocasioes', where: { slug: { equals: g.ocasiao } }, limit: 1, req })
    if (!oc.docs[0]) throw new Error(`Ocasião não encontrada: ${g.ocasiao}`)
    await payload.create({
      collection: 'guias',
      data: {
        titulo: g.titulo,
        slug: g.slug,
        ocasiao: oc.docs[0].id,
        resumo: g.resumo,
        conteudo: paraLexical(g.conteudo) as never,
        checklist: g.checklist.map((item) => ({ item })),
        publicado: true,
        dataPublicacao: `${g.publicadoEm ?? '2026-12-24'}T12:00:00.000Z`,
      },
      req,
    })
    novos++
  }
  payload.logger.info(`Seed concluído: ${novos} registros novos.`)
  return novos
}
