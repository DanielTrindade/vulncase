---
name: VulnCase
description: Livro de registro de achados de segurança, organizado como uma fila de triagem.
colors:
  background: "#fafaf7"
  foreground: "#1c1f22"
  card: "#ffffff"
  popover: "#ffffff"
  primary: "#2f5d57"
  primary-foreground: "#ffffff"
  secondary: "#ebe9e2"
  muted: "#f0efe9"
  muted-foreground: "#5c6164"
  accent: "#e7efec"
  accent-foreground: "#1f3f3b"
  destructive: "#b3261e"
  border: "#dedcd3"
  input: "#cbc8bd"
  ring: "#2f5d57"
  cabecalho: "#2f5d57"
  cabecalho-foreground: "#ffffff"
  cabecalho-suave: "#c9ddd8"
  sev-critica: "#c62337"
  sev-critica-texto: "#ffffff"
  sev-alta: "#ef7036"
  sev-alta-texto: "#1c1f22"
  sev-media: "#f2c230"
  sev-media-texto: "#1c1f22"
  sev-baixa: "#2e7d47"
  sev-baixa-texto: "#ffffff"
  sev-informativa: "#2a73a0"
  sev-informativa-texto: "#ffffff"
  etiqueta-papel: "#f1efe6"
  etiqueta-fio: "#b9b4a3"
  etiqueta-rotulo: "#62655f"
  etiqueta-cordao: "#8a8e8a"
  etiqueta-ilhos: "#c9c5b6"
typography:
  headline:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum' 1"
  body-sm:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  meta:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.06em"
  code:
    fontFamily: "'JetBrains Mono Variable', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
  landing-display:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  landing-headline:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  landing-title:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.25
  landing-lead:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  etiqueta-codigo:
    fontFamily: "'JetBrains Mono Variable', ui-monospace, monospace"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  etiqueta-titulo:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1.375
  carimbo:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0.06em"
rounded:
  sm: "calc(0.5rem - 4px)"
  md: "calc(0.5rem - 2px)"
  lg: "0.5rem"
  xl: "calc(0.5rem + 4px)"
  full: "9999px"
  etiqueta: "10px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
  2xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
    height: "2.25rem"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
    height: "2.25rem"
  button-outline-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
  button-ghost-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
  input:
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "0.25rem 0.75rem"
    height: "2.25rem"
  cabecalho:
    backgroundColor: "{colors.cabecalho}"
    textColor: "{colors.cabecalho-foreground}"
    height: "3.5rem"
  nav-aba:
    textColor: "{colors.cabecalho-suave}"
    typography: "{typography.body}"
    padding: "0 0.75rem"
  nav-aba-ativa:
    textColor: "{colors.cabecalho-foreground}"
  painel:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.lg}"
    padding: "1.25rem"
  pulseira-critica:
    backgroundColor: "{colors.sev-critica}"
    textColor: "{colors.sev-critica-texto}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "22px"
    width: "88px"
    padding: "0 0.625rem"
  pulseira-alta:
    backgroundColor: "{colors.sev-alta}"
    textColor: "{colors.sev-alta-texto}"
  pulseira-media:
    backgroundColor: "{colors.sev-media}"
    textColor: "{colors.sev-media-texto}"
  pulseira-baixa:
    backgroundColor: "{colors.sev-baixa}"
    textColor: "{colors.sev-baixa-texto}"
  pulseira-informativa:
    backgroundColor: "{colors.sev-informativa}"
    textColor: "{colors.sev-informativa-texto}"
  pendencia:
    textColor: "{colors.destructive}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "2rem"
    padding: "0 0.75rem"
  etiqueta:
    backgroundColor: "{colors.etiqueta-papel}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.etiqueta}"
    padding: "1.5rem 1.5rem 1.5rem 68px"
    width: "640px"
  etiqueta-codigo:
    textColor: "{colors.foreground}"
    typography: "{typography.etiqueta-codigo}"
  etiqueta-rotulo:
    textColor: "{colors.etiqueta-rotulo}"
    typography: "{typography.body-sm}"
  carimbo:
    textColor: "{colors.primary}"
    typography: "{typography.carimbo}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
    width: "132px"
  formulario-entrada:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "2rem"
    width: "400px"
  button-entrar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "3rem"
---

# Design System: VulnCase

## Overview

**Creative North Star: "O Prontuário de Triagem"**

O VulnCase se organiza como a fila de um pronto-atendimento que usa o Protocolo de Manchester: a cor da severidade é lida primeiro, o tempo até o prazo depois, e todo o resto fica calmo. A superfície é papel morno com tinta quase preta; o único tom institucional é o verde-prontuário, que veste o cabeçalho, a seleção e a ação primária. A cor forte pertence às pulseiras de severidade, e só a elas.

A densidade é de ferramenta de trabalho diário: linhas de fila com 12 px de respiro vertical, colunas fixas para severidade, etapa e prazo, números tabulares em toda a interface. A estrutura vem de fios de 1 px e da diferença entre o fundo papel e as superfícies brancas, nunca de sombras. A tela recusa a grade de cartões de métricas e o "cartão branco com borda em tudo" do SaaS padrão: no painel, só a fila é uma folha branca; contagem por severidade, ciclo de correção e projetos (como leitos) são seções diretamente sobre o papel, separadas por um fio. Cada número leva a uma lista filtrada.

O detalhe de um achado se lê como uma folha de evolução clínica: pulseira grande no topo, faixa das etapas do ciclo com a próxima ação do papel ao lado, e a evolução datada em coluna à esquerda.

A superfície pública (a landing em `/` e a entrada em `/entrar`, que compartilham a mesma primeira tela) é o mesmo mundo no tema escuro, forçado pela classe `.tema-escuro` qualquer que seja a preferência do sistema. Ela prova o produto mostrando um registro, não descrevendo recursos: a etiqueta de evidência do `WEB-0001`, papel cru pendurado por um cordão sobre o fundo tinta, com a cadeia de custódia e o carimbo da etapa atual, ao lado do formulário de entrada completo. O verde aparece só na ação primária, nos links e no carimbo. Toda prova é dado fictício da carga de demonstração ou captura real do app.

**Key Characteristics:**
- Pulseira de triagem como assinatura: faixa sólida, caixa alta, cor de Manchester.
- Papel morno, tinta e um único verde institucional; a cor intensa é reservada à severidade.
- Status do ciclo expresso por tinta e forma (pontos de progresso, ícones), nunca por cor.
- Estrutura por fios de 1 px e por fundo; a fila é a única superfície elevada do painel; sombra só em camadas flutuantes e nos objetos da landing.
- Atkinson Hyperlegible Next em tudo; JetBrains Mono só em códigos, localizações e CWE.
- Tema escuro automático por `prefers-color-scheme`, com os mesmos papéis de cor; a superfície pública é sempre escura (`.tema-escuro`).
- Etiqueta de evidência como assinatura pública: papel cru, furo, cordão, fios tracejados, cadeia de custódia e carimbo.

## Colors


Uma paleta de papel e tinta, com um verde de prontuário como única voz institucional e as cinco cores de Manchester reservadas à severidade.

### Primary
- **Verde-prontuário** (primary, ring): botão primário, anel de foco, cursor de texto, seleção de texto (22% de mistura), links de ação ("Abrir na lista de achados", "Todos").
- **Verde-cabeçalho** (cabecalho): o mesmo verde-prontuário, aplicado como faixa fixa do topo e como coluna de apresentação da tela de entrada. Texto em branco (cabecalho-foreground); abas inativas, texto de apoio e o papel da conta em verde-névoa (cabecalho-suave).
- **Verde-orvalho** (accent / accent-foreground): fundo de hover de botões fantasma e contornados e do rodapé da fila; texto em verde profundo.

### Secondary
- **Pulseiras de Manchester** (sev-critica, sev-alta, sev-media, sev-baixa, sev-informativa): vermelho, laranja, amarelo, verde e azul, cada um com seu par de texto (`-texto`) escolhido por contraste: branco sobre vermelho, verde e azul; tinta sobre laranja e amarelo. Aparecem nas pulseiras, nos marcadores de severidade, na barra segmentada de severidade, nas barras dos projetos e na marca.

### Tertiary
- **Vermelho-alerta** (destructive): prazo vencido ("Vencido há N dias" em negrito), "Sem responsável", pílulas de pendência com contagem maior que zero, erros de campo e ações destrutivas. É distinto do vermelho de severidade crítica e nunca o substitui.

### Neutral
- **Papel morno** (background): fundo da aplicação, das seções laterais do painel, do formulário de entrada e de diálogos.
- **Folha branca** (card, popover): painéis, a fila, menus e selects.
- **Tinta** (foreground): texto principal e os pontos preenchidos do status.
- **Grafite suave** (muted-foreground): metadados, cabeçalhos de coluna, datas secundárias, status encerrados.
- **Papel velho** (muted, secondary): cabeçalho de tabela (60% de opacidade), hover de linhas, blocos de passos de reprodução e de justificativa, botão secundário.
- **Fio** (border): todas as divisões de 1 px.
- **Fio de campo** (input): contorno de campos, fio superior das seções laterais do painel e a linha vertical do ciclo de correção; também a cor da barra de rolagem.

### Modo escuro
Os mesmos papéis trocam de valor sob `prefers-color-scheme: dark` (definidos em `src/estilos.css`): fundo `#131615`, painel `#1b1f1e`, tinta `#e6e8e3`, primário `#7cc0b2`, cabeçalho `#1d3b37`, alerta `#f2867c`, e as pulseiras clareiam (`#e04a5b`, `#f2864f`, `#f2c94c`, `#4fae6c`, `#5aa2d0`) com texto escuro em baixa e informativa.

A classe `.tema-escuro` repete exatamente esses valores e os aplica a uma subárvore, independentemente do sistema; a variante `dark:` do Tailwind (`@custom-variant dark`) casa tanto com `prefers-color-scheme: dark` quanto com `.tema-escuro` e seus descendentes, e `body:has(.tema-escuro)` pinta o corpo de `#131615` com `color-scheme: dark` para que a rolagem além da página não revele o papel claro. É usada pela landing e pela entrada; o app autenticado continua seguindo o sistema.

### Etiqueta de evidência
Cores exclusivas da etiqueta, que é um objeto físico e não muda com o tema:
- **Papel cru** (etiqueta-papel): o corpo da etiqueta. Mais quente e mais escuro que o papel morno do app, para ler como cartão manuseado sobre o fundo tinta.
- **Tinta da etiqueta** (foreground, valor claro `#1c1f22`): todo o texto da etiqueta, fixo mesmo no tema escuro.
- **Fio tracejado** (etiqueta-fio): os dois fios tracejados de 1px que separam cabeçalho, ficha e cadeia de custódia.
- **Grafite da etiqueta** (etiqueta-rotulo): rótulos da ficha (Localização, Classificação, Prazo) e horários da cadeia.
- **Cordão** (etiqueta-cordao): o cordão de 2px, reto e vertical, que desce de acima da etiqueta até o centro do furo.
- **Ilhós** (etiqueta-ilhos): o anel de 3px em volta do furo; o furo em si é o fundo tinta (`#131615`), como se a etiqueta estivesse vazada.
- **Carimbo** (primary, valor claro `#2f5d57`): o verde-prontuário do tema claro, fixo, porque o carimbo é tinta sobre papel e não interface.

### Named Rules
**The Manchester Rule.** As cinco cores de severidade pertencem só à severidade. Status, prazos, botões e gráficos de outra natureza nunca as usam.

**The Ink-and-Shape Status Rule.** Uma etapa do ciclo se mostra por pontos de progresso em tinta (três pontos, preenchidos até a etapa atual) ou por ícone para os encerrados (corrigido, falso positivo, risco aceito), sempre com rótulo. Nunca por cor.

**The Label Always Rule.** Cor nunca carrega significado sozinha: toda pulseira, marcador e barra tem o rótulo por extenso ao lado ou dentro.

**The Forced Dark Rule.** A superfície pública (landing e entrada) é sempre escura via `.tema-escuro`; o papel cru da etiqueta é a única superfície clara dela, e nenhuma faixa ou coluna clara ou verde-clara ocupa área grande.

## Typography

**Display Font:** Atkinson Hyperlegible Next Variable (com system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible Next Variable (com system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono Variable (com ui-monospace, monospace)

**Character:** Uma única família humanista projetada para legibilidade, com formas inequívocas para 0/O e 1/l, adequada a códigos e datas lidos de relance; a mono entra só onde o texto é literal (códigos de achado, rotas, arquivos, CWE). O `html` tem 15 px, portanto 1rem = 15 px em toda a interface.

### Hierarchy
- **Headline** (700, 28px, 1.25, -0.015em): título de página ("Fila de triagem", título do achado). Um por tela, com `text-wrap: balance`.
- **Title** (700, 1rem = 15px): títulos de painel e de seção ("Abertos por severidade", "Evolução", "Descrição").
- **Body** (400, 15px, 1.5): texto corrido, nomes de projeto, etapas do ciclo, descrição sob o título da página. Algarismos tabulares ligados no `body`.
- **Body small** (400 ou 600, 0.875rem): status, prazos, links de ação, botões, campos. Títulos de achado na fila em 600.
- **Meta** (400, 13px): cabeçalhos de coluna, código + projeto sob o título, responsável.
- **Label** (700, 11px, 0.06em, caixa alta): exclusivo da pulseira normal; a pulseira grande usa 13px.
- **Code** (JetBrains Mono, 13px no contexto de meta): códigos `WEB-0001`, localizações, CWE, passos de reprodução.

### Landing display
Escala própria da superfície pública, em Atkinson peso 800; não entra no app autenticado, onde o teto continua sendo o Headline de 28px.
- **Landing display** (800, 34px no celular, 56px a partir de 640px, 68px a partir de 1024px, 1.03, -0.03em, até 20ch): o único h1 da landing.
- **Landing headline** (800, 32px, 44px a partir de 640px, 1.08, -0.02em): títulos de seção (h2).
- **Landing title** (800, 22–24px, 1.25): títulos de etapa do ciclo e de captura (h3); o "Entrar" do formulário usa 26px.
- **Landing lead** (400, 17px, 19px a partir de 640px no subtítulo do h1, 1.625, até 60ch, grafite suave): texto de apoio sob h1 e h2.
- **Código da etiqueta** (JetBrains Mono 600, 26px, 30px a partir de 640px, 1, -0.025em): o código do achado na etiqueta.
- **Título da etiqueta** (800, 17px, 21px a partir de 640px, 1.375).
- **Ficha e cadeia da etiqueta**: rótulos e texto em 14px, cadeia em 13.5px, valores literais em mono 13px e horários em mono 12.5px.
- **Carimbo** (800, 12px, 0.06em, caixa alta).

### Named Rules
**The Mono Is Literal Rule.** JetBrains Mono só aparece em texto que o usuário copiaria literalmente: código do achado, localização, CWE, passos de reprodução. Nunca em rótulos ou títulos.

**The Only Caps Rule.** Caixa alta com espaçamento é da pulseira. Nenhum outro rótulo, título ou cabeçalho de coluna usa caixa alta; códigos literais em mono (prefixo de projeto, `WEB-0001`) são caixa alta por serem o próprio dado, não por estilo. A única exceção sancionada é o carimbo da etiqueta de evidência (800, 12px, 0.06em), que imita um carimbo de borracha físico, assim como a pulseira imita a física.

**The Display Stays Public Rule.** Pesos 800 e tamanhos acima de 28px pertencem só à superfície pública (escala Landing display). Telas autenticadas não os usam.

## Layout

Coluna central com largura máxima de 1320px, margens laterais de 1rem no celular e 2rem a partir de 768px, respiro vertical de 1.5rem (celular) e 2rem (desktop). O cabeçalho de página alinha título e descrição à esquerda e ações à direita, separados do conteúdo por 1.5rem.

O painel usa duas colunas a partir de 1024px: a fila em `minmax(0, 1fr)` e uma coluna lateral fixa de 320px, separadas por 1.25rem. A coluna lateral não tem cartões: severidade, ciclo e projetos são seções sobre o papel, cada uma aberta por um fio de 1px (fio de campo) com 1rem de respiro acima do título, e 1.75rem entre seções. O detalhe do achado repete as duas colunas: à esquerda um único cartão com Descrição, Evidências e Evolução divididas por fios; à direita a ficha de metadados em cartão próprio, fixa ao rolar no desktop.

A superfície pública usa uma coluna de até 1280px com margens de 1.25rem no celular e 2rem a partir de 640px. O cabeçalho tem 64px de altura no celular e 80px a partir de 640px, sem faixa colorida: marca à esquerda; à direita âncoras de texto (Como funciona, Telas, ocultas no celular) e o link "Entrar" contornado; em `/entrar` só o link "Conhecer o VulnCase". A primeira tela abre com o h1 e o subtítulo em largura cheia; abaixo, a partir de 1024px, duas colunas (`minmax(0, 1fr)` e 400px, vão de 4rem): a etiqueta à esquerda e o formulário à direita, descido 2.5rem para alinhar ao corpo da etiqueta. Abaixo de 1024px a etiqueta vem antes do formulário, na ordem do código. `/entrar` é exatamente essa primeira tela, com foco automático no e-mail e sem as seções seguintes. A raiz da superfície tem `overflow-x: clip`, para que a etiqueta girada e as sombras nunca criem rolagem horizontal.

A landing continua com "Como funciona" (quatro etapas em quatro colunas a partir de 768px, ligadas por um fio tracejado de 2px) e "Telas" (capturas alternando lado a lado com legenda em 1fr e 2.2fr; cada captura declara 1440px de largura e sua altura real, 900px no painel e 616px no detalhe), cada seção aberta por um fio de 1px a 70% e com 5rem de respiro vertical (7rem a partir de 1024px), e termina num rodapé com a marca, o aviso de dados fictícios e o link de volta ao formulário.

A fila é uma grade de quatro colunas fixas no desktop (104px severidade, título flexível, 190px etapa e responsável, 150px prazo); abaixo de 1024px vira duas colunas, com a pulseira à esquerda e os demais dados empilhados. Painéis têm 1.25rem de preenchimento interno; linhas de lista 0.75rem vertical por 1.25rem horizontal.

Em telas menores que 768px a navegação desce para uma segunda faixa de 44px dentro do cabeçalho, rolável na horizontal; a página nunca rola horizontalmente em 390px.

## Elevation & Depth

O sistema é plano. Profundidade vem de duas camadas tonais (papel morno de fundo e folha branca dos painéis) e de fios de 1 px. Sombra existe apenas onde a camada realmente flutua sobre o conteúdo: menus, selects, tooltips, toasts e diálogos, que também ganham um véu preto a 50%.

### Shadow Vocabulary
- **Camada flutuante** (`box-shadow` do shadcn `shadow-md`): menus e selects do Radix.
- **Diálogo** (`shadow-lg`): diálogos e diálogos de confirmação, sobre véu `rgb(0 0 0 / 0.5)`.

### Named Rules
**The Flat Paper Rule.** Painéis, fila, linhas, campos, botões e cabeçalhos não têm sombra. Se um elemento precisa se destacar, use fundo (branco sobre papel, papel velho sobre branco) ou um fio, nunca sombra.

**The One Sheet Rule.** Numa tela, só o conteúdo principal vira folha branca com borda (a fila no painel; o cartão do achado e a ficha no detalhe). O resto são seções sobre o papel separadas por fios.

### Exceção da landing
Na superfície pública, objetos físicos postos sobre o fundo tinta ganham uma sombra suave e longa, como papel sobre uma mesa escura:
- **Etiqueta** (`box-shadow: 0 22px 48px -12px rgba(0,0,0,0.6)`): a etiqueta de evidência.
- **Captura** (`box-shadow: 0 30px 60px -20px rgba(0,0,0,0.7)`): as molduras das capturas reais do app, que são só fio de 1px, cantos calc(0.5rem + 4px) e essa sombra, sem imitação de janela de navegador.

O formulário de entrada, as etapas do ciclo, o cabeçalho e o rodapé seguem planos.

**The Object Shadow Rule.** Sombra na landing é só de objeto (a etiqueta e as capturas); painéis, o formulário e qualquer superfície de interface continuam sob a Flat Paper Rule.

## Shapes

Cantos discretamente arredondados: painéis e diálogos em 0.5rem (7.5px), botões e campos em 0.5rem - 2px. A única forma totalmente arredondada é a cápsula, reservada a coisas que funcionam como etiqueta física: pulseiras, pílulas de pendência, pontos de status, avatares e barras de severidade. Barras segmentadas de severidade usam 2px de vão entre segmentos. A marca é um empilhado de três barras arredondadas nas cores crítica, alta e média, em larguras decrescentes (24, 18 e 12px).

Na superfície pública, a etiqueta tem cantos de 10px e um furo circular de 22px; o carimbo tem cantos de calc(0.5rem - 2px) e contorno de 3px; o formulário e as molduras das capturas usam calc(0.5rem + 4px). Os fios da etiqueta e da linha do ciclo são tracejados, a única ocorrência de traço não contínuo no sistema.

## Components

### Buttons
Contidos e firmes; respondem à pressão com escala de 0.97 em 160ms.
- **Shape:** cantos levemente arredondados (calc(0.5rem - 2px)), altura de 2.25rem, ícones de 16px.
- **Primary:** verde-prontuário com texto branco, peso 500; hover a 90% de opacidade. É a ação "Registrar achado" e a próxima ação do ciclo ("Aprovar verificação").
- **Outline:** fundo papel, fio de 1px, hover em verde-orvalho. Ações secundárias ("Editar", "Reprovar verificação", "Anexar evidência").
- **Ghost / Link:** sem fundo; hover em verde-orvalho ou sublinhado com deslocamento de 3px.
- **Focus:** anel de 3px no primário a 50%.

### Pulseira de triagem (assinatura)
Faixa em cápsula, cor sólida da severidade, texto em caixa alta, negrito, 0.06em. Normal: 22px de altura, largura mínima de 88px, 11px. Grande (cabeçalho do detalhe): 28px de altura, largura mínima de 96px, 13px. Aparece na fila, na lista, no cabeçalho do detalhe, nos filtros e, grande, no cabeçalho da etiqueta de evidência. Variante contornada: sem preenchimento, contorno de 2px na cor da severidade, texto em tinta. Marca linhas de achados encerrados e os chips de filtro de severidade inativos; o chip ativo é a pulseira sólida (os chips têm 2rem de altura). O marcador compacto (16 x 10px em cápsula + rótulo + contagem) a substitui em listas de contagem.

### Status do ciclo
Três pontos de 7px em tinta com 3px de vão, preenchidos até a etapa atual (Aberto 1, Em correção 2, Aguardando verificação 3), seguidos do rótulo. Estados encerrados trocam os pontos por ícone de 14px e passam a grafite suave. No detalhe, a faixa do ciclo liga etapas por um traço contínuo, com a etapa atual marcada por anel e a próxima ação do papel à direita, após um fio vertical.

### Prazo
Duas linhas tabulares: o relativo ("Vence em 2 dias", "Vencido há 3 dias", "Vence hoje") e a data abaixo em meta. Vencido fica em vermelho-alerta negrito; prazo de até 7 dias em semibold; sem prazo em grafite suave.

### Cards / Containers (Painel)
- **Uso:** só o conteúdo principal (ver One Sheet Rule): a fila, o cartão do achado, a ficha e a faixa do ciclo no detalhe.
- **Corner Style:** 0.5rem.
- **Background:** folha branca sobre papel morno.
- **Shadow Strategy:** nenhuma (ver Flat Paper Rule).
- **Border:** fio de 1px; blocos internos divididos por fios.
- **Internal Padding:** 1.25rem; título em Title com 1rem abaixo.

### Seção sobre o papel
Blocos secundários (laterais do painel) não têm fundo nem borda própria: um fio superior de 1px em fio de campo, 1rem de respiro, título em Title e conteúdo em linhas clicáveis com hover em papel velho.

### Fila
Lista ordenada dentro de um painel sem preenchimento: cabeçalho de colunas em papel velho a 60% e meta em grafite, linhas divididas por fio, hover em papel velho a 60% só em dispositivos com mouse, linha inteira clicável. Rodapé com link de ação em verde e seta, hover em verde-orvalho. Fila vazia: bloco em papel velho com texto centralizado.

### Chips (pílulas de pendência)
Cápsula de 2rem com fio, contagem em negrito e seta. Com contagem maior que zero: texto e fio em vermelho-alerta (fio a 40%), hover a 10%. Com zero: fio neutro e texto grafite.

### Inputs / Fields
- **Style:** fundo transparente, fio de campo de 1px, altura de 2.25rem, cantos calc(0.5rem - 2px), placeholder em grafite suave, cursor em verde.
- **Focus:** fio muda para o primário e ganha anel de 3px a 50%.
- **Error / Disabled:** fio em vermelho-alerta com anel a 20%; desabilitado a 50% de opacidade.
- Selects nativos e Radix seguem o mesmo contorno, com seta de 16px em grafite a 50%.

### Navigation
Cabeçalho fixo de 3.5rem em verde-cabeçalho, conteúdo limitado a 1320px. À esquerda a marca, no meio abas de texto em 15px semibold: inativas em verde-névoa, ativas em branco com traço inferior de 3px branco; hover clareia para branco em 150ms. À direita o menu da conta: avatar circular de 32px com iniciais (branco com texto verde), nome e papel, chevron; hover e aberto com véu branco a 10%. No celular as abas descem para uma faixa rolável de 44px com fio superior branco a 10%.

### Evolução (histórico)
Folha de evolução clínica: cada evento em duas colunas, data e hora tabulares à esquerda, ícone + autor em negrito + ação à direita, divididos por fio. Justificativas aparecem num bloco em papel velho. Evento novo entra com opacidade e deslocamento de 6px em 200ms, sem JavaScript (`@starting-style`).

### Etiqueta de evidência (assinatura pública)
Um achado como objeto lacrado: o registro do `WEB-0001` da carga de demonstração, mostrado como etiqueta de evidência pendurada.
- **Corpo:** papel cru, tinta da etiqueta, cantos de 10px, largura máxima de 640px, preenchimento de 1.5rem (1.75rem e 2rem à direita a partir de 640px) com 68px à esquerda (78px a partir de 640px) para o furo. Em repouso fica girada -2.2deg; sombra de objeto (ver Exceção da landing).
- **Furo e cordão:** furo de 22px no fundo tinta com ilhós de 3px, a 24px da esquerda e 26px do topo; cordão reto de 2px por 77px, vertical, que nasce acima da etiqueta e termina no centro do furo, desenhado sobre ela.
- **Cabeçalho:** código em mono (Código da etiqueta), título abaixo (Título da etiqueta) e a pulseira grande à direita.
- **Versão compacta (abaixo de 640px):** só código, título, pulseira e carimbo; a ficha e a cadeia de custódia aparecem a partir de 640px.
- **Ficha:** após um fio tracejado, grade de rótulo (104px, 120px a partir de 640px) e valor: Localização, Classificação, Prazo; valores literais em mono 13px.
- **Cadeia de custódia:** após outro fio tracejado, lista de eventos com horário em mono (86px) e "**Quem** fez o quê".
- **Carimbo:** etapa atual ("Aguardando verificação") em caixa alta, verde-prontuário com contorno de 3px, girado -8deg, 132px de largura, no canto inferior direito a partir de 640px; no celular entra no fluxo logo abaixo do cabeçalho da etiqueta.
- **Legenda:** abaixo, em meta grafite, declarando que o achado é fictício; no celular a legenda é encurtada.

### Formulário de entrada
Cartão em folha escura (card sob `.tema-escuro`) com fio de 1px, cantos calc(0.5rem + 4px), preenchimento de 1.5rem (2rem a partir de 640px), sem sombra. Título "Entrar" (800, 26px), apoio em grafite, campos de 2.75rem em fundo tinta, botão primário de 3rem em largura cheia, 15px negrito. Erros em alerta destrutivo acima dos campos.

### Movimento
Curvas próprias: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) para entradas, `--ease-in-out` e `--ease-drawer` reservadas. Camadas flutuantes entram de 0.96 a partir do gatilho em 180ms e saem em 120ms; diálogos entram em 220ms e saem em 150ms. Com `prefers-reduced-motion` restam só opacidade e cor.

Na landing há um único momento orquestrado: a etiqueta entra balançando no cordão (1100ms, `--ease-out`, pivô no centro do furo, de -11deg e 14px acima, oscilando por 2.5, -4 e -1.5deg até assentar em -2.2deg; abaixo de 640px o balanço é mais contido, de -6deg por 1.5 e -1.8deg até assentar em -1deg) e, aos 950ms, o carimbo é batido (260ms, cubic-bezier(0.3, 1.4, 0.5, 1), de escala 1.5 e opacidade 0 até 1). Com `prefers-reduced-motion` as duas animações são removidas e a etiqueta aparece já assentada.

**The One Moment Rule.** A superfície pública tem um único movimento orquestrado, o da etiqueta e do carimbo. Nada mais entra com animação ao rolar.

## Do's and Don'ts

### Do:
- **Do** ordenar qualquer lista de achados por severidade primeiro e prazo depois, com a pulseira na primeira coluna.
- **Do** usar a pulseira (cápsula sólida, 11px, 700, 0.06em, caixa alta) sempre que a severidade de um achado aparecer isolada.
- **Do** fazer cada número do painel levar a uma lista filtrada.
- **Do** separar áreas com fios de 1px e com a troca papel/branco; seções secundárias ficam sobre o papel, abertas por um fio.
- **Do** usar JetBrains Mono para códigos, localizações e CWE, e Atkinson Hyperlegible Next para todo o resto.
- **Do** manter algarismos tabulares em contagens, datas e prazos.
- **Do** escrever prazos em forma relativa ("Vencido há 3 dias") com a data abaixo.
- **Do** provar o produto na superfície pública só com dados fictícios da carga de demonstração e capturas reais do app (`public/landing/*.webp`, cada uma com seu `.json` de origem), declarando que são fictícios.
- **Do** manter a superfície pública no tema escuro por `.tema-escuro`, com o verde só na ação primária, nos links e no carimbo.

### Don't:
- **Don't** usar as cores de severidade em status, botões, links ou gráficos que não sejam de severidade.
- **Don't** indicar severidade ou status só por cor; sempre há rótulo.
- **Don't** montar o painel como grade de cartões de métricas com números grandes, nem envolver cada bloco lateral em cartão.
- **Don't** pôr sombra em painéis, linhas ou no cabeçalho; sombra só em camadas flutuantes e, na landing, na etiqueta e nas capturas.
- **Don't** usar caixa alta fora da pulseira e do carimbo da etiqueta.
- **Don't** inventar métricas, clientes, logos ou depoimentos na superfície pública.
- **Don't** usar a escala Landing display (800, acima de 28px) em telas autenticadas.
- **Don't** usar o vermelho de severidade crítica para indicar vencimento ou erro; isso é o vermelho-alerta.
- **Don't** introduzir um segundo tom de destaque além do verde-prontuário.
