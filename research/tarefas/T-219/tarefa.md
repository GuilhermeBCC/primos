---
id: T-219
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-219
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se a amplitude minima detectada em pelo menos metade das realizacoes ficar **abaixo** de `3,65 %` da amplitude de `fneg2`, o piso analitico de `RES-T-124` sec. 9-bis.1 (`21,55 %`) superestima o limite e a reentrega erra ao declarar o teste cego para a feature; a tarefa falha e esse e o registro.
criado_em: 2026-10-05T20:54:29.710Z
atualizado_em: 2026-10-05T21:15:55.435Z
---

# T-219 — medir a curva de poder da regra dos dois conjuntos sobre `fneg2`, injetando um mergulho de amplitude conhecida, para…

## Objetivo

decidir a partir de que fracao da amplitude um minimo interior injetado em `fneg2` (rebaixamento de `f(k)` num `k` interior, nos dois conjuntos D1 e D2, com o ruido de conjunto ja medido) passa a ser detectado pela regra dos dois conjuntos de `RES-T-124`, publicando a fracao de deteccao em funcao da amplitude injetada e comparando-a com a fracao de `f19` (`3,65 %` em D1, `4,27 %` em D2).

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 10 (reentrega) deixa a atribuicao INDECIDIDA porque nenhum dos dois antecedentes da regra do `objetivo` esta estabelecido, e registra que a explicacao rival de `RC-T-124` (nenhum mergulho estabelecido em lugar nenhum) **nao** e excluida pelos numeros. `RC-T-124` nomeia a medida que a excluiria: a curva de poder. O piso de 9-bis.1 e o limite analitico dela com ruido zero; a curva real, com o ruido de conjunto (`D = 0,0112` em `fneg2`), so sai de experimento. O que se perde ao nao fazer: toda leitura futura de "nao ha extremo interior" nesta linhagem continua indistinguivel de "o instrumento nao veria". CRITERIO DE MORTE: se a amplitude minima detectada em pelo menos metade das realizacoes ficar **abaixo** de `3,65 %` da amplitude de `fneg2`, o piso analitico de `RES-T-124` sec. 9-bis.1 (`21,55 %`) superestima o limite e a reentrega erra ao declarar o teste cego para a feature; a tarefa falha e esse e o registro. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
