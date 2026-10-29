---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-29T16:07:21.174Z
atualizado_em: 2026-10-29T16:07:21.174Z
id: 4d19e5e5-f848-40e0-bbe6-3ad52b6f583d
evento_id: 4d19e5e5-f848-40e0-bbe6-3ad52b6f583d
tarefa_id: T-279
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-29T16:07:21.174Z
hash_anterior: null
hash: 5af0a18bf3817e7bef03e4edb355223bbd38dd03872b46aad523c04ee1e055b9
titulo: Medir horas em bloqueada das 42 entradas R05 de T-278 e a rejeicao T-274 para a populacao de parecer bloqueante
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: PRE-REGISTRO (limiares escolhidos pelo planejador em 2026-10-29, antes de qualquer medida de horas; o executor os congela com sha256 antes de rodar e nao os ajusta). A tarefa MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) entre o evento de entrada em `bloqueada` e o primeiro evento seguinte da mesma tarefa com `estado_anterior: bloqueada`; entradas sem saida no snapshot ficam fora da mediana e sao contadas a parte. A tarefa FALHA (a medicao nao sustenta custo, resultado negativo valido) se qualquer uma ocorrer: (1) a mediana de horas em `bloqueada` das entradas R05 com saida observada for menor que 4 h (referencia: mediana de 33.9 h por tarefa em `bloqueada` em `RES-T-272` item 4; o 4 e escolha do planejador); (2) menos de 20 entradas R05 tiverem saida observada; (3) G, na populacao de parecer bloqueante (mesmo G de T-274, trocando apenas a severidade para `bloqueante` e o evento para `em_revisao -> bloqueada`), for menor que 18 (R0 de T-274), caso em que X/G fica declarado nao estimavel e nao se compara; (4) o controle positivo falhar: o mesmo script, sobre o mesmo snapshot, nao reproduzir os numeros de T-274 (G = 29, X = 23, X/G = 0.793, relato de RES-T-274 §2) ou a contagem R05 = 42 de T-278, ou nao explicar a diferenca por evento posterior ao snapshot. A comparacao com T-274 e obrigatoria no resultado e nao e condicao de morte.
objetivo_sha256: 8893a113ceb7ae861e2af429ae629e889d62e9262b501fc90add4985ccfd92df
instrucoes_sha256: 471044928735e86e0ed44e52eb775637afca853094181179a2abb9ffab9c819a
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
