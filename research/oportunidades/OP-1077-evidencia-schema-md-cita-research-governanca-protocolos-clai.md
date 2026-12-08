---
id: OP-1077
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: revisao das OPs abertas 2026-12-08 (planejador-rev-1208-L5); research/schemas/evidencia.schema.md linhas 60, 79 e 86
papel_alvo: zelador
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# OP-1077 — evidencia.schema.md cita research/governanca/protocolos/claim-nativo.md, removido por DEC-013

## Oportunidade

`research/schemas/evidencia.schema.md` (linhas 60, 79 e 86) cita `research/governanca/protocolos/claim-nativo.md`, arquivo removido por DEC-013 (`ls research/governanca/protocolos` devolve "No such file"); a norma viva do rito de claim nativo está em `FLUXO.md` §12.

## Por que vale

Schema normativo com referência morta: quem monta contexto a partir dele procura um arquivo que não existe. Achado na revisão das OPs abertas de 2026-12-08 (OP-1017 foi recusada por obsolescência do mesmo arquivo; a referência no schema ficou).

## Custo estimado

Edição de três linhas em um schema; cabe num ciclo. Schema é norma de nível 2: segue o rito normal de edição de norma.

## Critério de morte

Morre se `grep -n "claim-nativo.md" research/schemas/evidencia.schema.md` devolver 0 linhas, ou se a referência for intencional e declarada como histórica no próprio schema.

## Busca de duplicata

`oportunidades.js listar` e busca por "claim-nativo" nas OPs: OP-1017 trata do Wikilink normativo para o mesmo arquivo na montagem de bundle (recusada em 2026-12-08), não da referência no schema. Não é duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
