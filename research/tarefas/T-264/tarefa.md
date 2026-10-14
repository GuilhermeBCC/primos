---
id: T-264
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-264
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: abandonada a leitura 'o poder de T-258 (f_min 0,005 em psiE a 10^8) vale para vies nao uniforme' se, em p > 10^7, o f minimo para 80% em theta_psiE a 10^8 for maior que 0,05 (dez vezes o valor uniforme), fracao medida em outbox/tabelas com M>=1000 por f
criado_em: 2026-10-14T16:49:51.149Z
atualizado_em: 2026-10-14T17:27:14.715Z
---

# T-264 — poder do criterio de theta de T-256 contra vies de sinal concentrado em primos grandes (p > 10^7) e contra sinais com…

## Objetivo

medir, com o driver de T-258 (nulo FIX, |a_p| de v2 a 10^8, M=2000), o f minimo para 80% de deteccao de theta_psiE a 10^8 quando o vies f de sinal + so atua em p > 10^7, e quando os sinais seguem uma cadeia de Markov simetrica com correlacao rho entre primos consecutivos (rho em 0,01 0,05 0,10), para dizer se o f_min=0,005 de T-258 vale fora do modelo de vies uniforme

## Instrucoes

Proposta pelo executor de T-258, confirmada por critico-T258-s1. Motivo declarado: T-258 mede poder para um unico alternativo (vies uniforme independente); o sinal real de a_p do caracter de Hecke nao e isso, e o S1 real de v2 equivale a razao S1/sum|a_p| = 2,25e-4 [node -p 5386841.0/2.393843e10; S1_FINAL_REAL e sum_abs_ap em tabelas/out_poder_A.txt], quase 22 vezes abaixo do f_min medido, entao T-258 nao diz nada sobre excessos dessa ordem CRITERIO DE MORTE: abandonada a leitura 'o poder de T-258 (f_min 0,005 em psiE a 10^8) vale para vies nao uniforme' se, em p > 10^7, o f minimo para 80% em theta_psiE a 10^8 for maior que 0,05 (dez vezes o valor uniforme), fracao medida em outbox/tabelas com M>=1000 por f NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
