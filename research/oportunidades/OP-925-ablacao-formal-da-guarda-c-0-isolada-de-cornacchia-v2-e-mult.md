---
id: OP-925
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-245 / T-245 outbox/resultado.md
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-925 — ablacao formal da guarda -c[0] isolada de cornacchia_v2 e multiponto a 10^7 e 10^8

## Oportunidade

Rodar, como tarefa com pre-registro, quatro variantes de compute_ap_fast (original; so guarda corrigida; so cornacchia_v2; guarda+cornacchia_v2 com loop de 1 ponto) mais v2 a 10^7 e 10^8, e medir mu de cada: a hipotese "o drift e efeito da guarda -c[0]" e falseada se mu(so guarda) ficar acima do p95 do nulo de T-245 (0.00227564 a 10^7; 0.000834463 a 10^8).

## Por que vale

T-245 testou v2, que muda TRES coisas (guarda, cornacchia_v2, desambiguacao por varios pontos); concluiu "coerente com a hipotese da guarda" e declarou que outras causas removidas por v2 nao sao distinguidas. RC-T-245 mediu a ablacao de forma exploratoria a 10^7 (scratchpad, nao durável): original mu=0.12569862; so guarda mu=-0.00072766 (1 zero em p=1 mod 3); so cornacchia_v2 mu=0.11572808 (55315 zeros); guarda+cornacchia mu=-0.00072766; v2 mu=-0.00074189. A errata T-248 precisa de artefato regeneravel para dizer "guarda" em vez de "v2". Precedente parcial: T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt (so ate 10^6, 1609 primos p<30000).

## Custo estimado

Baixo: variantes por template em C++ sobre m2_ec_fast.cpp; a 10^7 o conjunto roda em cerca de 85 s monothread (medido por RC-T-245), a 10^8 cerca de 15 min.

## Critério de morte

Falha se mu(so guarda) a 10^7 ou a 10^8 exceder o p95 do nulo de 40 replicas de T-245, OU se mu(so cornacchia_v2) cair abaixo do p95 (isto reatribuiria o efeito).

## Busca de duplicata

Busca em research/oportunidades e research/tarefas por "so-guarda" e "ablacao" via research/ferramentas/busca-literal.js; achado: T-239 medicao-ap-rodada1-so-guarda.txt (10^6 apenas). Nao ha ablacao a 10^7/10^8.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
