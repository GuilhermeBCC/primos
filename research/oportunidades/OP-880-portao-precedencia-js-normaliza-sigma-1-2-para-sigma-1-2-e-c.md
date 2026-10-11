---
id: OP-880
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-11
---

# OP-880 — portao-precedencia.js normaliza 'sigma > 1/2' para 'sigma 1 2' e casa linhas com 'sigma = 1/2', descartando o comparador

## Oportunidade

portao-precedencia.js buscar com termo "sigma > 1/2" casa linhas que so contem "sigma = 1/2", porque a normalizacao publica a consulta efetiva "sigma 1 2".

## Por que vale

Proposta 5 de T-225, aceita em RC-T-225. Saida em fontes-t225/portao/t225-portao2.json (32 hits, entre eles rh_termometro_espectral.md:36 com sigma = 1/2). Presenca inflada e ausencia de desigualdade indistinguivel do sentido.

## Custo estimado

Pequeno: preservar comparadores na normalizacao ou avisar quando sao descartados. Sob DEC-012 fica na fila de defeito, atras de pesquisa.

## Critério de morte

Morre se a consulta efetiva publicada pela ferramenta mantiver o comparador e a linha com sigma = 1/2 nao casar.

## Busca de duplicata

grep -l -i -E "portao-precedencia.*(normaliz|comparador)" em research/oportunidades/OP-*.md (sem .log): OP-804, OP-824, OP-826 (normalizacao: includes, LaTeX colado, letra grega). Nenhuma nomeia o descarte do comparador; mesma familia de defeito, candidata a ser absorvida por elas na triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
