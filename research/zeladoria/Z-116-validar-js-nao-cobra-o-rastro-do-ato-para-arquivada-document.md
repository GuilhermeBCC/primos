---
id: Z-116
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: validar.js
origem: T-327 (PROP-T-327 proposta 3, confirmada por sub-orq1209-b); research/ferramentas/validar.js
ator_fechamento: sub-orq1210-d
op: OP-1088
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Z-116 — validar.js nao cobra o rastro do ato para arquivada: documento posto em arquivada a mao, com a secao ## Decisao preenchida, passa

## O que esta errado

`research/ferramentas/validar.js` aceita OP em `arquivada` sem nenhuma entrada de historico com origem `oportunidades.js arquivar`: o teste `T-327: validar.js aceita arquivada com motivo escrito em ## Decisao` monta o documento so com a entrada de criacao e o validador o aceita (`research/tarefas/T-327/outbox/tabelas/novo-teste-com-conserto.txt`, teste 8 de 11). Diferente de `sem_desfecho`, que exige o rastro. Como `arquivada` e terminal e nao tem aresta de volta, arquivar a mao e irreversivel pelas ferramentas e sem rastro do `--papel`.

## O menor conserto

Exigir em `validateOpportunity` a entrada `oportunidades.js arquivar` no `.log.md` da OP arquivada, com data de corte se alguma arquivada a mao existir antes (conferir `node research/ferramentas/oportunidades.js listar --estado arquivada` na hora). `validar.js` e nivel 3 (FLUXO §14): nao cabe a zelador editar; o item promove para tarefa com quorum de 3 linhagens.
