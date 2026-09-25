---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T02:32:26.996Z
atualizado_em: 2026-09-25T02:32:26.996Z
id: e7e456a1-1db7-4d36-aa5e-62188698022c
evento_id: e7e456a1-1db7-4d36-aa5e-62188698022c
tarefa_id: T-200
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T02:32:26.996Z
hash_anterior: 7010d02fa8d4f5096ea841e74fd69cb212feefd13a564a164a8f7fcf07d2b0d9
hash: 4c716bbe400f6ec377fb5641041c7e2a83ae8fd20479812cba07cf5206cb580d
estado_anterior: em_conformidade
estado_destino: bloqueada
motivo: Rito de integracao impedido por defeito externo a outbox, OP-783. O codigo entregue bloqueia em_revisao->falhou ao critico que abriu o degrau (ensaio-tarefas.js: QUORUM_INSUFICIENTE), enquanto rg -n REGRA_CRITERIO_MORTE research/ferramentas/montar-contexto.js localiza na linha 504 a instrucao de que esse mesmo critico pratique falhou --por-criterio-de-morte. RC-T-200 documenta a divergencia; OP-783 registra tambem que em_revisao->cancelada continua terminal acessivel ao juiz. Alinhar briefing/autoridade e decidir cancelada exige trabalho fora da outbox de T-200 e do escopo que proibe mudar NEXT; nao instalar copia de tarefas.js isoladamente.
ator: agente-5
oportunidade: OP-783
---

# Evento 000010 — tarefa.transicao

## Motivo

Rito de integracao impedido por defeito externo a outbox, OP-783. O codigo entregue bloqueia em_revisao->falhou ao critico que abriu o degrau (ensaio-tarefas.js: QUORUM_INSUFICIENTE), enquanto rg -n REGRA_CRITERIO_MORTE research/ferramentas/montar-contexto.js localiza na linha 504 a instrucao de que esse mesmo critico pratique falhou --por-criterio-de-morte. RC-T-200 documenta a divergencia; OP-783 registra tambem que em_revisao->cancelada continua terminal acessivel ao juiz. Alinhar briefing/autoridade e decidir cancelada exige trabalho fora da outbox de T-200 e do escopo que proibe mudar NEXT; nao instalar copia de tarefas.js isoladamente.
