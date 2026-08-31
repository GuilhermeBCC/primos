---
id: research.historico.oportunidades-op-511-extrairdeclaracao-nao-fecha-declaracao-com-parentese-ou-colc
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-511-extrairdeclaracao-nao-fecha-declaracao-com-parentese-ou-colc.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — OP-511-extrairdeclaracao-nao-fecha-declaracao-com-parentese-ou-colc.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | sistema | T-121 (proposta 4, confirmada por agente-3) | criacao | achado em T-121 (proposta 4, confirmada por agente-3): extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de devem ser identicas onde ele nunca poderia conferi-las | 6a2033c67b07 |
| 2 | 2026-08-27 | revisor-critico | agente-3 | correcao | corpo do documento preenchido por agente-3 na rodada de revisao critica de T-121 | 65eb680e9407 |
| 3 | 2026-08-31 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida sem reescrever outboxes historicos: research/ferramentas/extrair-declaracao-js.js tornou-se o extrator canonico, ignora comentarios, strings, templates e regex para delimitar declaracoes; agente-cientifico.md exige seu uso futuro. Regressao OP-511 passou sobre 148 declaracoes reais de T-114, T-115 e T-117, com mutacao injetada e detectada em cada uma, incluindo diagnosticoPorW e saidaNaoPerturbada. | 03dd2f0ff1e3 |
