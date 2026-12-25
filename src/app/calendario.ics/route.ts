import { anosDaJanela, datasDaJanela } from '@/lib/calendario'
import { SITE_URL } from '@/lib/payload'

// Arquivo de agenda (iCalendar) com as datas do ano: a pessoa importa no Google Agenda, no celular ou no Outlook.
// Nenhum dado pessoal: é o mesmo arquivo para todo mundo. Traz os três anos da janela (src/lib/calendario.ts).
export const revalidate = 86400

const sem = (s: string) => s.replaceAll('-', '')
const diaSeguinte = (s: string) => {
  const d = new Date(`${s}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}
const esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function GET() {
  const host = new URL(SITE_URL).host
  const anos = anosDaJanela()
  const carimbo = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Festas Eventos e Cia//Calendario//PT-BR',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:Festas e datas ${anos[0]}-${anos[2]}`,
    ...datasDaJanela().flatMap((d) => [
      'BEGIN:VEVENT',
      `UID:${d.data}-${d.nome.normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase()}@${host}`,
      `DTSTAMP:${carimbo}`,
      `DTSTART;VALUE=DATE:${sem(d.data)}`,
      `DTEND;VALUE=DATE:${sem(diaSeguinte(d.fim || d.data))}`,
      `SUMMARY:${esc(d.nome)}`,
      `DESCRIPTION:${esc(`${d.dica} ${SITE_URL}${d.ocasiao ? `/ocasioes/${d.ocasiao}` : '/calendario'}`)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ]
  return new Response(linhas.join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="festas-e-datas.ics"`,
    },
  })
}
