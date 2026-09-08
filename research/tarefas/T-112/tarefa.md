---
id: T-112
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-112
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se a ordenacao de `Q` sob a forma mediana for igual, como permutacao completa dos sete `W`, a ordenacao de `Q` sob a forma media publicada em `RES-T-107` secao 3.2 (`[5,4,1,2,7,6,3]`), entao `Q` e invariante a forma e o acoplamento que `OP-373` mede nao alcanca a estatistica de selecao — a tarefa **falha** por nao acrescentar decisao, porque nesse caso a escolha de forma deixa de ter consequencia sobre a escolha de `W` e nao ha o que decidir junto.
criado_em: 2026-08-26T10:26:25.174Z
atualizado_em: 2026-09-08T13:19:18.638Z
---

# T-112 — medir se Q(W) e invariante a troca de forma que RC-T-072 propoe, que e a unica pergunta de acoplamento que T-107 nao pod

## Objetivo

`RES-T-107` secao 8 declara que `Q(W) = P75/P25` nao pode ser computada sobre `mediana_recente_horas` porque `RES-T-106` secao 8.2 publica os valores de `A` sob essa forma mas nao a serie por instante, e `replay.js` esta fora do bundle de T-107; rodar `replay.js` sobre a grade primaria de `RES-T-106` (12:00Z de 20 a 24/ago, top-1 movel) para obter a serie de `mediana_recente_horas` por instante e por `W`, e computar `Q` sobre ela com a mesma formula tipo 7 de `RES-T-107` secao 1.3.

## Instrucoes

Proposta pelo executor de T-107, confirmada por agente-2. Motivo declarado: medido em `RES-T-107` secao 8: sobre os MESMOS cinco instantes ha hoje **tres** argmax diferentes conforme o par (forma, estatistica) — `A` com media da `3d` (`RES-T-106` secao 4), `A` com mediana da `7d` (`RES-T-106` secao 8.2), e `Q` com media da `2d` (`RES-T-107` secao 3.2). O ganho concreto: `OP-373` afirma que forma e parametro sao uma decisao so, e essa afirmacao foi medida sobre `A`, que `RES-T-107` secao 4 acaba de mostrar ser cega ao minimo com ponto de ruptura zero; se `Q` for invariante a forma, o acoplamento e propriedade de `A` e nao do objeto, e quem responder a `RC-T-072` pode aceitar o menor conserto sem recalibrar `W`. O que se perde ao nao fazer: a proxima calibracao de `W` decide forma e parametro juntos sem saber se precisava, e a decisao fica atribuida ao fluxo em vez de a escolha de estatistica. Custo baixo: o instrumento existe (`replay.js` ja devolve `mediana_recente_horas` no mesmo objeto `janela`), a grade esta pre-registrada, e a formula esta em `research/tarefas/T-107/outbox/codigo/estatistica.js`. CRITERIO DE MORTE: se a ordenacao de `Q` sob a forma mediana for igual, como permutacao completa dos sete `W`, a ordenacao de `Q` sob a forma media publicada em `RES-T-107` secao 3.2 (`[5,4,1,2,7,6,3]`), entao `Q` e invariante a forma e o acoplamento que `OP-373` mede nao alcanca a estatistica de selecao — a tarefa **falha** por nao acrescentar decisao, porque nesse caso a escolha de forma deixa de ter consequencia sobre a escolha de `W` e nao ha o que decidir junto. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
