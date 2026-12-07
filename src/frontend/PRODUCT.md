# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Analista:** registra achados vindos de análises feitas em outras ferramentas, classifica (severidade, OWASP, CWE), atribui responsáveis, verifica correções e encerra achados.
- **Desenvolvedor:** recebe achados atribuídos, corrige e move para "Aguardando verificação". Vê apenas as ações permitidas ao papel.
- **Administrador:** tudo o que o analista faz, mais gestão de usuários e aceite de risco.

Equipe pequena de laboratório universitário (UFAM), usando em computador, todos os dias e várias vezes ao dia.

## Product Purpose

Livro de registro único do ciclo de vida de achados de segurança, do registro ao encerramento, com rastreabilidade e visão por projeto. Sucesso: responder em segundos o que está aberto e é grave, quem é responsável, o que passou do prazo, e avançar cada achado no ciclo de correção sem atrito.

## Positioning

Não detecta vulnerabilidades nem importa resultados de scanners: é o registro disciplinado, auditável e com máquina de estados explícita do que a equipe já encontrou.

## Operating Context

- Ciclo: Aberto → Em correção → Aguardando verificação → Corrigido; saídas laterais Falso positivo e Risco aceito (só Admin); reabrir exige justificativa. Fonte única: docs/03-modelagem.md, seção 6.
- Origens de achado: rede, aplicação web, aplicação móvel, revisão de código, configuração. Localização pode ser URL/rota, arquivo e linha, ou host e porta.
- Evidências anexadas: imagens, PDF, texto, capturas .pcap (até 5 MB).
- Projeto acadêmico apresentado a banca/turma; roteiro de aceite em docs/07-criterios-de-aceite.md e scripts/roteiro-aceite.cjs dependem de seletores da interface.

## Capabilities and Constraints

- Stack existente: React + Vite, Tailwind CSS v4, shadcn/ui (Radix), Sonner.
- CSP estrita sem `unsafe-inline` e sem `unsafe-eval`; fontes servidas localmente; nenhum conteúdo cadastrado é interpretado como HTML.
- Interface e documentação em português (pt-BR).
- Chrome e Firefox recentes em computador; sem layout dedicado a celular, mas sem rolagem horizontal em 390 px.
- Autorização sempre no back-end; a interface apenas oculta ações não permitidas.
- Fora do escopo: varredura, importação de ferramentas, notificações, SSO/MFA, multi-tenancy, IA.

## Evidence on Hand

- Carga de demonstração com 4 projetos e 15 achados fictícios (WEB-, REDE-, MOB-, COD-) e contas de analista, desenvolvedor e administrador.
- Apenas dados fictícios ou de laboratório autorizado; não fabricar clientes, métricas ou depoimentos.

## Product Principles

1. A severidade e o prazo guiam a atenção; o resto fica calmo.
2. Cada número ou alerta leva a uma ação ou a uma lista filtrada.
3. A próxima ação do ciclo fica onde a pessoa está olhando, e só aparece se o papel permitir.
4. Tudo é rastreável: quem fez, quando e por quê.

## Accessibility & Inclusion

Cor nunca é o único portador de severidade ou status (sempre com rótulo). Navegação completa por teclado em selects, diálogos e menus. `prefers-reduced-motion` respeitado.
