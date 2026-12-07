# 10 — Enunciado e rastreabilidade

Este documento registra o enunciado da Trilha 3 do Projeto Integrador da disciplina ICC330 — Fundamentos de Cibersegurança e Desenvolvimento Seguro (UFAM) e relaciona cada item do enunciado à funcionalidade implementada, aos requisitos do [documento 02](02-requisitos.md) e às evidências de verificação. A seção 1 transcreve o enunciado; as seções 2 a 6 apresentam a rastreabilidade.

## 1. Enunciado da Trilha 3

O texto a seguir reproduz o enunciado fornecido pelo professor da disciplina, Eduardo Feitosa, sem alterações de conteúdo.

> **Ferramenta de gestão de achados, riscos e correções**
>
> **Visão geral.** O VulnCase é uma ferramenta voltada à organização e ao acompanhamento de vulnerabilidades e achados de segurança. Seu objetivo é apoiar equipes que precisam registrar, priorizar, acompanhar e documentar riscos encontrados em aplicações, serviços ou ambientes analisados.
>
> Na prática, muitos achados de segurança acabam espalhados em: planilhas; anotações; relatórios PDF; mensagens de equipe; arquivos dispersos. O VulnCase foi pensado para organizar esse fluxo de forma simples e funcional.
>
> **Problema real que a ferramenta resolve.** Encontrar um problema é apenas o começo. Em contextos reais, também é necessário: registrar o achado; classificar severidade; associar evidências; indicar responsável; acompanhar o status da correção; documentar a remediação; evitar repetições desnecessárias. A proposta do VulnCase é apoiar exatamente esse processo.
>
> **Quem usaria essa ferramenta.** Essa ferramenta pode ser útil para: pequenas equipes de segurança; laboratórios acadêmicos; equipes AppSec; consultorias pequenas; ambientes educacionais com atividades de segurança aplicada; grupos que precisam de um fluxo simples de gestão de vulnerabilidades.
>
> **O que a ferramenta pode fazer.** A equipe poderá desenvolver uma solução que permita: cadastrar projetos ou ativos; registrar achados de segurança; atribuir severidade; definir status; indicar responsável; armazenar evidências; registrar recomendações de correção; gerar relatórios e visualizações simples.
>
> **Funcionalidades mínimas esperadas.** A ferramenta deverá contemplar, no mínimo: cadastro de projeto ou ativo; cadastro de achados; severidade; status; responsável; descrição da correção proposta; visualização consolidada dos registros.
>
> **Funcionalidades adicionais possíveis.** Associação com OWASP, CWE ou CVE; *dashboard* simples; deduplicação básica; exportação de relatório; resumo automático dos achados.
>
> **Relação com as disciplinas do módulo.**
>
> *Segurança de Redes.* A ferramenta pode registrar: achados de varredura; riscos de exposição; informações de reconhecimento; vulnerabilidades em serviços ou infraestrutura.
>
> *Segurança de Aplicações Web e Móveis.* A ferramenta pode organizar: XSS; SQL Injection; CSRF; falhas de acesso; problemas *mobile*, como *insecure logging*, *hardcoding* e armazenamento inseguro.
>
> *Projeto e Desenvolvimento de Código Seguro.* A ferramenta pode registrar: falhas de implementação; recomendações de remediação; vínculo entre vulnerabilidade e correção; controles de segurança relacionados ao ciclo de desenvolvimento.
>
> **O que não é esperado.** Não se espera que a equipe desenvolva: uma plataforma *enterprise* de *vulnerability management*; integrações complexas com múltiplas ferramentas; automações sofisticadas em larga escala. O objetivo é construir uma ferramenta leve, clara e funcional, com foco em registro, priorização e acompanhamento de achados.
>
> **Exemplo de uso.** Uma equipe registra um projeto e cadastra vulnerabilidades encontradas durante análises de rede, aplicação ou revisão de código. Cada achado recebe severidade, status, responsável e recomendação. A ferramenta permite acompanhar o ciclo de correção e gerar um relatório consolidado da situação do projeto.
>
> **Perfil da trilha.** Esta trilha é indicada para equipes que desejam trabalhar com: gestão de vulnerabilidades; registro de achados; severidade e priorização; acompanhamento de remediação; documentação técnica de riscos.

## 2. Funcionalidades mínimas

A Tabela 1 relaciona as sete funcionalidades mínimas do enunciado à implementação. Todas foram atendidas.

**Tabela 1 — Funcionalidades mínimas do enunciado**

| Item do enunciado | Implementação no VulnCase | Requisitos | Evidência |
|---|---|---|---|
| Cadastro de projeto ou ativo | Projetos com prefixo, descrição, responsável técnico e arquivamento; ativos do projeto (aplicação, API, servidor, repositório) vinculáveis ao achado. | RF07 a RF11, RF22, RN08 | Testes `projetos` e `ativos`; passo 2 do roteiro de aceite ([documento 07](07-criterios-de-aceite.md)) |
| Cadastro de achados | Registro e edição com título, descrição, origem, localização, impacto, passos de reprodução e código sequencial por projeto (`WEB-0007`). | RF12, RF13, RF19, RN01, RN02 | Testes `achados-registro`; passo 2 do roteiro de aceite |
| Severidade | Escala qualitativa de cinco níveis, obrigatória, com prazo de correção derivado da severidade. | RF12, RF24, RN10 | Testes `achados-registro` e `prazo`; seção 5 do documento 02 |
| Status | Máquina de estados com seis status e transições permitidas por papel, com justificativa onde exigido. | RF16, RF17, RN03 a RN06 | Testes `achados-transicoes` e `transicoes` (domínio); seção 6 do [documento 03](03-modelagem.md) |
| Responsável | Atribuição, troca e remoção do responsável; somente o responsável (ou analista e administrador) conclui a correção. | RF15, RN03, RN04, RN11 | Testes `achados-transicoes` e `matriz-autorizacao`; passos 3 e 4 do roteiro de aceite |
| Descrição da correção proposta | Campo obrigatório no registro, exibido no detalhe, no CSV e no PDF. | RF12 | Testes `achados-registro` e `relatorio-csv` |
| Visualização consolidada dos registros | Painel geral e por projeto (fila de triagem, severidade, ciclo de correção, vencidos e sem responsável) e listagem com filtros combináveis. | RF10, RF18, RF27, RF28 | Testes `painel` e `achados-listagem`; passo 6 do roteiro de aceite |

## 3. Funcionalidades adicionais

A Tabela 2 relaciona as funcionalidades adicionais. As cinco foram implementadas. A deduplicação e o resumo automático foram implementados de forma deliberadamente leve, conforme a seção "O que não é esperado" do enunciado.

**Tabela 2 — Funcionalidades adicionais do enunciado**

| Item do enunciado | Implementação no VulnCase | Requisitos | Evidência |
|---|---|---|---|
| Associação com OWASP, CWE ou CVE | Categoria OWASP Top 10 (2021), identificador CWE com *link* para a base da MITRE, identificador CVE e nota CVSS informada manualmente. | RF14, RF23 | Testes `achados-registro` |
| *Dashboard* simples | Painel geral e por projeto, descrito no [documento 09](09-design-da-interface.md). | RF27, RF28 | Testes `painel`; passo 6 do roteiro de aceite |
| Deduplicação básica | Aviso de possível duplicata no registro e na edição: achados não encerrados do mesmo projeto com a mesma localização e o mesmo CWE ou com título parecido (similaridade por trigramas). O aviso não bloqueia nem mescla registros. | RF31 | Testes `achados-semelhantes` (11 casos) |
| Exportação de relatório | Exportação dos achados do projeto em CSV e relatório em PDF com resumo, indicadores, lista e detalhes dos abertos. | RF29, RF30 | Testes `relatorio-csv` e `relatorio-pdf` |
| Resumo automático dos achados | Resumo em texto, determinístico, gerado a partir dos indicadores, exibido nos painéis e no PDF. Não usa inteligência artificial. | RF32 | Testes unitários `resumo` (domínio) e teste `painel` |

## 4. Processo que a ferramenta apoia

O enunciado descreve sete etapas do tratamento de um achado. A Tabela 3 indica como cada etapa é apoiada.

**Tabela 3 — Etapas do problema real descrito no enunciado**

| Etapa | Como o VulnCase apoia | Requisitos |
|---|---|---|
| Registrar o achado | Formulário de registro com código gerado automaticamente. | RF12, RF13 |
| Classificar severidade | Severidade obrigatória, OWASP, CWE, CVE e CVSS. | RF12, RF14, RF23 |
| Associar evidências | Anexos (imagens, PDF, texto e capturas `.pcap`) com verificação de tipo, *hash* SHA-256 e *download* como anexo. | RF25, RF26, RNF14, RNF15 |
| Indicar responsável | Atribuição com controle por papel e propriedade. | RF15, RN04 |
| Acompanhar o status da correção | Máquina de estados, prazo com indicação de vencimento e fila ordenada por severidade e prazo. | RF16, RF24, RN09 |
| Documentar a remediação | Correção proposta, justificativas obrigatórias nas transições de encerramento e reabertura, comentários e histórico somente de inserção. | RF12, RF17, RF20, RF21 |
| Evitar repetições desnecessárias | Aviso de possível duplicata. | RF31 |

## 5. Relação com as disciplinas do módulo

A carga de demonstração contém achados fictícios para cada exemplo citado no enunciado, como mostra a Tabela 4. A origem do achado distingue análise de rede, teste de aplicação *web*, teste de aplicação móvel, revisão de código e análise de configuração.

**Tabela 4 — Exemplos do enunciado na carga de demonstração**

| Disciplina | Exemplo do enunciado | Achados de demonstração |
|---|---|---|
| Segurança de Redes | Riscos de exposição; vulnerabilidades em serviços | `REDE-0001` (Telnet com credenciais em texto claro), `REDE-0002` (autenticação por HTTP sem TLS), `REDE-0003` (PostgreSQL exposto), `REDE-0004` (SNMP com comunidade padrão) |
| Segurança de Aplicações Web | XSS; SQL Injection; CSRF; falhas de acesso | `WEB-0002` (XSS refletido), `WEB-0001` (SQL Injection), `WEB-0005` (CSRF na troca de e-mail), `WEB-0003` (rota administrativa sem autorização) |
| Segurança de Aplicações Móveis | Armazenamento inseguro; *insecure logging* | `MOB-0001` (credenciais em `SharedPreferences` sem criptografia), `MOB-0002` (cartão registrado no *logcat*) |
| Projeto e Desenvolvimento de Código Seguro | Falhas de implementação; *hardcoding*; vínculo entre vulnerabilidade e correção | `COD-0001` (chave de API no código-fonte), `COD-0002` (senhas sem *hash*), `COD-0003` (validação de entrada ausente), `COD-0004` (*token* de sessão no *log*), cada um com correção proposta e histórico |

O item "controles de segurança relacionados ao ciclo de desenvolvimento" também se reflete na construção da própria ferramenta: modelo de ameaças ([documento 05](05-modelo-de-ameacas.md)), verificação de segurança ([documento 08](08-verificacao-de-seguranca.md)) e integração contínua com análise estática, varredura de imagens e varredura dinâmica (seção 7 do [documento 04](04-arquitetura.md)).

## 6. Limites e exemplo de uso

O enunciado afirma que não se espera uma plataforma corporativa, integrações complexas nem automações em larga escala. O VulnCase respeita esses limites: roda em uma instância por equipe com Docker Compose, não importa resultados de ferramentas externas e não executa varreduras. A seção 7 do [documento 01](01-visao-e-escopo.md) lista os itens deliberadamente fora do escopo.

O exemplo de uso do enunciado corresponde ao roteiro de aceite do MVP, executado de ponta a ponta no [documento 07](07-criterios-de-aceite.md): um projeto é registrado, recebe achados de rede, aplicação e revisão de código, os achados percorrem o ciclo de correção e o painel do projeto consolida a situação. O roteiro também é executado automaticamente a cada *pull request*.
