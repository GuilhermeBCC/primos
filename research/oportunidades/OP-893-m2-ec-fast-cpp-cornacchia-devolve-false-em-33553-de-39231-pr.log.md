---
id: research.historico.oportunidades-op-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr.md
criado_em: 2026-10-10
atualizado_em: 2026-10-10
---

# Histórico — OP-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-10 | sistema | T-229 proposta 1, diagnostico em RC-T-229 (critico-T229-s1) | criacao | achado em T-229 proposta 1, diagnostico em RC-T-229 (critico-T229-s1): m2_ec_fast.cpp cornacchia devolve false em 33553 de 39231 primos p=1 mod 3 ate 1e6 por dois defeitos de codigo (g quadratico tomado como nao-residuo cubico; candidato u=2b ausente) e cai no fallback O(sqrt p) | 9e4bee1545d4 |
| 2 | 2026-10-10 | revisor-critico | T-229 / RC-T-229 | extensao | corpo preenchido por critico-T229-s1 ao confirmar a proposta de T-229 (propor.js confirmar), com busca de duplicata e criterio de morte | d769e81b5c92 |
| 3 | 2026-10-11 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/evidencias/cornacchia-v2.cpp — integrador-T235-s2: g++ -O2 -std=c++17 sobre medicao gerada por research/evidencias/cornacchia-v2-medicao/gera-medicao.js (fonte sha256 4a367ad3) com ./medicao 1000000 -> saida identica por diff a T-235/outbox/tabelas/medicao-1e6.txt (sucessor: 0 de 39231 primos p=1 mod 3 no fallback, 0 divergencias de eisenstein_bf; original 33553); artefato produzido por cientifico-T235-s1, parecer critico-T235-s1. Resolve o sucessor da funcao cornacchia; a troca em compute_ap_fast NAO foi feita e depende de OP-899 (guarda c[i]==-c[0]) | 5ff01125b7f4 |
