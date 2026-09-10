---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-10T21:34:25.738Z
atualizado_em: 2026-09-10T21:34:25.738Z
id: b0d83f12-b012-461a-80a2-145b1be9faf4
evento_id: b0d83f12-b012-461a-80a2-145b1be9faf4
tarefa_id: T-183
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-10T21:34:25.738Z
hash_anterior: null
hash: 0bd3b23365f0449652b7e871f262199ca9c9cbca06896a6f346c8823c23968d7
titulo: dar a contexto_pendente a saida lateral bloqueada em tarefas.js (OP-714)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) o teste sintetico novo, rodado no passo 0 contra tarefas.js sem a mudanca, nao falhar com INVALID_TRANSITION em contexto_pendente -> bloqueada, ou se, com a mudanca, o ator que abriu em_revisao e bloqueou a tarefa sintetica nao conseguir leva-la de contexto_pendente a bloqueada com --oportunidade e evento com ator e motivo, ou conseguir sem --oportunidade, ou conseguir contexto_pendente -> cancelada direto; (2) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (3) validar.js acusar erro que nao esta na base do passo 0; (4) catraca-normativa.js conferir nao der PASSOU, ou o texto de qualquer das duas linhas ancoradas de tarefas.js (o require de catraca-normativa.js e a chamada exigirQuorumNivel3 em transitionTask) mudar; (5) LATERAIS do painel deixar de ser bloqueada e devolvida, ou o teste historia e fato de operacao.test.js ficar vermelho; (6) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador. Se a norma escrita disser que tarefa ja julgada so sai de contexto_pendente pela montagem, a saida (b) nao tem objeto e a entrega registra a citacao em vez do conserto
objetivo_sha256: 55913e54ae193332b03ea57f93ef4febcf0ea412725eecfe77b0eae49f8e8bd0
instrucoes_sha256: 27e3afccc0baf0756a579a13e421aabc48b2012c347fb6127da4ea27b82070f8
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
