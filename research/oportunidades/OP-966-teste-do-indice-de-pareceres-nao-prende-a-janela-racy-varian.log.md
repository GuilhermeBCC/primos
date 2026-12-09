---
id: research.historico.oportunidades-op-966-teste-do-indice-de-pareceres-nao-prende-a-janela-racy-varian
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-966-teste-do-indice-de-pareceres-nao-prende-a-janela-racy-varian.md
criado_em: 2026-10-31
atualizado_em: 2026-10-31
---

# Histórico — OP-966-teste-do-indice-de-pareceres-nao-prende-a-janela-racy-varian.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-31 | sistema | RC-T-281 achado 1; T-281 propostas.md #1 | criacao | achado em RC-T-281 achado 1; T-281 propostas.md #1: Teste do indice de pareceres nao prende a janela racy: variante sem janela devolve parecer velho em 131 de 2000 reescritas | aff267e1707e |
| 2 | 2026-10-31 | revisor-critico | critico-T281-s1 | correcao | Corpo preenchido: oportunidade, evidencia medida em RC-T-281, custo e criterio de morte | 2fa5299a6808 |
| 3 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/testes/revisao-critica-indice.test.js — revisor-integrador-enc-1209-B: node --test research/testes/revisao-critica-indice.test.js no modulo vivo, 5 execucoes -> pass 7 fail 0 em todas; mesmo teste com T281_REVISAO_MODULO apontando copia com RACY_MS = -1e12 (sem janela racy), 5 execucoes -> reprova o teste da janela racy em 4 de 5 (pass 6 fail 1) e passou 1 de 5; criterio de morte (passar 5 seguidas contra a variante, ou reprovar o vivo) nao disparou; artefato produzido por cientifico-T281-s1 (T-281), conferido por integrador-T281-s1; git cat-file -e HEAD:research/testes/revisao-critica-indice.test.js ok | e4e0220bd799 |
