---
id: research.historico.zeladoria-z-024-propor-js-confirmar-sem-aceitar-cria-todas-as-tarefas-propos
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-024-propor-js-confirmar-sem-aceitar-cria-todas-as-tarefas-propos.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — Z-024-propor-js-confirmar-sem-aceitar-cria-todas-as-tarefas-propos.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | T-128, confirmacao por agente-3 em 2026-08-31: T-132 nasceu sem eu a selecionar | criacao | achado em T-128, confirmacao por agente-3 em 2026-08-31: T-132 nasceu sem eu a selecionar: propor.js confirmar sem --aceitar cria TODAS as tarefas propostas: aceitar e o default e recusar exige selecao, o inverso do que revisor-critico.md 12 declara | 8a71ea0e1e1f |
| 2 | 2026-08-31 | revisor-critico | RC-T-128 | extensao | corpo preenchido pelo revisor-critico de T-128: o que esta errado, com arquivo e linha, e o menor conserto | 8ef128973d35 |
| 3 | 2026-08-31 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-1: propor.js:242 agora exige --aceitar quando ha proposta de tarefa pendente e aceita '--aceitar nenhuma' como recusa explicita de todas; omitir a flag (ou passa-la sem valor, que o parser grava como 'true') passou a rejeitar em vez de aceitar tudo, alinhando o codigo a revisor-critico.md 12 ('Recusar e o caso comum'). Oportunidade continua encaminhada, nao recusada (OP-215). Teste de regressao novo em research/testes/operacao.test.js e cinco chamadas existentes atualizadas para o contrato novo; suite 152/152 | 9cc1342e198f |
