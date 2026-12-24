// Compartilhar + convidar (regra da casa: todo guia, sorteio, checklist e álbum termina com ele).
// "sobrio": área de luto e homenagens, sem falar em festa.
export function ShareBox({ titulo, url, sobrio = false }: { titulo: string; url: string; sobrio?: boolean }) {
  const texto = encodeURIComponent(`${titulo} ${url}`)
  return (
    <aside className="sharebox">
      <p>
        {sobrio
          ? 'Este roteiro pode ajudar mais alguém? Envie para a pessoa.'
          : 'Vai ajudar alguém que está organizando uma festa? Mande para a pessoa.'}
      </p>
      <a className="botao" href={`https://wa.me/?text=${texto}`} target="_blank" rel="noopener noreferrer">
        Enviar pelo WhatsApp
      </a>
    </aside>
  )
}
