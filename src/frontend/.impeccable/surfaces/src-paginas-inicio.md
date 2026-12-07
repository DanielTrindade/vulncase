---
version: 1
slug: "src-paginas-inicio"
primary_target: "src/paginas/inicio"
related_targets: ["src/paginas/entrar/PaginaEntrar.tsx"]
---

# Landing pública e entrada do VulnCase

Modo: Persuade. Visitantes: a equipe que usa o app (quer entrar), a banca e os professores da disciplina, e quem vê o projeto como portfólio. Ação principal: entrar, com o formulário funcionando na primeira tela. Prova permitida: telas reais do app com a carga de demonstração fictícia. Não inventar métricas, clientes ou depoimentos. O usuário achou a entrada anterior genérica, desconectada e com "cara de coisa farmacêutica": nada de verde-claro clínico em superfície grande.

## Direction contract

THESIS: A rastreabilidade como objeto. Um achado real vira uma etiqueta de evidência lacrada, com código, severidade, localização e a cadeia de quem tocou nele; a página prova o produto mostrando um registro, não descrevendo recursos. Recusa a meia-tela colorida com formulário ao lado e a fileira de cartões de recursos.

OWN-WORLD: O mundo do app no tema escuro: fundo tinta #131615, superfícies #1b1f1e, texto #e6e8e3, verde #7cc0b2 só na ação primária e em links. A etiqueta é papel cru #f1efe6 com tinta #1c1f22, furo, cordão e fios tracejados; pulseiras de severidade nas cores de Manchester. Atkinson Hyperlegible Next nos títulos em peso 800 e no texto; JetBrains Mono só em códigos, localizações, CWE e horários.

STORY: O visitante entende em uma linha que o VulnCase registra cada vulnerabilidade com quem, quando e por quê; vê a etiqueta como prova; entra pelo formulário ao lado ou rola para ver o ciclo e as telas reais do app.

FIRST VIEWPORT: Cabeçalho com a marca à esquerda e âncoras (Como funciona, Telas) à direita. Coluna esquerda: título em duas ou três linhas a 64 px, subtítulo, e abaixo a etiqueta do WEB-0001 pendurada pelo cordão, levemente girada, com o carimbo da etapa atual. Coluna direita, alinhada ao meio da etiqueta: o formulário de entrada completo sobre superfície escura, botão verde.

FORM: Etiqueta de evidência, posição 7 da minha lista ordenada (estrutura dealt do sorteio de superfície). seed:ab8c3c1c59a663f3. Movimento assinatura: a etiqueta entra balançando no cordão e assenta; em seguida o carimbo da etapa é batido. Um único momento orquestrado, removido com prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
