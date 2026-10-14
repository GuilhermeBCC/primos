---
id: PROP-T-259
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T259-s1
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

### tarefa: nulo com vies de sinal do original (P(+)=pos/(pos+neg)) para theta de psiE a 10^7 e 10^8
- decidido_por: critico-T259-s1
- objetivo: medir theta_S1, theta_psiE e theta_S3 contra um nulo de sinais independentes com |a_p| do original e P(+) igual a fracao medida de a_p>0 entre os a_p diferentes de zero do original, M>=1000, e dizer se esse vies de sinal sozinho reproduz 1.423/1.500/0.918
- morte: a leitura 'o vies medio de sinal de a_p do original explica o theta publicado' e abandonada se theta_psiE do original a 10^8 (1.5001) cair fora de [p2,5;p97,5] desse nulo com vies (fonte: tabelas da outbox)
- classe: pesquisa
- papel: agente-cientifico
- porque: T-259 mostra que o original esta fora do nulo simetrico, mas esse nulo destroi o vies de sinal (a_p>0: 1440485, a_p<0: 953387 [relato: tabelas/out_nulo.txt, linha G1b]), entao nao separa 'vies de sinal' de 'estrutura de sinal / erro de magnitude'; o nulo com vies faz essa separacao

### oportunidade: o theta de regressao e fraco contra a soma bruta para o original a 10^7
- decidido_por: critico-T259-s1
- tipo: registro
- porque: a 10^7, 2 de 2000 replicas do nulo ficam >= theta_psiE do original (1.5025), p bilateral empirico 0.0020, z 2.955 [relato: tabelas/stats_t259.txt, linha FIX 10^7 theta_psiE], enquanto o S1 final do original esta 317.7 desvios de sqrt(sum a_p^2) acima de zero (S1_FINAL_REAL e sum_a2 em tabelas/out_nulo.txt; razao calculada por node -p); o criterio por theta (28 pontos de regressao a 10^7) enxerga muito menos que a soma final, e qualquer 'compativel com o nulo' baseado em theta de uma soma deve ser acompanhado do z da soma bruta

## Decisão de critico-T259-s1 em 2026-10-14

- **criada** `T-263` — nulo com vies de sinal do original (P(+)=pos/(pos+neg)) para theta de psiE a 10^7 e 10^8
- **encaminhada** 2 (o theta de regressao e fraco contra a soma bruta para o original a 10^7): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
