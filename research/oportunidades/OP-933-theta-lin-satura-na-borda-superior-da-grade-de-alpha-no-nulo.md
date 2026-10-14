---
id: OP-933
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-255 outbox/tabelas/out_nulo_7.txt (RC-T-255)
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-933 — theta_lin satura na borda superior da grade de alpha no nulo FIX (T-255)

## Oportunidade

Alargar a grade de alpha de `theta_de` (teto 1,2000) reduz a zero as réplicas FIX saturadas (23 de 2000 a 10^7, 2 de 2000 a 10^8, `awk` sobre `^FIX ` de `out_nulo_{7,8}.txt` de T-255) e move p95D de 10^7 em menos de 10 por cento.

## Por que vale

O p95D de 10^7 de T-255 (0,28207) coincide com `1,2 - mediana`: é lido sobre valor censurado (RC-T-255, achado 1). Reportar a fração saturada em toda medida de theta evita o mesmo artefato nas próximas.

## Custo estimado

Minutos por escala (0,09 a 0,11 s por réplica, resultado.md §7 de T-255), mais a_p de v2 uma vez.

## Critério de morte

Falha se, com a grade alargada, p95D de 10^7 mudar em mais de 10 por cento ou delta/p95D passar de 0,5 (então a saturação importava).

## Busca de duplicata

Busca por "satura" nas oportunidades via `node research/ferramentas/busca-literal.js`: não executada nesta sessão; duplicata não verificada.

## Decisão

<!-- preenchido pelo planejador (DEC-004) -->
