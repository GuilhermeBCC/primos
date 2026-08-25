---
id: T-086
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-086
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se, rodado o comparador de `verificacao-kummer-estendida.py` com `carry = val // (p - 1)` no lugar do mutante atual, a taxa medida em p=7 ou p=11 nao ficar no intervalo aberto (0, 0,01), ou se o comparador nao acusar divergencia alguma em algum dos dois primos, ou se as contagens absolutas diferirem das 13.320 e 3.690 divergencias em 1.982.700 pares que T-083 mediu; nesse caso o resultado e a taxa obtida, a contagem, e a declaracao de que o controle de taxa baixa nao reproduz fora do programa de T-083.
criado_em: 2026-08-20T22:54:23.669Z
atualizado_em: 2026-08-25T08:36:48.393Z
---

# T-086 — usar carry = val // (p - 1) como controle positivo de taxa BAIXA em p=7 e p=11 no comparador de verificacao-kummer-esten

## Objetivo

o comparador de `verificacao-kummer-estendida.py` detecta, em p=7 e p=11 na faixa n de 201 a 2000, o mutante de uma edicao `carry = val // (p - 1)`, cuja taxa de divergencia medida em T-083 e 0,006718 e 0,001861 — abaixo de 0,01 e estritamente positiva —, demonstrando poder contra erro RARO e nao so contra erro grosseiro nesses dois primos.

## Instrucoes

Proposta pelo executor de T-083, confirmada por agente-3. Motivo declarado: T-064 secao 7.2 declarou que o poder do comparador estava demonstrado contra erro grosseiro (taxa 0,715 em p=2) e nao contra erro raro, e propos T-083 para medir o piso. T-083 mediu: nenhum mutante de uma edicao fica abaixo de 0,01 nos CINCO primos, e o piso simultaneo e 0,696592. Mas a mesma enumeracao mediu, nos 31 subconjuntos de primos, que o maior subconjunto que admite mutante de uma edicao com 0 < taxa < 0,01 e {7, 11}, realizado por `carry = val // (p - 1)`, e que NENHUM subconjunto contendo p=2 admite algum (0 de 16). Ou seja: a metade inalcancavel do criterio de T-083 e 'nos cinco primos', nao 'uma edicao' — e o poder contra erro raro E demonstravel, so que em p=7 e p=11. Esta tarefa converte essa medicao em controle positivo real dentro do comparador, que e onde ela vale. O que se perde ao nao fazer: T-064 continua sustentando 'o laco nao tem erro grosseiro nesta faixa' quando ha um controle de taxa baixa disponivel e medido, e a limitacao registrada em 7.2 fica maior do que o necessario. CRITERIO DE MORTE: a tarefa falha se, rodado o comparador de `verificacao-kummer-estendida.py` com `carry = val // (p - 1)` no lugar do mutante atual, a taxa medida em p=7 ou p=11 nao ficar no intervalo aberto (0, 0,01), ou se o comparador nao acusar divergencia alguma em algum dos dois primos, ou se as contagens absolutas diferirem das 13.320 e 3.690 divergencias em 1.982.700 pares que T-083 mediu; nesse caso o resultado e a taxa obtida, a contagem, e a declaracao de que o controle de taxa baixa nao reproduz fora do programa de T-083. NAO promover claim e nao escrever em obsidian/.
