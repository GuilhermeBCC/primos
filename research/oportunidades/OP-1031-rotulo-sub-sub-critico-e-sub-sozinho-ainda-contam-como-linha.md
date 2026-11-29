---
id: OP-1031
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: RC-T-313 achado 1 (menor), integrador sub-orq-h
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# OP-1031 — rotulo sub-sub-critico e sub- sozinho ainda contam como linhagem no quorum (regex ^sub- tira uma vez so)

## Oportunidade

`ehNomeDePapel` em catraca-normativa.js tira `sub-` uma vez so, entao `sub-sub-critico` e `sub-` sozinho contam como linhagem; trocar `/^sub-/` por `/^(?:sub-)+/` fecha isso (RC-T-313 achado 1, menor).

## Por que vale

Fecha a ultima variante de nome de papel que passa o filtro. Menor: o filtro nunca foi barreira de independencia (DEC-014).

## Custo estimado

Uma linha de regex e um caso em research/testes/linhagem-rotulo.test.js; toca nivel 3, exige tres linhagens.

## Critério de morte

Morre se o conserto fizer `sub-orq-a` e `orq-a` deixarem de contar como duas linhagens, ou se exigir alterar ANCORAS.

## Busca de duplicata

Lido RC-T-313 e T-313/outbox/resultado.md secao 4; nenhuma OP anterior trata `sub-sub-`. Leitura, nao varredura.

## Decisão

**Aceita pelo planejador em 2026-11-29 por `sub-orq-i`.** Encaminhada para `T-314`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
