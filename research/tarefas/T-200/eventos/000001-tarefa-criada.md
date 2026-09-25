---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T01:45:49.185Z
atualizado_em: 2026-09-25T01:45:49.185Z
id: 68311573-cbbc-41ee-913d-678434f704e6
evento_id: 68311573-cbbc-41ee-913d-678434f704e6
tarefa_id: T-200
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-25T01:45:49.185Z
hash_anterior: null
hash: dc0099258cffe1ffa3d0eba3851d8d3dda5ffb120cca5c0bf8f6fb568fb7987d
titulo: fechar as duas saidas sem ator e sem quorum de tarefas.js: bloqueada/cancelada fora de EXIGEM_ATOR e em_revisao->falhou por um juiz (OP-721, OP-639)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, depois do conserto e numa raiz temporaria, `tarefas.js transition --status bloqueada --oportunidade OP-NNN` ou `--status cancelada --reason X` sem `--ator` ainda passar; ou se `--dry-run --status falhou` pelo ator que abriu `em_revisao` ainda devolver ok; ou se um ator barrado por separacao perder a saida `bloqueada` (testes OP-081 e OP-714 de operacao.test.js vermelhos); ou se `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.
objetivo_sha256: 4ef2c1eec701ed6849846109c349d29c6eed328af3585488c69aa24935a9ca11
instrucoes_sha256: 119f27a190b29fc12d1cf0c728a3a9e936ddffccc7fcaf359bc6d54052380fa8
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
