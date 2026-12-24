import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { semear } from '../seed/base'

// Migração de conteúdo: carrega as 29 cidades, as ocasiões e os 4 guias aprovados no primeiro deploy,
// para o Paulo não precisar rodar o seed contra o banco de produção. Só cria o que falta.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await semear(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Dados de base não são removidos.
}
