---
id: OP-395
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-048 (RES-T-048 4.4 M4), confirmado por agente-2 no parecer RC-T-048
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-395 — labs.js:187 grava origem literal 'labs.js atualizar' em todos os caminhos, entao no lab.log.md o encerramento -- a transicao destrutiva -- e indistinguivel de uma edicao de campo qualquer

## Oportunidade

`labs.js:187` grava `origem: "labs.js atualizar"` em **todos** os caminhos, inclusive quando o
comando foi `encerrar`, entao no `lab.log.md` a transicao destrutiva e indistinguivel de uma
edicao de campo qualquer.

## Por que vale

Medido em `T-048` §4.4 (M4) e reproduzido por `agente-2` ao emitir `RC-T-048`. Depois de
`labs.js encerrar --lab caminho-b --ator agente-1 --desfecho abandonada`, a entrada gravada e:

```
| 5 | 2026-08-25 | agente-1 | labs.js atualizar | correcao | campos atualizados: lab, ator, desfecho, estado | ... |
```

O unico sinal de que um lab foi **encerrado** esta dentro da prosa da coluna `motivo`. O que
se perde ao nao fazer e a auditabilidade do encerramento pelo proprio registro que existe para
audita-lo — e o encerramento e a unica transicao destrutiva de `labs.js` (`OP-056`).

Severidade `menor` conforme medido: nenhum dado e perdido, so fica ilegivel por consulta.

A segunda metade do achado original de `T-048` §4.4 (M4) — `| 2 | undefined |` na coluna
`data` de `research/labs/caminho-b/lab.log.md` — **nao** entra aqui: e `OP-069`
(`historico.js` grava a data literal `undefined` quando chamado como modulo), ja registrada e
`encerrada`.

## Custo estimado

Trivial na ferramenta: `atualizar` recebe qual comando a chamou e grava
`labs.js encerrar` quando for o caso. O que encarece marginalmente e que `lab.log.md` e
append-only: as 51 entradas ja gravadas ficam como estao, e a correcao so vale dali para
frente.

## Critério de morte

Rodar `labs.js encerrar` num lab com historico e ler a ultima entrada de `lab.log.md`: se a
coluna `origem` disser `labs.js atualizar`, a tarefa derivada falhou.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

Encerrada em 2026-08-25. `encerrar` identifica a chamada para `atualizar` com
`origem_historico: labs.js encerrar`; a regressao le a ultima entrada e confere a origem
estruturada, sem reescrever entradas historicas anteriores.
