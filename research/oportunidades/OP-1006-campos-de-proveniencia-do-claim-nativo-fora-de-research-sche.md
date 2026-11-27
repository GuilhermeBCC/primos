---
id: OP-1006
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-300 RC-T-300-r2
criado_em: 2026-11-24
atualizado_em: 2026-11-27
---

# OP-1006 — Campos de proveniencia do claim nativo fora de research/schemas/

## Oportunidade

Os campos origem_claim, tarefa_origem, parecer_merito, conformidade_evento, ator_executor, ator_critico, ator_criacao e rascunho_sha256 do claim nativo nao estao em `research/schemas/evidencia.schema.md` nem em `cabecalho.schema.md`.

## Por que vale

AGENTS 2.6 manda contrato de documento morar em schemas; hoje so a guarda de guardas-superficie.js os le.

## Custo estimado

Baixo: acrescentar um bloco condicional ao schema (governanca, nivel 2).

## Critério de morte

Morre se o schema ja declarar os campos quando o protocolo claim-nativo for instalado.

## Busca de duplicata

[relato: RC-T-300 achado 5, grep dos schemas na rodada anterior]; duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
