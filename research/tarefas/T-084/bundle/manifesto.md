---
id: bundle:3ff301b5-0df5-4d5a-9839-c2d46caa0cfb
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:3ff301b5-0df5-4d5a-9839-c2d46caa0cfb
assembled_at: 2026-08-20T20:21:20.989Z
tarefa_id: T-084
papel: agente-cientifico
limite_bytes: 1000000
---

# Manifesto do bundle

## Componentes

- tarefa.md
- papel.md
- instrucoes.md
- contexto.md
- prova-contexto.md
- manifesto.md
- arquivos/
- outbox/

## Outbox permitida

- resultado.md
- propostas.md (opcional)
- codigo/medicao.js (opcional)
- tabelas/saida_medicao.txt (opcional)

## Fontes congeladas por copia direta (fora do digest automatico)

`OP-098`: o log da corrida do `m2_schoof.exe` e UTF-16LE e o `TextDecoder` fatal do resolvedor
o recusa com `INVALID_TEXT`. Digests conferidos na montagem; metodo e transcricao em
`prova-contexto.md`.

| path no bundle | sha256 |
|---|---|
| arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt | 308f95bb599b3173876449f139862a9ee758b269963a2e3993b16624090c872a |
| arquivos/montagem/m2_schoof_results.utf8.txt | 2da45341d9f3d5cc4ecbd48c1f13bbd6f8dae2503078928eff4f340920e16b3f |
