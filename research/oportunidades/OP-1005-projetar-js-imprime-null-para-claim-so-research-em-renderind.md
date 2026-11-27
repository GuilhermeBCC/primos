---
id: OP-1005
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-300 RC-T-300: projetar.js:529 interpola claim.text e status nulos
criado_em: 2026-11-24
atualizado_em: 2026-11-27
---

# OP-1005 — projetar.js imprime null para claim so_research em renderIndex e na coluna de estado

## Oportunidade

`projetar.js` imprime a palavra null para claim `so_research` (texto e status nulos) em `renderIndex` e na coluna de estado do HTML.

## Por que vale

E o que o leitor ve do primeiro claim nativo.

## Custo estimado

Baixo: tratar nulo em duas interpolacoes.

## Critério de morte

Morre se o primeiro claim `so_research` renderizar sem a palavra null apos o conserto de uma linha de T-300.

## Busca de duplicata

[juizo] leitura de projetar.js:529; duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
