import type { CollectionConfig } from 'payload'
import { ORIGENS } from '../lib/visitas'
import { somenteEquipe } from './access'

// Somas de visitas por dia, página e origem (docs/REGRAS.md: sem cookies e sem IP). Quem grava é /visita.
export const Visitas: CollectionConfig = {
  slug: 'visitas',
  labels: { singular: 'Contagem de visitas', plural: 'Visitas' },
  admin: { useAsTitle: 'caminho', defaultColumns: ['dia', 'caminho', 'origem', 'total'] },
  access: { read: somenteEquipe, create: () => false, update: () => false, delete: somenteEquipe },
  defaultSort: '-dia',
  indexes: [{ fields: ['dia', 'caminho', 'origem'], unique: true }],
  fields: [
    { name: 'dia', type: 'text', required: true },
    { name: 'caminho', label: 'Página', type: 'text', required: true },
    { name: 'origem', type: 'select', required: true, options: [...ORIGENS] },
    { name: 'total', label: 'Páginas vistas', type: 'number', required: true, defaultValue: 0 },
  ],
}
