---
id: research.historico.oportunidades-op-081-em-revisao-nao-tem-aresta-para-bloqueada-parecer-bloqueante-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-081-em-revisao-nao-tem-aresta-para-bloqueada-parecer-bloqueante-.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-081-em-revisao-nao-tem-aresta-para-bloqueada-parecer-bloqueante-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-038 | criacao | achado em T-038: em_revisao nao tem aresta para bloqueada: parecer bloqueante do critico prende a tarefa no topo da fila sem saida, e DESPERTAR manda usar uma transicao que tarefas.js recusa | 57419908f573 |
| 2 | 2026-08-15 | revisor-critico | T-038 | correcao | corpo preenchido no parecer RC-T-038: INVALID_TRANSITION medido em T-038 | 99b621abb735 |
| 3 | 2026-08-15 | revisor-critico | T-038 | correcao | precisao: precondicao da porta 5 medida por pareceresEm, transicao nao executada de proposito | 599609a2da31 |
| 4 | 2026-08-15 | arquiteto | drenagem da fila | reclassificacao | em_revisao acrescentado a BLOQUEAVEIS em tarefas.js: parecer bloqueante aberto agora tem transicao legal para bloqueada, exigindo --oportunidade pela porta 3 generica; regressao em operacao.test.js; estado: encerrada | 92e934aa7146 |
