# 09 — Design da interface

Este documento registra a direção visual da interface, os fluxos revistos e as regras de movimento. A direção foi escolhida com a *skill* `impeccable`: o produto foi registrado em [`src/frontend/PRODUCT.md`](../src/frontend/PRODUCT.md), sete mundos visuais foram derivados do universo do público, um sorteio de direção evitou o padrão da categoria e a escolha final foi feita numa página de decisão com esboços de cada alternativa. O contrato de direção fica em [`src/frontend/.impeccable/surfaces/src.md`](../src/frontend/.impeccable/surfaces/src.md), e os *tokens*, em [`src/frontend/DESIGN.md`](../src/frontend/DESIGN.md). Os componentes continuam vindo do shadcn/ui, com Tailwind CSS v4.

## 1. Assunto, público e tarefa principal

| Item | Definição |
|---|---|
| Assunto | Livro de registro de achados de segurança de uma equipe pequena de laboratório universitário. |
| Público | Analistas, desenvolvedores e administradores em computador, usando a ferramenta todos os dias e várias vezes ao dia. |
| Tarefa principal | Saber o que está aberto e é grave, quem responde por cada achado e o que venceu, e avançar cada achado no ciclo de correção. |
| Tom | Preciso, calmo e legível, como um prontuário clínico. Não é uma estética de "terminal *hacker*" nem um painel SaaS genérico. |

## 2. Direção: prontuário de triagem

A primeira versão do redesenho (paleta grafite e petróleo, navegação lateral, cartões brancos com borda em tudo) foi tratada como referência do que evitar: lia como o tema padrão do shadcn/ui com outra cor. A nova direção vem do **Protocolo de Manchester**, a triagem por cores usada nos prontos-socorros do SUS. Uma equipe que corrige vulnerabilidades faz o mesmo trabalho de uma triagem: decide o que é mais grave e o que está esperando há mais tempo.

A direção empresta à interface apenas quatro coisas: paleta, tipografia, densidade e um movimento assinatura. A navegação, os controles e a organização das telas continuam os de uma ferramenta web comum.

**Tabela 1 — Mundos considerados**

| Candidato | Resultado |
|---|---|
| Prontuário de triagem (Protocolo de Manchester) | Escolhido. |
| Linha de correção (mapa de linha de metrô) | Atribuído pelo sorteio; não escolhido. Doou à direção final a régua comum entre telas e a estrutura por fios de 1 px. |
| Carteira de bilhetes (cupons por etapa, carimbo no encerramento) | Alternativa competitiva: boa clareza, baixa identificação do público. |
| Padrão da categoria (rastreador de *issues*) | Saída padrão sempre disponível; não escolhida. |
| Ficha de exposição, manual com abas, catálogo de personagens, anuário de design, grade de Crouwel | Recusados nos dois eixos (identificação e clareza). |

**Cor.** O fundo é papel morno e o cabeçalho é verde-prontuário. A severidade usa as cinco cores de Manchester e é a única informação que grita. O status (etapa do ciclo) nunca usa essas cores: é tinta, forma e um marcador de progresso.

| Nome | Claro | Papel |
|---|---|---|
| Papel | `#F5F4EF` | Fundo da aplicação. |
| Folha | `#FFFFFF` | Superfícies de conteúdo. |
| Tinta | `#1C1F22` | Texto principal. |
| Verde-prontuário | `#2F5D57` | Ação primária, foco e seleção. |
| Cabeçalho | `#2A534D` | Barra superior de navegação. |
| Linha | `#DEDCD3` | Bordas e divisórias. |

| Severidade | Pulseira | Texto |
|---|---|---|
| Crítica | `#C62337` (vermelho) | branco |
| Alta | `#EF7036` (laranja) | tinta |
| Média | `#F2C230` (amarelo) | tinta |
| Baixa | `#2E7D47` (verde) | branco |
| Informativa | `#2A73A0` (azul) | branco |

O tema escuro segue a preferência do sistema e mantém as mesmas famílias de cor, com contraste ajustado. Toda cor de severidade aparece com o rótulo; nenhuma informação depende só da cor.

**Tipografia.** Atkinson Hyperlegible Next em toda a interface: foi desenhada pelo Braille Institute para distinguir caracteres parecidos (`0` e `O`, `1`, `l` e `I`), o que importa em códigos, datas e prazos. JetBrains Mono apenas no que é código de fato: códigos de achado, localizações, CWE e *hashes*.

**Movimento assinatura: a pulseira.** Cada achado carrega uma pulseira de triagem, uma faixa sólida com o rótulo da severidade em caixa alta, na fila do painel, na lista, no cabeçalho do detalhe e nos filtros. O histórico do achado vira uma folha de evolução, com data e hora numa coluna à esquerda.

## 3. Fluxos revistos

**Tabela 2 — O que mudou em cada tela**

| Tela | Antes | Agora |
|---|---|---|
| Navegação | Barra lateral fixa com quatro itens. | Cabeçalho com abas e o atalho **Meus achados**, que abre a lista filtrada pelos achados abertos atribuídos à pessoa (o trabalho diário do desenvolvedor). |
| Painel | Faixa de severidade, quatro caixas de etapa e um bloco "Precisa de atenção". | **Fila de triagem**: os abertos ordenados por severidade e depois pela data-limite mais próxima, com pulseira, etapa, responsável e prazo relativo ("Vencido há 3 dias"). Vencidos e sem responsável viram atalhos no topo da fila; a lateral mostra severidade, ciclo e projetos. |
| Lista de achados | Bloco de filtros grande antes do conteúdo e ordenação num *select*. | Visões em abas (Abertos, Vencidos, Sem responsável, Encerrados, Todos), filtros numa linha, ordenação pelos cabeçalhos da tabela e linhas inteiras clicáveis. Em telas estreitas, etapa e prazo vão para baixo do título. |
| Detalhe do achado | Ações de transição no topo, longe do ciclo; responsável sozinho num cartão; área de envio de evidência sempre aberta. | A **próxima ação** fica ao lado das etapas do ciclo; quando o papel não tem ação, a tela diz o que se espera ("Aguardando a verificação de um analista"). Responsável, prazo e classificação numa ficha única. Envio de evidência sob demanda. Histórico como folha de evolução. |
| Formulário do achado | Cada seção num cartão e barra de ações fixa, que nas capturas de página inteira aparecia no meio do formulário. | Uma folha única dividida em seções, com as ações no fim. |
| Projeto | Cinco botões no cabeçalho. | **Registrar achado**, **Editar** e um menu **Relatórios** (CSV e PDF). |
| Entrada | Painel decorativo com barras de severidade sem significado. | A primeira tela da landing, com o formulário funcionando ao lado da etiqueta de evidência (seção 4). |

A ordenação da fila exigiu uma mudança no *back-end*: o painel e a lista ordenada por severidade desempatam pela data-limite mais próxima (sem data-limite por último), e não mais pela data de registro. Há teste de integração para esse desempate.

## 4. Landing e entrada

O endereço `/` passou a ser uma página pública de apresentação; o painel foi para `/painel`. Quem já tem sessão e abre `/` vai direto ao painel. A entrada anterior (meia tela verde e formulário ao lado) foi descartada por parecer genérica, desconectada do app e com "cara de coisa farmacêutica", nas palavras do usuário.

A landing e a entrada usam o mesmo mundo do app no **tema escuro**, fixo nessas duas telas: fundo tinta, verde claro só na ação principal, pulseiras de severidade. A composição foi escolhida entre três estruturas sorteadas pela *skill* `impeccable` (o ciclo como mapa, a etiqueta de evidência e o livro de registro). A escolhida foi a **etiqueta de evidência**:

- **Primeira tela:** o título "Toda vulnerabilidade com quem, quando e por quê.", o formulário de entrada funcionando e um achado fictício da carga de demonstração (WEB-0001) como uma etiqueta de cadeia de custódia, com localização, classificação, evidência com *hash* e o histórico de quem tocou nele.
- **Movimento:** a etiqueta entra balançando no cordão e assenta; depois o carimbo da etapa ("Aguardando verificação") é batido. É o único momento orquestrado e some com `prefers-reduced-motion`.
- **Como funciona:** as quatro etapas do ciclo (registrar, corrigir, verificar, encerrar), com o papel responsável por cada uma.
- **Telas:** capturas reais do painel e do detalhe, no tema escuro, com a carga de demonstração.
- **`/entrar`:** mostra a mesma primeira tela, sem as seções de baixo, com o campo de e-mail focado. A entrada deixa de ser uma tela à parte e passa a ser a porta da landing.

O contrato de direção desta superfície fica em [`src/frontend/.impeccable/surfaces/src-paginas-inicio.md`](../src/frontend/.impeccable/surfaces/src-paginas-inicio.md).

## 5. Revisão contra padrões genéricos

**Tabela 3 — Padrões evitados**

| Padrão genérico | Decisão |
|---|---|
| Números grandes com rótulo pequeno no topo do painel. | Contagens viram atalhos de filtro dentro da fila. |
| Cartões brancos com borda em tudo e cartão dentro de cartão. | Um painel por tarefa; a ficha do detalhe e o formulário são folhas únicas com divisórias. |
| Borda colorida à esquerda de cada linha para indicar severidade. | Substituída pela pulseira com rótulo. |
| Status e severidade em pílulas parecidas. | Severidade é pulseira colorida; status é texto com marcador de progresso, sem cor. |
| Fonte monoespaçada como enfeite "técnico". | Reservada a identificadores que são código. |
| Tema padrão do shadcn/ui. | Paleta, tipografia e raios próprios (6 px nos controles, 8 px nos painéis). |

## 6. Movimento

**Tabela 4 — Regras de movimento**

| Elemento | Frequência de uso | Decisão |
|---|---|---|
| Navegação entre telas | Centenas de vezes por dia | Sem animação. |
| Linhas de tabela e itens de menu ao passar o mouse | Dezenas de vezes por dia | Apenas mudança de cor, 150 ms, e só em dispositivos com mouse. |
| Botões | Frequente | `scale(0.97)` ao pressionar, 160 ms com `--ease-out`. |
| *Select*, menu suspenso e *tooltip* | Frequente | Entrada a partir de `scale(0.96)` e opacidade, com origem no gatilho; saída mais rápida que a entrada. |
| Diálogos | Ocasional | Centralizados, 220 ms na entrada e 150 ms na saída. |
| Evento novo no histórico | A cada ação | Entra com opacidade e deslocamento de 6 px, respondendo à ação da pessoa. |

A revelação animada da faixa de severidade do painel foi removida: numa ferramenta de uso diário, a tela abre pronta para a tarefa. Com `prefers-reduced-motion: reduce`, restam apenas transições de opacidade e cor.

## 7. Restrições de segurança

A interface continua sob a CSP sem `unsafe-inline`: as fontes são servidas pela própria aplicação (pacotes `@fontsource-variable`), não há *script* externo e nenhum conteúdo cadastrado é interpretado como HTML. As proporções das barras de severidade são aplicadas pelo CSSOM (`element.style`), que a CSP permite.

Três dependências exigem ajuste para respeitar a CSP: o Sonner e o Radix Select injetam `<style>` em tempo de execução, e essas injeções são removidas no *build* por um *plugin* do Vite (`src/frontend/vite.config.ts`), com o CSS equivalente servido no pacote; o `react-style-singleton`, usado no bloqueio de rolagem dos diálogos, é substituído por um módulo vazio (`src/frontend/src/lib/sem-estilo-inline.ts`); e o Zod roda sem compilação JIT, que testaria `new Function` e esbarraria em `script-src 'self'`.

## 8. Antes e depois

As capturas da Tabela 5 partem da carga de demonstração, em 1440 px de largura, com a conta de analista. As de antes são da primeira versão do redesenho.

**Tabela 5 — Interface antes e depois**

| Tela | Antes | Depois |
|---|---|---|
| Entrada | [captura](interface/antes/entrar.jpg) | [captura](interface/depois/entrar.jpg) |
| Painel | [captura](interface/antes/painel.jpg) | [captura](interface/depois/painel.jpg) |
| Painel, tema escuro | [captura](interface/antes/painel-escuro.jpg) | [captura](interface/depois/painel-escuro.jpg) |
| Lista de achados | [captura](interface/antes/achados.jpg) | [captura](interface/depois/achados.jpg) |
| Detalhe do achado | [captura](interface/antes/detalhe.jpg) | [captura](interface/depois/detalhe.jpg) |
| Formulário do achado | [captura](interface/antes/formulario.jpg) | [captura](interface/depois/formulario.jpg) |
| Detalhe do achado, celular (390 px) | [captura](interface/antes/celular-detalhe.jpg) | [captura](interface/depois/celular-detalhe.jpg) |
