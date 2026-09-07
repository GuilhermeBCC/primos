---
id: T-109
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-109
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se **todo** mutante do catalogo que diverge do lado (A) tambem discordar do predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na faixa `n` de 201 a 2000; nesse caso `E10` e caso isolado, o resultado e a contagem de mutantes por classe de visibilidade, e a secao 7 de `T-086` nao generaliza.
criado_em: 2026-08-25T03:44:38.527Z
atualizado_em: 2026-09-07T06:35:16.003Z
---

# T-109 — medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte

## Objetivo

a cegueira que `T-086` secao 7 mediu em `E10` — divergencia estritamente unilateral e concordancia perfeita sobre o predicado `v > 0` — vale para a classe dos mutantes que so tocam o valor do `carry`, ou e particular de `E10`.

## Instrucoes

Proposta pelo executor de T-086, confirmada por codex-root. Motivo declarado: medido em `[3c]` de `outbox/tabelas/saida-verificacao.txt:143-145`: `E10` sobe em CRITERIO DE MORTE: falha se **todo** mutante do catalogo que diverge do lado (A) tambem discordar do NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
