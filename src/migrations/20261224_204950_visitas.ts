import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_visitas_origem" AS ENUM('instagram', 'facebook', 'pinterest', 'whatsapp', 'compartilhar', 'busca', 'outro', 'direto');
  CREATE TABLE "visitas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"dia" varchar NOT NULL,
  	"caminho" varchar NOT NULL,
  	"origem" "enum_visitas_origem" NOT NULL,
  	"total" numeric DEFAULT 0 NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "visitas_id" integer;
  CREATE INDEX "visitas_updated_at_idx" ON "visitas" USING btree ("updated_at");
  CREATE INDEX "visitas_created_at_idx" ON "visitas" USING btree ("created_at");
  CREATE UNIQUE INDEX "dia_caminho_origem_idx" ON "visitas" USING btree ("dia","caminho","origem");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_visitas_fk" FOREIGN KEY ("visitas_id") REFERENCES "public"."visitas"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_visitas_id_idx" ON "payload_locked_documents_rels" USING btree ("visitas_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "visitas" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "visitas" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_visitas_fk";
  
  DROP INDEX "payload_locked_documents_rels_visitas_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "visitas_id";
  DROP TYPE "public"."enum_visitas_origem";`)
}
