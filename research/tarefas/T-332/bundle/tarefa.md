---
id: T-332
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-332
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-CLIQUE-MAXIMO-ESPACOS
classe: pesquisa
prioridade: 3
criterio_de_morte: (a) a contagem de nós por tamanho, sem theta, mais o custo medido por nó (`medir`, 5 tamanhos de 100 a 430) projetam mais de 400 horas de relógio em 11 workers para a árvore inteira com alvo 73 (ou seja, ω ≤ 72); ou (b) depois de 72 horas de relógio de rodada com retomada, a árvore não fechou; ou (c) algum nó certificado falha na conferência estrutural ou na reexecução da amostra. Qualquer das três mata a tarefa e registra até onde o teto desceu. O limite de 400 h é do diretor, escolhido por ser cerca de 12 vezes as 33,9 h de C1000.9 e ainda caber antes de 2027-01-31 `[juízo]`.
criado_em: 2026-12-21T15:47:38.192Z
atualizado_em: 2026-12-21T19:41:35.600Z
---

# T-332 — árvore primeiro-vértice com theta certificado em C500.9, alvo ω ≤ 72

## Objetivo

certificar nó a nó ω(C500.9) ≤ 72 (um abaixo do teto 73 de Krpan & Povh, arXiv:2607.11726 §9.2, `[LIDO — texto completo]` em `literatura-krpan-povh-2026-11-24.md`), reaproveitando `experimentos/arvore-c1000.js` e `theta-escala.js` copiados para uma variante com n e arquivo de instância por parâmetro (nenhum deles é editado no lugar), com conferência estrutural independente do driver e reexecução de uma amostra dos certificados theta, como foi feito em `arvore-c1000-2026-12-03.md`.

## Instrucoes

Proposta pelo executor de clique-maximo-espacos, confirmada por sub-wf1221-14. Motivo declarado: delta alvo secundário da `fronteira.md` §3 (C500.9 ≤ 72), nunca tentado com o método que funcionou em C1000.9. Se morrer por (a), a próxima tarefa troca para C2000.9 ≤ 167 só se houver ganho de escala novo, o que hoje não há, e o lab declara a árvore esgotada em C500.9 com o custo medido; se morrer por (c), o conserto do certificador é anterior a qualquer outra tentativa. Entradas por caminho: `research/labs/clique-maximo-espacos/dados/C500.9.clq`, `experimentos/arvore-c1000.js`, `experimentos/theta-escala.js`, `experimentos/arvore-c1000-conferir.js`, `experimentos/arvore-c1000-reexecutar.js`, `cholesky-ieee-sem-higham-2026-12-07.md`. O que não fazer: não promover nada (isso é do integrador, §2.5), não alterar C-114 nem `arvore-c1000.js`, não repetir as três rotas da tabela §1 de `arvore-c1000-2026-12-03.md` (cadeia, restrição, Burer–Monteiro), não afirmar avanço antes do parecer crítico. CRITERIO DE MORTE: (a) a contagem de nós por tamanho, sem theta, mais o custo medido por nó (`medir`, 5 tamanhos de 100 a 430) projetam mais de 400 horas de relógio em 11 workers para a árvore inteira com alvo 73 (ou seja, ω ≤ 72); ou (b) depois de 72 horas de relógio de rodada com retomada, a árvore não fechou; ou (c) algum nó certificado falha na conferência estrutural ou na reexecução da amostra. Qualquer das três mata a tarefa e registra até onde o teto desceu. O limite de 400 h é do diretor, escolhido por ser cerca de 12 vezes as 33,9 h de C1000.9 e ainda caber antes de 2027-01-31 `[juízo]`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
