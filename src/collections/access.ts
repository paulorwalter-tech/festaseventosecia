import type { Access } from 'payload'

export const somenteEquipe: Access = ({ req }) => Boolean(req.user)
export const publicadoOuEquipe: Access = ({ req }) =>
  req.user ? true : { publicado: { equals: true } }
