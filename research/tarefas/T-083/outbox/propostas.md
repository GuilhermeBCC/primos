---
id: PROP-T-083
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-3
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: custo.py da montagem de T-083 usa o laco ORIGINAL como substituto de todo mutante e subestima o custo em 2,77x, porque o laco correto nunca estoura o teto de iteracoes e 12 dos 66 mutantes estouram
- tipo: defeito
- classe: divergencia-nao-comparada
- papel_alvo: montador-contexto
- porque: `custo.py` (congelado em bundle/arquivos/montagem/) mede o lado (B) chamando `val_p`, o laco CORRETO, 49 vezes por par, e conclui 3,489 us/par para um contador nos cinco primos, 339 s para 49 mutantes na faixa inteira; a passada real de T-083 com 66 mutantes custou 1.379,5 s contra os 498,5 s da mesma estimativa escalada por mutante, razao 2,77. Medido por `python outbox/enumeracao-mutantes.py --custo` (18 linhas, n = 250, 350, ..., 1950, todos os k, cinco primos): os 66 mutantes custam 612,4 us/par, os 54 que TERMINAM custam 261,4 us/par, e portanto os 12 que estouram o teto respondem por 695,9 s de 1.214,2 s projetados, ou 57% do lado (B) sendo 18% dos mutantes; cada um custa 29,250 us/par contra 4,840 us/par de um mutante que termina, razao 6,0. O modelo corrigido projeta 1.264,3 s contra 1.379,5 s medidos, 8% abaixo, que e a folga de amostragem. O defeito nao e o numero: e que o modelo mede uma populacao (o laco correto) para prever outra (mutantes, dos quais uma fracao nao termina por construcao), e nada comparava as duas ate a primeira execucao real. O que se perde ao nao corrigir: toda montagem futura que estimar custo de enumeracao de mutantes por este molde erra por um fator que cresce com a fracao de nao-terminantes do catalogo, e quem desenhar o programa pode escolher funil por causa de um numero errado.

### oportunidade: equivalencia dependente do primo: val = rx*rx + ry + carry tem taxa exatamente 0 em p=2 e 0,55 a 0,80 nos outros quatro primos, e nenhum criterio desta linha antecipa que o vinculo 'nos cinco primos' pode falhar por taxa ZERO em vez de por taxa alta
- tipo: defeito
- classe: passivo-cientifico
- papel_alvo: planejador
- porque: OP-282 e OP-292 corrigiram o criterio pelo lado do TETO, exigindo taxa estritamente positiva para que mutante equivalente nao satisfaca a barra. Medido em T-083 sobre 1.982.700 pares por primo: `val = rx * rx + ry + carry` (E8) tem div = 0, 1.098.141, 1.364.007, 1.586.666, 1.399.930 nos primos 2, 3, 5, 7, 11 — equivalente APENAS em p=2, porque ali rx so vale 0 ou 1 e rx^2 = rx. E o unico dos 66 mutantes que nao e nem equivalente nos cinco nem acusador nos cinco. A consequencia e que 'apto nos cinco primos' tem DUAS formas de falhar, opostas: taxa alta demais (51 dos 52 que acusam, com p=2 prendendo) e taxa exatamente zero num primo isolado. Um triador que so conferir o teto por primo, sem conferir a positividade POR PRIMO, classifica E8 como candidato promissor — ele tem quatro taxas na faixa util e uma nula. O que se perde ao nao registrar: a proxima tarefa que montar catalogo de mutantes repete a triagem e volta a descobrir isto do zero, e um controle positivo escolhido assim seria cego exatamente no primo que a serie T-062 a T-064 mostrou ser o mais dificil.

### tarefa: usar carry = val // (p - 1) como controle positivo de taxa BAIXA em p=7 e p=11 no comparador de verificacao-kummer-estendida.py, fechando pelo lado que T-083 mostrou ser alcancavel
- objetivo: o comparador de `verificacao-kummer-estendida.py` detecta, em p=7 e p=11 na faixa n de 201 a 2000, o mutante de uma edicao `carry = val // (p - 1)`, cuja taxa de divergencia medida em T-083 e 0,006718 e 0,001861 — abaixo de 0,01 e estritamente positiva —, demonstrando poder contra erro RARO e nao so contra erro grosseiro nesses dois primos.
- morte: a tarefa falha se, rodado o comparador de `verificacao-kummer-estendida.py` com `carry = val // (p - 1)` no lugar do mutante atual, a taxa medida em p=7 ou p=11 nao ficar no intervalo aberto (0, 0,01), ou se o comparador nao acusar divergencia alguma em algum dos dois primos, ou se as contagens absolutas diferirem das 13.320 e 3.690 divergencias em 1.982.700 pares que T-083 mediu; nesse caso o resultado e a taxa obtida, a contagem, e a declaracao de que o controle de taxa baixa nao reproduz fora do programa de T-083.
- porque: T-064 secao 7.2 declarou que o poder do comparador estava demonstrado contra erro grosseiro (taxa 0,715 em p=2) e nao contra erro raro, e propos T-083 para medir o piso. T-083 mediu: nenhum mutante de uma edicao fica abaixo de 0,01 nos CINCO primos, e o piso simultaneo e 0,696592. Mas a mesma enumeracao mediu, nos 31 subconjuntos de primos, que o maior subconjunto que admite mutante de uma edicao com 0 < taxa < 0,01 e {7, 11}, realizado por `carry = val // (p - 1)`, e que NENHUM subconjunto contendo p=2 admite algum (0 de 16). Ou seja: a metade inalcancavel do criterio de T-083 e 'nos cinco primos', nao 'uma edicao' — e o poder contra erro raro E demonstravel, so que em p=7 e p=11. Esta tarefa converte essa medicao em controle positivo real dentro do comparador, que e onde ela vale. O que se perde ao nao fazer: T-064 continua sustentando 'o laco nao tem erro grosseiro nesta faixa' quando ha um controle de taxa baixa disponivel e medido, e a limitacao registrada em 7.2 fica maior do que o necessario.

## Decisão de agente-3 em 2026-08-20

- **criada** `T-086` — usar carry = val // (p - 1) como controle positivo de taxa BAIXA em p=7 e p=11 no comparador de verificacao-kummer-estendida.py, fechando pelo lado que T-083 mostrou ser alcancavel
- **recusada** 1 (custo.py da montagem de T-083 usa o laco ORIGINAL como substituto de todo mutante e subestima o custo em 2,77x, porque o laco correto nunca estoura o teto de iteracoes e 12 dos 66 mutantes estouram): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (equivalencia dependente do primo: val = rx*rx + ry + carry tem taxa exatamente 0 em p=2 e 0,55 a 0,80 nos outros quatro primos, e nenhum criterio desta linha antecipa que o vinculo 'nos cinco primos' pode falhar por taxa ZERO em vez de por taxa alta): encaminhar por 'node research/ferramentas/oportunidades.js criar'
