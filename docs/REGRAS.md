# Regras da casa — HUB Festas

Herdadas do HUB RBM (20/12/2026) e adaptadas. Regra nova ou mudada entra aqui, com data.

## Dados e LGPD
- LGPD em primeiro lugar: coletar só o necessário; consentimento nunca pré-marcado; cada consentimento vai ao
  histórico; exportar e excluir meus dados cobrem toda coleção ligada ao cadastro.
- Contatos de terceiros (participantes de sorteio, convidados) recebem só a mensagem do sorteio ou do convite.
  Newsletter e avisos só para quem consentir por conta própria.
- Álbuns privados por padrão; fotos de crianças nunca públicas sem ação explícita do dono do álbum.
- Estatísticas sem cookies e sem IP; robôs e "Do Not Track" ignorados.
- Nada de CPF, senhas ou segredos na conversa ou no repositório.

- A contagem de visitas (`src/lib/visitas.ts`) guarda só somas por dia, página e origem. Os botões das redes são links
  comuns: nada de pixel ou código da Meta e do Pinterest no site (24/12/2026).

## Redes sociais (proposta aprovada pelo Paulo em 24/12/2026)
- Proposta: https://claude.ai/artifact/WRYM7Axwrs8pCwXideC9Lo. Nada é publicado nas redes sem o ok do Paulo.
- Todo link usado numa rede leva `?de=instagram`, `?de=facebook` ou `?de=pinterest`, e aponta para a página do
  assunto. No perfil do Instagram: `festaseventosecia.com.br/links?de=instagram`.
- As artes de `/arte` só usam texto público do site: nunca nomes de participantes de um sorteio.
- Guias de luto e homenagens ficam fora de `/links`, do feed do Pinterest e das campanhas.

## Área de luto e homenagens
- Sem anúncios programáticos e sem chamadas promocionais. Só fornecedores pertinentes, em tom sóbrio.

## Marca e visual (aprovados pelo Paulo em 24/12/2026)
- Nome: "Festas, Eventos e Cia", sem "HUB" na frente. Símbolo: um F de três bandeirinhas. Arquivos em `public/marca`,
  componente `src/components/Marca.tsx`.
- Desenho de referência: https://claude.ai/artifact/JQv6CbL2FNeaZbtFh2enxo. Cores e letras (Gabarito e Figtree) ficam em
  `src/app/(frontend)/globals.css`.
- Área de luto e homenagens: marca em cinza, sem as cores de festa (classe `homenagem` na página).

## Texto e apresentação
- Português do Brasil, linguagem simples, vírgula decimal.
- Todo link externo abre em nova aba (target="_blank" rel="noopener noreferrer"); links de afiliado levam
  rel="sponsored" e a página avisa que contém links de parceiros.
- Números em conteúdo só de fonte pública citada; nada inventado.
- Conteúdo escrito pelo Claude passa por revisão do Paulo antes de publicar.
- Todo convite, sorteio, checklist e álbum termina com o ShareBox (compartilhar + convidar).
