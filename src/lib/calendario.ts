// Calendário de festas e datas comemorativas, calculado para qualquer ano.
// Janela (Paulo, 25/12/2026): "sempre três anos à frente". Mostra o ano corrente e os dois seguintes;
// a partir de dezembro, já passa para os três próximos (em dez/2026: 2027, 2028 e 2029).
// Regras: Páscoa pelo cômputo gregoriano; Carnaval (terça) = Páscoa − 47 dias; Sexta-feira Santa = Páscoa − 2;
// Dia das Mães = 2º domingo de maio; Dia dos Pais = 2º domingo de agosto; o resto tem data fixa.
export type Data = {
  data: string // AAAA-MM-DD
  fim?: string // último dia, quando dura mais de um
  nome: string
  dica: string
  ocasiao?: string // slug da ocasião no site
  sorteio?: boolean // combina com sorteio de amigo secreto
}

const iso = (d: Date) => d.toISOString().slice(0, 10)
const dia = (a: number, m: number, d: number) => new Date(Date.UTC(a, m - 1, d))
const mais = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000)

export function pascoa(a: number) {
  const g = a % 19, c = Math.floor(a / 100), h = (c - Math.floor(c / 4) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30
  const i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11))
  const j = (a + Math.floor(a / 4) + i + 2 - c + Math.floor(c / 4)) % 7
  const l = i - j
  const m = 3 + Math.floor((l + 40) / 44)
  return dia(a, m, l + 28 - 31 * Math.floor(m / 4))
}

// n-ésimo domingo do mês
const domingo = (a: number, m: number, n: number) => {
  const primeiro = dia(a, m, 1)
  return mais(primeiro, ((7 - primeiro.getUTCDay()) % 7) + 7 * (n - 1))
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const ddmm = (d: Date) => `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`

export function datasDoAno(a: number): Data[] {
  const p = pascoa(a)
  const carnaval = mais(p, -47)
  const d = (m: number, x: number) => iso(dia(a, m, x))
  return [
    { data: d(1, 1), nome: 'Ano-Novo', dica: 'Almoço de Ano-Novo com a família e as simpatias da virada.', ocasiao: 'reveillon' },
    { data: iso(mais(carnaval, -3)), fim: iso(carnaval), nome: 'Carnaval', dica: `Blocos, fantasias e festa em casa. Quarta-feira de Cinzas em ${ddmm(mais(carnaval, 1))}.`, ocasiao: 'carnaval' },
    { data: iso(mais(p, -2)), nome: 'Sexta-feira Santa', dica: 'Almoço de peixe em família, feriado nacional.' },
    { data: iso(p), nome: 'Páscoa', dica: 'Almoço de Páscoa, caça aos ovos e Amigo Chocolate.', ocasiao: 'pascoa', sorteio: true },
    { data: iso(domingo(a, 5, 2)), nome: 'Dia das Mães', dica: 'Almoço, café da manhã especial ou homenagem na escola.', ocasiao: 'dia-das-maes' },
    { data: d(6, 12), nome: 'Dia dos Namorados', dica: 'Jantar a dois, surpresas e presentes.' },
    { data: d(6, 13), nome: 'Santo Antônio', dica: 'Abre a temporada de festas juninas.', ocasiao: 'festa-junina' },
    { data: d(6, 24), nome: 'São João', dica: 'Arraiá em casa, na escola ou na empresa, com Amigo Secreto junino.', ocasiao: 'festa-junina', sorteio: true },
    { data: d(6, 29), nome: 'São Pedro', dica: 'Fecha o ciclo junino.', ocasiao: 'festa-junina' },
    { data: d(7, 26), nome: 'Dia dos Avós', dica: 'Encontro de família e homenagem aos avós.' },
    { data: iso(domingo(a, 8, 2)), nome: 'Dia dos Pais', dica: 'Churrasco, almoço em família ou homenagem na escola.' },
    { data: d(10, 12), nome: 'Dia das Crianças', dica: 'Festa, passeio ou brincadeiras em casa. Feriado de Nossa Senhora Aparecida.', ocasiao: 'festa-infantil' },
    { data: d(10, 15), nome: 'Dia dos Professores', dica: 'Homenagens e lembrancinhas na escola.' },
    { data: d(10, 31), nome: 'Halloween', dica: 'Festa à fantasia e doces para as crianças.', ocasiao: 'halloween' },
    { data: d(11, 2), nome: 'Finados', dica: 'Visita aos túmulos, missas e homenagens a quem partiu.', ocasiao: 'cerimonia-de-memoria' },
    { data: d(12, 1), fim: d(12, 20), nome: 'Amigo Secreto e confraternizações', dica: 'Época de sortear o Amigo Secreto da família, da turma e da empresa.', ocasiao: 'amigo-secreto', sorteio: true },
    { data: d(12, 24), nome: 'Véspera de Natal', dica: 'Ceia de Natal e troca de presentes.', ocasiao: 'natal' },
    { data: d(12, 25), nome: 'Natal', dica: 'Almoço de Natal em família.', ocasiao: 'natal' },
    { data: d(12, 31), nome: 'Réveillon', dica: 'Festa da virada em casa, na praia ou fora da cidade.', ocasiao: 'reveillon' },
  ]
}

// "Hoje" no horário de Brasília, como AAAA-MM-DD.
export const hojeBrasil = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })

export function anosDaJanela(hoje = hojeBrasil()) {
  const [a, m] = hoje.split('-').map(Number)
  const inicio = m === 12 ? a + 1 : a
  return [inicio, inicio + 1, inicio + 2]
}

export const datasDaJanela = (hoje = hojeBrasil()) => anosDaJanela(hoje).flatMap(datasDoAno)

export const proximas = (n: number, hoje = hojeBrasil()) => datasDaJanela(hoje).filter((d) => (d.fim || d.data) >= hoje).slice(0, n)

const partes = (s: string) => s.split('-').map(Number) as [number, number, number]
export const anoDe = (s: string) => partes(s)[0]
export const mesDe = (s: string) => partes(s)[1] - 1
export const nomeMes = (m: number) => MESES[m]

export function rotulo(d: Data) {
  const [a, m, x] = partes(d.data)
  const sem = SEMANA[dia(a, m, x).getUTCDay()]
  if (!d.fim) return `${x} de ${MESES[m - 1]}, ${sem}`
  const [, m2, x2] = partes(d.fim)
  return m2 === m ? `${x} a ${x2} de ${MESES[m - 1]}` : `${x} de ${MESES[m - 1]} a ${x2} de ${MESES[m2 - 1]}`
}
