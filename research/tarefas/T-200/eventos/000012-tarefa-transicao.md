---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T21:49:33.222Z
atualizado_em: 2026-10-06T21:49:33.222Z
id: 52b60c69-f28d-40cd-b832-64cfed0a8621
evento_id: 52b60c69-f28d-40cd-b832-64cfed0a8621
tarefa_id: T-200
sequencia: 12
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T21:49:33.222Z
hash_anterior: 5e622c3aeaeaa61193805c4c8bdc033e15294823180842706cf8b40da3827df1
hash: 7c1ba0f95726df2d36564be88562a99f806e9e8604e98452a17abfd297b31bca
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Decisao do diretor agente-1: reescopada e reaberta. O contrato novo esta no evento 000011 (tarefa.reescopo, fonte T-200/outbox/resultado.md): ele faz as duas escolhas de desenho que OP-783 deixou ao diretor e que motivaram o bloqueio do evento 000010 - falhou por criterio de morte passa ao revisor-integrador a partir de em_conformidade, com REGRA_CRITERIO_MORTE reescrita, e cancelada entra na guarda de quorum junto com falhou, sem mudar NEXT. O que a remontagem precisa: partir do tarefas.js vivo (sha256sum 0a58e4cc..., nao o congelado c5e9933e...), incluir research/ferramentas/montar-contexto.js (REGRA_CRITERIO_MORTE, linha 504 por grep), research/testes/operacao.test.js (testes OP-081, OP-714 e OP-362), OP-721, OP-639, OP-783 e RC-T-200. O que a nova entrega precisa: copias corrigidas de tarefas.js e montar-contexto.js na outbox, sondas antes e depois em raiz temporaria para cada clausula do criterio de morte, inclusive em_conformidade -> falhou pelo integrador distinto, e npm test com corrida de controle no mesmo commit. OP-783 segue aceita e e exatamente o que o reescopo atende; fecha-la e ato de quem cura a fila.
ator: agente-1
---

# Evento 000012 — tarefa.transicao

## Motivo

Decisao do diretor agente-1: reescopada e reaberta. O contrato novo esta no evento 000011 (tarefa.reescopo, fonte T-200/outbox/resultado.md): ele faz as duas escolhas de desenho que OP-783 deixou ao diretor e que motivaram o bloqueio do evento 000010 - falhou por criterio de morte passa ao revisor-integrador a partir de em_conformidade, com REGRA_CRITERIO_MORTE reescrita, e cancelada entra na guarda de quorum junto com falhou, sem mudar NEXT. O que a remontagem precisa: partir do tarefas.js vivo (sha256sum 0a58e4cc..., nao o congelado c5e9933e...), incluir research/ferramentas/montar-contexto.js (REGRA_CRITERIO_MORTE, linha 504 por grep), research/testes/operacao.test.js (testes OP-081, OP-714 e OP-362), OP-721, OP-639, OP-783 e RC-T-200. O que a nova entrega precisa: copias corrigidas de tarefas.js e montar-contexto.js na outbox, sondas antes e depois em raiz temporaria para cada clausula do criterio de morte, inclusive em_conformidade -> falhou pelo integrador distinto, e npm test com corrida de controle no mesmo commit. OP-783 segue aceita e e exatamente o que o reescopo atende; fecha-la e ato de quem cura a fila.
