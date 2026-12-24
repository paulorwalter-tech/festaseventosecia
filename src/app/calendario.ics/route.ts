import { ANO, DATAS } from '@/lib/calendario'
import { SITE_URL } from '@/lib/payload'

// Arquivo de agenda (iCalendar) com as datas do ano: a pessoa importa no Google Agenda, no celular ou no Outlook.
// Nenhum dado pessoal: é o mesmo arquivo para todo mundo.
export const dynamic = 'force-static'

const sem = (s: string) => s.replaceAll('-', '')
const diaSeguinte = (s: string) => {
  const d = new Date(`${s}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}
const esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function GET() {
  const host = new URL(SITE_URL).host
  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Festas Eventos e Cia//Calendario//PT-BR',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:Festas e datas ${ANO}`,
    ...DATAS.flatMap((d) => [
      'BEGIN:VEVENT',
      `UID:${d.data}-${sem(d.nome.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}@${host}`,
      `DTSTAMP:${ANO - 1}1224T120000Z`,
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
      'Content-Disposition': `attachment; filename="festas-e-datas-${ANO}.ics"`,
    },
  })
}
