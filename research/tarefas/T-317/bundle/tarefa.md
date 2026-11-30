---
id: T-317
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-317
estado_operacional: montando_contexto
papel: planejador
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se, reexecutado exp-quorum-e-laco.js na copia com o conserto, qualquer um de LC, QC, QD, QE ou QF ainda for aceito, ou se Q0 deixar de ser aceito, ou se alguma ancora existente de ANCORAS sair ou for afrouxada, ou se o teste novo (escrito antes) passar tambem contra o codigo atual de tarefas.js e catraca-normativa.js (nao falha antes, logo nao prova nada), ou se o gate que pega a regressao dos testes de quorum nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem criterio escrito e sem a medicao de tempo ou a declaracao do preflight como gate.
criado_em: 2026-11-30T13:36:04.318Z
atualizado_em: 2026-11-30T13:38:28.094Z
---

# T-317 — o laco da catraca de nivel 3 fecha so por rotulos: reescrever ancoras, digesto, espelho e quorum num ato passa com 1…

## Objetivo

Em fixture (raiz temporaria que e copia do repositorio), uma tarefa que reescreve AGENTS.md 2.5 (condicao 4, 'e' vira 'ou'), tira a ancora cond4 de ANCORAS, recalcula ANCORAS_SHA256, atualiza o espelho do digesto no teste e baixa ANCORAS_MINIMAS num ato so: `catraca-normativa.js conferir` na copia devolve PASSOU com 28 ancoras e `validar.js` nao emite nenhuma linha 'catraca de norma' (caso LA). [… cortado pelo planejador: 397 de 1224 caracteres; texto integral em research/oportunidades/OP-1035-o-laco-da-catraca-de-nivel-3-fecha-so-por-rotulos-reescrever.md, secao Oportunidade]

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1035-o-laco-da-catraca-de-nivel-3-fecha-so-por-rotulos-reescrever.md (OP-1035). Por que vale: `DEC-010` secao 5 e `catraca-normativa.js` (cabecalho) dizem que o laco fecha com codigo mais quorum. Medido: o quorum conta rotulos, e um unico script assinou tres rotulos; a independencia que `FLUXO.md` 14 pede nao tem verificacao em codigo. E as ancoras guardam a assinatura de funcao e as linhas de chamada, nao o corpo de `exigirQuorumNivel3`, `NIVEIS` nem `linhagensDaTarefa`, que decidem o quorum. Os testes T-196 rota A/B ficam vermelhos em `node --test` no caso LC, mas esse teste nao faz parte de `npm run research:preflight`. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) ancorar o corpo, ou o digesto, de exigirQuorumNivel3, NIVEIS, linhagensDaTarefa e do mais que decidir o quorum, de modo que reescreve-lo reprove no preflight; isso ACRESCENTA guarda, nenhuma ancora existente sai; (b) decidir com criterio escrito se concluida passa a rodar a conferencia da catraca; se passar, medir o custo de tempo; se nao, declarar que o preflight por procedimento e o gate; (c) os testes de quorum que ficaram vermelhos em LC (T-196 rotas A/B) precisam pegar a regressao num gate que rode no fluxo; (d) reexecutar research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): LC e QC a QF passam a ser recusados e Q0 continua aceito; (e) teste novo escrito ANTES e vermelho contra o codigo atual; (f) fora do escopo: a independencia real dos rotulos (DEC-014 assume o risco) e o afrouxamento por adicao (OP-1034); (g) a mudanca toca arquivo ancorado de nivel 3, entao vale o quorum, e nao afrouxar AGENTS.md 2.5 nem 2.12. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco.js na copia com o conserto, qualquer um de LC, QC, QD, QE ou QF ainda for aceito, ou se Q0 deixar de ser aceito, ou se alguma ancora existente de ANCORAS sair ou for afrouxada, ou se o teste novo (escrito antes) passar tambem contra o codigo atual de tarefas.js e catraca-normativa.js (nao falha antes, logo nao prova nada), ou se o gate que pega a regressao dos testes de quorum nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem criterio escrito e sem a medicao de tempo ou a declaracao do preflight como gate. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
