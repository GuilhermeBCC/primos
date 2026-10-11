---
id: research.historico.oportunidades-op-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c.md
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Histórico — OP-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-09 | sistema | T-225 | criacao | achado em T-225: portao-precedencia.js normaliza 'sigma > 1/2' para 'sigma 1 2' e casa linhas com 'sigma = 1/2', descartando o comparador | 322f90fee27c |
| 2 | 2026-10-09 | revisor-critico | T-225 | extensao | corpo preenchido por critico-T225-s1 a partir da proposta de T-225 aceita em RC-T-225 | a4b551166daa |
| 3 | 2026-10-09 | revisor-critico | T-225 | correcao | busca de duplicata rodada de fato (grep -l -i -E) e registrada com os achados vizinhos, no lugar da frase sem comando | 9435e4adecdc |
| 4 | 2026-10-11 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/portao-precedencia.js — integrador-T230-s1: T-230 concluida; ferramenta instalada (sha256 8d698fbd). Reconferido no ato: node --test research/testes/portao-precedencia-comparadores.test.js -> 5/5; script conf-t230.js (scratchpad) com buscar vivo x congelado nas raizes da consulta 2 de T-225: efetiva de 'sigma > 1/2' = 'sigma > 1 2' (casamento com_comparador), 'σ > 1/2' 34 -> 24, 0 ganhos (linhas so com '=' deixam de casar, teste plantado cobre sigma = 1/2 com 0 hits). Artefato produzido por cientifico-T230-s1. | dedac8868131 |
