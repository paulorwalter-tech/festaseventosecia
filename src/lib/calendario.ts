// Calendário de datas comemorativas e festas do ano (conferido em 24/12/2026).
// Páscoa 2027: 28/03; Carnaval = Páscoa − 47 dias; Dia das Mães = 2º domingo de maio; Dia dos Pais = 2º domingo de agosto.
export type Data = {
  data: string // AAAA-MM-DD
  fim?: string // último dia, quando dura mais de um
  nome: string
  dica: string
  ocasiao?: string // slug da ocasião no site
  sorteio?: boolean // combina com sorteio de amigo secreto
}

export const ANO = 2027

export const DATAS: Data[] = [
  { data: '2027-01-01', nome: 'Ano-Novo', dica: 'Almoço de Ano-Novo com a família e as simpatias da virada.', ocasiao: 'reveillon' },
  { data: '2027-02-06', fim: '2027-02-09', nome: 'Carnaval', dica: 'Blocos, fantasias e festa em casa. Quarta-feira de Cinzas em 10/02.', ocasiao: 'carnaval' },
  { data: '2027-03-26', nome: 'Sexta-feira Santa', dica: 'Almoço de peixe em família, feriado nacional.' },
  { data: '2027-03-28', nome: 'Páscoa', dica: 'Almoço de Páscoa, caça aos ovos e Amigo Chocolate.', ocasiao: 'pascoa', sorteio: true },
  { data: '2027-05-09', nome: 'Dia das Mães', dica: 'Almoço, café da manhã especial ou homenagem na escola.' },
  { data: '2027-06-12', nome: 'Dia dos Namorados', dica: 'Jantar a dois, surpresas e presentes.' },
  { data: '2027-06-13', nome: 'Santo Antônio', dica: 'Abre a temporada de festas juninas.', ocasiao: 'festa-junina' },
  { data: '2027-06-24', nome: 'São João', dica: 'Arraiá em casa, na escola ou na empresa, com Amigo Secreto junino.', ocasiao: 'festa-junina', sorteio: true },
  { data: '2027-06-29', nome: 'São Pedro', dica: 'Fecha o ciclo junino.', ocasiao: 'festa-junina' },
  { data: '2027-07-26', nome: 'Dia dos Avós', dica: 'Encontro de família e homenagem aos avós.' },
  { data: '2027-08-08', nome: 'Dia dos Pais', dica: 'Churrasco, almoço em família ou homenagem na escola.' },
  { data: '2027-10-12', nome: 'Dia das Crianças', dica: 'Festa, passeio ou brincadeiras em casa. Feriado de Nossa Senhora Aparecida.', ocasiao: 'festa-infantil' },
  { data: '2027-10-15', nome: 'Dia dos Professores', dica: 'Homenagens e lembrancinhas na escola.' },
  { data: '2027-10-31', nome: 'Halloween', dica: 'Festa à fantasia e doces para as crianças.', ocasiao: 'halloween' },
  { data: '2027-11-02', nome: 'Finados', dica: 'Visita aos túmulos, missas e homenagens a quem partiu.', ocasiao: 'cerimonia-de-memoria' },
  { data: '2027-12-01', fim: '2027-12-20', nome: 'Amigo Secreto e confraternizações', dica: 'Época de sortear o Amigo Secreto da família, da turma e da empresa.', ocasiao: 'amigo-secreto', sorteio: true },
  { data: '2027-12-24', nome: 'Véspera de Natal', dica: 'Ceia de Natal e troca de presentes.', ocasiao: 'natal' },
  { data: '2027-12-25', nome: 'Natal', dica: 'Almoço de Natal em família.', ocasiao: 'natal' },
  { data: '2027-12-31', nome: 'Réveillon', dica: 'Festa da virada em casa, na praia ou fora da cidade.', ocasiao: 'reveillon' },
]

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

const partes = (s: string) => s.split('-').map(Number) as [number, number, number]
export const mesDe = (s: string) => partes(s)[1] - 1
export const nomeMes = (m: number) => MESES[m]

export function rotulo(d: Data) {
  const [a, m, dia] = partes(d.data)
  const sem = SEMANA[new Date(Date.UTC(a, m - 1, dia)).getUTCDay()]
  if (!d.fim) return `${dia} de ${MESES[m - 1]}, ${sem}`
  const [, m2, dia2] = partes(d.fim)
  return m2 === m ? `${dia} a ${dia2} de ${MESES[m - 1]}` : `${dia} de ${MESES[m - 1]} a ${dia2} de ${MESES[m2 - 1]}`
}

// "Hoje" no horário de Brasília, como AAAA-MM-DD.
export const hojeBrasil = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })

export const proximas = (n: number, hoje = hojeBrasil()) => DATAS.filter((d) => (d.fim || d.data) >= hoje).slice(0, n)
