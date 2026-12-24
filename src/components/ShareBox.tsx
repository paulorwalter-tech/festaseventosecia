import { BotaoCompartilhar } from '@/components/BotaoCompartilhar'
import { SITE_URL } from '@/lib/payload'

type Props = {
  titulo: string
  caminho: string
  /** Trecho do meio de /arte/<tipo>/<slug>/<formato>. Nunca uma arte com dados de um grupo. */
  arte: string
  sobrio?: boolean
}

// Compartilhar + convidar (regra da casa: todo guia, sorteio, checklist e álbum termina com ele).
// "sobrio": área de luto e homenagens, sem falar em festa e só com o WhatsApp.
// ?de=<rede> diz de onde veio a visita (src/lib/visitas.ts). Os botões são links comuns: nenhum código das redes.
export function ShareBox({ titulo, caminho, arte, sobrio = false }: Props) {
  const com = (rede: string) => `${SITE_URL}${caminho}?de=${rede}`
  const q = encodeURIComponent
  return (
    <aside className="sharebox">
      <p>
        {sobrio
          ? 'Este roteiro pode ajudar mais alguém? Envie para a pessoa.'
          : 'Vai ajudar alguém que está organizando uma festa? Mande para a pessoa.'}
      </p>
      <div className="sharebox-botoes">
        <a
          className="botao"
          href={`https://wa.me/?text=${q(`${titulo} ${com('whatsapp')}`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enviar pelo WhatsApp
        </a>
        {sobrio ? null : (
          <>
            <BotaoCompartilhar titulo={titulo} url={com('compartilhar')} arte={`/arte/${arte}/story`} />
            <a
              className="botao secundario"
              href={`https://www.pinterest.com/pin/create/button/?url=${q(com('pinterest'))}&media=${q(`${SITE_URL}/arte/${arte}/pin`)}&description=${q(titulo)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Salvar no Pinterest
            </a>
            <a
              className="botao secundario"
              href={`https://www.facebook.com/sharer/sharer.php?u=${q(com('facebook'))}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Postar no Facebook
            </a>
          </>
        )}
      </div>
    </aside>
  )
}
