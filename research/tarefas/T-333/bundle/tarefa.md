---
id: T-333
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-333
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-CLIQUE-MAXIMO-ESPACOS
classe: pesquisa
prioridade: 3
criterio_de_morte: (a) o limite superior do intervalo de 95 % do relógio projetado passa de 400 h em 11 workers, e então a rodada longa não se abre e o lab registra que a árvore de C500.9 ≤ 72 está fora do custo medido; ou (b) com 20000 sondas a metade da largura do intervalo de 95 % do tamanho total da árvore passa de 50 % da estimativa central, e então o estimador de sonda simples não serve nesta árvore e a tarefa falha sem projeção; ou (c) o estimador reproduzido num exemplo pequeno de árvore enumerável (C500.9 restrito a um vértice de |S| pequeno, ou um grafo aleatório de 120 vértices, densidade 0,9, onde a árvore real se enumera inteira) erra o tamanho conhecido por mais de 10 % ou deixa o valor exato fora do intervalo de 95 %. Qualquer das três mata a tarefa e registra o número medido. O limite de 400 h é o da tarefa anterior, `[juízo]` do diretor.
criado_em: 2026-12-21T20:42:22.691Z
atualizado_em: 2026-12-21T20:43:31.582Z
---

# T-333 — estimar por sondas de Knuth o tamanho e o custo da árvore real de C500.9 com alvo 73 (ω ≤ 72)

## Objetivo

dar um intervalo de 95 % para o relógio total, em 11 workers, da árvore primeiro-vértice com theta certificado de C500.9 (alvo ω ≤ 72), usando as decisões reais de nó (livre, dsatur, theta) e não a interpolação de 9 pontos, para decidir se a rodada longa cabe antes de 2027-01-31.

## Instrucoes

Proposta pelo executor de clique-maximo-espacos, confirmada por sub-wf1221-25. Motivo declarado: T-332 deixou o critério (a) indeterminado (82 a 723 h), e a margem que decide está na contagem de nós, que a sonda mede com as decisões reais. Se morrer por (a), a linha de C500.9 ≤ 72 fecha com o custo medido e o prazo de 2027-01-31 deixa de pendurar nela; se morrer por (b), a próxima tarefa troca o estimador (amostragem estratificada por a ou sonda com importância pelo |S|); se morrer por (c), o defeito está no estimador e se conserta antes de qualquer projeção. Se passar com a cota inferior ao limite, a tarefa seguinte é a rodada com busca em profundidade (OP-1098) e retomada por TSV. Entradas por caminho: `research/tarefas/T-332/outbox/codigo/` (driver `arvore-c500.js`, `c500-amostra-custo.js`, `calib-theta.js`), `research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md`, `research/labs/clique-maximo-espacos/dados/C500.9.clq`, `research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js`. O que não fazer: não editar o driver nem as cópias de T-332 no lugar; não afirmar ω ≤ 72 nem teto novo; não promover nada nem tocar C-114 (isso é do integrador, §2.5); não fixar DELTA depois de ver o intervalo (registrar a semente e o número de sondas antes de rodar); não repetir as rotas da tabela §1 de `arvore-c1000-2026-12-03.md`. CRITERIO DE MORTE: (a) o limite superior do intervalo de 95 % do relógio projetado passa de 400 h em 11 workers, e então a rodada longa não se abre e o lab registra que a árvore de C500.9 ≤ 72 está fora do custo medido; ou (b) com 20000 sondas a metade da largura do intervalo de 95 % do tamanho total da árvore passa de 50 % da estimativa central, e então o estimador de sonda simples não serve nesta árvore e a tarefa falha sem projeção; ou (c) o estimador reproduzido num exemplo pequeno de árvore enumerável (C500.9 restrito a um vértice de |S| pequeno, ou um grafo aleatório de 120 vértices, densidade 0,9, onde a árvore real se enumera inteira) erra o tamanho conhecido por mais de 10 % ou deixa o valor exato fora do intervalo de 95 %. Qualquer das três mata a tarefa e registra o número medido. O limite de 400 h é o da tarefa anterior, `[juízo]` do diretor. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
