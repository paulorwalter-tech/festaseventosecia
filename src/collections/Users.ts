import type { CollectionConfig } from 'payload'
import { somenteEquipe } from './access'

// Equipe do site (Paulo e quem ele autorizar). Ninguém de fora lê esta lista.
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Pessoa da equipe', plural: 'Equipe' },
  auth: true,
  admin: { useAsTitle: 'name' },
  access: { read: somenteEquipe, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  fields: [{ name: 'name', label: 'Nome', type: 'text', required: true }],
}
