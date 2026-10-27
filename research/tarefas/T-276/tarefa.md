---
id: T-276
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-276
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 5
criterio_de_morte: morre se, lido o corpo da 378 (Teorema 1.1, corolarios e secao de consequencias), nao houver nenhuma consequencia para o problema do clique maximo alem do que ja decorre de 'ETH falsa' em geral, e nenhuma linha do projeto ligada ao Objetivo 7 mudar de leitura
criado_em: 2026-10-27T21:56:01.856Z
atualizado_em: 2026-10-27T22:19:43.209Z
---

# T-276 — Mapear a familia 378 do openai/math (ETH falsa) contra o Objetivo 7 (algoritmo polinomial para clique maximo)

## Objetivo

ler o corpo do manuscrito 378 de openai/math (commit 7ef5c0cc; excerto congelado por T-270) o suficiente para o Teorema 1.1, os corolarios e o que ele diz sobre consequencias para outros problemas, e dizer, com marcador de profundidade de leitura e fonte publicada para cada afirmacao de literatura: (a) o que a ETH falsa muda e o que nao muda para o problema do clique maximo — em especial as cotas inferiores condicionais a ETH para k-clique (n^{o(k)}) e para clique maximo exato (2^{o(n)}), que perdem a hipotese que as sustentava; (b) a relacao entre um algoritmo polinomial para clique maximo e P vs NP (NP-dificuldade de clique maximo, com referencia); (c) se o metodo do Teorema 1.1 (contagem de #k-SAT em tempo 2^{n/(log n)^{1/2+o(1)}}) se transfere a clique; e (d) o que isso significa para as linhas do projeto ligadas ao Objetivo 7: C-021 / PSQ-c-021-isomorfismo-crivo-clique (polinomial com curvatura 1, NP-dificil com curvatura > 1), PSQ-complexidade-np-bacias-crt ('muralha NP'), CES-resultados-np-cm-transition, escada de Paley (artigos/09_paley_clique_ramsey) e T-275 (ten-proofs item 9)

## Instrucoes

Origem: o dono registrou o Objetivo 7 em 2026-10-27 (research/objetivos/OBJETIVOS.md, entrada 3 do .log.md) e pediu o mapeamento do resultado ETH falsa. T-270 ja congelou fontes-t270/openai-math (excerto da 378, LICENSE Apache-2.0) e concluiu que nenhuma passagem das raizes canonicas varridas depende de ETH; esta tarefa muda a pergunta: nao 'depende de ETH?', mas 'o que a 378 muda para o objetivo de clique maximo polinomial?'. Literatura de complexidade so com fonte publicada e marcador AGENTS.md 2.11; o estado de verificacao da 378 (grupo Impagliazzo/Paturi/Williams; review unchecked) vai em toda afirmacao que dependa dela. Nao afirmar que a 378 da algoritmo para clique sem que o corpo lido o diga. Nao editar OBJETIVOS.md nem PSQ: mapeamento vai no resultado; nota datada, se houver, so pelo integrador. Baixar em diretorio vazio; nao executar nada baixado.
