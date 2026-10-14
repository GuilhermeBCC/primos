---
id: T-258
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-258
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: abandonada a leitura 'o criterio de T-256 discrimina estrutura de sinal' se o f minimo para 80% de deteccao em theta_psiE a 10^8 for maior que 0,10 (fracao medida em outbox/tabelas, M>=1000 por f, grade f em 0, 0,01, 0,02, 0,05, 0,10, 0,20)
criado_em: 2026-10-14T12:00:17.946Z
atualizado_em: 2026-10-14T16:45:48.981Z
---

# T-258 — poder do criterio de theta de T-256 contra vies de sinal sintetico

## Objetivo

medir, com o mesmo driver de T-256 (nulo FIX, |a_p| de v2 a 10^8, M>=1000), a menor fracao de sinais forcados a + (vies f em a_p=+|a_p| com prob. (1+f)/2) que leva theta_psiE e theta_S1 para fora de [p2,5;p97,5] em pelo menos 80% das replicas

## Instrucoes

Proposta pelo executor de T-256, confirmada por critico-T256-s1. Motivo declarado: T-256 mede so o lado 'v2 compativel com o nulo' (sd do nulo FIX entre 0.1006 e 0.1883 nos seis theta [relato: tabelas/stats_t256.txt, campo sd]); sem a curva de poder nao se sabe se 'compativel' separa v2 de uma soma com estrutura de sinal, e o resultado ficaria sem informacao sobre o que o teste enxerga CRITERIO DE MORTE: abandonada a leitura 'o criterio de T-256 discrimina estrutura de sinal' se o f minimo para 80% de deteccao em theta_psiE a 10^8 for maior que 0,10 (fracao medida em outbox/tabelas, M>=1000 por f, grade f em 0, 0,01, 0,02, 0,05, 0,10, 0,20) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
