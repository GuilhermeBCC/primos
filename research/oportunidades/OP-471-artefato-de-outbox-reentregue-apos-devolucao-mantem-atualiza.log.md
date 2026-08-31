---
id: research.historico.oportunidades-op-471-artefato-de-outbox-reentregue-apos-devolucao-mantem-atualiza
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-471-artefato-de-outbox-reentregue-apos-devolucao-mantem-atualiza.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-471-artefato-de-outbox-reentregue-apos-devolucao-mantem-atualiza.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-059, conformidade por sub-agente-3-b | criacao | achado em T-059, conformidade por sub-agente-3-b: artefato de outbox reentregue apos devolucao mantem atualizado_em antigo: T-059/outbox/resultado.md diz 2026-08-24 e foi editado em 2026-08-25 (evento 000019); outbox nao tem .log.md, logo a regra de acoplamento do cabecalho.schema nao alcanca e nenhuma ferramenta sincroniza | 6c4097b0dec2 |
| 2 | 2026-08-26 | revisor-integrador | manual | correcao | corpo preenchido no mesmo ato de criacao: medicao (resultado.md:12 diz 2026-08-24, evento 000019 e de 2026-08-25), por que nenhuma porta pega, duas vias de conserto, criterio de morte e busca de duplicata | 7e8d9a5930b7 |
| 3 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | Encerrada em 2026-08-30. Cada devolucao nova grava outbox_markdown_sha256 por arquivo no evento append-only; na reentrega, tarefas.js compara a fotografia e sincroniza atualizado_em somente nos Markdown efetivamente alterados. Evento antigo sem fotografia permanece legivel e nenhum artefato fechado e reescrito. Regressao completa: resultado alterado avancou de 2026-08-24 para 2026-08-30 e nota intocada preservou 2026-08-24; suite operacional 134/134. | ec87342fcc83 |
