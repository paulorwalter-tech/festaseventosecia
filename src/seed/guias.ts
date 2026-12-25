// Os 4 primeiros guias (documento "Primeiros guias", 20/12/2026), aprovados pelo Paulo em 24/12/2026, e o lote 2, aprovado em 25/12/2026.
// Entram publicados. Guias novos entram como rascunho até a aprovação dele (docs/REGRAS.md).
export type GuiaBase = {
  titulo: string
  slug: string
  ocasiao: string
  resumo: string
  conteudo: string
  checklist: string[]
  publicadoEm?: string // AAAA-MM-DD da aprovação do Paulo
}

export const guias: GuiaBase[] = [
  {
    titulo: 'Como organizar um Amigo Chocolate na Páscoa',
    slug: 'como-organizar-amigo-chocolate-pascoa',
    ocasiao: 'pascoa',
    resumo:
      'O Amigo Chocolate é o amigo secreto da Páscoa: cada pessoa tira um nome e presenteia com chocolate. Veja como combinar as regras, fazer o sorteio e evitar os problemas mais comuns.',
    conteudo: `
Na Páscoa de 2027, em 28 de março, o Amigo Chocolate volta às famílias, turmas de escola e empresas. Funciona como o amigo secreto de fim de ano, com uma diferença simples: o presente é chocolate.
### Combine as regras antes do sorteio
- **Valor:** defina um valor mínimo e máximo. Faixas curtas evitam desconforto, por exemplo de R$ 30 a R$ 50.
- **Formato:** um único presente na data, ou a versão “semanal”, com um bombom por semana e o ovo no dia da revelação.
- **Restrições:** pergunte quem tem alergia, intolerância à lactose, diabetes ou prefere chocolate amargo. Anote isso junto do nome.
- **Data e local da revelação:** marque antes, para ninguém comprar em cima da hora.
### Faça o sorteio sem papelzinho
O sorteio online evita que alguém tire o próprio nome e permite incluir quem está longe. Cada participante recebe o resultado em particular e pode deixar uma lista de desejos para quem o tirou.
### Ideias de presente por faixa de valor
- **Até R$ 30:** barra de chocolate artesanal, caixa de bombons pequena, pirulitos de chocolate.
- **De R$ 30 a R$ 60:** ovo de Páscoa médio, kit de trufas, caneca com bombons.
- **Acima de R$ 60:** ovo trufado ou recheado, chocolate de origem, cesta de Páscoa.
### Na empresa
No trabalho, valor baixo e regras claras funcionam melhor. Faça a revelação num café da manhã ou no fim do expediente, e deixe a participação opcional.
`,
    checklist: [
      'Lista de participantes com contato',
      'Valor mínimo e máximo combinados',
      'Restrições alimentares anotadas',
      'Data e local da revelação marcados',
      'Sorteio feito e resultado enviado a cada um',
      'Lista de desejos preenchida',
      'Presente comprado uma semana antes',
    ],
  },
  {
    titulo: 'Missa de sétimo dia: como organizar e avisar',
    slug: 'missa-de-setimo-dia-como-organizar-e-avisar',
    ocasiao: 'missa-de-setimo-dia',
    resumo:
      'Um roteiro calmo e prático para marcar a missa de sétimo dia, avisar família e amigos e receber quem vier. Vale também para cultos e cerimônias de outras religiões.',
    conteudo: `
A missa de sétimo dia é celebrada cerca de uma semana após o falecimento. Ela reúne a família e os amigos para rezar por quem partiu e dar apoio aos mais próximos. Organizá-la é simples, e este roteiro ajuda a não esquecer nada num momento difícil.
### 1. Marque com a igreja
- Procure a secretaria da paróquia o quanto antes, por telefone ou pessoalmente.
- Informe o nome completo de quem faleceu e a data desejada. Muitas paróquias incluem a intenção numa missa já prevista na agenda.
- Pergunte se há oferta ou contribuição e se a família pode fazer uma leitura ou uma breve homenagem.
### 2. Avise as pessoas
- Uma mensagem curta basta: nome, dia, horário e endereço da igreja.
- Envie pelo WhatsApp aos grupos da família, do trabalho e dos amigos. Peça a alguém próximo para repassar.
- Se quiser, publique também nas redes sociais ou num jornal local.
Exemplo de mensagem: _“A família de [nome] convida para a missa de sétimo dia, no [dia], às [hora], na [igreja, endereço]. Agradecemos a presença e as orações.”_
### 3. No dia
- Chegue um pouco antes para receber as pessoas na porta.
- Se for oferecer lembrança, um santinho com foto e uma oração é o mais comum.
- Não é preciso oferecer comida. Se a família quiser, um café simples em casa depois é suficiente.
### Outras religiões
Nas igrejas evangélicas, é comum um culto em memória, combinado com o pastor. Na tradição judaica, há a shivá, os sete dias de luto em casa. O importante é seguir o que fazia sentido para quem partiu e para a família.
`,
    checklist: [
      'Data e horário confirmados com a paróquia',
      'Nome completo informado para a intenção',
      'Mensagem enviada à família e aos amigos',
      'Pessoa responsável por repassar o aviso',
      'Santinhos ou lembrança (opcional)',
      'Quem vai receber as pessoas na porta',
    ],
  },
  {
    titulo: 'Festa infantil em casa: checklist completo',
    slug: 'festa-infantil-em-casa-checklist',
    ocasiao: 'festa-infantil',
    resumo:
      'Tudo o que você precisa para fazer uma festa infantil em casa, do tema à lembrancinha, com um cronograma de 30 dias e um checklist para imprimir.',
    conteudo: `
Festa em casa pode ser tão especial quanto a de salão, e costuma sair mais barata. O segredo é planejar com antecedência e dividir as tarefas.
### 30 dias antes
- Escolha o tema com a criança. Personagens do momento, bichos, profissões e cores são os mais fáceis de decorar.
- Defina a lista de convidados. Para festa em casa, conte com o espaço: crianças precisam de lugar para brincar.
- Decida o horário. Festas de 3 a 4 horas, à tarde, funcionam bem para crianças pequenas.
### 15 dias antes
- Envie os convites e peça confirmação de presença, com restrições alimentares.
- Encomende o bolo e os doces, ou combine quem vai fazer.
- Contrate ou combine a animação: recreador, pula-pula, pintura de rosto ou brincadeiras organizadas pela família.
### Na semana
- Compre a decoração, os descartáveis e as lembrancinhas.
- Planeje o cardápio: salgados, mini-sanduíches, frutas e sucos. Conte cerca de 10 a 15 salgados por criança e 15 a 20 por adulto.
- Separe um canto seguro para os pequenos e tire do alcance o que pode quebrar.
### No dia
- Monte a mesa do bolo pela manhã, longe do sol.
- Deixe alguém responsável pelas fotos.
- Cante o parabéns no meio da festa, antes de as crianças ficarem cansadas.
`,
    checklist: [
      'Tema escolhido',
      'Lista de convidados e convites enviados',
      'Confirmações e restrições alimentares',
      'Bolo e doces encomendados',
      'Salgados e bebidas',
      'Decoração e descartáveis',
      'Animação ou brincadeiras',
      'Lembrancinhas',
      'Responsável pelas fotos',
      'Espaço seguro para as crianças',
    ],
  },
  {
    titulo: 'Chá revelação: ideias seguras e checklist',
    slug: 'cha-revelacao-ideias-seguras-checklist',
    ocasiao: 'cha-revelacao',
    resumo:
      'Ideias criativas e seguras para revelar o sexo do bebê, com o passo a passo de quem guarda o segredo e um checklist da festa.',
    conteudo: `
O chá revelação é o momento em que a família descobre junto se vem um menino ou uma menina. Dá para fazer algo emocionante sem riscos, em casa ou num salão pequeno.
### Quem guarda o segredo
Peça ao laboratório o resultado em envelope lacrado e entregue a uma pessoa de confiança, que prepara a surpresa. Assim os pais descobrem na hora, junto com todos.
### Ideias de revelação
- **Bolo com recheio colorido:** por fora neutro, por dentro rosa ou azul.
- **Caixa com balões:** ao abrir, sobem balões da cor do resultado.
- **Balão gigante com confete:** estoura-se com um alfinete e caem confetes coloridos.
- **Camiseta ou body revelado:** os pais abrem um embrulho com a roupinha.
- **Votação dos convidados:** cada um escolhe um lado na chegada, e a revelação fecha a brincadeira.
### Segurança em primeiro lugar
Evite fogos, sinalizadores, fumaça colorida em lugares fechados ou perto de vegetação seca, e qualquer coisa que exploda. Já houve acidentes graves e incêndios em revelações com esses artefatos. As ideias acima são tão bonitas quanto e não oferecem risco.
`,
    checklist: [
      'Envelope lacrado entregue à pessoa de confiança',
      'Forma de revelação escolhida e comprada',
      'Convites enviados',
      'Decoração neutra (ou dividida entre as duas cores)',
      'Comidas e bebidas',
      'Brincadeira de palpites para os convidados',
      'Responsável por filmar o momento',
    ],
  },
  // Lote 2, aprovado pelo Paulo em 25/12/2026 (documento "Próximos guias").
  {
    titulo: 'Carnaval em casa: como fazer uma festa animada e segura',
    slug: 'carnaval-em-casa-festa-animada-e-segura',
    ocasiao: 'carnaval',
    resumo:
      'Ideias de decoração, fantasias, cardápio e playlist para curtir o Carnaval em casa, com um checklist simples. Em 2027, o Carnaval vai de 6 a 9 de fevereiro.',
    conteudo: `
Nem todo mundo quer enfrentar o bloco na rua. Uma festa de Carnaval em casa reúne amigos e família com conforto, e dá para fazer gastando pouco.
### Decoração
- Serpentina, confete e máscaras penduradas na parede já criam o clima.
- Escolha duas ou três cores e repita nos balões, guardanapos e copos.
- Monte um cantinho de fotos com plumas, óculos e chapéus para os convidados.
### Fantasias
- Proponha um tema simples, como "anos 80", "super-heróis" ou "cores", para ninguém ficar de fora.
- Deixe uma caixa de acessórios na entrada para quem chegar sem fantasia.
- Faça um concurso no fim da festa, com votação dos convidados.
### Cardápio e bebidas
- Petiscos que se comem com a mão: espetinhos, pastéis, mini-sanduíches e frutas.
- Muita água e sucos, porque calor e festa pedem hidratação.
- Ofereça opções sem álcool e combine antes quem vai dirigir.
### Música
- Marchinhas, axé, frevo e samba-enredo dão o tom. Monte a playlist com antecedência.
- Combine com os vizinhos o horário e o volume, e respeite a lei do silêncio da sua cidade.
`,
    publicadoEm: '2026-12-25',
    checklist: [
      'Lista de convidados e horário combinados',
      'Tema de fantasia definido',
      'Decoração e cantinho de fotos',
      'Petiscos, água e bebidas sem álcool',
      'Playlist pronta',
      'Vizinhos avisados',
      'Quem dirige combinado',
    ],
  },
  {
    titulo: 'Amigo Secreto: regras, sorteio e ideias de presente',
    slug: 'amigo-secreto-regras-sorteio-ideias-de-presente',
    ocasiao: 'amigo-secreto',
    resumo:
      'Tudo para organizar o Amigo Secreto (ou Amigo Oculto) da família, da turma ou da empresa: como combinar as regras, fazer o sorteio online e escolher o presente.',
    conteudo: `
O Amigo Secreto é a brincadeira de fim de ano mais popular do Brasil. Cada pessoa tira um nome em segredo, compra um presente e, no dia da revelação, descreve seu amigo antes de entregar.
### Combine as regras
- **Valor:** o grupo define o valor mínimo e o máximo.
- **Data e local da revelação:** marque com antecedência.
- **Lista de desejos:** peça que cada um diga três ideias de presente dentro da faixa de valor.
- **Quem não pode tirar quem:** casais e irmãos costumam preferir não se tirar.
### Faça o sorteio online
O sorteio online evita que alguém tire o próprio nome e inclui quem está longe. Cada pessoa recebe o resultado em um link só dela, pelo WhatsApp, e pode deixar a lista de desejos.
### Variações
- **Amigo da onça:** presentes engraçados, dentro de um valor baixo.
- **Amigo chocolate:** na Páscoa, o presente é chocolate.
- **Amigo oculto semanal:** pequenos mimos por algumas semanas e o presente principal na revelação.
### Na empresa
Valor baixo, participação opcional e revelação no horário de trabalho funcionam melhor. Evite presentes de cunho pessoal demais.
`,
    publicadoEm: '2026-12-25',
    checklist: [
      'Participantes confirmados',
      'Valor mínimo e máximo combinados',
      'Data e local da revelação',
      'Restrições de quem não pode tirar quem',
      'Sorteio feito e links enviados',
      'Listas de desejos preenchidas',
    ],
  },
  {
    titulo: 'Dia das Mães: almoço em família sem estresse',
    slug: 'dia-das-maes-almoco-em-familia',
    ocasiao: 'dia-das-maes',
    resumo:
      'Como organizar o almoço do Dia das Mães em casa ou num restaurante, dividir as tarefas e preparar uma homenagem simples. Em 2027, a data cai em 9 de maio.',
    conteudo: `
O Dia das Mães é comemorado no segundo domingo de maio e costuma reunir a família inteira. Planejar com alguns dias de antecedência garante que a homenageada aproveite, em vez de trabalhar.
### Em casa ou no restaurante?
- **Restaurante:** reserve com pelo menos duas semanas de antecedência, porque é um dos dias mais movimentados do ano.
- **Em casa:** divida o cardápio entre os filhos e parentes, cada um leva um prato.
### Cardápio
- Pense no prato preferido da mãe ou da avó e monte o resto em volta dele.
- Deixe uma sobremesa especial, que pode ser encomendada.
### Homenagem
- Um cartão escrito à mão, um álbum de fotos ou um vídeo com recados da família emocionam mais que um presente caro.
- Lembre também de quem é como mãe: avós, madrinhas, tias e quem cuida.
`,
    publicadoEm: '2026-12-25',
    checklist: [
      'Local definido (casa ou restaurante)',
      'Reserva feita ou pratos divididos',
      'Sobremesa encomendada',
      'Homenagem preparada',
      'Presente comprado',
    ],
  },
  {
    titulo: 'Festa junina em casa: arraiá completo',
    slug: 'festa-junina-em-casa-arraia-completo',
    ocasiao: 'festa-junina',
    resumo:
      'Decoração, comidas típicas, brincadeiras e o passo a passo para fazer um arraiá em casa, no condomínio ou na escola. Em 2027: Santo Antônio 13/06, São João 24/06, São Pedro 29/06.',
    conteudo: `
A festa junina é uma das tradições mais queridas do Brasil, e cabe no quintal, no salão do prédio ou na garagem.
### Decoração
- Bandeirinhas coloridas, balões de papel e chita nas mesas.
- Uma fogueira cenográfica de papel crepom ou luzes de LED, mais segura que a de verdade.
### Comidas típicas
- Pipoca, milho cozido, pamonha, curau, canjica, pé de moleque, paçoca e bolo de milho.
- Quentão e vinho quente para os adultos, e chocolate quente ou suco para as crianças.
- Peça que cada convidado leve uma comida típica.
### Brincadeiras
- Pescaria, boca do palhaço, argolas e correio elegante.
- Quadrilha com um puxador animado, que pode ser alguém da família.
- Amigo Secreto junino, com presentes pequenos.
### Segurança
Evite fogueira de verdade em áreas pequenas, fogos e balões que sobem: soltar balão é proibido por lei e causa incêndios.
`,
    publicadoEm: '2026-12-25',
    checklist: [
      'Data, local e convidados',
      'Bandeirinhas e decoração',
      'Comidas típicas divididas',
      'Bebidas para adultos e crianças',
      'Brincadeiras e prendas',
      'Música para a quadrilha',
    ],
  },
]
