---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-11T01:14:11.409Z
atualizado_em: 2026-12-11T01:14:11.409Z
id: 3fecea9c-83fb-46e8-9057-4cbb316b4b83
evento_id: 3fecea9c-83fb-46e8-9057-4cbb316b4b83
tarefa_id: T-104
sequencia: 17
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-11T01:14:11.409Z
hash_anterior: 952c24f4b8f06610eb0c5b2dd7b875e449a52c4213e7bcdc633e7a93132dcb75
hash: f66d66a9bef73b0e3ff6e416915f28fcdf2bc6e759479626447214514b095060
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Decisao do diretor (sub-wf1210-5): reescopo, nao decomposicao; medi de novo antes de confirmar o bloqueio de OP-576. (1) OP-576 esta encerrada desde 2026-12-10 (grep '^estado:' na OP) e a causa caiu: sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, o digest do ponto-alvo do evento 000016; T-211 e T-089 estao concluidas (grep estado_operacional) e o bundle de T-089 declara COD-M2-EC-LOGDETREND apontando para essa copia, entao ha precedente de montagem que resolve o arquivo. (2) OP-376 segue aceita, mas o que resta dela e defeito de plataforma (vinculo tarefa-processo do SO), que a decisao da propria OP-376 manda para tarefa propria; mantenho a decisao do evento 000013 de nao prender pesquisa a conserto de ferramenta. (3) Escopo e criterio de morte inalterados. O proximo executor monta o proprio bundle declarando COD-M2-EC-LOGDETREND como T-089 fez (a copia de T-211, nao legacy/), executa sob a propria lease, e a outbox nao admitida de agente-3 continua nao herdada (evento 000013). As tres leituras de mu_linear de OP-369 continuam obrigatorias. Decidido sem informacao sobre se T-104 ainda vale o custo de ~2h de cpu: o criterio de morte dela e que decide.
ator: sub-wf1210-5
---

# Evento 000017 — tarefa.transicao

## Motivo

Decisao do diretor (sub-wf1210-5): reescopo, nao decomposicao; medi de novo antes de confirmar o bloqueio de OP-576. (1) OP-576 esta encerrada desde 2026-12-10 (grep '^estado:' na OP) e a causa caiu: sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, o digest do ponto-alvo do evento 000016; T-211 e T-089 estao concluidas (grep estado_operacional) e o bundle de T-089 declara COD-M2-EC-LOGDETREND apontando para essa copia, entao ha precedente de montagem que resolve o arquivo. (2) OP-376 segue aceita, mas o que resta dela e defeito de plataforma (vinculo tarefa-processo do SO), que a decisao da propria OP-376 manda para tarefa propria; mantenho a decisao do evento 000013 de nao prender pesquisa a conserto de ferramenta. (3) Escopo e criterio de morte inalterados. O proximo executor monta o proprio bundle declarando COD-M2-EC-LOGDETREND como T-089 fez (a copia de T-211, nao legacy/), executa sob a propria lease, e a outbox nao admitida de agente-3 continua nao herdada (evento 000013). As tres leituras de mu_linear de OP-369 continuam obrigatorias. Decidido sem informacao sobre se T-104 ainda vale o custo de ~2h de cpu: o criterio de morte dela e que decide.
