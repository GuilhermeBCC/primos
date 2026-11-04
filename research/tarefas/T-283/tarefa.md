---
id: T-283
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-283
estado_operacional: cancelada
papel: agente-cientifico
lab: clique-maximo-espacos
classe: pesquisa
prioridade: 5
criterio_de_morte: PRE-REGISTRO: a hipotese MORRE se, em algum n medido (exaustivo ou adversarial), o maximo de nos com a ordem do replicador, somado ao custo do replicador em passos, for maior ou igual ao maximo da ordem por grau ou da MCQ no mesmo n. Empate conta como morte. Resultado valido de morte: 'densidade continua nao melhora o pior caso da ramificacao'.
criado_em: 2026-11-04T01:17:32.202Z
atualizado_em: 2026-11-04T01:18:42.256Z
---

# T-283 — Motzkin-Straus como modo B continuo: ordem de ramificacao pelo replicador, medida no pior caso

## Objetivo

Hipotese do Guilherme (2026-11-03): o maior clique mora onde a densidade e maxima. Motzkin-Straus e a forma exata disso (max x^T A x no simplex = 1 - 1/omega) e age so pelas arestas ausentes, como o modo B de camada-de-bits-2026-11-02.md, mas de forma continua. Pergunta: usar a areia final da dinamica do replicador (x <- x*(Ax)/(x^T A x)) como ORDEM de vertices de uma ramificacao exata reduz o numero MAXIMO de nos, sobre todos os grafos de cada n, contra a mesma ramificacao com ordem por grau e contra MCQ?

## Instrucoes

Lab: research/labs/clique-maximo-espacos. Ler antes: camada-de-bits-2026-11-02.md (secoes 'Os dois modos', 'Algum modo olha o grafo inteiro de uma vez?' e 'Os zeros da cadeia de bits'), regras-de-exclusao.md, e reaproveitar experimentos/grafo-inteiro.js (replicador ja implementado) e experimentos/mcq-rastro.js. Criterio do dono (regras-de-exclusao.md): passos no PIOR caso, nao media nem relogio; grafos gerais, sem Paley, Moon-Moser nem circulante como foco; sem hibrido por densidade. Medir: (1) exaustivo em todos os grafos de n pequeno ate onde for viavel, reportando o MAXIMO de nos por n para cada ordem (replicador partindo do centro, grau, MCQ); (2) em n maior, busca adversarial (subida de encosta sobre o grafo maximizando nos) para cada ordem separadamente, reportando o pior achado; (3) conferir omega contra forca bruta em todo grafo medido; (4) contar o custo do proprio replicador em passos e somar ao total. Literatura de Motzkin-Straus e replicador entra com marcador de leitura (AGENTS.md 2.11); o que foi so lembrado vai como [NAO LIDO]. Nao promover claim, nao classificar, nao editar OBJETIVOS.md. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
