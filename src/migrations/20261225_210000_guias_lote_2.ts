import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { semear } from '../seed/base'

// Migração de conteúdo: ocasião Dia das Mães e o lote 2 de guias (aprovado pelo Paulo em 25/12/2026).
// semear só cria o que falta, então não mexe no que já existe.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await semear(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
