---
id: OP-932
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-253
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-932 — sd de theta no nulo de T-245 foi medido com replicas correlacionadas e nao foi refeito

## Oportunidade

Refazer o desvio-padrao de theta por replica FIX (sementes independentes) a 10^7 e 10^8 muda a conclusao de T-245 'theta nao discrimina'?

## Por que vale

T-253 refez so mu por replica; theta so e calculado em SEED0. O sd de theta de T-245 veio de replicas LEG correlacionadas (sd/sigma_prev de mu: 0,8184 e 0,8772 contra FIX 0,9905 e 0,9855, T-253 stats_prim_7/8). Sem refazer, 'theta nao discrimina' fica sobre nulo viciado.

## Custo estimado

Mesmo calculo de amostras()/theta_de por replica; a_p de v2 uma vez por escala (28 s a 10^7, ~308 s a 10^8, T-253 resultado.md §7).

## Critério de morte

Falha se o theta de v2 (SEED0) nao reproduzir em 8 decimais, ou se o sd de theta FIX ficar dentro de 10 por cento do de T-245 (conclusao de T-245 intacta).

## Busca de duplicata

Nao buscada pelo critico; proposta tambem foi encaminhada como item 2 de T-253/outbox/propostas.md.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
