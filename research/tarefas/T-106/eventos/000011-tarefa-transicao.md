---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T00:26:55.530Z
atualizado_em: 2026-10-02T00:26:55.530Z
id: 3d12c3a9-fe1d-4865-b05d-139a8d273219
evento_id: 3d12c3a9-fe1d-4865-b05d-139a8d273219
tarefa_id: T-106
sequencia: 11
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-02T00:26:55.530Z
hash_anterior: def1802f81ee0ef8ab1f32d1a14e8d3c9cff8e980796e1e5bb02b84020c84b7d
hash: 0607f0f7c1e84cc30ae5ae2fe47376f66ed4058a2a1559e6875c1ab2a07247ba
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor: reescopo por reabertura, sem troca de contrato. O que mudou desde o bloqueio (evento 000009): RC-T-106 esta em estado resolvida desde 2026-09-04 (lido no front matter e na entrada 2 do .log.md do parecer), e o comentario de LIMIARES.janelaRecenteDias em retrospectiva.js ja traz a causa medida (lido nas linhas 85-97, 'CORRIGIDO 2026-09-01 (OP-375...)'). O residuo de OP-375 (aceita) so e consertavel DENTRO da outbox de T-106 sob lease de execucao: grep -n -i 'falta de dado' em outbox/resultado.md ainda devolve as linhas 116, 230, 248, 250, 413 e 422, e os achados 2 a 5 (menor) de RC-T-106 seguem sem conserto. Manter bloqueada e espera circular: OP-375 aguarda a proxima execucao de T-106 e T-106 aguardava OP-375. Cancelar deixaria a causa errada gravada para sempre em outbox de tarefa terminal. ESCOPO DA SEGUNDA VOLTA: aplicar o menor conserto de RC-T-106 (causa em RES secoes 3 e 10; achados 2-5), sem medicao nova, mantendo o criterio de morte como disparou e janelaRecenteDias: 2; NAO recalibrar W (OP-371 segue aceita, comentario de retrospectiva.js linhas 99-102). Desfecho esperado continua sendo falha por criterio de morte, julgada pelo fluxo e nao por este ato. Sonda --dry-run da mesma transicao devolveu ok antes de gravar.
ator: agente-1
---

# Evento 000011 — tarefa.transicao

## Motivo

diretor: reescopo por reabertura, sem troca de contrato. O que mudou desde o bloqueio (evento 000009): RC-T-106 esta em estado resolvida desde 2026-09-04 (lido no front matter e na entrada 2 do .log.md do parecer), e o comentario de LIMIARES.janelaRecenteDias em retrospectiva.js ja traz a causa medida (lido nas linhas 85-97, 'CORRIGIDO 2026-09-01 (OP-375...)'). O residuo de OP-375 (aceita) so e consertavel DENTRO da outbox de T-106 sob lease de execucao: grep -n -i 'falta de dado' em outbox/resultado.md ainda devolve as linhas 116, 230, 248, 250, 413 e 422, e os achados 2 a 5 (menor) de RC-T-106 seguem sem conserto. Manter bloqueada e espera circular: OP-375 aguarda a proxima execucao de T-106 e T-106 aguardava OP-375. Cancelar deixaria a causa errada gravada para sempre em outbox de tarefa terminal. ESCOPO DA SEGUNDA VOLTA: aplicar o menor conserto de RC-T-106 (causa em RES secoes 3 e 10; achados 2-5), sem medicao nova, mantendo o criterio de morte como disparou e janelaRecenteDias: 2; NAO recalibrar W (OP-371 segue aceita, comentario de retrospectiva.js linhas 99-102). Desfecho esperado continua sendo falha por criterio de morte, julgada pelo fluxo e nao por este ato. Sonda --dry-run da mesma transicao devolveu ok antes de gravar.
