---
id: RC-SHD-ALGORITMO-SEM-DIVISAO
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: SHD-ALGORITMO-SEM-DIVISAO
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-SHD-ALGORITMO-SEM-DIVISAO — o unico arquivo de implementacao citado nao existe no repositorio, e todos os tempos de benchmark dependem dele

## Contrato e execução

Promete um algoritmo de geracao de primos sem divisao, sustentado por tempos medidos de 0,622s, 0,924s e 9,351s.

## Achados

**Bloqueante.** O unico arquivo de implementacao citado, `benchmark_sem_divisao_v2.js`, nao existe em lugar nenhum do repositorio. Sem ele nenhum dos tempos e reproduzivel nem conferivel.

**Menor conserto:** recuperar o arquivo, ou rebaixar a secao de benchmark a relato nao reproduzivel.

## Explicação rival

A explicacao rival barata — os tempos vieram de uma execucao real cujo codigo se perdeu — e plausivel e nao pode ser distinguida da alternativa por nenhum artefato disponivel. Essa indistinguibilidade e o defeito.

## O que não caiu

O codigo JS embutido no corpo (passos 0 a 5) e legivel e internamente coerente; a ideia do algoritmo nao esta em questao.

## Oportunidades

Parte de um padrao maior nesta linhagem: 16 nomes de script citados que nao existem no repositorio.
