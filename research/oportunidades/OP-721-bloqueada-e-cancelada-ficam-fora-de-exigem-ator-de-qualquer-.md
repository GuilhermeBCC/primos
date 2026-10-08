---
id: OP-721
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: T-183
criado_em: 2026-09-10
atualizado_em: 2026-10-08
---

# OP-721 — bloqueada e cancelada ficam fora de EXIGEM_ATOR: de qualquer estado de trabalho se bloqueia e cancela sem --ator, e cancelar ser ato do diretor e so norma (medido em RC-T-183)

## Oportunidade

`bloqueada` e `cancelada` estao fora de `EXIGEM_ATOR` (`research/ferramentas/tarefas.js:789`), e nos
estados sem claim lease o ator efetivo e so `options.ator` (`tarefas.js:1204`). Por isso, de qualquer
estado de `BLOQUEAVEIS` se bloqueia so com `--oportunidade`, sem `--ator` e sem `--reason`, e de
`bloqueada` se cancela sem `--ator` e sem ser diretor: o evento grava `ator: null`. Falseavel: se
uma transicao para `bloqueada` ou `cancelada` sem `--ator` for recusada, esta OP morre.

Medido por `agente-1` em RC-T-183, raiz temporaria, 2026-09-10T21:58:55Z (`tarefas.js` `03082d8b`)
e 21:58:57Z (base `efd78a29`):

| aresta | base `efd78a29` | `03082d8b` |
|---|---|---|
| `contexto_pendente -> bloqueada`, so `--oportunidade` | `INVALID_TRANSITION` | PASSOU, `ator: null`, motivo `"Transicao operacional."` |
| `montando_contexto -> bloqueada`, so `--oportunidade` | PASSOU, `ator: null` | PASSOU, `ator: null` |
| `bloqueada -> cancelada`, `--reason`, sem `--ator` | PASSOU, `ator: null` | PASSOU, `ator: null` |

## Por que vale

A norma da ao diretor a decisao de sair do bloqueio (`FLUXO.md` §3-ter; `DESPERTAR.md:374`), e a
separacao de atores so mede alguma coisa com identidade no ledger. Um cancelamento com `ator: null`
apaga de quem foi a decisao. T-183 descartou a saida (a) de OP-714 exatamente por "cancelamento sem
ator registrado", e a medicao acima mostra que o mesmo ja passa em dois passos por `bloqueada`. Sem
isto, quem cancelou ou bloqueou continua sem rastro sempre que o chamador omitir `--ator`.

## Custo estimado

Pequeno no codigo: um portao de identidade para `bloqueada` e `cancelada` separado de
`exigirSeparacao`. Ele NAO pode entrar em `EXIGEM_ATOR` sem mais: `despertar.js:1093` registra que
`bloqueada` fica fora dali para que a separacao nao barre a saida de quem esta barrado. O custo real
esta nos chamadores e testes que transicionam sem `--ator`, a medir antes de propor.

## Critério de morte

A tarefa derivada falha se, depois dela, `transition --status bloqueada --oportunidade OP-NNN` ou
`--status cancelada --reason X` sem `--ator` ainda passar numa raiz temporaria; ou se um ator
barrado por separacao perder a saida `bloqueada` (os testes OP-081 e OP-714 de
`research/testes/operacao.test.js` ficarem vermelhos); ou se `npm test` tiver fail.

## Busca de duplicata

`grep -l -E "EXIGEM_ATOR" research/oportunidades/*.md`: li so os nomes dos 10 primeiros (OP-221,
OP-269, OP-302, OP-323, OP-387, OP-405, OP-406 e logs), todos sobre separacao entre montador,
executor e juizes, nao sobre identidade em `bloqueada`/`cancelada`; o corpo deles nao foi lido.
`grep -l -E "sem ator registrado|bloqueio sem ator|cancelamento sem ator" research/oportunidades/*.md`:
so OP-714, que e a origem do argumento.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-200`.

Agrupada com `OP-639` (mesmo arquivo, mesma família: transição sem o ator que a separação exige). Premissa reconferida por `grep -n EXIGEM_ATOR research/ferramentas/tarefas.js` em 2026-09-24: `bloqueada` e `cancelada` continuam fora do conjunto (linha 814).

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Evento de transição com `ator: null` fere a separação de atores, que é a condição 4 da barra. `tarefas.js` está em `ARQUIVOS_ANCORADOS`, então a tarefa derivada terá quórum de nível 3. Os testes `OP-081` e `OP-714` de `operacao.test.js` já estão na morte como controle.

Seis perguntas: (1) vivo pela leitura: `tarefas.js:789` e `:1204`; (2) morte observável; (3) código existe; (4) sem duplicata; (5) conserto nomeado (incluir em `EXIGEM_ATOR`); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
