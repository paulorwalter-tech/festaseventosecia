// Converte um texto simples em richText do Payload (lexical).
// Linhas "### " viram subtítulo, "- " viram lista; **negrito** e _itálico_ dentro do texto.
type No = Record<string, unknown>

const textos = (linha: string): No[] =>
  linha
    .split(/(\*\*[^*]+\*\*|_[^_]+_)/)
    .filter(Boolean)
    .map((t) => {
      const negrito = t.startsWith('**') && t.endsWith('**')
      const italico = !negrito && t.startsWith('_') && t.endsWith('_') && t.length > 2
      const texto = negrito ? t.slice(2, -2) : italico ? t.slice(1, -1) : t
      return { type: 'text', text: texto, format: negrito ? 1 : italico ? 2 : 0, detail: 0, mode: 'normal', style: '', version: 1 }
    })

const bloco = (type: string, children: No[], extra: No = {}): No => ({
  type, children, direction: 'ltr', format: '', indent: 0, version: 1, ...extra,
})

export const paraLexical = (fonte: string) => {
  const children: No[] = []
  let lista: No[] | null = null
  for (const bruta of fonte.trim().split('\n')) {
    const linha = bruta.trim()
    if (linha.startsWith('- ')) {
      lista ??= []
      lista.push(bloco('listitem', textos(linha.slice(2)), { value: lista.length + 1 }))
      continue
    }
    if (lista) {
      children.push(bloco('list', lista, { listType: 'bullet', start: 1, tag: 'ul' }))
      lista = null
    }
    if (!linha) continue
    if (linha.startsWith('### ')) children.push(bloco('heading', textos(linha.slice(4)), { tag: 'h3' }))
    else children.push(bloco('paragraph', textos(linha), { textFormat: 0, textStyle: '' }))
  }
  if (lista) children.push(bloco('list', lista, { listType: 'bullet', start: 1, tag: 'ul' }))
  return { root: bloco('root', children) }
}
