---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-24T18:25:55.811Z
atualizado_em: 2026-08-24T18:25:55.811Z
id: 54fae3a0-2dbc-4bc5-82c2-f37e50dffcb6
evento_id: 54fae3a0-2dbc-4bc5-82c2-f37e50dffcb6
tarefa_id: T-040
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-24T18:25:55.811Z
hash_anterior: edf7fd1aed9f7448fa553b15f479e60e0751cf546f132e5bfb147aedc5dca8fd
hash: 19aa3904fcd612ecbcfb26aa908383bf34c922acf6e26ed5afac6bb86b94b665
estado_anterior: montando_contexto
estado_destino: bloqueada
motivo: Montagem bloqueada por incompatibilidade de papel no reescopo: evento 000013 manda devolver T-040 a um executor para tres edicoes na outbox, mas tarefa.md conserva papel montador-contexto; esse papel nao executa e proibe editar artefato cientifico. Montar propagaria uma ordem inexequivel. OP-356 registra a medicao e distingue o defeito novo do roteamento antigo de OP-111.
ator: saneamento-a
oportunidade: OP-356
---

# Evento 000015 — tarefa.transicao

## Motivo

Montagem bloqueada por incompatibilidade de papel no reescopo: evento 000013 manda devolver T-040 a um executor para tres edicoes na outbox, mas tarefa.md conserva papel montador-contexto; esse papel nao executa e proibe editar artefato cientifico. Montar propagaria uma ordem inexequivel. OP-356 registra a medicao e distingue o defeito novo do roteamento antigo de OP-111.
