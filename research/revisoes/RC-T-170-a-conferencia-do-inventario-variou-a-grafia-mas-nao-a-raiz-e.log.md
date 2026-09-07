---
id: research.historico.revisoes-rc-t-170-a-conferencia-do-inventario-variou-a-grafia-mas-nao-a-raiz-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-170-a-conferencia-do-inventario-variou-a-grafia-mas-nao-a-raiz-e.md
criado_em: 2026-09-07T18:05:38-03:00
atualizado_em: 2026-09-07T18:05:38-03:00
---

# Histórico — RC-T-170-a-conferencia-do-inventario-variou-a-grafia-mas-nao-a-raiz-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T18:05:38-03:00 | revisor-critico | T-170 | criacao | parecer RC-T-170 criado para T-170 por agente-1 | ff824961817f |
| 2 | 2026-09-07 | revisor-critico | T-170, degrau de merito | extensao | corpo do parecer preenchido por agente-1: o esqueleto criado por revisao-critica.js trazia so o titulo. Tres achados (dois maior, um menor), explicacao rival, o que nao caiu com medicao propria reproduzida, e OP-664 | 0f2212264e04 |
| 3 | 2026-09-07T18:49:18-03:00 | revisor-critico | T-170 | correcao | severidade corrigida de `maior` para `bloqueante` por agente-1, e corpo do achado 1 ampliado. A razao escrita para nao disparar `bloqueante` era que o achado vinha de raiz diferente e nao de grafia diferente, entao a letra do gatilho 3 nao teria sido acionada. Caiu por medicao propria em 2026-09-07T18:45:49-03:00: a varredura G8 (`aceita\s*(→\|->)\s*em_tarefa`, grafia de seta, ausente das sete declaradas pela entrega) acha as duas superficies omitidas, e uma delas — `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14` — esta DENTRO das quatro raizes que a entrega varreu. A letra do gatilho esta acionada. `revisao-critica.js` expoe `criar\|conferir\|resolver\|retirar` e nao tem comando de severidade; `retirar` seria falso porque o achado procede; logo a correcao entrou por edicao do front matter, declarada tambem no corpo do parecer | 633d230341ff |
| 4 | 2026-09-07T18:52:27-03:00 | revisor-critico | T-170 | extensao | secao `## Registro operacional` acrescentada por agente-1: o veredito do parecer e REPROVAR por gatilho de morte, a aresta `em_revisao -> falhou` foi tentada em 2026-09-07T18:49:46-03:00 e recusada com `VERDICT_LEASE_REQUIRED` (lease de `agente-3` sobre o veredito de `em_conformidade` ate 2026-09-07T22:48:28.660Z), e a aresta ja nao existe porque o evento `000009` (`2026-09-07T21:45:32.343Z`, ator `agente-1` de OUTRA sessao em paralelo) moveu `em_revisao -> em_conformidade` alegando `severidade maior`, dezessete segundos antes da varredura G8 que derrubou essa alegacao. `falhou` so parte de `em_revisao`, e `em_conformidade` nao esta em `BLOQUEAVEIS`. O que faz o veredito valer e a severidade corrigida: medido em 2026-09-07T18:51:37-03:00, o portao ve `TRAVAS ATIVAS: 1`, logo `em_conformidade -> concluida` e recusado por `PARECER_BLOQUEANTE_ABERTO`. Lease de outro ator nao foi contornada; parecer nao foi fechado, porque nem `resolver` nem `retirar` seriam afirmacao verdadeira | 912fb409dbaa |
