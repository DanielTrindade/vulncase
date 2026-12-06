---
version: 1
slug: "src"
primary_target: "src"
related_targets: []
---

# Aplicação VulnCase (todas as telas autenticadas e a entrada)

Modo: Operate. Analistas, desenvolvedores e administradores de uma equipe pequena, em computador, várias vezes ao dia. Tarefa: ver o que está aberto e é grave, quem responde por cada achado, o que venceu, e avançar o achado no ciclo sem atrito. Restrições: CSP estrita, shadcn/Radix + Tailwind v4, pt-BR, roteiros de aceite dependem de seletores.

## Direction contract

THESIS: A fila de triagem. O painel e a lista ordenam achados como uma triagem do Protocolo de Manchester: cor da severidade primeiro, tempo até o prazo depois. Recusa a grade de cartões de métricas e o "cartão branco com borda em tudo" do SaaS padrão.

OWN-WORLD: Papel morno #FAFAF7, tinta #1C1F22, verde-prontuário #2F5D57 no cabeçalho, seleção e ação primária. Severidade nas cinco cores de Manchester: vermelho, laranja, amarelo, verde (Baixa), azul (Informativa); status nunca usa essas cores, só tinta e forma. Atkinson Hyperlegible em tudo; JetBrains Mono só em códigos, localizações e CWE. Estrutura por fios de 1 px e fundo, sem sombras fora de camadas flutuantes.

STORY: A pessoa entra, vê a fila ordenada e o que venceu, abre um achado, entende em que etapa ele está e qual é a próxima ação do seu papel, executa ali mesmo e vê a evolução registrada.

FIRST VIEWPORT: Cabeçalho verde de 60 px com navegação em abas e conta à direita. Painel: título "Fila de triagem" com resumo; coluna principal com a fila (pulseira, código, título, status e responsável, projeto, tempo até o prazo em vermelho se vencido); coluna lateral com contagem por severidade, etapas do ciclo e projetos como leitos. Ação primária "Registrar achado" à direita do título.

FORM: Prontuário de triagem, posição 1 da minha lista (IMPECCABLE'S PICK). seed:bc373373a4b5c3b2. Movimento assinatura: a pulseira de triagem, faixa sólida com rótulo em caixa alta na cor da severidade, presente na fila, na lista, no cabeçalho do detalhe e nos filtros; a evolução datada no detalhe, como folha de evolução clínica.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
