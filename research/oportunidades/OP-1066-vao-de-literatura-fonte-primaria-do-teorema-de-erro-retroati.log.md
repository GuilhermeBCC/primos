---
id: research.historico.oportunidades-op-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | sistema | T-322 propostas.md proposta 1, encaminhada por RC-T-322 (sub-crit-n); criada por sub-integ-o | criacao | achado em T-322 propostas.md proposta 1, encaminhada por RC-T-322 (sub-crit-n); criada por sub-integ-o: Vao de literatura: fonte primaria do teorema de erro retroativo da Cholesky (Higham 10.3/10.7, Higham 1990, Demmel LAWN 14, Rump e Jeannerod 2014) e Rump 2006 (verificacao de positividade) nao lidas; a duvida e se o enunciado vale sem A definida positiva a priori | fa9dd83dcfde |
| 2 | 2026-12-07 | revisor-integrador | sub-integ-o, T-322 | extensao | Corpo preenchido (oportunidade, valor, custo, criterio de morte, busca de duplicata) a partir de propostas.md de T-322 e RC-T-322; antes so havia o modelo | fa9dd83dcfde |
| 3 | 2026-12-07 | revisor-integrador | sub-integ-o, T-322 | correcao | A primeira passagem de preenchimento do corpo nao substituiu os comentarios do modelo (regex errada); a segunda aplicou o texto. Mesmo conteudo da entrada 2, so mecanico | a534eb9cf8eb |
| 4 | 2026-12-08 | planejador | oportunidades.js aceitar | reclassificacao | Perguntas 1-7 de planejador.md: (1) criterios vivos, nenhuma medicao ja os satisfaz (rascunho cholesky-ieee-sem-higham sem parecer); (2) morte reescrita no escopo da tarefa (verificar a rota por prova propria + ler fontes abertas), nao herdada verbatim; (3) artefatos existem: script cholesky-ieee-cota.js e saida arvore-c1000; (4) sem duplicata (grep OP-1066 e cholesky-ieee em tarefas/oportunidades so acha OP-1065/1066); (5) conserto nomeado; (6) cabe em um ciclo, sem emendar C-114 nem escrever em evidencias; (7) delta: fronteira.md do lab clique-maximo-espacos marco 2, omega(C1000.9)<=114 ate 2027-01-31, a tarefa tira condicao H1 do teto. Escopo ampliado vs OP: a rota IEEE do rascunho substitui a leitura de Higham como caminho principal; leitura de fonte primaria vira conferencia cruzada onde aberta. | 3e21cd4b08a7 |
| 5 | 2026-12-08 | planejador | tarefas.js create | reclassificacao | triada por sub-plan-p; aceita pelo planejador e encaminhada para T-324; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | b45753298445 |
| 6 | 2026-12-08 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-324 chegou a 'concluida' sem resolver OP-1066: sub-integ-s: T-324 concluida verificou a rota IEEE por prova propria e Rump 2006, mas Higham 10.3/10.7 e Rump-Jeannerod 2014 seguem [NAO ABERTO], criterio de morte da OP (fonte lida ou vao nao resolvido) nao decidido para Higham; H1 de C-114 nao foi tirada (rito FLUXO §12 nao executado, R1). | edfdeef0c864 |
