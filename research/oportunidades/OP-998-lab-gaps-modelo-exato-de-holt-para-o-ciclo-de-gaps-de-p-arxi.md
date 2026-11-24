---
id: OP-998
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/avaliacoes/arxiv-labs-2026-11-24/varredura.md secao 2; lido so pelo abstract
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-998 — Lab gaps: modelo exato de Holt para o ciclo de gaps de p# (arXiv:2608.26384) como controle do B_excesso

## Oportunidade

As cadeias de Markov de arXiv:2608.26384 (Holt) dão as populações exatas de constelações no ciclo G(p#), e servem de controle exato para o B_excesso do lab. [LIDO — abstract]

## Por que vale

O lab desconta controles negativos; um modelo exato do crivo é o controle mais forte possível, e pode explicar parte do excesso medido.

## Custo estimado

Dias: ler e reimplementar a recursão para os primoriais que o lab usa.

## Critério de morte

Morre se o modelo de Holt não cobrir as classes de gap que o lab mede, isto é, se os vãos das classes do lab passarem de 2p_1, onde p_1 é o primo seguinte ao primorial inicial do modelo (a definir lendo o corpo).

## Busca de duplicata

`grep -rlE "Holt" research/labs fontes-legadas/labs`: 0 arquivos. Controle `Paley`: 35.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
