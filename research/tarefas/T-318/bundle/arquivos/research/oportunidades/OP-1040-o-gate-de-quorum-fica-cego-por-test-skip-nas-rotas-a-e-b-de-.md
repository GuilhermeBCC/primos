---
id: OP-1040
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: T-317 outbox/resultado.md secao 5 (caso QI), reexecutado por sub-orq-x
papel_alvo: planejador
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1040 — o gate de quorum fica cego por test.skip nas rotas A e B de T-196 mais a lista do teste (i) de T-317: caso QI aceita 1 linhagem (T-317)

## Oportunidade

Em fixture, reescrever o corpo de `exigirQuorumNivel3`, recalcular `CORPOS_DIGESTOS`, `CORPOS_SHA256` e o espelho no teste, marcar `test.skip` nas rotas A e B de T-196 e tirar os nomes delas da lista do teste (i) de T-317 faz `concluida` fechar com UMA linhagem, com a catraca verde e o gate de quorum do preflight verde (caso QI de `research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js`). Reexecutado por sub-orq-x em 2026-11-30 com `T317_SP=<scratchpad> node research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js Q0,LC,QC,QI`: QI `gate_quorum` exit 0, 20 passam, 0 falham; `catraca_da_copia_exit` 0; `concluida_exit` 0. Controles na mesma rodada: Q0 aceito (22 de 22), LC recusado (17 passam, 5 falham, concluida exit 1), QC recusado (18 passam, 4 falham, concluida exit 1).

## Por que vale

OP-1037 cobre o conferidor (QG e LE: `conferir`, `conferirCorpos`, `digestoDosCorpos`, `janelaDe`, `normalizar`), nao o gate de testes. QI e o caso em que o gate do preflight (`research:testes-quorum`, filtro por nome em `package.json`) fica cego: o parecer RC-T-317 achado 3 registrou que o portador era parcial. Sem portador proprio, o limite fica so em prosa no resultado de T-317, secao 5.

## Custo estimado

Baixo a medio. Candidatos, sem decidir: teste que falha se o numero de testes selecionados pelo filtro cair abaixo de um piso; teste que falha se existir `test.skip` ou `skip:` nas rotas A e B. Limite conhecido: quem edita os tres arquivos de nivel 3 juntos pode reescrever o guarda tambem (circularidade que OP-1037 ja descreve); o ganho e tornar o ato mais largo e visivel, nao impossivel.

## Critério de morte

Morre se o caso QI, reexecutado pelo mesmo script na copia com o conserto, passar a ser recusado (preflight ou `concluida`) mantendo Q0 aceito, ou se a decisao registrada declarar que o laco do gate de testes fica aberto por desenho e que o quorum de 3 linhagens e o gate.

## Busca de duplicata

Busquei por leitura, nao por varredura de ausencia: relacionadas OP-1035 (origem, encerrada pelo ato de T-317), OP-1037 (conferidor, QG e LE, cobertura parcial), OP-1034 (afrouxamento por adicao), DEC-014 (independencia dos rotulos). Nenhuma delas nomeia `test.skip` das rotas A e B nem a lista do teste (i). Nao afirmo ausencia: nao rodei busca com controle positivo.

## Decisão

**Aceita pelo planejador em 2026-11-30 por `sub-orq-y`.** Encaminhada para `T-318`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
