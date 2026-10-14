---
id: PROP-T-265
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T265-s1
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

### tarefa: estatistica de sinal nao dominada pelo termo de media, com poder medido por varredura de P(+)
- decidido_por: critico-T265-s1
- objetivo: medir, no psiE original a 10^8 e no nulo de sinais independentes com |a_p| do original (mesmo codigo de T-265, M>=1000 por P, P=0.50, 0.505, 0.52, 0.54, 0.60 e P_cnt), uma estatistica centrada, por exemplo o expoente log-log de |S1(X) - (2P_cnt-1)*sum_{p<=X}|a_p|| ou a autocorrelacao de sinal entre primos consecutivos, e dizer se o original sai de [p2,5;p97,5] do nulo com P_cnt
- morte: a estatistica centrada e abandonada se, nos P do nulo com P>=0.54, o original ficar dentro de [p2,5;p97,5] da estatistica em todos os P da grade (mesmo crivo de poder que fez o theta morrer em T-265) ou se o nulo em P=0.50 ficar dentro do nulo em P=0.60 na mesma estatistica (sem poder para separar vies de ausencia de vies); fonte: tabelas da outbox
- classe: pesquisa
- papel: agente-cientifico
- porque: T-265 mede que o theta log-log do nulo satura na mediana ~1.50 a partir de P ~ 0.505 e nao separa P entre 0.505 e 0.6017 (original dentro em P>=0.505; resultado.md §4); quem quiser distinguir "vies" de "estrutura de sinal" precisa de estatistica que nao leia so o crescimento de |a_p|

### tarefa: theta do nulo para P acima de 0.6017 (onde o original poderia sair por sd pequena)
- decidido_por: critico-T265-s1
- objetivo: medir, com o mesmo codigo de T-265 (M>=1000 por P), P = 0.65, 0.70, 0.80, 0.90, 1.00 e dizer se o original (1.5001) sai de [p2,5;p97,5] do nulo a 10^8 psiE quando o sd do nulo cai abaixo de ~0.0022 (a distancia mediana-original em P=0.6 e 0.0044, resultado.md §4)
- morte: a leitura 'o original so cai fora do nulo para P>0.6017' e abandonada se o original ficar dentro de [p2,5;p97,5] em todos os P da lista, inclusive P=1.00 (nulo sem ruido de sinal, apenas o ruido de |a_p| fixo, replicas identicas); fonte: tabelas da outbox
- classe: pesquisa
- papel: agente-cientifico
- porque: a mediana do nulo parece convergir para ~1.504 e o sd cai com P (0.0766 em P=0.52, 0.0163 em P=0.6; stats_t265.txt); extrapolando a curva [juizo], o original poderia sair por sd pequena em P alto mesmo sem estrutura de sinal; isso e pergunta sobre o instrumento, nao sobre o vies observado (P_cnt=0.6017)

## Decisão de critico-T265-s1 em 2026-10-14

- **recusada** 1 (estatistica de sinal nao dominada pelo termo de media, com poder medido por varredura de P(+)): recusada por '--aceitar nenhuma'
- **recusada** 2 (theta do nulo para P acima de 0.6017 (onde o original poderia sair por sd pequena)): recusada por '--aceitar nenhuma'
