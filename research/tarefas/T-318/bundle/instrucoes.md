---
id: bundle:d79a4e84-3389-4fc7-aabc-5d4695244781:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: planejador
bundle_id: bundle:d79a4e84-3389-4fc7-aabc-5d4695244781
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md (OP-1040). Por que vale: OP-1037 cobre o conferidor (QG e LE: `conferir`, `conferirCorpos`, `digestoDosCorpos`, `janelaDe`, `normalizar`), nao o gate de testes. QI e o caso em que o gate do preflight (`research:testes-quorum`, filtro por nome em `package.json`) fica cego: o parecer RC-T-317 achado 3 registrou que o portador era parcial. Sem portador proprio, o limite fica so em prosa no resultado de T-317, secao 5. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) fazer o gate de quorum nao ser cego a test.skip, test.todo, only e a teste removido, por ex. a catraca ou o gate guarda a lista e a contagem esperada dos testes de quorum, ou falha se algum teste de quorum for pulado; desenho livre, declarado; (b) medir o laco que sobra: se a guarda mora num arquivo que o mesmo ato reescreve, quantas edicoes coordenadas ainda passam; declarar o limite honestamente, nenhuma guarda em codigo no mesmo repositorio e imune a reescrita total, e a tarefa nao finge que e; (c) teste novo escrito ANTES e vermelho contra o codigo atual, com saida guardada, e todo caso novo tambem visto vermelho; (d) reexecutar o experimento de T-317 (research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js) numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): QI passa a ser recusado, Q0 continua aceito, LC e QC continuam recusados; (e) nenhuma ancora existente sai ou e afrouxada, vale o quorum de nivel 3, nao afrouxar AGENTS.md 2.5 nem 2.12; (f) fora do escopo: independencia real de rotulos (DEC-014), OP-1034 e OP-1037. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco-t317.js na copia com o conserto, QI ainda for aceito (gate_quorum, catraca ou concluida com exit 0), ou se Q0 deixar de ser aceito, ou se LC ou QC deixarem de ser recusados, ou se alguma ancora existente sair ou for afrouxada, ou se o teste novo, escrito antes, passar tambem contra o codigo atual (nao falha antes, logo nao prova nada) ou se algum caso novo nao for visto vermelho antes de verde, ou se o gate que pega o skip nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem a contagem de edicoes coordenadas que ainda passam e sem a declaracao do limite. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
