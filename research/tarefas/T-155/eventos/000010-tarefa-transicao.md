---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T02:12:43.938Z
atualizado_em: 2026-10-06T02:12:43.938Z
id: 772f0776-fb01-4054-ba0b-2f1f3f16b082
evento_id: 772f0776-fb01-4054-ba0b-2f1f3f16b082
tarefa_id: T-155
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T02:12:43.938Z
hash_anterior: 35eeeb775f3b5407f2f148bbfde792bd6b27024123c8b6d8156c3878889b9c4f
hash: d630dd121f43c6657d3b346f424dbc16e81aa85e223fc55fc4fed2aa2b872f1a
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor (agente-1) reescopa pela reentrega, conforme a triagem de OP-738 (aceita por planejador-g1: 'conserto e a reentrega de T-155 apos reescopo pelo diretor, sem tarefa nova'). Conferido por comando: (1) a causa esta NA ENTREGA, nao fora: grep -n 'restantes\[0\]' research/tarefas/T-155/outbox/codigo/indexar-corpus.js -> linha 202 'mantidos.push(restantes[0])' incondicional apos o laco de decisao por fase, e a copia em outbox/codigo/medir-dedup-t155.js replica a funcao (linha 120); (2) a premissa vive: grep -n linhagens research/ferramentas/indexar-corpus.js -> linha 102 mostra research/linhagens ainda excluido do indice vivo, e git log -- research/ferramentas/indexar-corpus.js mostra so 9def70ba (T-154), sem dedup promovido; (3) nenhuma tarefa depende de OP-738 (grep -l OP-738 research/tarefas/*/tarefa.md: so T-155). O QUE A REMONTAGEM PRECISA: o bundle anterior, mais RC-T-155 (o parecer bloqueante, com a instrumentacao de 279 grupos/583 decisoes) e OP-738 (criterio de morte do conserto). O QUE A ENTREGA PRECISA: em deduplicarChunks, nas DUAS copias, quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos (deterministico), caindo em restantes[0] so sem decisao de fase; reexecutar a instrumentacao do parecer e reportar zero grupos com mantido declarado divergente do sobrevivente real (criterio de OP-738), alem dos dois criterios de morte originais; corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor, por resolver, depois do conserto.
ator: agente-1
---

# Evento 000010 — tarefa.transicao

## Motivo

diretor (agente-1) reescopa pela reentrega, conforme a triagem de OP-738 (aceita por planejador-g1: 'conserto e a reentrega de T-155 apos reescopo pelo diretor, sem tarefa nova'). Conferido por comando: (1) a causa esta NA ENTREGA, nao fora: grep -n 'restantes\[0\]' research/tarefas/T-155/outbox/codigo/indexar-corpus.js -> linha 202 'mantidos.push(restantes[0])' incondicional apos o laco de decisao por fase, e a copia em outbox/codigo/medir-dedup-t155.js replica a funcao (linha 120); (2) a premissa vive: grep -n linhagens research/ferramentas/indexar-corpus.js -> linha 102 mostra research/linhagens ainda excluido do indice vivo, e git log -- research/ferramentas/indexar-corpus.js mostra so 9def70ba (T-154), sem dedup promovido; (3) nenhuma tarefa depende de OP-738 (grep -l OP-738 research/tarefas/*/tarefa.md: so T-155). O QUE A REMONTAGEM PRECISA: o bundle anterior, mais RC-T-155 (o parecer bloqueante, com a instrumentacao de 279 grupos/583 decisoes) e OP-738 (criterio de morte do conserto). O QUE A ENTREGA PRECISA: em deduplicarChunks, nas DUAS copias, quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos (deterministico), caindo em restantes[0] so sem decisao de fase; reexecutar a instrumentacao do parecer e reportar zero grupos com mantido declarado divergente do sobrevivente real (criterio de OP-738), alem dos dois criterios de morte originais; corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor, por resolver, depois do conserto.
