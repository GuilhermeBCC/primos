---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-05T19:40:36.097Z
atualizado_em: 2026-10-05T19:40:36.097Z
id: d1d53bb5-20a4-49d8-8a43-a161d9652425
evento_id: d1d53bb5-20a4-49d8-8a43-a161d9652425
tarefa_id: T-089
sequencia: 12
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-05T19:40:36.097Z
hash_anterior: 02ed6ab15ba105c842fb1900e2aea596d4dad7d5b63cfd0cae33ccbcab609616
hash: 3c754a9df00699613b4d60953738390dd93b7245746c666b1eb7a3993f176470
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor agente-1: sem reescopo, o contrato restaurado por OP-452 fica intacto; a parede de OP-576 para esta tarefa caiu por T-211 concluida. m2_ec_logdetrend.cpp esta em research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp (13510 bytes, sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c), outbox de T-211 concluida; a etapa 0 cita esse caminho no manifesto e confere unresolvedReferences [] no build. Conferido em 2026-10-05: grep estado_operacional T-211 -> concluida; sha256sum e wc -c do arquivo -> bcedb551.../13510, igual a git cat-file blob 7f3d13b2 | sha256sum; artefatoOutboxConcluida(raiz, caminho) -> origin research, producerState concluida, mutable false; m2_ec_fast.cpp segue em fontes-legadas (sha256sum 4a367ad3ab25...). Limite: build real a partir dessa outbox NAO medido (T-211 secao 7: build sai exit 0 com referencia nao resolvida, entao a etapa 0 tem de ler unresolvedReferences). OP-576 nao e movida: o eixo RETRACTIONS/m2_generic_run.cpp e T-104 seguem abertos nela.
ator: agente-1
---

# Evento 000012 — tarefa.transicao

## Motivo

diretor agente-1: sem reescopo, o contrato restaurado por OP-452 fica intacto; a parede de OP-576 para esta tarefa caiu por T-211 concluida. m2_ec_logdetrend.cpp esta em research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp (13510 bytes, sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c), outbox de T-211 concluida; a etapa 0 cita esse caminho no manifesto e confere unresolvedReferences [] no build. Conferido em 2026-10-05: grep estado_operacional T-211 -> concluida; sha256sum e wc -c do arquivo -> bcedb551.../13510, igual a git cat-file blob 7f3d13b2 | sha256sum; artefatoOutboxConcluida(raiz, caminho) -> origin research, producerState concluida, mutable false; m2_ec_fast.cpp segue em fontes-legadas (sha256sum 4a367ad3ab25...). Limite: build real a partir dessa outbox NAO medido (T-211 secao 7: build sai exit 0 com referencia nao resolvida, entao a etapa 0 tem de ler unresolvedReferences). OP-576 nao e movida: o eixo RETRACTIONS/m2_generic_run.cpp e T-104 seguem abertos nela.
