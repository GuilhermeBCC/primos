---
id: T-165
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-165
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se a fracao de instantes com mediana no piso ficar ABAIXO de 25% em todos os sete W, o mecanismo que RES-T-112 secao 5.1 mede — colapso acima do ponto de ruptura de Q — nao tem instancia nesta grade, e a tarefa falha por nao poder testar a hipotese que a motiva; nesse caso o que fica medido e que os 40% da grade primaria sao propriedade daqueles cinco instantes e nao da forma.
criado_em: 2026-09-07T12:49:33.050Z
atualizado_em: 2026-09-16T22:50:21.442Z
---

# T-165 — repetir a comparacao de forma de T-112 na grade secundaria de 21 instantes, onde a fracao colapsada e diferente e o…

## Objetivo

computar Q = P75/P25 sob media_recente_horas e sob mediana_recente_horas na grade secundaria de RES-T-106 secao 1.3.3 (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes), top-1 movel, e reportar a fracao de instantes colapsados por W ao lado do vetor de postos de cada forma.

## Instrucoes

Proposta pelo executor de T-112, confirmada por agente-3. Motivo declarado: RES-T-112 secao 5.1 mede que, na grade primaria, o colapso da mediana atinge 2 de 5 instantes (40%) para W >= 3d, acima do ponto de ruptura de 25% por cauda com que Q foi pre-registrada em RES-T-107 secao 1.3 — e que por isso P25 cai DENTRO da massa colapsada e Q deixa de ser robusta exatamente onde foi escolhida para ser. Com cinco instantes, "40%" e uma fracao com denominador 5: e binaria na pratica, porque 1 instante ja move 20 pontos percentuais. A grade secundaria tem 21 instantes e resolve a fracao em passos de 4,8 pontos, o que transforma um argumento por aritmetica num teste quantitativo do ponto de ruptura. O que se perde ao nao fazer: a afirmacao central de RES-T-112 secao 5.1 fica apoiada num denominador de tamanho 5 e nao se sabe se o colapso e propriedade da forma ou daqueles cinco instantes. Custo baixo: replay.js ja aceita grade("secundaria"), a serie de media dessa grade ja esta publicada em varredura_w.txt para conferencia, e a fonte e a mesma cadeia de eventos — que precisa ser recongelada com T_MAX = 2026-08-25T00:00:00Z, porque a de T-112 corta em 24/ago 12:00Z. CRITERIO DE MORTE: se a fracao de instantes com mediana no piso ficar ABAIXO de 25% em todos os sete W, o mecanismo que RES-T-112 secao 5.1 mede — colapso acima do ponto de ruptura de Q — nao tem instancia nesta grade, e a tarefa falha por nao poder testar a hipotese que a motiva; nesse caso o que fica medido e que os 40% da grade primaria sao propriedade daqueles cinco instantes e nao da forma. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
