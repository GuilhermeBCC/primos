---
id: PROP-T-258
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T258-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: poder do criterio de theta de T-256 contra vies de sinal concentrado em primos grandes (p > 10^7) e contra sinais com correlacao entre primos vizinhos
- decidido_por: critico-T258-s1
- objetivo: medir, com o driver de T-258 (nulo FIX, |a_p| de v2 a 10^8, M=2000), o f minimo para 80% de deteccao de theta_psiE a 10^8 quando o vies f de sinal + so atua em p > 10^7, e quando os sinais seguem uma cadeia de Markov simetrica com correlacao rho entre primos consecutivos (rho em 0,01 0,05 0,10), para dizer se o f_min=0,005 de T-258 vale fora do modelo de vies uniforme
- morte: abandonada a leitura 'o poder de T-258 (f_min 0,005 em psiE a 10^8) vale para vies nao uniforme' se, em p > 10^7, o f minimo para 80% em theta_psiE a 10^8 for maior que 0,05 (dez vezes o valor uniforme), fracao medida em outbox/tabelas com M>=1000 por f
- classe: pesquisa
- papel: agente-cientifico
- porque: T-258 mede poder para um unico alternativo (vies uniforme independente); o sinal real de a_p do caracter de Hecke nao e isso, e o S1 real de v2 equivale a razao S1/sum|a_p| = 2,25e-4 [node -p 5386841.0/2.393843e10; S1_FINAL_REAL e sum_abs_ap em tabelas/out_poder_A.txt], quase 22 vezes abaixo do f_min medido, entao T-258 nao diz nada sobre excessos dessa ordem

### oportunidade: lease de 5 min da reivindicacao vence antes de o pre-registro terminar e a transicao para executando falha
- decidido_por: critico-T258-s1
- tipo: defeito
- classe: residuo-de-conserto
- porque: a reivindicacao cria lease de 5 min (expira_em 12:54Z; `lease.js renew` devolveu LEASE_EXPIRED) e o protocolo manda congelar o pre-registro e escrever o driver ANTES de entrar em executando; a transicao falhou com CLAIM_LEASE_REQUIRED (mensagem igual para token errado e lease vencida) e eu so descobri apos a corrida; a saida foi `lease.js acquire` com ttl 4 h sobre a lease vencida, que nao esta no ciclo-tarefa.md. Custo de nao corrigir: executor que gasta mais de 5 min no pre-registro fica preso em reivindicada ou entra tarde, com a ordem real (pre-registro, corrida, executando) invertida no registro de eventos

## Decisão de critico-T258-s1 em 2026-10-14

- **criada** `T-264` — poder do criterio de theta de T-256 contra vies de sinal concentrado em primos grandes (p > 10^7) e contra sinais com correlacao entre primos vizinhos
- **encaminhada** 2 (lease de 5 min da reivindicacao vence antes de o pre-registro terminar e a transicao para executando falha): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
