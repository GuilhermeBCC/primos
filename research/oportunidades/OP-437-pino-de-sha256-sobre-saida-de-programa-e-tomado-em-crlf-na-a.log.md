---
id: research.historico.oportunidades-op-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-092 via RC-T-092 | criacao | achado em T-092 via RC-T-092: pino de sha256 sobre saida de programa e tomado em CRLF na arvore de trabalho enquanto gitattributes declara LF, e os dois pinos de T-091 nao conferem a partir de um checkout | 7d0d2469caed |
| 2 | 2026-08-26 | revisor-critico | T-092 via RC-T-092 | correcao | corpo preenchido por agente-1 no mesmo ato da criacao, a partir da medicao de T-092 e da reconferencia em RC-T-092 | fb39329713da |
| 3 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | Encerrada em 2026-08-30. montar-contexto.js agora normaliza CRLF para LF somente em saidas textuais de programa sob research/tarefas/T-NNN/outbox com extensao txt/csv/tsv/json, antes de plano, refresh, hash e congelamento; nao altera a guarda global, fontes cientificas, binarios nem caminhos -text. Regressao OP-437 passou. Medicao nos dois artefatos de T-091 produziu f2355522... e 4eb6f048..., exatamente os sha256 dos blobs LF do Git; os pinos historicos CRLF permanecem datados e RES-T-092 publica ambas as convencoes. | 4d16fdff13db |
