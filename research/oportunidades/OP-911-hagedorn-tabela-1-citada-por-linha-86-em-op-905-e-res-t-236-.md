---
id: OP-911
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-241 (propostas.md 1; RC-T-241)
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# OP-911 — Hagedorn Tabela 1 citada por linha 86 em OP-905 e RES-T-236 e linha do extrato, o texto integral tem a 77: citacao de linha sem rotulo de convencao

## Oportunidade

Citacoes de linha de Hagedorn Tabela 1 (OP-905, RES-T-236) usam a linha do arquivo de extrato (86) e nao a do texto integral (77); rotular a convencao em cada citacao de linha evita busca em falso.

## Por que vale

OP-905 e RES-T-236 citam 'linha 86': e a linha 86 do arquivo de extrato de T-236; no texto integral (pdftotext) o trecho e a linha 77 (verifica-t241.js secao F, T-241). Quem conferir 'linha 86' no texto integral nao acha o trecho. Origem: propostas.md 1 de T-241, confirmada em RC-T-241.

## Custo estimado

baixo: rotular a convencao (extrato ou integral) nas citacoes de linha.

## Critério de morte

Morre se o protocolo de citacao de linha em research/governanca ja exigir o rotulo extrato-ou-integral (conferir com busca-literal.js por extrato e integral em protocolos/, com controle positivo).

## Busca de duplicata

Nao feita por este ator; a verificacao e a primeira etapa da tarefa derivada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
