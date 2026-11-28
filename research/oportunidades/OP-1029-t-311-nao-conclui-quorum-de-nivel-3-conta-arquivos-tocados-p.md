---
id: OP-1029
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: integrador-T311-s1: tarefas.js transition concluida T-311 recusou QUORUM_N3_INSUFICIENTE; catraca-normativa.js quorum --id T-311 deu 1 linhagem com papel
papel_alvo: planejador
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1029 — T-311 nao conclui: quorum de nivel 3 conta arquivos tocados por outro ator na janela (consolidacao DEC-013) e exige tres linhagens

## Oportunidade

T-311 esta `bloqueada` com a conformidade aprovada, porque `tarefas.js transition --status concluida` recusa com `QUORUM_N3_INSUFICIENTE`: a janela de execucao dela contem edicoes de 5 arquivos de nivel 3 (`AGENTS.md`, `validar.js`, `catraca-normativa.test.js`, `catraca-normativa.js`, `tarefas.js`), datadas por `git log` em 2026-11-28 17:49 e 17:55, feitas pela consolidacao de `DEC-013` fora do rito de tarefa e nao pelo executor de T-311 (nao verifiquei autoria por diff). Medido por `node research/ferramentas/catraca-normativa.js quorum --id T-311`: 1 linhagem com papel, de 3 exigidas.

## Por que vale

Sem destino, T-311 nao conclui: OP-670 e OP-1020 ficam `em_tarefa` e o criterio de morte (d) dela nao fecha. A cobranca olha arquivo tocado na janela sem atribuir quem tocou; sob `DEC-013` a norma muda fora de tarefa enquanto tarefas vivem, entao toda tarefa aberta nesse periodo cai na mesma recusa. A propria recusa lista `critico-T311-s1` e `integrador-T311-s1` como nome de papel e nao de linhagem (FLUXO.md §1 manda `sub-<orquestrador>-<letra>`).

## Custo estimado

Uma tarefa de nivel 3 sobre `tarefas.js` (`arquivosNivel3Tocados`, `exigirQuorumNivel3`), que exige tres linhagens; ou refazer as etapas critico e integrador de T-311 com tres orquestradores distintos.

## Critério de morte

Morre se for medido que o executor de T-311 editou de fato esses arquivos (a recusa esta certa e o conserto e obter tres linhagens), ou se `catraca-normativa.js quorum --id T-311` passar a dar tres linhagens.

## Busca de duplicata

integrador-T311-s1, 2026-11-28: nao feita; duplicata nao verificada. Ressalva declarada.

## Decisão

**Aceita pelo planejador em 2026-11-28 por `sub-orq-p`.** Encaminhada para `T-312`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Aceita** pelo planejador `sub-orq-p`, 2026-11-28. Critério: `DEC-014` decidiu que subagente independente conta como linhagem própria; o menor conserto está nomeado (`linhagensDaTarefa` conta o rótulo completo normalizado, nome de papel puro continua não contando, `ANCORAS` e `ANCORAS_SHA256` intocados) e cabe num ciclo. Esta OP pede também 'tarefa de nível 3 sobre `tarefas.js`'; o conserto escolhido não toca `tarefas.js`, só `catraca-normativa.js`. Duplicata: `grep -rlE 'linhagensDaTarefa|QUORUM_N3_INSUFICIENTE|exigirQuorumNivel3|DEC-014' research/oportunidades research/tarefas` (sem `.log.md`, `eventos`, `bundle`) achou `OP-701` (sem_desfecho, rota mtime/janela) e `OP-780` (aceita, teste da janela): nenhuma trata da contagem de rótulo; controle positivo: o mesmo comando reencontrou a própria `OP-1029` e `T-177/tarefa.md`. Denominador: 2061 entradas em `research/oportunidades` (`ls | wc -l`).
