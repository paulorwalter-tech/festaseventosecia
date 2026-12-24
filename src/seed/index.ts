// Dados de base (cidades, ocasiões e os 4 primeiros guias aprovados). Roda quantas vezes quiser: só cria o que falta.
// Uso: npm run seed. Em produção, a migração 20261224_120000_dados_base faz o mesmo sozinha.
import { getPayload } from 'payload'
import config from '@payload-config'
import { semear } from './base'

const payload = await getPayload({ config })
await semear(payload)
process.exit(0)
