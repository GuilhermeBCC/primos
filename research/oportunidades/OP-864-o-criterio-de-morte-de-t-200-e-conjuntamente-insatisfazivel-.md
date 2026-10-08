---
id: OP-864
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-200 (parecer de merito de agente-3, 2026-10-07)
papel_alvo: diretor
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# OP-864 — o criterio de morte de T-200 e conjuntamente insatisfazivel com a suite congelada: a fixture de Z-071 pratica o ato que a clausula 2 manda recusar (juiz que abriu em_revisao cancela), entao todo conserto dispara a clausula 2 ou a clausula de npm test, e o objetivo (4) proibe mudar teste existente

## Oportunidade

O `criterio_de_morte` de T-200 (reescopo do diretor `agente-1`) junta a clausula "o ator que abriu ou fechou em_revisao ainda obtiver ok ... para falhou ou cancelada" com "`npm test` tiver fail que a corrida de controle no mesmo commit nao tem", e o objetivo (4) diz "sem que nenhum outro teste existente mude de estado"; mas dois testes da suite congelada praticam o ato que a primeira clausula manda recusar — `proposta sem decisao barra a revisao...` (T-700: o critico que abriu fecha `falhou`) e `Z-071: tarefa vinculada...` (T-772: o critico que abriu cancela). Todo conserto dispara uma das duas clausulas, ou muda teste existente. Falseavel: se existir copia de `tarefas.js` que recuse os atos da clausula 2 e deixe T-700 e Z-071 verdes sem mudar os testes, esta OP morre.

## Por que vale

Medido por `agente-3` em 2026-10-07 nos testes dirigidos (`node --require <scratchpad>/agente-3-T-200/hook.js --test --test-name-pattern="T-200|OP-081|OP-714|OP-362|proposta sem decisao|Z-071" research/testes/operacao.test.js`): copia do codigo com a copia do teste na forma pre-registrada (Z-071 com `critico-c` cancelando) deu 6 de 7, falha unica Z-071 com `QUORUM_INSUFICIENTE`; com a fixture ajustada (`diretor-c`), 7 de 7. O executor previu o caso T-700 no pre-registro e nao previu Z-071; o desvio foi declarado (RES-T-200 secao 3). E a mesma classe de OP-235 e OP-250 (criterio de morte insatisfazivel por construcao). O que se perde ao nao registrar: a proxima tarefa que feche uma aresta usada como atalho em fixture herda o mesmo dilema, e a leitura do resultado vira disputa sobre o criterio em vez de sobre o efeito.

## Custo estimado

Disciplina de planejamento, nao codigo: ao escrever criterio que proibe um ato, varrer a suite pelo ato (`grep` das transicoes da fixture) e declarar no proprio criterio quais testes sao ajuste esperado. Minutos por tarefa.

## Critério de morte

Morre se a varredura de T-200 mostrar que T-700 e Z-071 podiam ficar verdes, sem mudanca de teste, com uma guarda que recuse os atos da clausula 2.

## Busca de duplicata

`grep -l -E "ciclo-tarefa" research/oportunidades/*.md` trouxe, entre outros, OP-235 e OP-250, cujo titulo e cuja decisao foram lidos: sao a mesma classe (criterio insatisfazivel por construcao) em T-053 e T-076, tarefas cientificas; nenhuma trata de T-200 nem de fixture de teste. `grep -l -E "T-200" research/oportunidades/*.md` (antes desta rodada): OP-624, OP-639, OP-721, OP-777, OP-783, OP-856 — titulos lidos, nenhum sobre o criterio de morte.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
