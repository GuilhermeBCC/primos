---
id: OP-1067
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-322 propostas.md proposta 2, encaminhada por RC-T-322 (sub-crit-n); criada por sub-integ-o
papel_alvo: planejador
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1067 — Montagem de tarefa cujo contrato pede outbox/evidencia.md nao declara outbox: evidencia.md no plano, e a allowlist congelada nao a permite (T-322 entregou o rascunho em tabelas/evidencia-rascunho.txt)

## Oportunidade

A montagem de tarefa de claim nativo declara `outbox: evidencia.md` no plano, de modo que a allowlist congelada permita a entrega que o `FLUXO.md` §12 exige.

## Por que vale

T-322 entregou o rascunho em `outbox/tabelas/evidencia-rascunho.txt` por falta de `evidencia.md` na allowlist; o integrador teve de copiar bytes e conferir `rascunho_sha256` fora do caminho previsto.

## Custo estimado

Pequeno: ajuste no plano de `montar-contexto.js` ou instrução ao montador.

## Critério de morte

Se montar uma tarefa de claim nativo de teste com `evidencia.md` declarado ainda recusar a entrega, o defeito não está no plano e a oportunidade fecha com o achado.

## Busca de duplicata

Origem: propostas.md de T-322 (proposta 2); duplicata não buscada além da fila corrente (`oportunidades.js listar` não foi varrido por este ator).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
