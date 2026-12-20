import type { CollectionConfig } from 'payload'
import { somenteEquipe } from './access'

export const Cidades: CollectionConfig = {
  slug: 'cidades',
  labels: { singular: 'Cidade', plural: 'Cidades' },
  admin: { useAsTitle: 'nome', defaultColumns: ['nome', 'uf', 'onda'] },
  access: { read: () => true, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  defaultSort: 'nome',
  fields: [
    { name: 'nome', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'uf', label: 'UF', type: 'text', required: true, maxLength: 2 },
    { name: 'capital', type: 'checkbox', defaultValue: true },
    { name: 'onda', label: 'Onda da campanha', type: 'number', min: 1, max: 4, required: true },
  ],
}
