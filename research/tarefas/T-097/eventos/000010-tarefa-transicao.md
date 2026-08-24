---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-24T17:30:48.378Z
atualizado_em: 2026-08-24T17:30:48.378Z
id: 60fbe83b-41a5-40df-9fce-7d25a931fd60
evento_id: 60fbe83b-41a5-40df-9fce-7d25a931fd60
tarefa_id: T-097
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-24T17:30:48.378Z
hash_anterior: a696484efce0293a43b310f85e32cff8eddb358cea63d019f6d3bbe72450a1c7
hash: 7a3664a87897c3e7f04620605b85120bd7f2568b2e23f2a41ce22ce5eb25d1c1
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: defeito formal em research/tarefas/T-097/outbox/propostas.md:8-9 e 149-162: o front matter declara decidido_por saneamento-c, mas o corpo registra tres decisoes duplicadas e conflitantes de autoria operacional por saneamento-a, saneamento-b e saneamento-c para as mesmas duas propostas. O evento 000009 identifica saneamento-a como o revisor de merito; manter saneamento-c como decisor de propostas impediria este mesmo ator de integrar sem ocupar dois papeis na mesma tarefa. Consolidar a decisao uma unica vez sob o ator critico canonico e reconciliar decidido_por/decididas, preservando o motivo das recusas; nao alterar resultado, dados nem criterio cientifico.
ator: saneamento-c
outbox_sha256: f9f5f1209db5ab5f2ad5216b2120a7cf0c906f6e215a8b30a4860d2acae2eb63
---

# Evento 000010 — tarefa.transicao

## Motivo

defeito formal em research/tarefas/T-097/outbox/propostas.md:8-9 e 149-162: o front matter declara decidido_por saneamento-c, mas o corpo registra tres decisoes duplicadas e conflitantes de autoria operacional por saneamento-a, saneamento-b e saneamento-c para as mesmas duas propostas. O evento 000009 identifica saneamento-a como o revisor de merito; manter saneamento-c como decisor de propostas impediria este mesmo ator de integrar sem ocupar dois papeis na mesma tarefa. Consolidar a decisao uma unica vez sob o ator critico canonico e reconciliar decidido_por/decididas, preservando o motivo das recusas; nao alterar resultado, dados nem criterio cientifico.
