---
id: RC-PSQ-PROVA-CK-OK
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: PSQ-PROVA-CK-OK
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-PSQ-PROVA-CK-OK — enuncia como Teorema Provado para f arbitraria exatamente a afirmacao que o proprio texto declara falsa e que o registro retratou em C-004 pela R-04

## Contrato e execução

O topo do documento declara `STATUS: Esboco — lacunas tecnicas em progresso`, e uma secao posterior anuncia `Teorema (Uniformidade Tensorial — Incondicional) ... Provado`.

## Achados

**Bloqueante, com contradicao frontal.** O aviso de topo restringe a propriedade a f igual a von Mangoldt e registra que `C_k = O(k)` e falso para funcoes arbitrarias, com contraexemplo. A caixa final generaliza para qualquer sequencia f — exatamente o que o proprio texto declara falso. As tres vias de demonstracao quebram no proprio texto, e a Via 3 conclui um bound mais forte que os dados do mesmo documento excedem. O registro do projeto ja retratou o enunciado: `C-004` esta `RETRACTED` pela `R-04`.

**Menor conserto:** retirar a caixa de sintese ou alinhar o enunciado ao aviso de topo.

## Explicação rival

A rival — que a serie e compativel com O(k log k) e nao com O(k) — e a posicao que a propria linhagem adotou nos documentos sucessores.

## O que não caiu

A tabela empirica de C_k resiste: recomputada de forma independente a N=50.000, bate a quatro casas.

## Oportunidades

O documento e o unico da linhagem que ainda anuncia o enunciado retratado; os irmaos ja operam com o sucessor.
