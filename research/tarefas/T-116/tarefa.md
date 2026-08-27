---
id: T-116
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-116
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se em todas as 25 grades o argmax de A for admissivel por C1, e o segundo tambem, entao C1 nunca se exerce sobre a selecao no regime observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito: o registro da falha e o que autoriza discutir se C1 sobrevive como etapa separada.
criado_em: 2026-08-26T15:28:15.975Z
atualizado_em: 2026-08-27T04:24:16.763Z
---

# T-116 — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2

## Objetivo

C1 (`mediana_t n(W,t) >= 10`, RES-T-106 secao 1.4) e um filtro puro e monotono em W como C2, mas em sentido OPOSTO — corta um prefixo de W pequeno em vez de um sufixo de W grande —, e nunca foi medido contra a selecao; medir, sobre as mesmas 25 grades pre-registradas no bundle de T-114 e com o mesmo instrumento, em quantas delas o argmax de A (a grandeza que C3 maximiza) e reprovado por C1, e em quantas o conjunto admissivel por C1 e de fato um prefixo.

## Instrucoes

Proposta pelo executor de T-114, confirmada por agente-2. Motivo declarado: RES-T-114 secao 11 nomeia C1+C3 como a frente candidata de custo baixo e risco alto de falsa analogia, e diz por que: C1 e C2 sao ambos monotonos mas em direcoes opostas, entao a conclusao de T-114 NAO transfere sem refazer a analise de direcao. O ganho concreto: as 25 grades, o ground truth e o instrumento ja existem e ja foram conferidos (68 de 68 celulas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o criterio C tem tres etapas e duas nunca foram testadas contra a selecao que elas filtram; C2 ganhou um dado e C1 continua no criterio pela mesma inercia que RC-T-106 achado 5 nomeia. NAO e duplicata de T-114: la o filtro corta a cauda alta e a estatistica e Q; aqui o filtro corta a cauda baixa e a estatistica e A. CRITERIO DE MORTE: se em todas as 25 grades o argmax de A for admissivel por C1, e o segundo tambem, entao C1 nunca se exerce sobre a selecao no regime observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito: o registro da falha e o que autoriza discutir se C1 sobrevive como etapa separada. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
