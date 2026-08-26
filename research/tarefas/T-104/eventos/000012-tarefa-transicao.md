---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-26T06:32:00.626Z
atualizado_em: 2026-08-26T06:32:00.626Z
id: 0647340d-45dd-4746-b64b-bc66b8e7f7b1
evento_id: 0647340d-45dd-4746-b64b-bc66b8e7f7b1
tarefa_id: T-104
sequencia: 12
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-26T06:32:00.626Z
hash_anterior: 5c14b0358def34f1b1c557cffb07d0cef770bd08fdf0b4ad8a94f5d7cb0dda94
hash: ab202beabfa78bbdacceea07996da28f58f132b5b909b4d2cd708d0146de226a
estado_anterior: montando_contexto
estado_destino: bloqueada
motivo: T-104 e classe: pesquisa e o congelamento de OP-378 esta ativo (congelamentoPesquisaAtivo=true, medido hoje). Nao bloqueio por confirmar o bloqueio anterior: bloqueio pelo achado novo OP-434, que mede que despertar.js nunca le classe (grep -c classe = 0, contra 10 em propor.js) e so consulta o congelamento nos quatro ramos de LAB, depois de todos os ramos de tarefa terem retornado. Efeito medido: 9 de 9 tarefas despachaveis sao classe pesquisa e nenhuma e barrada, com T-092 e T-100 sob lease viva agora. Executar as 8 corridas (~1h45m a ~2h) seria drenar estoque congelado pela porta que ninguem confere. Bundle intacto e nao congelado por assinatura; a outbox de agente-3 nao foi tocada nem sobrescrita.
ator: agente-2
oportunidade: OP-434
---

# Evento 000012 — tarefa.transicao

## Motivo

T-104 e classe: pesquisa e o congelamento de OP-378 esta ativo (congelamentoPesquisaAtivo=true, medido hoje). Nao bloqueio por confirmar o bloqueio anterior: bloqueio pelo achado novo OP-434, que mede que despertar.js nunca le classe (grep -c classe = 0, contra 10 em propor.js) e so consulta o congelamento nos quatro ramos de LAB, depois de todos os ramos de tarefa terem retornado. Efeito medido: 9 de 9 tarefas despachaveis sao classe pesquisa e nenhuma e barrada, com T-092 e T-100 sob lease viva agora. Executar as 8 corridas (~1h45m a ~2h) seria drenar estoque congelado pela porta que ninguem confere. Bundle intacto e nao congelado por assinatura; a outbox de agente-3 nao foi tocada nem sobrescrita.
