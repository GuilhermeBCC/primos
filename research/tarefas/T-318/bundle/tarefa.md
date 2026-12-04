---
id: T-318
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-318
estado_operacional: montando_contexto
papel: planejador
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se, reexecutado exp-quorum-e-laco-t317.js na copia com o conserto, QI ainda for aceito (gate_quorum, catraca ou concluida com exit 0), ou se Q0 deixar de ser aceito, ou se LC ou QC deixarem de ser recusados, ou se alguma ancora existente sair ou for afrouxada, ou se o teste novo, escrito antes, passar tambem contra o codigo atual (nao falha antes, logo nao prova nada) ou se algum caso novo nao for visto vermelho antes de verde, ou se o gate que pega o skip nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem a contagem de edicoes coordenadas que ainda passam e sem a declaracao do limite.
criado_em: 2026-11-30T20:41:28.846Z
atualizado_em: 2026-11-30T20:43:29.929Z
---

# T-318 — o gate de quorum fica cego por test.skip nas rotas A e B de T-196 mais a lista do teste (i) de T-317: caso QI aceita 1…

## Objetivo

Em fixture, reescrever o corpo de `exigirQuorumNivel3`, recalcular `CORPOS_DIGESTOS`, `CORPOS_SHA256` e o espelho no teste, marcar `test.skip` nas rotas A e B de T-196 e tirar os nomes delas da lista do teste (i) de T-317 faz `concluida` fechar com UMA linhagem, com a catraca verde e o gate de quorum do preflight verde (caso QI de `research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js`). [… cortado pelo planejador: 399 de 795 caracteres; texto integral em research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md, secao Oportunidade]

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md (OP-1040). Por que vale: OP-1037 cobre o conferidor (QG e LE: `conferir`, `conferirCorpos`, `digestoDosCorpos`, `janelaDe`, `normalizar`), nao o gate de testes. QI e o caso em que o gate do preflight (`research:testes-quorum`, filtro por nome em `package.json`) fica cego: o parecer RC-T-317 achado 3 registrou que o portador era parcial. Sem portador proprio, o limite fica so em prosa no resultado de T-317, secao 5. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) fazer o gate de quorum nao ser cego a test.skip, test.todo, only e a teste removido, por ex. a catraca ou o gate guarda a lista e a contagem esperada dos testes de quorum, ou falha se algum teste de quorum for pulado; desenho livre, declarado; (b) medir o laco que sobra: se a guarda mora num arquivo que o mesmo ato reescreve, quantas edicoes coordenadas ainda passam; declarar o limite honestamente, nenhuma guarda em codigo no mesmo repositorio e imune a reescrita total, e a tarefa nao finge que e; (c) teste novo escrito ANTES e vermelho contra o codigo atual, com saida guardada, e todo caso novo tambem visto vermelho; (d) reexecutar o experimento de T-317 (research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js) numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): QI passa a ser recusado, Q0 continua aceito, LC e QC continuam recusados; (e) nenhuma ancora existente sai ou e afrouxada, vale o quorum de nivel 3, nao afrouxar AGENTS.md 2.5 nem 2.12; (f) fora do escopo: independencia real de rotulos (DEC-014), OP-1034 e OP-1037. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco-t317.js na copia com o conserto, QI ainda for aceito (gate_quorum, catraca ou concluida com exit 0), ou se Q0 deixar de ser aceito, ou se LC ou QC deixarem de ser recusados, ou se alguma ancora existente sair ou for afrouxada, ou se o teste novo, escrito antes, passar tambem contra o codigo atual (nao falha antes, logo nao prova nada) ou se algum caso novo nao for visto vermelho antes de verde, ou se o gate que pega o skip nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem a contagem de edicoes coordenadas que ainda passam e sem a declaracao do limite. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
