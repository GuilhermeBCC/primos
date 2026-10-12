---
id: OP-898
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-231 (proposta 3 do executor cientifico-T231-s1, confirmada por critico-T231-s1)
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# OP-898 — FONTES-E-ESCRITA.md 2 nao tem classe para copia de fonte externa e validar.js de T-231 passa a reconhecer fontes-tNNN na raiz

## Oportunidade

`research/governanca/FONTES-E-ESCRITA.md` §2 não tem classe de superfície para cópia verbatim de fonte externa, e o `validar.js` candidato de T-231 (`RAIZ_FONTE_EXTERNA = /^fontes-t[0-9]+$/`) passa a reconhecer qualquer `fontes-tNNN/` na raiz como raiz válida desde que tenha sidecar; a afirmação cai se a norma já nomear uma superfície para isso.

## Por que vale

Há três convenções vivas para fonte externa: `research/evidencias/externas/` (PREC-C093, registro canônico), `research/tarefas/T-NNN/fontes-externas/` (T-079, T-080, T-226, T-229) e `fontes-t225/` na raiz, mantida por T-231. A decisão de T-231 de manter na raiz se sustenta pelos consumidores vivos com caminho fixo (`research/tarefas/T-228/outbox/codigo/conferir-oam.js:25`, os comandos de `research/tarefas/T-225/outbox/como-regenerar.md` l.19-33, e o modo raiz-viva dos `verifica-trechos.js` de T-225 e T-228), não pelo argumento de bytes: um sidecar com `alvo_sha256` resolveria os bytes também sob `research/` com a mesma isenção de validador, como `validar.js` já faz para `harness` (l.461-465). Com o candidato instalado, o próximo executor que criar `fontes-t232/` na raiz e der sidecar passa no portão: a ferramenta passa a codificar uma classe de superfície que nenhuma norma declarou. Perde-se, ao não fazer: o lugar da fonte externa continua escolhido por cada executor, e o portão abençoa a escolha.

## Custo estimado

Decisão de norma, do dono ou do arquiteto: escolher uma superfície, declarar `fontes-t225/` como exceção histórica ou como a classe, e restringir o regex do portão ao que a norma disser. Barato de escrever; caro só se a escolha mandar mover `fontes-t225/` (quebra os consumidores acima).

## Critério de morte

A tarefa derivada falha se, ao fim, `FONTES-E-ESCRITA.md` §2 continuar sem linha para cópia de fonte externa, ou se `validar.js` aceitar raiz de fonte externa com nome que a norma não declare (controle: plantar `fontes-t999/a.txt` com sidecar conforme e conferir que o portão faz o que a norma disser).

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "licen|copyright|redistrib|nascid|porta|fonte-externa|fontes-extern|fontes-t"` (critico-T231-s1, 2026-10-11): OP-265 (encerrada por PREC-C093) trata de fonte externa fora do bundle; OP-881 é a origem e nomeia a ausência de norma de passagem. Nenhuma pede a classe de superfície.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
