# Publicação — Supabase + Vercel Pro

Mesmo caminho do HUB RBM (ver as armadilhas resolvidas lá em docs/DEPLOY.md do prw2026).

## Passos do Paulo (uma vez só, cerca de 20 minutos)
1. **Supabase:** criar o projeto `festaseventosecia` (região São Paulo). Em Project Settings → Database, copiar a
   connection string do **pooler** (porta 6543, modo Transaction). A conexão direta (5432) não funciona na Vercel.
2. **Vercel:** Add New → Project → importar `paulorwalter-tech/festaseventosecia` (preset Next.js), no time Pro.
3. **Variáveis de ambiente (Production e Preview):** `DATABASE_URI` (string do passo 1), `PAYLOAD_SECRET`
   (valor aleatório longo), `NEXT_PUBLIC_SITE_URL=https://festaseventosecia.com.br`. Em Storage, criar um Blob e
   conectar ao projeto (cria `BLOB_READ_WRITE_TOKEN`). As chaves são coladas direto na Vercel, nunca na conversa.
4. **Primeiro deploy:** as migrações rodam sozinhas (`prodMigrations`). Depois, abrir `/admin` e criar o usuário do Paulo.
5. **Dados de base:** rodar `npm run seed` apontando para o banco de produção (ou pedir ao Claude um endpoint
   protegido para isso).
6. **Domínio:** em Settings → Domains, adicionar `festaseventosecia.com.br` e `www`; no Registro.br, apontar o DNS
   conforme a Vercel indicar.

## Regras técnicas
- Esquema do banco só por migrações (`push: false`), também em desenvolvimento.
- Mudou uma collection? `npx payload migrate:create <nome>` contra um banco local e commitar a migração.
