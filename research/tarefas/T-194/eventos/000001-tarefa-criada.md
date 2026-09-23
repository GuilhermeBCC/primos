---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-23T19:08:45.430Z
atualizado_em: 2026-09-23T19:08:45.430Z
id: ca909148-cd26-4612-b613-e69e58d692bd
evento_id: ca909148-cd26-4612-b613-e69e58d692bd
tarefa_id: T-194
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-23T19:08:45.430Z
hash_anterior: null
hash: ab2f9b6a414d064e0378916e86db3595930bc33d7907a9481000facfbb4a3af8
titulo: isencao de CODIGO_SEM_INTERFACE pela fotografia do ultimo resultado_entregue em tarefas.js (OP-716)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) o teste sintetico novo, rodado no passo 0 contra tarefas.js sem a mudanca, nao reproduzir CODIGO_SEM_INTERFACE numa reentrega que volta por bloqueada com .js byte-identico ao do ultimo resultado_entregue; (2) com a mudanca, a mesma reentrega nao passar, ou um .js NOVO ou ALTERADO sem interface passar numa reentrega (a isencao nao pode cobrir byte que nao foi entregue antes), ou a primeira entrega de qualquer tarefa pular o portao; (3) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (4) validar.js acusar erro que nao esta na base do passo 0; (5) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto das duas linhas ancoradas de tarefas.js (o require de ./catraca-normativa.js e a chamada exigirQuorumNivel3 em transitionTask); (6) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador
objetivo_sha256: aa3c46d37b5eb0cd9d163f74c35d4ff580f9a3a07485628534ebd2c2e059dc16
instrucoes_sha256: 6c3c047481e1fd7f6dbeb9f44dcd3e45dc69a1082722af5c6c6097b249bb3c1f
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
