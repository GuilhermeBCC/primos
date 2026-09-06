---
id: T-159
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-159
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa derivada **falha** se:  1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a    corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa    cai inteira; 2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao    legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior    que o defeito e a tarefa falhou; 3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau    abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,    nao serve.
criado_em: 2026-09-06T14:18:31.562Z
atualizado_em: 2026-09-06T15:03:04.834Z
---

# T-159 — uma reivindicacao abandonada em executando serve a mesma ordem a todo ator para sempre: medidas 39 de 40 rodadas com…

## Objetivo

`despertar.js:1111-1112`, dentro do laco `for (const faixa of PRIORIDADE)`:  ```js const bateram = atoresQueBateram(dirTarefa, tarefa.status); const tentativasSemProgresso = bateram.size >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : []; ```  O contador **e calculado e nao freia**. O comentario imediatamente acima diz por que, e a decisao e de `OP-514`: *"este contador continua visivel na ordem para

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md (OP-626). Por que vale: **Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:** Custo estimado pela oportunidade: **Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a    corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa    cai inteira; 2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao    legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior    que o defeito e a tarefa falhou; 3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau    abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,    nao serve. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes (antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06: | item | conta | resultado | |---|---|---| | copia da fila real | 1 copia integral de `research/`, medida | ~60 s | | taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** | | 40 rodadas, uma variante | `40 x 17 s` | ~11 min | | duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** | **Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama. A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de 600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve declarar e seguir — o teto tem folga de mais de 60%. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
