---
id: OP-1047
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: claims-certas §93 (M281, M284), 2026-12-02: sem o teto 30, os bits escolhem c com 2^30.6 a 2^35.7 ramos contados que não acaba; e c com 2^26.7 ramos leva 2031 vezes o tempo de c = 0 com menos consultas. Os bits contam m − maior − lr, não o custo.
destino: lab
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1047 — Corte automático: critério que estime o custo das peças (consultas e tempo de enumeração), contra a v3 com teto 30

## Oportunidade

Um critério de escolha de c que estime o custo das peças (consultas do B&B por peça e tempo de enumeração dos ramos), no lugar de bits = m − maior − lr com teto 30, fica no melhor c fixo em pelo menos tantos grafos quanto a v3 e nunca escolhe um c que não acaba onde a v3 acaba, sem teto ajustado à mão.

## Por que vale

A v3 depende do teto 30, escolhido nos dados da §90; a §93 mostra que sem ele os bits escolhem, em 4 de 24 grafos, um c com 2^30.6 a 2^35.7 ramos contados que não acaba com 2700 s (M281, `c93/j93.txt`). A régua de consultas não vê a enumeração: na controle de 6 G(31,0.7), c = 1 é o melhor em consultas e leva 672190 ms contra 331 ms de c = 0 (M284). Sem um critério de custo, a regra fica presa a um limiar empírico e a uma régua que ignora parte do tempo.

## Custo estimado

[juizo] Horas de máquina: as rodadas de c fixo da §92 e da §93 já existem (`c92/`, `c93/`) e servem de conjunto de treino e teste; o caro é um conjunto novo fora da amostra (a §93 levou cerca de 2 h para 24 grafos × 3 c, saída do job em `c93/`).

## Critério de morte

Num conjunto novo pré-registrado, o critério novo fica no melhor c fixo em menos grafos que a v3, ou escolhe um c que não acaba onde a v3 acaba.

## Busca de duplicata

`grep -lE "custo das pe.{1,2}as"` e `grep -liE "(teto|corte autom).{0,80}(tempo|enumera)|bits.{0,40}custo"` em `research/oportunidades/OP-*.md` (GNU grep 3.0, 1045 arquivos de OP sem os históricos). Controle positivo: as duas acham esta OP-1047. Fora dela, a segunda acha só OP-577, OP-626, OP-631 e OP-651, que são de governança. Relacionadas, não duplicatas: OP-1045 (v3, contagem exata) e OP-1046 (pivô).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
