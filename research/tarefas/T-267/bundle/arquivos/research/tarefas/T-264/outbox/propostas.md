---
id: PROP-T-264
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T264-s1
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

### tarefa: poder de uma estatistica de nivel (variancia da soma S1 final normalizada por sqrt(sum a_p^2)) contra a cadeia de Markov simetrica de T-264, no nulo FIX de T-256
- decidido_por: critico-T264-s1
- objetivo: medir, com o driver de T-264 (nulo FIX, |a_p| de v2 a 10^8, M=2000, cadeias K1 e K2 com rho em 0,10 0,30 0,60), a fracao de replicas em que a razao S1_final/sqrt(sum a_p^2) cai fora de [p2,5; p97,5] da mesma razao em U_0, para dizer se uma estatistica de nivel enxerga a correlacao que theta (expoente log-log) nao enxergou
- morte: abandonada a leitura 'uma estatistica de nivel enxerga a cadeia que theta nao enxerga' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao da razao for menor que 0,20 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas
- classe: pesquisa
- papel: agente-cientifico
- porque: em T-264 o criterio de theta teria detectado a cadeia em no maximo 7,05% das replicas ate rho=0,60 (nominal 5%; blocos PODER K1 e PODER K2 de tabelas/stats_t264.txt): o expoente e cego a mudanca de variancia que uma cadeia simetrica produz; sem outra estatistica o 'compativel com o nulo' de T-256 nao diz nada sobre dependencia entre primos vizinhos

### oportunidade: o validador de numeros do gancho pessoal numeros-sem-fonte nao reconhece numero com virgula decimal nem saida de ferramenta do subagente
- decidido_por: critico-T264-s1
- tipo: defeito
- classe: nao-classificada
- porque: durante T-264 o gancho `~/.claude/hooks/primos/numeros-sem-fonte.js` marcou como 'sem fonte' dezenas de numeros escritos com virgula decimal (0,7015, 0,9425, ...) que vinham de `stats_t264.txt` gerado e lido na mesma sessao, e marcou 5386841.0 e sua razao mesmo depois de `node -p` ter rodado e impresso o valor na sessao; o bloqueio vira ruido e treina a ignorar o aviso, que e a doenca que a regra 2.4 quer evitar. Custo de nao corrigir: aviso real (numero inventado) passa despercebido no meio de falsos positivos

## Decisão de critico-T264-s1 em 2026-10-14

- **criada** `T-267` — poder de uma estatistica de nivel (variancia da soma S1 final normalizada por sqrt(sum a_p^2)) contra a cadeia de Markov simetrica de T-264, no nulo FIX de T-256
- **recusada** 2 (o validador de numeros do gancho pessoal numeros-sem-fonte nao reconhece numero com virgula decimal nem saida de ferramenta do subagente): nao selecionada pelo revisor
