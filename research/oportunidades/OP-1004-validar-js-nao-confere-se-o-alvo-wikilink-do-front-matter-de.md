---
id: OP-1004
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-300 RC-T-300: caso C do ensaio passou com alvo [[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]; so reprovou pelo historico
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-1004 — validar.js nao confere se o alvo (wikilink) do front matter de um dossie resolve

## Oportunidade

`validar.js` aceita dossie cujo `alvo` do front matter aponta wikilink inexistente (caso C do ensaio de T-300: PASSOU na parte do alvo com `[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]`).

## Por que vale

Alvo quebrado em qualquer dossie passa o portao.

## Custo estimado

Medio: `validar.js` e nivel 3 (`ARQUIVOS_N3`), quorum maior.

## Critério de morte

Morre se um dossie com alvo inexistente reprovar no `validar.js` atual (reproduzir o caso C).

## Busca de duplicata

[relato: ensaio-portao.saida.txt caso C]; duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
