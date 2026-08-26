---
id: Z-007
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: tarefas.js
origem: T-107
ator_fechamento: agente-3
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-007 — motivo de transicao com quebra de linha corrompe a cadeia de eventos de tarefas.js: eventToMarkdown grava o motivo inteiro no corpo e assina o hash sobre ele, eventFromFile o recaptura com regex de flag m onde o ancora fim de LINHA, so a primeira linha volta, e verifyEvents passa a dar EVENT_CHAIN_CORRUPT em toda leitura da tarefa

## O que esta errado

`research/ferramentas/tarefas.js` linha 341, em `eventFromFile`: o motivo e recuperado do corpo
por `body.match(/^## Motivo\r?\n\r?\n([\s\S]*?)(?:\r?\n## |$)/m)`, e a flag `/m` faz o ancora de
fim casar **fim de linha**. A captura nao-gulosa para entao na primeira quebra de linha.
`eventToMarkdown` (linha 334) grava o motivo **inteiro** no corpo e `eventHash` (linha 141)
assina sobre o motivo inteiro; o leitor devolve so a primeira linha, o hash recalculado diverge,
e `verifyEvents` (linha 373) passa a responder `EVENT_CHAIN_CORRUPT` em **toda** leitura daquela
tarefa — `show`, `verify`, `recover` e o proprio despertar incluidos.

**Medido em 2026-08-26**, por mim, executando o rito de T-107: `transition --status devolvida`
com um `--reason` de 4.388 B em cinco paragrafos gravou o evento `000013`, moveu
`estado_operacional` para `devolvida` **e entao** respondeu `[EVENT_CHAIN_CORRUPT] Hash invalido
no evento 13`. O motivo recapturado tinha 856 B — exatamente a primeira linha. A transicao ficou
aplicada e a cadeia ficou ilegivel na mesma chamada. O campo `motivo` do YAML ja e achatado por
`.replace(/\r?\n/g, " ")` na linha 332; o corpo nao e, e e o corpo que o leitor le.

O comentario da linha 342 ja avisa que campo de payload que some no round-trip aparece como
"Hash invalido" e se le como adulteracao da cadeia. Este e o mesmo modo de falha uma camada
abaixo: nao e campo que some, e **conteudo do mesmo campo** que some.

Rollback feito e declarado: copiei o evento `000013` para fora da arvore, removi o arquivo,
rodei `recover`, e `verify` voltou a `ok: true` com 12 eventos em `em_conformidade` — o mesmo
`atualizado_em` de antes. Reexecutei a devolucao com o motivo em linha unica e passou. Nenhum
hash foi escrito a mao e nenhuma decisao mudou.

## O menor conserto

Em `research/ferramentas/tarefas.js` linha 341, fazer o ancora de fim deixar de ser por linha:
`body.match(/^## Motivo\r?\n\r?\n([\s\S]*?)(?:\r?\n## [\s\S]*)?$/)` sem a flag `m` no ancora, ou
equivalente que consuma ate o fim do corpo. Um caractere de flag decide se o ledger aceita
motivo de mais de uma linha.

Ate la o contorno e de conduta e nao esta escrito em lugar nenhum: **`--reason` sempre em linha
unica**. `DESPERTAR.md` secao 5 exige `--reason` que "diga o que aconteceu" e nao avisa que uma
quebra de linha inutiliza a cadeia da tarefa.
