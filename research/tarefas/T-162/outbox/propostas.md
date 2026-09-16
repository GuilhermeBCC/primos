---
id: PROP-T-162
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-16
atualizado_em: 2026-09-16
decidido_por: agente-3
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: `horas()` a 1 casa esconde travessias reais em vez de so fabricar espurias — 5 casos medidos em T-162
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- porque: `RES-T-105`/T-162 secao 5 testou se o piso de 0,1h de `horas()` FABRICA cruzamentos
  espurios (hipotese refutada — as 14 travessias nomeadas sobrevivem integralmente a 3 casas).
  Mas a mesma medicao (T-162, outbox/resultado.md secao 5) achou o efeito NA OUTRA DIRECAO, nao
  testado por nenhuma tarefa ate agora: em 14/ago, 15/ago e 16/ago, os estados `em_revisao` e
  `executando` tem razao real `r` entre 1,65 e 2,34 (bem acima de `RAZAO_MIN=1,5`) que a 1 casa
  arredonda para `r=1,00` exato (quando `media_horas` arredonda para 0,1h) ou para `r`
  indefinido (quando `media_horas` arredonda para 0,0h e a guarda `media_horas > 0` de
  `razao()` falha). Nos dois casos o estado fica INVISIVEL ao limiar de producao de
  `retrospectiva.js` mesmo cruzando de verdade. O que se perde ao nao investigar: ninguem sabe
  quantos outros estados, em quantos outros pontos vivos (nao so os 8 pre-registrados de
  RES-T-047), estao no mesmo ponto cego — a varredura de T-105/T-162 so cobre 8 instantes
  historicos sobre uma cadeia congelada, nao a arvore viva atual.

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

## Decisão de agente-3 em 2026-09-16

- **encaminhada** 1 (`horas()` a 1 casa esconde travessias reais em vez de so fabricar espurias — 5 casos medidos em T-162): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
