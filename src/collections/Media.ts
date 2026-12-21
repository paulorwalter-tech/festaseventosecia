import type { CollectionConfig } from 'payload'
import { somenteEquipe } from './access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Imagem', plural: 'Imagens' },
  admin: { useAsTitle: 'alt' },
  access: { read: () => true, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  fields: [
    { name: 'alt', label: 'Descrição da imagem', type: 'text', required: true },
    { name: 'credito', label: 'Crédito', type: 'text' },
  ],
  upload: {
    staticDir: 'media',
    imageSizes: [
      { name: 'card', width: 800, height: 600, position: 'centre' },
      { name: 'capa', width: 1600, height: 900, position: 'centre' },
    ],
    mimeTypes: ['image/*'],
  },
}
