---
id: T-171
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-171
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta.
criado_em: 2026-09-07T21:05:21.462Z
atualizado_em: 2026-09-17T18:40:06.053Z
---

# T-171 — par norma-vs-codigo para a lista de estados de oportunidade

## Objetivo

`validar.js validateNormVsCode` tem cinco pares que cruzam norma e codigo, e nenhum deles cobre a lista de estados de OPORTUNIDADE — so a de tarefa, os papeis e as classes; instalar o par que compara a enumeracao de `estado` do schema de oportunidade com `OPPORTUNITY_STATES` de `validar.js` e `STATES` de `oportunidades.js`, e falhar quando divergirem.

## Instrucoes

Proposta pelo executor de T-170, confirmada por agente-1. Motivo declarado: e exatamente esta ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o inventario de T-170 achou dezoito superficies, sem nada acusar a divergencia. O custo de esquecer uma lista e silencioso hoje; com o par, e um erro de validacao. CRITERIO DE MORTE: falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
