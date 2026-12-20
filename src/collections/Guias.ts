import type { CollectionConfig } from 'payload'
import { publicadoOuEquipe, somenteEquipe } from './access'

// Guias e checklists. Nenhum guia vai ao ar sem a revisão do Paulo (docs/REGRAS.md):
// o Claude grava como rascunho e o Paulo marca "Publicado".
export const Guias: CollectionConfig = {
  slug: 'guias',
  labels: { singular: 'Guia', plural: 'Guias' },
  admin: { useAsTitle: 'titulo', defaultColumns: ['titulo', 'ocasiao', 'publicado', 'updatedAt'] },
  access: { read: publicadoOuEquipe, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  defaultSort: '-dataPublicacao',
  fields: [
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'ocasiao', label: 'Ocasião', type: 'relationship', relationTo: 'ocasioes', required: true },
    { name: 'resumo', type: 'textarea', required: true, maxLength: 220 },
    { name: 'capa', type: 'upload', relationTo: 'media' },
    { name: 'conteudo', label: 'Conteúdo', type: 'richText', required: true },
    {
      name: 'checklist',
      label: 'Checklist',
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'linksParceiros',
      label: 'Links de parceiros (afiliados)',
      type: 'array',
      admin: { description: 'Saem com aviso de link de parceiro, rel="sponsored" e em nova aba.' },
      fields: [
        { name: 'rotulo', label: 'Texto do link', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        { name: 'programa', label: 'Programa', type: 'text' },
      ],
    },
    { name: 'fontes', type: 'array', fields: [{ name: 'nome', type: 'text', required: true }, { name: 'url', type: 'text' }] },
    { name: 'publicado', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'dataPublicacao', label: 'Data de publicação', type: 'date', admin: { position: 'sidebar' } },
  ],
}
