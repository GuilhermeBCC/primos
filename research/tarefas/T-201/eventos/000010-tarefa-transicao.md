---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T02:15:41.062Z
atualizado_em: 2026-09-25T02:15:41.062Z
id: c270327d-a5f3-4d55-98f7-dad9f346c29d
evento_id: c270327d-a5f3-4d55-98f7-dad9f346c29d
tarefa_id: T-201
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T02:15:41.062Z
hash_anterior: 5d4ccb932a0f253fd4b916941b806238a29b0fdd2f7eb183594c43b0fed131c9
hash: 2fa8b9fec751f10810dbb96264a3a7bc3fa769ad615b98a3ed1e7111686df830
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal na outbox/resultado.md: linha 38 afirma que cada linha de piloto.jsonl e ronda servida; linhas 128-132 reconhecem que DEC-008 exige evento e que o arquivo conta ordens reservadas. Comando: rg -n "cada linha|Ronda|ordens reservadas" research/tarefas/T-201/outbox/resultado.md. Alem disso, a regra de linha 120 omite regressao conhecida RC-T-201-r2 A1: apos porta Z-071 a ordem da frente e reservada e transiciona, mas piloto.jsonl fica com zero linha (fixture antes 1, depois 0), registrada em OP-782. Corrigir a classificacao da contagem e declarar o limite de escopo/regressao na outbox; nenhuma formulacao sugerida substitui nova medicao do executor.
ator: agente-5
outbox_sha256: c6d3ebeeeb3a5ae98daf171ccfad90a7e15c632cdb1d71ec059838e22413b993
outbox_markdown_sha256: propostas.md=3f21a8f3c308691591bb07a06894d108ab9e39447e0a20391987267de2562c78;resultado.md=e9cbe01960053f65dd5d27f1e1472190e6fe2ad400c75584ec71d794fd6c231d
outbox_codigo_sha256: despertar.js=115a8451e8213cc882d2b295930f4b4e3359f2b2a886f60ad4e8b4b66b8087e9
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal na outbox/resultado.md: linha 38 afirma que cada linha de piloto.jsonl e ronda servida; linhas 128-132 reconhecem que DEC-008 exige evento e que o arquivo conta ordens reservadas. Comando: rg -n "cada linha|Ronda|ordens reservadas" research/tarefas/T-201/outbox/resultado.md. Alem disso, a regra de linha 120 omite regressao conhecida RC-T-201-r2 A1: apos porta Z-071 a ordem da frente e reservada e transiciona, mas piloto.jsonl fica com zero linha (fixture antes 1, depois 0), registrada em OP-782. Corrigir a classificacao da contagem e declarar o limite de escopo/regressao na outbox; nenhuma formulacao sugerida substitui nova medicao do executor.
