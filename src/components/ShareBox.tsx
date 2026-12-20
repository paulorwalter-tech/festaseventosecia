// Compartilhar + convidar (regra da casa: todo guia, sorteio, checklist e álbum termina com ele).
export function ShareBox({ titulo, url }: { titulo: string; url: string }) {
  const texto = encodeURIComponent(`${titulo} ${url}`)
  return (
    <aside className="sharebox">
      <p>Vai ajudar alguém que está organizando uma festa? Mande para a pessoa.</p>
      <a className="botao" href={`https://wa.me/?text=${texto}`} target="_blank" rel="noopener noreferrer">
        Enviar pelo WhatsApp
      </a>
    </aside>
  )
}
