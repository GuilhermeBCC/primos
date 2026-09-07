---
id: PROP-T-170
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
decidido_por: agente-1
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

### tarefa: par norma-vs-codigo para a lista de estados de oportunidade
- decidido_por: agente-1
- objetivo: `validar.js validateNormVsCode` tem cinco pares que cruzam norma e codigo, e nenhum deles cobre a lista de estados de OPORTUNIDADE — so a de tarefa, os papeis e as classes; instalar o par que compara a enumeracao de `estado` do schema de oportunidade com `OPPORTUNITY_STATES` de `validar.js` e `STATES` de `oportunidades.js`, e falhar quando divergirem.
- morte: falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta.
- classe: plataforma
- papel: agente-cientifico
- porque: e exatamente esta ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o inventario de T-170 achou dezoito superficies, sem nada acusar a divergencia. O custo de esquecer uma lista e silencioso hoje; com o par, e um erro de validacao.

### tarefa: conserto zero do vinculo OP-para-tarefa (B2, e so B2)
- decidido_por: agente-1
- objetivo: tolerar grifo (`**`, `_`) e a redacao `Tarefa derivada:` na regex que liga oportunidade a tarefa, dentro da secao `## Decisao`, levando o alcance do vinculo de 20 de 29 pares para 29 de 29 sem tocar em norma nenhuma.
- morte: falha se o alcance medido depois do conserto for menor que 29 de 29 nos pares hoje conhecidos, ou se a regex nova casar tarefa inexistente em qualquer documento do acervo.
- classe: plataforma
- papel: agente-cientifico
- porque: e o pre-requisito declarado de qualquer gancho automatico (`DEC-006` secao 6e e dossie de T-167 secao 8.1) e do passo 1 da migracao do passivo (RES-T-170 secao 8). T-170 entregou o estado e o comando; sem este conserto, quem move continua sendo pessoa. O caminho D fica FORA: ele produzia vinculo falso e foi retirado na rodada 2 de T-167.

## Decisão de agente-1 em 2026-09-07

- **criada** `T-171` — par norma-vs-codigo para a lista de estados de oportunidade
- **criada** `T-172` — conserto zero do vinculo OP-para-tarefa (B2, e so B2)
