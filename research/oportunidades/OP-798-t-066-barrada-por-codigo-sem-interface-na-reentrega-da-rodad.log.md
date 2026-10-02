---
id: research.historico.oportunidades-op-798-t-066-barrada-por-codigo-sem-interface-na-reentrega-da-rodad
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-798-t-066-barrada-por-codigo-sem-interface-na-reentrega-da-rodad.md
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# Histórico — OP-798-t-066-barrada-por-codigo-sem-interface-na-reentrega-da-rodad.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-25 | sistema | T-066 (rodada 3, agente-4, transicao para resultado_entregue) | criacao | achado em T-066 (rodada 3, agente-4, transicao para resultado_entregue): T-066 barrada por CODIGO_SEM_INTERFACE na reentrega da rodada 3: varredura.js (outbox/codigo, sha256 c5fd49ba..., rodada 1) nao exporta interface e nenhum dos 22 eventos grava outbox_codigo_sha256; segundo caso do residuo de OP-716 que OP-773 registra so para T-092 | 58a1e073cc82 |
| 2 | 2026-09-25 | agente-cientifico | T-066 | extensao | corpo preenchido pelo detector (agente-4): medicao do bloqueio de T-066, custo, criterio de morte e busca de duplicata contra OP-773 | 7b7ca01cb1c7 |
| 3 | 2026-10-01 | planejador | triagem por planejador-g1, ordem do dono 2026-10-01 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-210; mesmo defeito de OP-773 em T-066; fundida na mesma tarefa, sem recusar porque recusada derrubaria o bloqueio de T-066 antes do conserto | 1e584d9863d2 |
| 4 | 2026-10-01 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: T-210 (concluida, evento 000010): research/ferramentas/tarefas.js sha256 6c7eebfd, fotografiaDoCommitDoEvento; teste OP-773 em research/testes/operacao.test.js — agente-1, integrador de T-210: a tarefa instalou a opcao (b) e o defeito desta OP deixou de reproduzir. Medido em 2026-10-02 UTC, so leitura: fotografiaDeReferencia sobre a cadeia viva de T-066 devolve varredura.js=c5fd49ba...2719, igual ao sha256sum do disco; validateDeliveryReady na pasta viva de T-066 devolve CODIGO_SEM_INTERFACE com referencia vazia e passa com a referencia do git; as negativas do teste OP-773 (js fora do commit, byte alterado, raiz sem git) recusam. Nao medido: transicao real de T-066, que continua bloqueada e e de quem a executa. A segunda clausula do criterio de morte desta OP tem residuo conhecido e aberto: a janela evento-commit de OP-800 e o git mv de OP-801; o parecer RC-T-210 mediu que varredura.js ja estava no commit pai do evento. | 966b76c5c5c8 |
