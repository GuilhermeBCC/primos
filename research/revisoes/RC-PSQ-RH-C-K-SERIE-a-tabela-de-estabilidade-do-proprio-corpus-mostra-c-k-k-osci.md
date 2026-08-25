---
id: RC-PSQ-RH-C-K-SERIE
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: PSQ-RH-C-K-SERIE
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-PSQ-RH-C-K-SERIE — a tabela de estabilidade do proprio corpus mostra C_k/k oscilando 2,1 vezes no mesmo k, e nao sustenta o expoente que o documento declara resolvido

## Contrato e execução

Apresenta a tabela de C_k para k=2..7 e declara o expoente resolvido em O(k^1,4).

## Achados

**Bloqueante.** A tabela de estabilidade de `PSQ-RESULTADO-CK-K11-ESTABILIDADE` mostra `C_k/k` variando de 0,703 a 1,496 **no mesmo k=3**, apenas mudando N de 20.000 para 50.000 — uma oscilacao de 2,1 vezes. Com esse ruido, os pontos usados aqui nao discriminam O(k), O(k log k) e O(k^1,4). O registro do projeto ja retratou o enunciado forte: `C-004` esta `RETRACTED` pela `R-04`.

**Menor conserto:** rebaixar a conclusao a nao decidida pelo dado disponivel.

**Nota de procedencia desta revisao:** a primeira leitura atribuiu o bloqueio a divergencia de 20 a 60 por cento entre tres documentos. A verificacao posterior mostrou que boa parte dessa divergencia e dependencia de N, nao de metodo. O bloqueio permanece, com este motivo corrigido.

## Explicação rival

A rival — que a serie e ruidosa demais para fixar expoente — nao foi excluida; ao contrario, a tabela de estabilidade a sustenta.

## O que não caiu

As medicoes individuais de C_k sao corretas e reproduziveis; o que nao se sustenta e o expoente inferido delas.

## Oportunidades

Vale oportunidade sobre reconciliar as tres implementacoes de C_k, que vivem em tres pastas de codigo distintas.
