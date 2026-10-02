---
id: research.historico.oportunidades-op-813-t-089-e-t-104-nao-destravam-por-reescopo-do-diretor-o-contra
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-813-t-089-e-t-104-nao-destravam-por-reescopo-do-diretor-o-contra.md
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Histórico — OP-813-t-089-e-t-104-nao-destravam-por-reescopo-do-diretor-o-contra.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-02 | sistema | T-089 (ordem de diretor, agente-2, 2026-10-02; causa OP-576) | criacao | achado em T-089 (ordem de diretor, agente-2, 2026-10-02; causa OP-576): T-089 e T-104 nao destravam por reescopo do diretor: o contrato nao nomeia caminho, fontes-legadas so o dono escreve, e a unica raiz que resolve m2_ec_logdetrend.cpp dentro do fluxo e a outbox de uma tarefa concluida; falta a tarefa que extraia o blob de 329f324e^ para la | 8580360ff9c6 |
| 2 | 2026-10-02 | diretor | T-089 | correcao | preenchimento do corpo pelo autor do achado: decisao de diretor sobre T-089 (mantida bloqueada, causa OP-576 viva), dez medicoes com comando, e a tarefa de extracao pedida ao planejador com criterio de morte | fcad80d6b706 |
| 3 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-211; defeito que bloqueia T-089 e T-104; contrato reescrito no escopo da tarefa com item de fixture para o build nao medido; T-193/OP-768 deixadas de fora por serem artefatos citados por claim | a8687f3dcc2f |
| 4 | 2026-10-02 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp — agente-4, revisor-integrador de T-211 (concluida no evento 000010): o criterio de morte da propria OP esta satisfeito. Medido em 2026-10-02 depois da transicao: sha256sum do artefato devolve bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a; grep de estado_operacional em research/tarefas/T-211/tarefa.md devolve concluida; node research/tarefas/T-211/outbox/codigo/extrair.js --conferir mostra artefatoOutboxConcluida com producerState concluida e mutable false. A tarefa que a OP dizia faltar existe e fechou; por isso encerrar e nao sem-desfecho. Limite: grep de estado_operacional em T-089 e T-104 devolve bloqueada nas duas; destravar e ato do diretor, e o build da etapa 0 delas a partir desta outbox NAO foi medido (RC-T-211 mediu build na raiz real so com origem_estado em_revisao). OP-576, a causa-mae, segue aceita e nao foi movida | 4c731f0418ab |
