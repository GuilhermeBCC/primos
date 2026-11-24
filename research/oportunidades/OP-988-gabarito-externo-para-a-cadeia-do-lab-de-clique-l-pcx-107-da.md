---
id: OP-988
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: pequalnp.com 2026-11-23, research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md §3.1(a)
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# OP-988 — Gabarito externo para a cadeia do lab de clique: L-pcx-107 da o numero exato de folhas de arvore de decisao que certifica omega quando as ausentes H sao caminho ou ciclo

## Oportunidade

Contar as folhas da cadeia de `forma-das-ausentes` §3 quando as ausentes H são caminho P_n ou
ciclo C_n, e comparar com o mínimo de folhas de árvore de decisão em vértices que `L-pcx-107`
(pequalnp.com, checked pelo site, Lean **não** compilado aqui) dá por Fibonacci:
L(C_n) = F(⌈n/2⌉+4) − 2 e L(P_n) = F(⌊n/2⌋+4) − 2.

## Por que vale

É um gabarito exato e externo, barato de usar. Diz se a cadeia certifica ω com menos "folhas" que
o ótimo de ramificar só em vértices. A hipótese de trabalho `[juízo]`: a cadeia descasca folhas de
H e elimina por largura, então deve ficar abaixo. Se não ficar, a cadeia ramifica mal em formas
fáceis. Base: [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.1(a).

## Custo estimado

Minutos. A cadeia já existe no lab; é rodar em P_n e C_n para n pequeno e contar.

## Critério de morte

Morre se a "folha" da cadeia não for comparável a uma folha de árvore de decisão (por exemplo, se a
cadeia não ramifica nunca em caminho e ciclo, a comparação é vazia e não diz nada).

## Busca de duplicata

`grep -l -i -E` (GNU grep 3.0) em 978 OPs de `research/oportunidades/`: `pequalnp` 0, `L-pcx` 0,
`arvore de decis|árvore de decis` 0, `Fibonacci` 0. Controle positivo pelo mesmo caminho: `OP-692` 6.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
