---
id: research.historico.oportunidades-op-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-089 (etapa 0 de agente-cientifico, montagem parada em 2026-09-03) | criacao | achado em T-089 (etapa 0 de agente-cientifico, montagem parada em 2026-09-03): a exclusao de legacy/ levou 1504 dos 1509 arquivos de codigo e nada comparou o conjunto contra o codigo que tarefas VIVAS executam: m2_ec_logdetrend.cpp, nomeado no objetivo confirmado de T-089, nao existe mais na raiz legada, e RETRACTIONS.md R-09/R-10 citam m2_generic_run.cpp, tambem ausente | 6f2760ce6540 |
| 2 | 2026-09-03 | agente-cientifico | T-089 | correcao | preenchimento do corpo pelo autor do achado: oportunidade, medicao (1509 -> 5 arquivos de codigo), custo, criterio de morte e busca de duplicata | fda87d8c726d |
| 3 | 2026-09-03 | agente-cientifico | T-089 | correcao | correcao do proprio autor: a busca de duplicata varreu so research/oportunidades e perdeu T-141, que cobre a mesma exclusao; secao ampliada para declarar a sobreposicao, delimitar o eixo nao coberto e registrar a correcao de 1 para 5 arquivos de codigo em fontes-legadas | b7df3f672021 |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: defeito real que bloqueia T-089 e T-127; conserto e decisao de escopo do diretor (onde restaurar o codigo), sem tarefa nova | 60c12859771b |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp — revisor-integrador-enc-1210-B: a pergunta da OP (existe tarefa viva cuja execucao exige codigo que a exclusao de legacy/ removeu, sem que a auditoria comparasse) foi respondida sim e o conserto entrou por caminho DIFERENTE do que o criterio de morte descreve: o criterio literal (arquivo existir sob fontes-legadas/) NAO se cumpre (find fontes -name 'm2_ec_logdetrend*' -> so a copia em T-211/outbox), mas o impedimento caiu. Comandos: sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp -> bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a (o digest que a OP registra); git hash-object do mesmo arquivo -> 7f3d13b21bc5..., igual a git rev-parse 329f324e^:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp (blob 7f3d13b, que a OP cita); T-089 estado_operacional concluida, com bundle declarando COD-M2-EC-LOGDETREND = esse arquivo (prova-contexto linha 62) e o diretor registrando no evento 000012 que a parede de OP-576 caiu por T-211 concluida; T-211 concluida. T-089 era a tarefa derivada citada na Decisao do planejador ('quem concluir a reentrega encerra esta OP'). CONSEQUENCIA, nao impedimento: T-104 segue bloqueada com oportunidade OP-576 no evento 000016 (bloqueio de 2026-10-01, anterior a T-211); a causa cai com este ato e o diretor decide sobre ela. RESSALVA: o codigo ficou acessivel por artefato de outbox, nao restaurado sob a raiz legada, e nao verifiquei por varredura se ha outra tarefa nao terminal que nomeia codigo ausente. Artefato produzido por agente-2 (executor de T-211); encerrador distinto. | 4849a1abdd27 |
