---
id: OP-929
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-250
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-929 — Nulo de sinais aleatorios de T-250 a 10^9 tem media -3,9 EP e sd 0,77 do sigma_previsto: origem nao explicada

## Oportunidade

Nas 40 replicas do nulo de T-250 a 10^9 a media de mu e -6,7e-5 (-3,9 erros-padrao, calculo do RC-T-250) e o sd e 1,08e-4, 0,77 do sigma_previsto 1,40e-4; a causa esta numa propriedade do estimador mu (detrend), nao no acaso.

## Por que vale

O p95 do criterio de T-250 depende do centro e da escala do nulo; se o nulo esta mal-centrado, o criterio de morte mede outra coisa.

## Custo estimado

Minutos: as 41 linhas SEED estao em T-250/outbox/tabelas/out_nulo_9.txt; comparar com a forma de S2 em logdetrend e com T-245 a 10^7 e 10^8.

## Critério de morte

Morre se a media do nulo de 400 replicas (T-252) ficar a menos de 2 EP de zero e o sd a menos de 10% de sigma_previsto.

## Busca de duplicata

busca-literal em research/oportunidades por "sigma_previsto": nao reexecutada por mim neste registro; verificar na triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
