---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:56:52.411Z
atualizado_em: 2026-12-20T19:56:52.411Z
id: ac2e6fda-8546-4e9a-964c-7882beee1568
evento_id: ac2e6fda-8546-4e9a-964c-7882beee1568
tarefa_id: T-155
sequencia: 19
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-20T19:56:52.411Z
hash_anterior: 5abdb736bd424349fa23a10dcf8be056bc44239103ef5d8a319ca8662cd397f2
hash: f5fbd94c6ec6f790ca3eac57f01b12d123d3e3cbbb8bc42e75f7e954093d5d7e
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor (sub-wf1210-17) reescopa pela reentrega, conforme OP-845 e RC-T-155-r2. Conferido por comando: (1) grep -n porLegado research/tarefas/T-155/outbox/codigo/indexar-corpus.js mostra linha 142 porLegado.set(origem_legada, registro), Map de um registro por chave: a causa esta na entrega; (2) grep -n linhagens research/ferramentas/indexar-corpus.js mostra linha 102: linhagens segue fora do indice vivo, a premissa vive; (3) grep -l OP-845 research/tarefas/*/tarefa.md: nenhuma outra tarefa depende. A REMONTAGEM PRECISA: bundle anterior mais RC-T-155-r2, OP-845 e o evento de reescopo do criterio de morte. A ENTREGA PRECISA: indicesPropriedade como lista de registros por origem_legada, deduplicarChunks percorrendo a lista, nas DUAS copias (indexar-corpus.js e medir-dedup-t155.js), e criterio 2 medido por digest sobre todas as entidades com par no contrafactual tudo-migrado (script de RC-T-155-r2 devolve 32 hoje, deve devolver 0), alem do criterio 1 e de OP-738. RC-T-155-r2 continua aberta; fecha-la e ato de revisor-critico distinto do executor, e sair de bloqueada zera a contagem do freio de Z-042 e devolve o parecer a faixa 7. Decidido sem o dono.
ator: sub-wf1210-17
superou_bloqueio: OP-845
---

# Evento 000019 — tarefa.transicao

## Motivo

diretor (sub-wf1210-17) reescopa pela reentrega, conforme OP-845 e RC-T-155-r2. Conferido por comando: (1) grep -n porLegado research/tarefas/T-155/outbox/codigo/indexar-corpus.js mostra linha 142 porLegado.set(origem_legada, registro), Map de um registro por chave: a causa esta na entrega; (2) grep -n linhagens research/ferramentas/indexar-corpus.js mostra linha 102: linhagens segue fora do indice vivo, a premissa vive; (3) grep -l OP-845 research/tarefas/*/tarefa.md: nenhuma outra tarefa depende. A REMONTAGEM PRECISA: bundle anterior mais RC-T-155-r2, OP-845 e o evento de reescopo do criterio de morte. A ENTREGA PRECISA: indicesPropriedade como lista de registros por origem_legada, deduplicarChunks percorrendo a lista, nas DUAS copias (indexar-corpus.js e medir-dedup-t155.js), e criterio 2 medido por digest sobre todas as entidades com par no contrafactual tudo-migrado (script de RC-T-155-r2 devolve 32 hoje, deve devolver 0), alem do criterio 1 e de OP-738. RC-T-155-r2 continua aberta; fecha-la e ato de revisor-critico distinto do executor, e sair de bloqueada zera a contagem do freio de Z-042 e devolve o parecer a faixa 7. Decidido sem o dono.
