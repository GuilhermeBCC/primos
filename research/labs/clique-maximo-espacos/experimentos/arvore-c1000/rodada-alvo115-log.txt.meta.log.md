---
id: research.historico.labs-clique-maximo-espacos-experimentos-arvore-c1000-rodada-alvo115-log-meta
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115-log.txt.meta.md
criado_em: 2026-12-05
atualizado_em: 2026-12-05
---

# Histórico — rodada-alvo115-log.txt.meta.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-05 | arquiteto | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | criacao | Artefato da rodada que tenta certificar ω(C1000.9) ≤ 114 (marco 2 da fronteira); guardado com hash para que o resultado tenha fonte regenerável | 5840dd98942f |
| 2 | 2026-12-07 | arquiteto | research/oportunidades/OP-1064-fontes-tnnn-nao-aceita-arquivo-ignorado-pelo-git-log-e-a-mon.md | correcao | O .gitignore (*.log, linha 24) deixava rodada-alvo115.log fora de todo commit, e com ele a linha FIM alvo 115 que o relatorio cita; o sidecar passou a apontar para uma copia rastreada identica (cmp), rodada-alvo115-log.txt, mesmo sha256 2f4a596c; achado do executor da T-320 (OP-1064) | a19f610192ac |
