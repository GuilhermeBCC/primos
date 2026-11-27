---
id: research.historico.oportunidades-op-1005-projetar-js-imprime-null-para-claim-so-research-em-renderind
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1005-projetar-js-imprime-null-para-claim-so-research-em-renderind.md
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Histórico — OP-1005-projetar-js-imprime-null-para-claim-so-research-em-renderind.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-24 | sistema | T-300 RC-T-300: projetar.js:529 interpola claim.text e status nulos | criacao | achado em T-300 RC-T-300: projetar.js:529 interpola claim.text e status nulos: projetar.js imprime null para claim so_research em renderIndex e na coluna de estado | 8ee0a3e371bb |
| 2 | 2026-11-24 | revisor-critico | T-300 RC-T-300 | extensao | corpo da oportunidade preenchido (frase falseavel, valor, custo, criterio de morte, busca) apos a criacao com template vazio; sem isto a fila nao tria | 34a968d01213 |
| 3 | 2026-11-27 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-304 — integrador-t304: npm run research:project PASSOU 81 claims; null em index.html do C-113 real era 1 e agora 0 (grep -c -E null research/projecoes/index.html); ressalva: renderIndex nao era disparado pelo C-113 real, so por grafo sintetico com so_research com fronteira; artefato produzido por executor-t304 | 9ac3b1d54c50 |
