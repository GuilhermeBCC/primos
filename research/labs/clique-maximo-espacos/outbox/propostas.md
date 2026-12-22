---
id: PROP-clique-maximo-espacos
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-21
atualizado_em: 2026-12-21
decidido_por: sub-wf1221-25
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->
## Decisão do diretor sub-wf1221-13, 2026-12-21

Ordem do despertar: `dirigir LAB-CLIQUE-MAXIMO-ESPACOS: pesquisa aberta sem tarefa viva`. Li `fronteira.md` (§1 a §7) antes
de `lab.md`. Estado, lendo a fronteira §4 e §7 e `sm-iter-2026-12-21.md` §3 e §4:

- **Alvo principal (C1000.9 ≤ 114):** cumprido como claim condicional (C-114), não precisa de tarefa nova.
- **Linha do chão (§7, 58 em C500.9 ou 69 em C1000.9):** três métodos (platô, raio 4 exato, SM0 → iter[SM4]) param em 57 e
  68; o próprio lab registra o `[hipótese]` do alvo como sem apoio. Não proponho quarto método do mesmo tipo: o prazo
  2027-01-31 decide, e a linha fecha com o que mediu se nada se mover.
- **Alvo secundário não tentado:** C500.9 ≤ 72 (fronteira §3). Krpan & Povh pararam em 73 depois de três dias, sem a árvore
  "primeiro vértice" com theta certificado, que é o método que moveu C1000.9. Esse é o único número da §1 que o
  instrumento que o lab já tem pode mover sem rota nova.

Medida que fiz agora [relato: saída do `node` desta sessão sobre `dados/C500.9.clq`, script no scratchpad; ordem de degenerescência como em
`experimentos/arvore-c1000-tamanhos.js`) deu 500 vértices, max |N⁺| = 432, e 75 vértices com |N⁺| ≤ 71 (saem de graça para
a = 71). O resto vai a dsatur ou theta. Não medi custo de theta em C500.9: isso é o primeiro passo da tarefa.

### tarefa: árvore primeiro-vértice com theta certificado em C500.9, alvo ω ≤ 72
- decidido_por: sub-wf1221-14
- objetivo: certificar nó a nó ω(C500.9) ≤ 72 (um abaixo do teto 73 de Krpan & Povh, arXiv:2607.11726 §9.2, `[LIDO — texto completo]` em `literatura-krpan-povh-2026-11-24.md`), reaproveitando `experimentos/arvore-c1000.js` e `theta-escala.js` copiados para uma variante com n e arquivo de instância por parâmetro (nenhum deles é editado no lugar), com conferência estrutural independente do driver e reexecução de uma amostra dos certificados theta, como foi feito em `arvore-c1000-2026-12-03.md`.
- morte: (a) a contagem de nós por tamanho, sem theta, mais o custo medido por nó (`medir`, 5 tamanhos de 100 a 430) projetam mais de 400 horas de relógio em 11 workers para a árvore inteira com alvo 73 (ou seja, ω ≤ 72); ou (b) depois de 72 horas de relógio de rodada com retomada, a árvore não fechou; ou (c) algum nó certificado falha na conferência estrutural ou na reexecução da amostra. Qualquer das três mata a tarefa e registra até onde o teto desceu. O limite de 400 h é do diretor, escolhido por ser cerca de 12 vezes as 33,9 h de C1000.9 e ainda caber antes de 2027-01-31 `[juízo]`.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-CLIQUE-MAXIMO-ESPACOS
- porque: delta alvo secundário da `fronteira.md` §3 (C500.9 ≤ 72), nunca tentado com o método que funcionou em C1000.9. Se morrer por (a), a próxima tarefa troca para C2000.9 ≤ 167 só se houver ganho de escala novo, o que hoje não há, e o lab declara a árvore esgotada em C500.9 com o custo medido; se morrer por (c), o conserto do certificador é anterior a qualquer outra tentativa. Entradas por caminho: `research/labs/clique-maximo-espacos/dados/C500.9.clq`, `experimentos/arvore-c1000.js`, `experimentos/theta-escala.js`, `experimentos/arvore-c1000-conferir.js`, `experimentos/arvore-c1000-reexecutar.js`, `cholesky-ieee-sem-higham-2026-12-07.md`. O que não fazer: não promover nada (isso é do integrador, §2.5), não alterar C-114 nem `arvore-c1000.js`, não repetir as três rotas da tabela §1 de `arvore-c1000-2026-12-03.md` (cadeia, restrição, Burer–Monteiro), não afirmar avanço antes do parecer crítico.

## Decisão de sub-wf1221-14 em 2026-12-21

- **criada** `T-332` — árvore primeiro-vértice com theta certificado em C500.9, alvo ω ≤ 72

## Decisão do diretor sub-wf1221-24, 2026-12-21 (segunda ordem do lab, depois de T-332 concluída)

Ordem do despertar: `dirigir LAB-CLIQUE-MAXIMO-ESPACOS: pesquisa aberta sem tarefa viva`. Li `fronteira.md` antes de `lab.md`.
`node research/ferramentas/tarefas.js` e `tarefa.md` de T-332 dizem `estado_operacional: concluida` (leitura de `grep` em
`research/tarefas/T-332/tarefa.md`); o evento 000021 registra o desfecho: critério (a) **indeterminado**, (b) e (c) não medidos, teto de
C500.9 segue 73, sem claim.

O que T-332 deixou (lendo `outbox/resultado.md` §5 e §6): a projeção do custo da árvore de C500.9 com alvo 73 vai de 82.1 h a 723 h, e a
faixa cruza as 400 h do critério. Quem decide o lado é a margem DELTA do estimador de nós, **que a contagem sem theta não mede**: a
contagem usa uma interpolação de 9 pontos (um nó por tamanho) e um dsatur estimado que errou cerca de 40 % contra o piloto. Rodar 72 h
de 11 workers para descobrir isso seria o experimento mais caro para a pergunta mais barata. A pergunta barata é: **qual é o custo e o
tamanho da árvore real**, e ela tem instrumento clássico, a sonda aleatória de Knuth (estimador de tamanho de árvore de busca),
que roda com as decisões reais de `processaNo` (livre, dsatur, theta certificado) em minutos, sem a fila em largura.

Busca de precedência antes do experimento (AGENTS.md §2.13): `grep -r -l -i -E "knuth" research/labs/clique-maximo-espacos` achou
só notas que citam Knuth em outro contexto (`claims-certas`, `estado-do-lab-2026-11-30`, `indice-por-arestas`); não há estimador de
tamanho de árvore no lab `[leitura: lista de arquivos do grep, não li o contexto de cada um]`. Sonda de Knuth (1975, *Estimating the
efficiency of backtrack programs*) é de memória, `[NÃO LIDO]`; o executor lê a fonte antes de reivindicar variância.

Escolhas que fiz, sem esperar pelo dono (AGENTS.md §2.12), `[juízo]`: (1) não proponho a rodada longa agora, porque T-332 mostrou
que o driver em largura guarda mais de 1 milhão de itens em 1500 s (OP-1098) e a lease de tarefa é de 4 h; a decisão de lançar 72 h
só faz sentido depois da estimativa; (2) o conserto do driver (OP-1098) fica com o planejador, que a aceita ou recusa; esta tarefa
não depende dele; (3) C2000.9 ≤ 167 continua sem ganho de escala novo e não é proposta.

### tarefa: estimar por sondas de Knuth o tamanho e o custo da árvore real de C500.9 com alvo 73 (ω ≤ 72)
- decidido_por: sub-wf1221-25
- objetivo: dar um intervalo de 95 % para o relógio total, em 11 workers, da árvore primeiro-vértice com theta certificado de C500.9 (alvo ω ≤ 72), usando as decisões reais de nó (livre, dsatur, theta) e não a interpolação de 9 pontos, para decidir se a rodada longa cabe antes de 2027-01-31.
- morte: (a) o limite superior do intervalo de 95 % do relógio projetado passa de 400 h em 11 workers, e então a rodada longa não se abre e o lab registra que a árvore de C500.9 ≤ 72 está fora do custo medido; ou (b) com 20000 sondas a metade da largura do intervalo de 95 % do tamanho total da árvore passa de 50 % da estimativa central, e então o estimador de sonda simples não serve nesta árvore e a tarefa falha sem projeção; ou (c) o estimador reproduzido num exemplo pequeno de árvore enumerável (C500.9 restrito a um vértice de |S| pequeno, ou um grafo aleatório de 120 vértices, densidade 0,9, onde a árvore real se enumera inteira) erra o tamanho conhecido por mais de 10 % ou deixa o valor exato fora do intervalo de 95 %. Qualquer das três mata a tarefa e registra o número medido. O limite de 400 h é o da tarefa anterior, `[juízo]` do diretor.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-CLIQUE-MAXIMO-ESPACOS
- porque: T-332 deixou o critério (a) indeterminado (82 a 723 h), e a margem que decide está na contagem de nós, que a sonda mede com as decisões reais. Se morrer por (a), a linha de C500.9 ≤ 72 fecha com o custo medido e o prazo de 2027-01-31 deixa de pendurar nela; se morrer por (b), a próxima tarefa troca o estimador (amostragem estratificada por a ou sonda com importância pelo |S|); se morrer por (c), o defeito está no estimador e se conserta antes de qualquer projeção. Se passar com a cota inferior ao limite, a tarefa seguinte é a rodada com busca em profundidade (OP-1098) e retomada por TSV. Entradas por caminho: `research/tarefas/T-332/outbox/codigo/` (driver `arvore-c500.js`, `c500-amostra-custo.js`, `calib-theta.js`), `research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md`, `research/labs/clique-maximo-espacos/dados/C500.9.clq`, `research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js`. O que não fazer: não editar o driver nem as cópias de T-332 no lugar; não afirmar ω ≤ 72 nem teto novo; não promover nada nem tocar C-114 (isso é do integrador, §2.5); não fixar DELTA depois de ver o intervalo (registrar a semente e o número de sondas antes de rodar); não repetir as rotas da tabela §1 de `arvore-c1000-2026-12-03.md`.

## Decisão de sub-wf1221-25 em 2026-12-21

- **criada** `T-333` — estimar por sondas de Knuth o tamanho e o custo da árvore real de C500.9 com alvo 73 (ω ≤ 72)
