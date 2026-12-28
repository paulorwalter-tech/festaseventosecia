// Datas locais das cidades, conferidas em 28/12/2026. Só o aniversário da cidade e os feriados estaduais
// certos; nada de "feriado" sem lei confirmada (ex.: o aniversário de Campinas não é feriado).
export type DataLocal = { mmdd: string; nome: string; dica: string }

const NOVE_DE_JULHO: DataLocal = {
  mmdd: '07-09',
  nome: 'Revolução Constitucionalista',
  dica: 'Feriado estadual em São Paulo: bom dia para festa ou encontro em família.',
}

export const DATAS_LOCAIS: Record<string, DataLocal[]> = {
  'sao-paulo': [
    { mmdd: '01-25', nome: 'Aniversário de São Paulo', dica: 'Feriado municipal, com programação pela cidade.' },
    NOVE_DE_JULHO,
  ],
  guarulhos: [NOVE_DE_JULHO, { mmdd: '12-08', nome: 'Aniversário de Guarulhos', dica: 'A cidade comemora a fundação com eventos.' }],
  campinas: [NOVE_DE_JULHO, { mmdd: '07-14', nome: 'Aniversário de Campinas', dica: 'A cidade comemora a fundação com eventos.' }],
}

// Próxima ocorrência de cada data local a partir de hoje (AAAA-MM-DD), em ordem.
export function proximasLocais(slug: string, hoje: string) {
  const ano = Number(hoje.slice(0, 4))
  return (DATAS_LOCAIS[slug] ?? [])
    .map((d) => {
      const data = `${ano}-${d.mmdd}` >= hoje ? `${ano}-${d.mmdd}` : `${ano + 1}-${d.mmdd}`
      return { ...d, data }
    })
    .sort((a, b) => a.data.localeCompare(b.data))
}
