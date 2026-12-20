import type { CollectionConfig } from 'payload'
import { somenteEquipe } from './access'

export const FAMILIAS = [
  { label: 'Começos da vida', value: 'comecos' },
  { label: 'Marcos', value: 'marcos' },
  { label: 'Celebrações do ano', value: 'celebracoes' },
  { label: 'Despedidas e homenagens', value: 'despedidas' },
] as const

export const Ocasioes: CollectionConfig = {
  slug: 'ocasioes',
  labels: { singular: 'Ocasião', plural: 'Ocasiões' },
  admin: { useAsTitle: 'nome', defaultColumns: ['nome', 'familia', 'ordem'] },
  access: { read: () => true, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  defaultSort: 'ordem',
  fields: [
    { name: 'nome', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'familia', label: 'Família', type: 'select', required: true, options: [...FAMILIAS] },
    { name: 'descricao', label: 'Descrição curta', type: 'textarea' },
    { name: 'ordem', type: 'number', defaultValue: 100 },
    {
      name: 'semAnuncios',
      label: 'Sem anúncios (área de luto e homenagens)',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
