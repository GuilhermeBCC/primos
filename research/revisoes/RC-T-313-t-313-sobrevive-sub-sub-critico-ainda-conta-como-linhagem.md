---
id: RC-T-313
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-313
ator: sub-orq-g
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-11-29T01:03:32-03:00
atualizado_em: 2026-11-29T01:03:32-03:00
---

# RC-T-313 — T-313 sobrevive; sub-sub-critico ainda conta como linhagem

## Contrato e execução

Prometido: `rotuloDe` normaliza acento sem tirar `sub-`; filtro de papel compara com e sem `sub-`; testes (d) a (g) com (d),(e),(g) vermelhos contra a base. Medido por mim: a entrega ja foi absorvida pelo autocommit 98cd699d, entao a base e `f4e1e5f8` (salva em `scratchpad/catraca-base.js`); com `node --require pre.js --test research/testes/linhagem-rotulo.test.js` a base da `tests 7, pass 4, fail 3` e o codigo novo `tests 7, pass 7, fail 0`. (f) passa na base, como o executor declarou: guarda de regressao. Lacuna: `sub-sub-critico` segue contando.

## Achados

1. menor. `ehNomeDePapel` tira `sub-` uma vez so: `node scratchpad/borda.js` da `sub-sub-critico` em `linhagens` (conta) e `Crítico`, `CRÍTICO`, `sub-critico`, `SUB-Diretor`, `sub-Crítico`, `Sub-Orquestrador` em `nomeDePapel`. Nao bloqueia: DEC-014 diz que a linhagem e o rotulo do subagente e o filtro nunca foi barreira de independencia; `sub-sub-critico` e rotulo plausivel de subagente aninhado e quem quisesse burlar usaria `sub-orq-z`. Menor conserto: trocar `/^sub-/` por `/^(?:sub-)+/`, se o dono quiser. Tambem `sub-` sozinho conta (mesma natureza).

## Explicação rival

Rival: a mudanca de (d),(e),(g) seria artefato de teste. Excluida: o teste usa `linhagensDaTarefa` real sobre eventos em disco sintetico e reprova a base.

## O que não caiu

`rotuloDe` nao colapsa distintos: `sub-orq-a`, `orq-a` e `critico-t311-s1` seguem separados (teste (f) e borda.js); `Crítico` e `critico ` caem em nomeDePapel. (a),(b),(c) intactos e verdes. `node research/ferramentas/catraca-normativa.js`: PASSOU, 29 ancoras. `npm test`: tests 573, pass 565, fail 0, skipped 8. `catraca-normativa.js quorum --id T-313`: critico e integrador AUSENTES ate as transicoes seguintes, esperado.

## Oportunidades

Opcional: endurecer o regex de `sub-` repetido (achado 1); nao registrado como OP por ser menor e dentro de DEC-014.
