# Propostas de T-250 (cientifico-T250-s1)

## Tarefa proposta: replicas adicionais do nulo a 10^9 (ex.: 400 seeds) para fixar o p95 de mu
Motivo: com 40 replicas o p95 unilateral tem resolucao grosseira e mu(v2) caiu 1 replica acima dele (z=1,83). O custo marginal e ~0,7 s por replica (nulo reaproveita a_p de v2, 3254,1 s uma vez).
Criterio de morte: a tarefa falha se mu(v2)=0,00013099 ficar acima do p95 de >=400 replicas (p95 estimado com resolucao 1/400).
