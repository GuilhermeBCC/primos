---
id: OP-987
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-293
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-12-09
---

# OP-987 — RES-T-292 4.2(ii) usa lambda2=0,25 mas o minimo exato com B=2,001D e 0,24963; RES-T-293 Lema C tem passo Soma 1/a <= 1,1A falso em A=1,5 (1,111A): constantes, sem efeito em expoente

## Oportunidade

<!-- uma frase falseável -->

Corrigir duas constantes por errata datada, sem reescrever resultado imutavel: (a) RES-T-292 4.2(ii) usa lambda2 = hxm^2/(4D^3) = 0,25, e o minimo exato de f'' com B = 2,001D e 2/2,001^3 = 0,24963; (b) RES-T-293 Lema C, caso k != 0, escreve soma de 1/a sobre pares <= 1,1A, e o maximo medido e 1,1111A em A = 1,5 (constante 48,8 passa a ~48,9).

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

Sao erros de passo em prova que sustenta H1*; nenhum altera expoente, mas prova com constante falsa nao e prova escrita. RC-T-293 achado 3.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo: errata datada ao lado de RES-T-292 e correcao de uma constante em RES-T-293 (Lema C, k!=0). Sem efeito em expoente.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Abandona se a constante corrigida alterar algum expoente de RES-T-292 ou RES-T-293 (medido: nao altera; 0,24963 vs 0,25 e 1,1111 vs 1,1).

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Fonte: RC-T-293 achado 3 e RES-T-293 7 item 3 (C2 de propostas.md). Medicao minha: ind.js no scratchpad, max soma 1/a sobre pares / A = 1,1111 em A=1,50 (varredura 1..40, passo 0,01). Duplicata: nenhuma OP aberta cobre lambda2 nem o Lema C (OP-982..986 sao outras).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
