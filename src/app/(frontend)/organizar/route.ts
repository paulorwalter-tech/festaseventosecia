import { redirect } from 'next/navigation'

// Destino do formulário da página inicial (funciona sem JavaScript): leva à página da ocasião escolhida.
export function GET(req: Request) {
  const q = new URL(req.url).searchParams
  const limpo = (v: string | null) => (v && /^[a-z0-9-]{1,80}$/.test(v) ? v : '')
  const ocasiao = limpo(q.get('ocasiao'))
  const cidade = limpo(q.get('cidade'))
  redirect(ocasiao ? `/ocasioes/${ocasiao}${cidade ? `?cidade=${cidade}` : ''}` : '/#ocasioes')
}
