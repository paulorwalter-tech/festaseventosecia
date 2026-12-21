import { getPayload } from 'payload'
import config from '@payload-config'

export const payload = () => getPayload({ config })

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://festaseventosecia.com.br').replace(/\/+$/, '')

export const FAMILIA_ROTULO: Record<string, string> = {
  comecos: 'Começos da vida',
  marcos: 'Marcos',
  celebracoes: 'Celebrações do ano',
  despedidas: 'Despedidas e homenagens',
}
export const FAMILIA_ORDEM = ['comecos', 'marcos', 'celebracoes', 'despedidas']
