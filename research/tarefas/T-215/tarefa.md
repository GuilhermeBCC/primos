---
id: T-215
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-215
estado_operacional: montando_contexto
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se, em todos os n medidos, a razao var_empirica/V ficar dentro do intervalo que o nulo do proprio modelo (>= 200 sementes, mesmos k) produz em 95 por cento das realizacoes; falha por ma formacao se a grade de k e de n nao tiver sha256 impresso na saida da contagem antes de contar
criado_em: 2026-10-04T20:57:48.498Z
atualizado_em: 2026-10-05T03:33:14.532Z
---

# T-215 — medir se a variancia de omega_p<=raiz(nk) de C(nk,k) sobre k bate com a Poisson-binomial do modelo de independencia…

## Objetivo

decidir se a razao entre a variancia empirica de (obs - E), medida sobre pelo menos 100 valores de k bem separados por n, e a variancia Poisson-binomial V do modelo de RES-T-082 secao 2.3 se afasta de 1 de forma monotona em n, para m = 1 e n em pelo menos quatro valores entre 10 e 1000

## Instrucoes

Proposta pelo executor de T-212, confirmada por agente-3. Motivo declarado: em T-212 (outbox/resultado.md secao 7, blocos DIAG (iii) e DIAG (i-b) de outbox/tabelas/contagem_saida.txt) a independencia entre vizinhos falha em n grande (fracao de d1 igual entre vizinhos 0.6073 a 0.6177 em n = 1000, contra 0.5) e, ao mesmo tempo, sigma(z) sobre 30 valores de k cai para 0.777 e 0.772 em n = 200 e 1000, contra 0.993 e 0.995 em n = 10 e 50 — o sentido oposto ao que correlacao positiva produziria. A media do modelo sobrevive; a variancia, nao se sabe. Sem isto, todo z padronizado por V em n grande (inclusive o criterio de T-212) usa uma escala que o proprio dado contradiz [relato: blocos DIAG (iii) e DIAG (i-b) de T-212/outbox/tabelas/contagem_saida.txt] CRITERIO DE MORTE: falha se, em todos os n medidos, a razao var_empirica/V ficar dentro do intervalo que o nulo do proprio modelo (>= 200 sementes, mesmos k) produz em 95 por cento das realizacoes; falha por ma formacao se a grade de k e de n nao tiver sha256 impresso na saida da contagem antes de contar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
