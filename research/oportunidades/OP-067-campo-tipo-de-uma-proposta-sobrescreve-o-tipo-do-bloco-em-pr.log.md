---
id: research.historico.oportunidades-op-067-campo-tipo-de-uma-proposta-sobrescreve-o-tipo-do-bloco-em-pr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-067-campo-tipo-de-uma-proposta-sobrescreve-o-tipo-do-bloco-em-pr.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-067-campo-tipo-de-uma-proposta-sobrescreve-o-tipo-do-bloco-em-pr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-034 proposta do executor (agente-1), confirmada por agente-3 | criacao | criada por agente-3 (revisor-critico) ao decidir as propostas de T-034: campo tipo de uma proposta sobrescreve o tipo do bloco em propor.js e abre a fila ao executor | a46068d067df |
| 2 | 2026-08-15 | revisor-critico | OP-067 | reclassificacao | Reproduzida com teste isolado antes do conserto (confirmado real, nao erro de leitura); consertado propor.js:ler() para o cabecalho do bloco vencer sobre um campo interno '- tipo:', preservando a classe da oportunidade em tipo_oportunidade; teste de regressao adicionado; estado encerrada | 7db37a320ca5 |
