---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T20:58:41.526Z
atualizado_em: 2026-08-31T20:58:41.526Z
id: 26ca3014-0ae0-4864-b56e-52a6667ab4d3
evento_id: 26ca3014-0ae0-4864-b56e-52a6667ab4d3
tarefa_id: T-126
sequencia: 2
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T20:58:41.526Z
hash_anterior: 9c391251c5e2dfe11c6d829dd27eefc6812441bdd81a116dba87afdce251552a
hash: 884589317fce8573c88d56be7cb874132de6c191d1864faf96ccb0fa636373ab
estado_anterior: criada
estado_destino: contexto_pendente
motivo: Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.
ator: arquiteto
---

# Evento 000002 — tarefa.transicao

## Motivo

Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.
