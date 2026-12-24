import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Política de privacidade' }

// Versão de lançamento (dez/2026). Ao entrar cadastro, sorteio, Minhas Datas ou anúncios, esta página
// é atualizada antes, com a data da mudança (docs/REGRAS.md).
export default function Privacidade() {
  return (
    <article className="artigo">
      <h1>Política de privacidade</h1>
      <p className="aviso">Atualizada em 24 de dezembro de 2026.</p>
      <p>
        O Festas, Eventos e Cia segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Coletamos só o
        necessário, para o fim informado, e você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados.
      </p>
      <h2>O que coletamos hoje</h2>
      <p>
        Nesta fase o site não pede cadastro. O provedor de hospedagem registra dados técnicos de acesso (como endereço IP
        e navegador) para segurança e funcionamento do site.
      </p>
      <h2>Contagem de visitas</h2>
      <p>
        Contamos quantas vezes cada página foi aberta por dia e de onde veio a visita (por exemplo, Instagram ou
        Google). É só uma soma: não usamos cookies, não gravamos o endereço IP e não identificamos ninguém. Se o seu
        navegador pede para não ser rastreado, a visita não é contada.
      </p>
      <h2>Cookies</h2>
      <p>
        Para manter o site gratuito, exibimos anúncios do Google AdSense, que usam cookies para medir e personalizar a
        publicidade. Esses cookies só são carregados se você clicar em &quot;Aceitar&quot; no aviso de cookies. Se
        recusar, o site funciona normalmente, sem esses cookies. Você pode mudar a escolha a qualquer momento em
        &quot;Preferências de cookies&quot;, no rodapé. A escolha fica guardada só no seu navegador.
      </p>
      <p>
        Nunca há anúncios no sorteio de Amigo Secreto, nesta página nem na área de despedidas e homenagens.
      </p>
      <h2>Links de parceiros</h2>
      <p>
        Alguns guias têm links de lojas e serviços parceiros. Ao clicar, você vai para o site do parceiro, que tem
        política de privacidade própria.
      </p>
      <h2>Sorteio de Amigo Secreto</h2>
      <p>
        O sorteio não pede cadastro, e-mail nem telefone. Guardamos só o que o organizador digita (nome do grupo,
        primeiros nomes, valor, data e combinados), as listas de desejos que cada participante escreve e o resultado
        do sorteio. Links, e-mails e números longos são retirados desses textos.
      </p>
      <p>
        Os links secretos não ficam guardados: são calculados na hora. O sorteio é apagado 90 dias depois da data da
        revelação (ou 90 dias depois de criado, quando não tem data), e o organizador pode apagar antes, na página
        dele. Para evitar abusos, contamos por pouco tempo quantos sorteios saem de um mesmo endereço, só na memória
        do servidor, sem gravar o endereço.
      </p>
      <h2>O que muda quando houver cadastro</h2>
      <p>
        Quando o site oferecer cadastro, lembretes de datas ou convites, esta política será
        atualizada antes, dizendo quais dados são pedidos e para quê. O consentimento nunca vem pré-marcado, e os
        contatos de convidados e participantes recebem só a mensagem do convite ou do sorteio.
      </p>
      <h2>Contato</h2>
      <p>
        Pedidos sobre seus dados: <a href="mailto:contato@festaseventosecia.com.br">contato@festaseventosecia.com.br</a>.
      </p>
    </article>
  )
}
