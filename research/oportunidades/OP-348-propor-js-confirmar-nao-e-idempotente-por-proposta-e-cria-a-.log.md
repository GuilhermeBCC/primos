---
id: research.historico.oportunidades-op-348-propor-js-confirmar-nao-e-idempotente-por-proposta-e-cria-a-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-348-propor-js-confirmar-nao-e-idempotente-por-proposta-e-cria-a-.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-348-propor-js-confirmar-nao-e-idempotente-por-proposta-e-cria-a-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | T-096 (montagem por agente-1) | criacao | achado em T-096 (montagem por agente-1): propor.js confirmar nao e idempotente por proposta e cria a tarefa de novo: as propostas de T-094 foram confirmadas por agente-3 e por agente-2 com 4m28s de intervalo, e T-098 e T-099 nasceram byte a byte iguais a T-096 e T-097 | 3d82c1ab8e84 |
| 2 | 2026-08-21 | montador-contexto | T-096 (montagem por agente-1) | extensao | corpo preenchido pelo montador-contexto de T-096 (agente-1) no mesmo ato do registro: o diff integral T-096 x T-098, o mecanismo em propor.js:163-166 e o portao que nao alcanca em :184-186, o custo de ~1h45m por execucao repetida, e a busca de duplicata contra as seis oportunidades de propor.js e contra OP-267 | fa2ac494767e |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | b633275e9e29 |
| 4 | 2026-08-25 | arquiteto | OP-348 | correcao | encerrada com confirmacao idempotente sob lease e verificacao de que as duplicatas historicas T-098 e T-099 ja estavam canceladas | e6e21bb95a11 |
