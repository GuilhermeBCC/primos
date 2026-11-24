---
id: OP-995
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md secao 3.5; L-lib-018 (NP-completo em P sse P=NP) e L-pcx-007 (Cook-Reckhow) checados no site, Lean nao compilado aqui; dependem do mesmo elo ausente do L1 (clique NP-completo com reducao polinomial)
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-995 — Objetivo 7 Nota 2 e L4 de claims-certas podem citar L-lib-018 e L-pcx-007 do pequalnp como ingredientes

## Oportunidade

A Nota 2 do Objetivo 7 ("algoritmo polinomial para clique equivale a P = NP") pode citar `L-lib-018`, e o L4 de `research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md` (hoje "definição de coNP, de memória") pode citar `L-pcx-007` (Cook-Reckhow), ambos `checked` no pequalnp.com [LIDO — plain], como **ingredientes**.

## Por que vale

Troca duas afirmações "de memória" por IDs com Lean checado fora daqui. Não fecha nada sozinho: os dois dependem de "clique é NP-completo com redução polinomial", o elo que falta ao L1 e que nenhum lema do retrato enuncia (`impacto.md` §3.1b e §3.5).

## Custo estimado

Minutos: uma nota datada em cada lugar, com histórico. Caro só se alguém quiser compilar o Lean aqui.

## Critério de morte

Morre se o enunciado Lean de `L-lib-018` ou `L-pcx-007` não disser o que o plain diz, ou se o site tirar o `checked` deles.

## Busca de duplicata

`grep -l "L-lib-018|L-pcx-007" -r research/labs research/objetivos research/oportunidades` (GNU grep): só esta OP. Controle positivo pelo mesmo caminho: `L-lib-031` acha `claims-certas-2026-11-03.md`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
