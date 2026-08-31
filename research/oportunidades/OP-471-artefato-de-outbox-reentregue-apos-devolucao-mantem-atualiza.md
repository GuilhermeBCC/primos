---
id: OP-471
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-059, conformidade por sub-agente-3-b
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-471 — artefato de outbox reentregue apos devolucao mantem atualizado_em antigo: T-059/outbox/resultado.md diz 2026-08-24 e foi editado em 2026-08-25 (evento 000019); outbox nao tem .log.md, logo a regra de acoplamento do cabecalho.schema nao alcanca e nenhuma ferramenta sincroniza

## Oportunidade

Todo artefato de `outbox/` reentregue depois de uma devolucao formal sai com
`atualizado_em` anterior a edicao que a devolucao exigiu, e nenhuma porta pega isso.

## Por que vale

**Medido em `research/tarefas/T-059/outbox/resultado.md` linha 12.** O front matter declara
`atualizado_em: 2026-08-24`. O evento `research/tarefas/T-059/eventos/000019-tarefa-transicao.md`
(`ocorrido_em: 2026-08-25T06:28:32.485Z`, ator `agente-2`) registra que a §2 e duas celulas da
tabela de fontes foram reescritas naquele dia. A data do cabecalho e falsa por um dia, e o
proprio documento e a unica fonte que um leitor futuro tem para saber quando a entrega parou
de mudar.

**Por que nenhuma porta pega.** `research/schemas/cabecalho.schema.md` §4 acopla
`atualizado_em` a *"a entrada correspondente no `.log.md`"* — mas artefatos de `outbox/` nao
tem `.log.md` (o rastro deles sao os eventos da tarefa), entao a regra nao alcanca e
`validar.js` nao reprova: `research:preflight` PASSA com o cabecalho velho (4179 documentos,
2026-08-26). O ciclo `devolvida -> reivindicada -> executando -> resultado_entregue` compara o
digest da `outbox/` para recusar reentrega sem conserto (`DEVOLUCAO_SEM_CONSERTO`), e portanto
**sabe** que os bytes mudaram — mas nao exige que a data no cabecalho acompanhe.

O que se perde ao nao fazer: a data de cabecalho de qualquer entrega que passou por devolucao
deixa de ser utilizavel para datar o conteudo, e a divergencia cresce com o numero de voltas.
T-059 teve duas (eventos 000010-000013 e 000016-000019).

## Custo estimado

Baixo, e ha duas vias. (a) `tarefas.js`, na transicao `executando -> resultado_entregue`,
reescrever `atualizado_em` dos arquivos da `outbox/` cujo digest mudou — o codigo ja computa
esse digest para `DEVOLUCAO_SEM_CONSERTO`; (b) `validar.js` reprovar quando
`atualizado_em` de um arquivo de `outbox/` for anterior ao `ocorrido_em` do ultimo evento
`resultado_entregue` da tarefa. (a) conserta, (b) so acusa. Caro seria migrar as entregas
antigas: nao proponho, porque reescrever data de artefato ja fechado apaga proveniencia.

## Critério de morte

A tarefa derivada falha se, depois da mudanca, uma tarefa de teste que passe por
`devolvida -> ... -> resultado_entregue` com edicao real na `outbox/` ainda terminar com
`atualizado_em` anterior a data dessa reentrega — ou se a mudanca reprovar/reescrever algum
artefato de `outbox/` que **nao** foi editado na volta.

## Busca de duplicata

`grep -h '^titulo:' research/oportunidades/OP-*.md | grep -i 'atualizado_em|front matter|cabecalho|devolu'`
em 2026-08-26: nenhum resultado. `OP-265` (encerrada) trata de fonte externa fora do bundle,
nao de cabecalho. Nenhuma das devolucoes de T-059 (eventos 000010 e 000016) nomeou este ponto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
