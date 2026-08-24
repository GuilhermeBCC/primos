---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-24T18:01:54.189Z
atualizado_em: 2026-08-24T18:01:54.189Z
id: 3484a6d7-118c-41ab-866d-c47893b9e1fb
evento_id: 3484a6d7-118c-41ab-866d-c47893b9e1fb
tarefa_id: T-098
sequencia: 4
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-24T18:01:54.189Z
hash_anterior: f469480ed40b285b889c0a505711b15ef3d20363f4c0619510b10d5b6853abf7
hash: 1c695881771dd2c149a3d16f1a4d4dcdd03e3345b83f0b0f685ef1c282bddb07
estado_anterior: montando_contexto
estado_destino: bloqueada
motivo: Montagem bloqueada por duplicidade operacional ja registrada em OP-348: T-098 e T-096 tem objetivo byte a byte identico (sha256 6ef7376c30e3d346b6955d26b70eac971450a5db8563c639ac36ec6a4c6199e4) e criterio de morte byte a byte identico (sha256 57dbcde757084b925f4af1dc4091999a206101d076bee365e988f76dc34e0047). T-096 ja possui bundle, esta reivindicada e tem lease ativa ate 2026-08-24T19:24:02.079Z; montar T-098 autorizaria segunda execucao da mesma pesquisa. O diretor deve decidir qual duplicata cancelar conforme OP-348.
ator: saneamento-c
oportunidade: OP-348
---

# Evento 000004 — tarefa.transicao

## Motivo

Montagem bloqueada por duplicidade operacional ja registrada em OP-348: T-098 e T-096 tem objetivo byte a byte identico (sha256 6ef7376c30e3d346b6955d26b70eac971450a5db8563c639ac36ec6a4c6199e4) e criterio de morte byte a byte identico (sha256 57dbcde757084b925f4af1dc4091999a206101d076bee365e988f76dc34e0047). T-096 ja possui bundle, esta reivindicada e tem lease ativa ate 2026-08-24T19:24:02.079Z; montar T-098 autorizaria segunda execucao da mesma pesquisa. O diretor deve decidir qual duplicata cancelar conforme OP-348.
