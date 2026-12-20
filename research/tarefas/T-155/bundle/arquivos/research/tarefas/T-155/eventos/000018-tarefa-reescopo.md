---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:56:45.426Z
atualizado_em: 2026-12-20T19:56:45.426Z
id: 12d66921-c6c9-4d0e-b72c-951b950b9872
evento_id: 12d66921-c6c9-4d0e-b72c-951b950b9872
tarefa_id: T-155
sequencia: 18
tipo_evento: tarefa.reescopo
ocorrido_em: 2026-12-20T19:56:45.426Z
hash_anterior: 7b98eab7b9adf27db172bbe4c99984c7f0f796efc38554fef515a1a93bcb1e0b
hash: 5abdb736bd424349fa23a10dcf8be056bc44239103ef5d8a319ca8662cd397f2
estado_operacional: bloqueada
ator: sub-wf1210-17
fonte: T-155/eventos/000017-tarefa-transicao.md
fonte_sha256: dede5040a62688b2b6b699059b7bb71d708ebfd56454859b162a6f90acdbe026
objetivo_anterior_sha256: 22b1b126aaa9c59bb79b248b465f31fb4faa292f8957df211b3dd23dc90c4b76
objetivo_sha256: 22b1b126aaa9c59bb79b248b465f31fb4faa292f8957df211b3dd23dc90c4b76
criterio_de_morte_anterior_sha256: 8c3aa6e400758bfb15c5c491d5a2003e433dd702a3e7c1c1c7b8c9c95f895056
criterio_de_morte: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir research/linhagens, ou se, no contrafactual tudo-migrado e medido POR DIGEST sobre todas as entidades com par (nao so as que viraram decisao de fase, e com indicesPropriedade guardando lista de registros por origem_legada), algum digest de entidade em fase migrada sobreviver em fontes-legadas
classe_anterior: plataforma
classe: plataforma
motivo: diretor reescopa o criterio de morte 2 conforme RC-T-155-r2 e OP-845: medir por digest, e nao so por decisao de fase, porque indicesPropriedade (outbox/codigo/indexar-corpus.js linha 142, lida por grep) guarda um registro por origem_legada e 88 de 89 registros de REGISTRY.md ficam sombreados
---

# Evento 000018 — tarefa.reescopo

## Motivo

diretor reescopa o criterio de morte 2 conforme RC-T-155-r2 e OP-845: medir por digest, e nao so por decisao de fase, porque indicesPropriedade (outbox/codigo/indexar-corpus.js linha 142, lida por grep) guarda um registro por origem_legada e 88 de 89 registros de REGISTRY.md ficam sombreados
