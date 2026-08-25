---
id: RC-CCL-ONDE-ESTA-O-PADRAO
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: CCL-ONDE-ESTA-O-PADRAO
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-CCL-ONDE-ESTA-O-PADRAO — a tese central de que os primos seguem GUE foi retratada por documento irmao da mesma data, e este documento nao carrega a errata

## Contrato e execução

O documento afirma que `var/var_GUE = 1,03` mostra que a variancia mesoscala e EXATAMENTE GUE, e conclui que os primos sao os autovalores da aritmetica. Nao cita script, protocolo nem N testado — e o unico documento da linhagem sem citacao de validacao computacional.

## Achados

**Bloqueante.** `CCL-RESULTADO-NUMBER-VARIANCE`, mesma linhagem e mesma data, traz uma secao `## Retratacao` que retira literalmente essa afirmacao: o valor proximo de 1 era coincidencia numerica numa unica escala, nao uma lei, e o veredito de la e que os primos nao seguem GUE, GOE nem Poisson puros. Este documento nao carrega a errata.

**Menor conserto:** anotar a retratacao no corpo, apontando para `CCL-RESULTADO-NUMBER-VARIANCE`. Nao exige refazer medicao.

## Explicação rival

A explicacao mais barata para `var/var_GUE ~ 1` numa escala e coincidencia de normalizacao — e e exatamente essa a explicacao que o documento irmao adota depois de medir mais escalas. Nao foi excluida; foi confirmada.

## O que não caiu

A observacao qualitativa de que ha estrutura mesoscala nao-Poissoniana sobrevive. O que cai e a identificacao dessa estrutura com GUE.

## Oportunidades

Vale registrar como oportunidade a ausencia de mecanismo que propague retratacao entre documentos da mesma linhagem: a retratacao existia e o documento migrou sem ela.
