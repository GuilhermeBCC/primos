---
id: bundle:20f24217-f418-472b-9d90-3e411a81cd1d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: planejador
bundle_id: bundle:20f24217-f418-472b-9d90-3e411a81cd1d
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-1035-o-laco-da-catraca-de-nivel-3-fecha-so-por-rotulos-reescrever.md (OP-1035). Por que vale: `DEC-010` secao 5 e `catraca-normativa.js` (cabecalho) dizem que o laco fecha com codigo mais quorum. Medido: o quorum conta rotulos, e um unico script assinou tres rotulos; a independencia que `FLUXO.md` 14 pede nao tem verificacao em codigo. E as ancoras guardam a assinatura de funcao e as linhas de chamada, nao o corpo de `exigirQuorumNivel3`, `NIVEIS` nem `linhagensDaTarefa`, que decidem o quorum. Os testes T-196 rota A/B ficam vermelhos em `node --test` no caso LC, mas esse teste nao faz parte de `npm run research:preflight`. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) ancorar o corpo, ou o digesto, de exigirQuorumNivel3, NIVEIS, linhagensDaTarefa e do mais que decidir o quorum, de modo que reescreve-lo reprove no preflight; isso ACRESCENTA guarda, nenhuma ancora existente sai; (b) decidir com criterio escrito se concluida passa a rodar a conferencia da catraca; se passar, medir o custo de tempo; se nao, declarar que o preflight por procedimento e o gate; (c) os testes de quorum que ficaram vermelhos em LC (T-196 rotas A/B) precisam pegar a regressao num gate que rode no fluxo; (d) reexecutar research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): LC e QC a QF passam a ser recusados e Q0 continua aceito; (e) teste novo escrito ANTES e vermelho contra o codigo atual; (f) fora do escopo: a independencia real dos rotulos (DEC-014 assume o risco) e o afrouxamento por adicao (OP-1034); (g) a mudanca toca arquivo ancorado de nivel 3, entao vale o quorum, e nao afrouxar AGENTS.md 2.5 nem 2.12. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco.js na copia com o conserto, qualquer um de LC, QC, QD, QE ou QF ainda for aceito, ou se Q0 deixar de ser aceito, ou se alguma ancora existente de ANCORAS sair ou for afrouxada, ou se o teste novo (escrito antes) passar tambem contra o codigo atual de tarefas.js e catraca-normativa.js (nao falha antes, logo nao prova nada), ou se o gate que pega a regressao dos testes de quorum nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem criterio escrito e sem a medicao de tempo ou a declaracao do preflight como gate. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
