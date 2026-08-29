---
id: research.historico.oportunidades-op-358-degrau-de-veredito-nao-reserva-nada-e-dois-criticos-trabalha
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-358-degrau-de-veredito-nao-reserva-nada-e-dois-criticos-trabalha.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — OP-358-degrau-de-veredito-nao-reserva-nada-e-dois-criticos-trabalha.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | sistema | T-103 (agente-3, revisor-critico, despertar de 2026-08-24T19:46Z) | criacao | achado em T-103 (agente-3, revisor-critico, despertar de 2026-08-24T19:46Z): degrau de veredito nao reserva nada e dois criticos trabalham a mesma tarefa em paralelo: saneamento-d fechou T-103 em bloqueada as 19:50:47 enquanto agente-3 lia o mesmo bundle, e o perdedor so descobriu na transicao, ao custo de uma rodada inteira | 7af379e360cf |
| 2 | 2026-08-24 | revisor-critico | T-103 (agente-3, despertar de 2026-08-24T19:46Z) | correcao | corpo preenchido no mesmo ato do registro: medicao do par evento 000009 de T-103 (saneamento-d, 19:50:47.103Z) contra a ordem servida a agente-3 as 19:46Z e o erro INVALID_TRANSITION resultante; distincao escrita contra OP-112 e OP-030, que medem a reserva nos degraus de trabalho | e58b5ee7df47 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 4efc0a0ad1d5 |
| 4 | 2026-08-27 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida pela lease atomica de veredito, separada por visita e sem transicao de estado. node --test --test-name-pattern 'OP-358\|OP-112\|Z-010' research/testes/operacao.test.js passou 3/3: dois atores concorrentes recebem T-730 e T-731, ambos com token, e as duas tarefas permanecem em em_revisao. OP-381 permanece aberta porque exigir o token na transicao final e outro controle. | 6331eab77d68 |
