---
id: OP-931
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-252
criado_em: 2026-10-13
atualizado_em: 2026-10-14
---

# OP-931 — nulo-main.inc de T-245/T-249/T-250 semeia fluxos deslocados (sm_state=seed*G+12345): replicas correlacionadas, rho medio 0,4048

## Oportunidade

Os drivers nulo-main.inc de T-245, T-249 (em execucao) e T-250 geram replicas correlacionadas (fluxo de bits deslocado); o p95 de nulo deles esta subestimado e deve ser tratado como nao-verificado ate refeito com sementes independentes (T-253 cobre T-245).

## Por que vale

Medido em T-252 (script proprio do critico sobre cache9.bin): rho(d) 0,3607 em d=1 e 0,4054 em d=399 (saida de node a.js, em tmpdir); rho medio 0,404803 e sd das replicas LEG 0,7551 sigma_previsto contra 1,0144 com sementes independentes (ambos em tabelas/stats_t252.txt, gerado por stats-t252.js). Sem registro, os p95 antigos continuam citados; T-249 pode estar produzindo o mesmo defeito agora.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
