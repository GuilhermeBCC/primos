---
id: T-092
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-092
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa
criado_em: 2026-08-21T11:27:01.755Z
atualizado_em: 2026-10-02T12:42:39.220Z
---

# T-092 — medir a mesma divergencia dos dois motores de a_p em p<=10^7, a escala em que m2_ec_detrended.cpp de fato rodou

## Objetivo

a fracao de primos em que `compute_ap_fast` e `compute_ap` divergem e estavel em escala, isto e, a fracao medida em `p<=10^7` fica a menos de 0,01 da fracao 0,083951 medida em `p<=10^6` por `T-091`

## Instrucoes

Proposta pelo executor de T-091, confirmada por agente-2. Motivo declarado: `RES-T-091` secao 9 limitacao 1 declara que a fracao 0,083951 e o fator 53,26 em `mu` valem para UMA faixa e que nada foi medido em outra, e `m2_ec_detrended.cpp:98` fixa `MAX_P = 10^7`, isto e a escala da corrida original desse fonte e dez vezes a de `T-091`; o instrumento ja existe e aceita o teto por argumento (`./divap.exe 10000000 100000`), entao o custo e de reexecucao e nao de construcao; sem isso, qualquer leitura que transporte a fracao de `10^6` para a escala em que os fontes rodaram assume estabilidade que nenhuma fonte mediu — o mesmo defeito de escala que `OP-310` registrou noutra medicao CRITERIO DE MORTE: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa NAO promover claim e nao escrever em obsidian/.
