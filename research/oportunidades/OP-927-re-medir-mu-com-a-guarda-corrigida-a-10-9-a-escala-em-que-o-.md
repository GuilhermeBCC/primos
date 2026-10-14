---
id: OP-927
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-245 / T-245
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-927 — re-medir mu com a guarda corrigida a 10^9, a escala em que o 0.12652340 foi publicado

## Oportunidade

Re-medir mu com a guarda corrigida (e v2) a 10^9, a escala em que 0.12652340 foi publicado, e comparar com o nulo escalado (sigma previsto sqrt(E[a_p^2/p]/pi), cerca de 1.4e-4 se E for 1).

## Por que vale

T-245 mediu 10^7 e 10^8 (mu orig 0.12569862 e 0.12655748 concordam com os 0.12652340 a 10^9 publicados, mas a 10^9 com v2 nao foi medido). A errata de T-248 fala do numero a 10^9; sem a corrida, a extrapolacao e inferencia. Custo de tempo dominado por v2 (333 s a 10^8 em T-245; a 10^9 a ordem e de horas).

## Custo estimado

Alto em tempo de maquina (ordem de uma a algumas horas monothread por programa), baixo em escrita.

## Critério de morte

Falha se mu(v2) a 10^9 exceder 3 sigma previstos (sqrt(E[a_p^2/p]/pi)), ou se a corrida nao terminar em 12 horas de parede.

## Busca de duplicata

Busca literal de compute_ap_fast_v2 em research/tarefas e research/oportunidades (87 hits no total; arquivos fora de bundle apenas em T-239, T-245, T-246, T-247, T-248): T-239 vai a 10^6, T-245 a 10^8; T-246, T-247 e T-248 nao rodam 10^9 pelos seus objetivos. Nao li os corpos de T-246..T-248 por inteiro.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
