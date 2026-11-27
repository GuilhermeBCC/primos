---
id: OP-1016
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-304
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1016 — guarda (d) confere so a presenca de rascunho_sha256 e aceita campo de proveniencia com valor vazio (chave sem valor vira {} truthy)

## Oportunidade

A conferência de presença de `conferirClaimsNativos` (`if (!meta[campo])`) aceita campo de proveniência sem valor, porque `parseYamlSubset` devolve `{}` (truthy) para chave vazia, e não confere o formato de `rascunho_sha256` (64 hex minúsculos). Ataque B14 de RC-T-304: `ator_executor:` vazio, resto conforme → 0 achados, e o cruzamento de atores de T-304 fica vacuoso.

## Por que vale

Fecha a porta de campo vazio e de hash sem forma, que o cruzamento de atores herda. Sem isso a guarda confere "a chave existe", não "o valor existe".

## Custo estimado

Uma conferência de tipo/forma e dois testes em `research/testes/claims-nativos.test.js`; não toca `validar.js`.

## Critério de morte

Morre se a conferência reprovar o C-113 real (`rascunho_sha256` = `7471995022f6ade12cf66c0398fdee2d1d0260d6c0ebcc0cbba0d6e099ff7854`, 64 hex) ou algum dos 76 legados.

## Busca de duplicata

Origem: `outbox/propostas.md` de T-304 (proposta 1) e RC-T-304 achado 2. Duplicata não buscada por comando além da fila aberta; o planejador confere.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
