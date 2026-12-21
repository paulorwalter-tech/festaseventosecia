import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sorteios_tipo" AS ENUM('amigo-secreto', 'amigo-chocolate', 'junino', 'empresa');
  CREATE TABLE "sorteios_participantes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"desejos" varchar,
  	"viu" boolean DEFAULT false
  );
  
  CREATE TABLE "sorteios" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"tipo" "enum_sorteios_tipo" DEFAULT 'amigo-secreto' NOT NULL,
  	"valor_minimo" numeric,
  	"valor_maximo" numeric,
  	"data_revelacao" timestamp(3) with time zone,
  	"regras" varchar,
  	"pares" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "sorteios_id" integer;
  ALTER TABLE "sorteios_participantes" ADD CONSTRAINT "sorteios_participantes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sorteios"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sorteios_participantes_order_idx" ON "sorteios_participantes" USING btree ("_order");
  CREATE INDEX "sorteios_participantes_parent_id_idx" ON "sorteios_participantes" USING btree ("_parent_id");
  CREATE INDEX "sorteios_updated_at_idx" ON "sorteios" USING btree ("updated_at");
  CREATE INDEX "sorteios_created_at_idx" ON "sorteios" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sorteios_fk" FOREIGN KEY ("sorteios_id") REFERENCES "public"."sorteios"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_sorteios_id_idx" ON "payload_locked_documents_rels" USING btree ("sorteios_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sorteios_participantes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sorteios" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sorteios_participantes" CASCADE;
  DROP TABLE "sorteios" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_sorteios_fk";
  
  DROP INDEX "payload_locked_documents_rels_sorteios_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "sorteios_id";
  DROP TYPE "public"."enum_sorteios_tipo";`)
}
