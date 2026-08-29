---
id: research.historico.oportunidades-op-484-as-65-origens-legadas-do-lote-sato-s4-sairam-do-disco-com-le
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-484-as-65-origens-legadas-do-lote-sato-s4-sairam-do-disco-com-le.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-484-as-65-origens-legadas-do-lote-sato-s4-sairam-do-disco-com-le.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-040 (rito de revisor-integrador por sub-agente-3-c, 2026-08-26) | criacao | achado em T-040 (rito de revisor-integrador por sub-agente-3-c, 2026-08-26): as 65 origens legadas do lote sato-s4 sairam do disco com legacy/ em 329f324 porque a auditoria da exclusao so cobriu as origens ja DECLARADAS no manifesto canonico e nada comparou as pedidas em outbox aberta: 0 de 65 existem hoje em fontes-legadas, por caminho e por hash, contra 65 de 65 nas 11 tarefas ja fechadas | ff704157ca8b |
| 2 | 2026-08-26 | revisor-integrador | T-040 (rito de sub-agente-3-c, 2026-08-26) | correcao | corpo preenchido no mesmo ato da criacao: varredura das 12 tarefas com propriedade-pendente.md (11 fechadas conservam 65/65 das origens, T-040 aberta conserva 0/65), causa nomeada no universo da auditoria de 329f324 (630 linhas do manifesto, zero cobertura de outbox pendente), recuperabilidade verificada por git show 329f324^ com hash identico ao declarado, criterio de morte executavel e busca de duplicata contra OP-414/OP-026/OP-017/OP-040 | 5ab4c1a20632 |
| 3 | 2026-08-29 | arquiteto | oportunidades.js encerrar | reclassificacao | As 65 origens de T-040 foram restauradas de 329f324^ em caminhos duraveis, sem sobrescrita, e conferidas 65/65 antes e depois da escrita contra os SHA-256 declarados; o criterio passou a n=65 hit=65. | 2a64ecd5bb9b |
| 4 | 2026-08-29 | arquiteto | diff-check pos-encerramento | correcao | Normalizacao das duas quebras de linha alteradas pela CLI de encerramento removeu CR residual apontado por git diff --check; conteudo e decisao permaneceram identicos. | ad51168895bd |
