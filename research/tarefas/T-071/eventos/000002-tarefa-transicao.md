---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-19T23:21:11.625Z
atualizado_em: 2026-08-19T23:21:11.625Z
id: 79ed2cb2-03b2-4539-8ee4-1d16ca4c0c13
evento_id: 79ed2cb2-03b2-4539-8ee4-1d16ca4c0c13
tarefa_id: T-071
sequencia: 2
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-19T23:21:11.625Z
hash_anterior: ed279293e98ce76bb55688e526be769e99316e341c3c0cd0067096019a60fe1f
hash: cdc7e0f8c6943dd4f43819a1c5485b8ddd91c205da33fa59b6dad8ce749c6b75
estado_anterior: criada
estado_destino: contexto_pendente
motivo: Reescopada pelo arquiteto em 2026-08-19. O escopo original de T-071 - reescrever os 3 testes que codificavam a aresta legada da devolucao - foi EXECUTADO nesta mesma data pelo arquiteto, junto com o resto do conserto da maquina (guarda de separacao critico!=integrador na volta seguinte a devolucao, peca 1 de OP-111 e OP-169; e OP-219, os dois degraus de merito). Motivo de nao ter esperado a fila: os tres testes so podiam ser reescritos junto com a guarda nova, porque a guarda muda o que eles tem de afirmar - o teste de OP-077 passou a exigir que o integrador NAO possa julgar o merito do conserto que exigiu, e a fixture de T-977 estava ela propria em violacao de OP-219 (integrador-977 fechava em_revisao -> em_conformidade e depois devolvia). Servir a T-071 a versao antiga teria pedido ao executor que escrevesse testes contra uma maquina que mudou no mesmo dia. Medido: node --test research/testes/operacao.test.js saiu de 49 passando / 6 falhando (estado deixado por T-070) para 54 passando / 3 falhando, com dois testes NOVOS cobrindo as guardas. Nao cancelei a tarefa porque criada -> cancelada nao e aresta da maquina (NEXT so oferece contexto_pendente a partir de criada, divergencia com o que tarefa.schema.md afirma - registrada aqui, sem conserto nesta rodada). Em vez de queimar o id, T-071 passa a carregar o residuo real e verificado do mesmo objetivo: os 3 testes que ainda falham apontam para caminhos obsidian/ que o repositorio renomeou para legacy/, e o criterio de morte original (a contagem de falhas nao voltar) so fecha quando eles cairem.
ator: arquiteto
---

# Evento 000002 — tarefa.transicao

## Motivo

Reescopada pelo arquiteto em 2026-08-19. O escopo original de T-071 - reescrever os 3 testes que codificavam a aresta legada da devolucao - foi EXECUTADO nesta mesma data pelo arquiteto, junto com o resto do conserto da maquina (guarda de separacao critico!=integrador na volta seguinte a devolucao, peca 1 de OP-111 e OP-169; e OP-219, os dois degraus de merito). Motivo de nao ter esperado a fila: os tres testes so podiam ser reescritos junto com a guarda nova, porque a guarda muda o que eles tem de afirmar - o teste de OP-077 passou a exigir que o integrador NAO possa julgar o merito do conserto que exigiu, e a fixture de T-977 estava ela propria em violacao de OP-219 (integrador-977 fechava em_revisao -> em_conformidade e depois devolvia). Servir a T-071 a versao antiga teria pedido ao executor que escrevesse testes contra uma maquina que mudou no mesmo dia. Medido: node --test research/testes/operacao.test.js saiu de 49 passando / 6 falhando (estado deixado por T-070) para 54 passando / 3 falhando, com dois testes NOVOS cobrindo as guardas. Nao cancelei a tarefa porque criada -> cancelada nao e aresta da maquina (NEXT so oferece contexto_pendente a partir de criada, divergencia com o que tarefa.schema.md afirma - registrada aqui, sem conserto nesta rodada). Em vez de queimar o id, T-071 passa a carregar o residuo real e verificado do mesmo objetivo: os 3 testes que ainda falham apontam para caminhos obsidian/ que o repositorio renomeou para legacy/, e o criterio de morte original (a contagem de falhas nao voltar) so fecha quando eles cairem.
