---
id: T-146
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-146
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa derivada FALHA se qualquer um destes ocorrer: (a) com duas tarefas `bloqueada`, uma por OP `aberta` e outra por OP `encerrada`, o despertar servir a de OP aberta primeiro; (b) a ordem servida nao carregar o id e o estado da oportunidade do bloqueio; (c) uma tarefa bloqueada por OP-378 passar a ser servida (a exclusao existente tem de sobreviver); (d) `npm test` ou `validar.js` regredirem; (e) o filtro de ator (quem bloqueou nao decide o proprio reescopo) deixar de valer.
criado_em: 2026-09-01T20:18:56.480Z
atualizado_em: 2026-09-01T20:37:31.933Z
---

# T-146 — o degrau 12 do despertar serve tarefa bloqueada sem olhar se a oportunidade que a bloqueou ja fechou: 13 das 21…

## Objetivo

Se `despertar.js` (degrau 12, `despertar.js:950-975`) passar a (a) servir primeiro as tarefas `bloqueada` cuja oportunidade de bloqueio ja esta `encerrada` ou `recusada` e (b) dizer na ordem qual e o estado dessa oportunidade, entao o diretor da rodada deixa de reavaliar bloqueios que ja cairam e as 13 tarefas hoje presas atras de OP fechada saem de `bloqueada` pelo proprio fluxo, sem ato manual.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md (OP-564). Por que vale: Medido em 2026-09-01 sobre `research/tarefas/` (145 tarefas, 21 em `bloqueada`): Custo estimado pela oportunidade: Pequeno: uma funcao em `despertar.js` (ler o estado da OP do ultimo bloqueio, ja localizada por `ultimoBloqueio`), ordenar as bloqueadas por "OP fechada primeiro, depois mais antiga", e acrescentar `oportunidade` e `estado_da_oportunidade` ao `porque`/campos da ordem; um teste de regressao em `research/testes/operacao.test.js` com duas tarefas bloqueadas (OP aberta e OP encerrada) conferindo qual e servida e o que a ordem diz. O que a torna cara e so o rito: bundle, parecer de merito e conformidade, como toda mudanca em ferramenta do fluxo. **Fora de escopo, e declarado:** mudar a POSICAO do degrau 12 na escada e norma (`FLUXO.md`), nao ferramenta — se o planejador entender que a ordenacao nao basta, isso e outra oportunidade. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada FALHA se qualquer um destes ocorrer: (a) com duas tarefas `bloqueada`, uma por OP `aberta` e outra por OP `encerrada`, o despertar servir a de OP aberta primeiro; (b) a ordem servida nao carregar o id e o estado da oportunidade do bloqueio; (c) uma tarefa bloqueada por OP-378 passar a ser servida (a exclusao existente tem de sobreviver); (d) `npm test` ou `validar.js` regredirem; (e) o filtro de ator (quem bloqueou nao decide o proprio reescopo) deixar de valer. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
