---
id: research.historico.oportunidades-op-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# Histórico — OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-30 | sistema | T-317 outbox/resultado.md secao 5 (caso QI), reexecutado por sub-orq-x | criacao | achado em T-317 outbox/resultado.md secao 5 (caso QI), reexecutado por sub-orq-x: o gate de quorum fica cego por test.skip nas rotas A e B de T-196 mais a lista do teste (i) de T-317: caso QI aceita 1 linhagem (T-317) | 553e26554cb3 |
| 2 | 2026-11-30 | revisor-integrador | sub-orq-x | extensao | sub-orq-x preenche o corpo da OP-1040 a partir da reexecucao de QI, Q0, LC e QC de T-317 e do achado 3 de RC-T-317, porque OP-1037 cobre so QG e LE e o gate cego por test.skip nao tinha portador proprio. Nenhum campo de estado mudou. | 38593c6346fc |
| 3 | 2026-11-30 | planejador | oportunidades.js aceitar | reclassificacao | Nao duplicata: OP-1037 cobre o conferidor (QG e LE), OP-1035 esta encerrada por T-317, OP-701 e OP-639 tratam de utimes e de em_revisao->falhou; nenhuma nomeia test.skip nas rotas A e B nem a lista do teste (i). Criterio de morte falseavel (QI recusado, Q0 aceito) e do escopo conserto. Conserto candidato nomeado, cabe num ciclo. | e942710831bc |
| 4 | 2026-11-30 | planejador | planejar.js | reclassificacao | triada por sub-orq-y; aceita pelo planejador e encaminhada para T-318; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | c28f9b9877ac |
| 5 | 2026-11-30 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-318/outbox/resultado.md — sub-orq-ab: T318_SP=<scratchpad> node exp-quorum-e-laco-t318.js Q0,QI numa copia por worktree do HEAD 47d53f48 com os 6 arquivos alterados por cima -> Q0 catraca exit 0, concluida_exit 0, estado concluida (ACEITO); QI catraca exit 1 por testes-quorum:perdoado, concluida_exit 1, estado em_conformidade (RECUSADO). Criterio de morte da OP, QI passar a ser recusado mantendo Q0 aceito, bateu; LC e QC recusados reproduzidos pelo critico sub-orq-aa em RC-T-318. Ressalva: o piso do laco que sobra e 6 edicoes em 3 arquivos (caso QZ, corpo das rotas esvaziado por return), nao 8 ou 11, e segue aberto em OP-1043, OP-1044 e OP-1041. Artefato produzido por sub-orq-z | d83a6a69a15a |
