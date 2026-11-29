---
id: RC-T-314
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-314
ator: sub-orq-k
severidade: menor
estado: aberta
origem: T-314
criado_em: 2026-11-29T01:48:51-03:00
atualizado_em: 2026-11-29T01:48:51-03:00
---

# RC-T-314 — T-314 sustenta o conserto do filtro de papel; contagem de linhas do resultado errada

## Contrato e execução

Prometido: trocar `/^sub-/` por `/^(?:sub-)+/` em `ehNomeDePapel`, rotulo vazio vira nome de papel, caso (h) novo, (a) a (g) e ANCORAS intactos. Medido por mim: `diff -a` entre `git show addfb531:research/ferramentas/catraca-normativa.js` e o arquivo atual mostra so a linha de `ehNomeDePapel` mais um comentario; `git diff --numstat addfb531 -- research/testes/linhagem-rotulo.test.js` -> `13 0` (so acrescimo, (a) a (g) intactos); `npm test` -> tests 574, pass 566, fail 0, skipped 8; `node research/ferramentas/catraca-normativa.js` -> PASSOU, 29 ancoras. Sensibilidade: copia no scratchpad com a catraca de `addfb531` e o teste novo -> (h) falha; contra o arquivo atual `node --test research/testes/linhagem-rotulo.test.js` passa. Lacuna: so a contagem de linhas abaixo.

## Achados

1. `menor`: `outbox/resultado.md` diz 12 linhas acrescentadas no teste; `git diff --numstat addfb531` da 13. Os diffs contra HEAD que o resultado cita dao vazio porque o autocommit ja pegou as edicoes; a base valida e `addfb531`. Nao altera a conclusao nem o codigo. Menor conserto: corrigir para 13 e a base para `addfb531`. Nao pede devolucao.

## Explicação rival

O filtro ja nao era barreira de independencia (DEC-014); a explicacao rival e que o conserto seja cosmetico. Nao e: antes, `sub-sub-critico` e `sub-` contavam como linhagem, e (h) falha na catraca antiga.

## O que não caiu

Rotulo vazio apos trim deixar de contar e correto: nao identifica contexto de subagente. `sub-orq-a`, `orq-a` e `sub-sub-orq-a` continuam tres linhagens (assercao de (h)); `sub-sub-critico` e `sub-` caem em nomeDePapel; `critico-t311-s1` nao e tocado pela regex. ANCORAS e ANCORAS_SHA256 sem diff (so a linha 288 muda). Nao medi o rotulo vazio isolado: o executor tambem nao testou; nao muda a conclusao.

## Oportunidades

Nenhuma nova.
