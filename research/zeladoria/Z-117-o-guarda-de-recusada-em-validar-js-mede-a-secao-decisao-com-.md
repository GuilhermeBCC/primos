---
id: Z-117
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: validar.js
origem: T-327 (PROP-T-327 proposta 4, confirmada por sub-orq1209-b); research/ferramentas/validar.js validateOpportunity
ator_fechamento: sub-orq1210-d
op: OP-1088
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Z-117 — o guarda de recusada em validar.js mede a secao ## Decisao com o comentario do template e passa com a secao intocada

## O que esta errado

O guarda de `recusada` em `research/ferramentas/validar.js` (`validateOpportunity`, mede `## Decisao` com no minimo 20 caracteres) conta o comentario HTML do template, que ja passa de 20 caracteres: OP `recusada` com a secao intocada PASSA, e a `arquivada` na mesma fixture REPROVA, porque o guarda novo desconta comentarios (medido por `research/tarefas/T-327/outbox/codigo/medir-recusada-placeholder.js`, saida em `tabelas/medir-recusada-placeholder.txt`). No acervo real o efeito e zero: das 100 `recusada` lidas por T-327, 100 tem texto real e 0 passam so pelo comentario.

## O menor conserto

Uma linha em `validateOpportunity`: descontar `<!-- ... -->` da secao `## Decisao` de `recusada`, como o guarda de `arquivada` ja faz. `validar.js` e nivel 3 (FLUXO §14): nao cabe a zelador editar; o item promove para tarefa com quorum de 3 linhagens.
