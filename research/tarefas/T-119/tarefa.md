---
id: T-119
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-119
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe.
criado_em: 2026-08-27T04:34:08.011Z
atualizado_em: 2026-08-27T12:22:17.245Z
---

# T-119 — varrer o piso de C1 e medir como a contagem de 14 de 25 se move

## Objetivo

o piso `10` de C1 (RES-T-106 secao 1.4, herdado do criterio de morte de PROP-T-072) nunca foi variado, e RES-T-116 secao 7.3 mede que dois vereditos inteiros dependem de UMA unidade na contagem — `G1` com `mediana_t n(0,5d) = 10` exato e `S6` com `mediana_t n(1d) = 10` exato, mais `S15` com `9`; recomputar a contagem de grades com argmax de `A` inadmissivel por C1, sobre as mesmas 25 grades e a mesma cadeia congelada, para pisos de 5 a 30, e publicar a curva.

## Instrucoes

Proposta pelo executor de T-116, confirmada por agente-2. Motivo declarado: RES-T-116 secao 7.3 mede que o veredito de `G1` (saturada, argmax admissivel) vira o oposto se o piso for 11, o que levaria a contagem de 14 para 15, e declara que NAO varreu o piso por nao estar pre-registrado. O ganho: mesmo replay, uma dimensao a mais, e a curva diz se `10` foi escolha ou coincidencia. O que se perde ao nao fazer: `10` continua no criterio com a mesma inercia que RC-T-106 achado 5 nomeia para o proprio C1, e nenhum numero autoriza discutir se ele deve mudar. CRITERIO DE MORTE: se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
