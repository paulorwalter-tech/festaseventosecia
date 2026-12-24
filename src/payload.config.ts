import path from 'path'
import { fileURLToPath } from 'url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Ocasioes } from './collections/Ocasioes'
import { Cidades } from './collections/Cidades'
import { Guias } from './collections/Guias'
import { Sorteios } from './collections/Sorteios'
import { Visitas } from './collections/Visitas'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Mesma lição do HUB RBM: aceitar os nomes que a integração Vercel↔Supabase cria e,
// em banco remoto, embutir sslmode=no-verify na própria string (o pooler do Supabase).
const rawDatabaseURI =
  process.env.DATABASE_URI || process.env.POSTGRES_URL || process.env.POSTGRES_URL_NON_POOLING

function withSslModeIfRemote(uri: string | undefined): string | undefined {
  if (!uri || /localhost|127\.0\.0\.1/.test(uri)) return uri
  try {
    const url = new URL(uri)
    if (!url.searchParams.has('sslmode')) url.searchParams.set('sslmode', 'no-verify')
    return url.toString()
  } catch {
    return uri
  }
}

// Sem barra no fim: o Payload compara o Origin do navegador com esta lista para aceitar gravações no /admin.
const siteURL = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '') || undefined
const ownOrigins = Array.from(
  new Set(
    [siteURL, 'https://festaseventosecia.com.br', 'https://www.festaseventosecia.com.br'].filter(
      (u): u is string => Boolean(u),
    ),
  ),
)

export default buildConfig({
  serverURL: siteURL,
  csrf: ownOrigins,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Festas, Eventos e Cia' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Guias, Ocasioes, Cidades, Sorteios, Visitas, Media, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: withSslModeIfRemote(rawDatabaseURI) },
    prodMigrations: migrations,
    // Esquema só por migrações, também em desenvolvimento: o banco local fica igual ao de produção.
    push: false,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
