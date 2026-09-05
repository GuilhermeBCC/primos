---
id: T-151
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-151
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais.
criado_em: 2026-09-05T01:58:25.162Z
atualizado_em: 2026-09-05T04:43:29.192Z
---

# T-151 — a busca semantica existe, funciona e cobre 0,7% do repositorio: o indice RAG aponta para a norma (80 arquivos) e deixa…

## Objetivo

`research/ferramentas/rag-piloto.js` faz busca **hibrida** (funde ranking lexical e vetorial, `fundirRankings`), com `qwen3-embedding:0.6b` de 1024 dimensoes servido por Ollama local. O Ollama **esta rodando** nesta maquina e o modelo **esta instalado**. O indice esta construido (`.rag/index.json`, 11,4 MB, gerado 2026-08-30). Nada disso precisa ser criado.  **O corpus indexado, medido lendo `.rag

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md (OP-602). Por que vale: **Isto nao e hipotetico: falhou hoje, duas vezes, e as duas custaram trabalho.** Custo estimado pela oportunidade: **Medido, e a resposta obvia — "e so mudar a lista de diretorios" — nao passa.** Projecao a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
