---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T20:58:41.725Z
atualizado_em: 2026-08-31T20:58:41.725Z
id: 8426e5c7-ab58-4ca4-84e7-2415408e7ce7
evento_id: 8426e5c7-ab58-4ca4-84e7-2415408e7ce7
tarefa_id: T-127
sequencia: 2
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T20:58:41.725Z
hash_anterior: c8337c791d650741913644f832ed729f9b10dcfb2fb92248d16204a749dc711a
hash: 9b4993e367da8c5a47ef826d997ed02fec5fbbb02e3262e0335e5a02e35850e9
estado_anterior: criada
estado_destino: contexto_pendente
motivo: Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.
ator: arquiteto
---

# Evento 000002 — tarefa.transicao

## Motivo

Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.
