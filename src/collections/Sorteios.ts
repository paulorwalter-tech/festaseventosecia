import type { CollectionConfig } from 'payload'
import { somenteEquipe } from './access'

// Sorteio de Amigo Secreto. Regras de dados (docs/REGRAS.md):
// - guarda só o primeiro nome que o organizador digitou e a lista de desejos de cada um;
// - nenhum e-mail ou telefone: os links secretos são mandados pelo próprio organizador (WhatsApp);
// - os links não ficam no banco: são calculados com HMAC (src/lib/sorteio.ts);
// - ninguém de fora lê esta coleção pela API; as páginas públicas usam o servidor.
export const Sorteios: CollectionConfig = {
  slug: 'sorteios',
  labels: { singular: 'Sorteio', plural: 'Sorteios' },
  admin: { useAsTitle: 'titulo', defaultColumns: ['titulo', 'tipo', 'dataRevelacao', 'createdAt'] },
  access: { read: somenteEquipe, create: somenteEquipe, update: somenteEquipe, delete: somenteEquipe },
  fields: [
    { name: 'titulo', label: 'Nome do grupo', type: 'text', required: true, maxLength: 80 },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      defaultValue: 'amigo-secreto',
      options: [
        { label: 'Amigo Secreto', value: 'amigo-secreto' },
        { label: 'Amigo Chocolate', value: 'amigo-chocolate' },
        { label: 'Amigo Secreto junino', value: 'junino' },
        { label: 'Amigo Secreto da empresa', value: 'empresa' },
      ],
    },
    { name: 'valorMinimo', label: 'Valor mínimo (R$)', type: 'number', min: 0 },
    { name: 'valorMaximo', label: 'Valor máximo (R$)', type: 'number', min: 0 },
    { name: 'dataRevelacao', label: 'Data da revelação', type: 'date' },
    { name: 'regras', label: 'Combinados do grupo', type: 'textarea', maxLength: 500 },
    {
      name: 'participantes',
      type: 'array',
      minRows: 3,
      maxRows: 50,
      required: true,
      fields: [
        { name: 'nome', type: 'text', required: true, maxLength: 40 },
        { name: 'desejos', label: 'Lista de desejos', type: 'textarea', maxLength: 500 },
        { name: 'viu', label: 'Já abriu o link', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      // pares[i] = posição de quem a pessoa i tirou. Nunca sai para o navegador, a não ser o par da própria pessoa.
      name: 'pares',
      type: 'json',
      required: true,
      admin: { hidden: true },
    },
  ],
}
