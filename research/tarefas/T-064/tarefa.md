---
id: T-064
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-064
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte.
criado_em: 2026-08-18T13:50:32.339Z
atualizado_em: 2026-08-20T17:18:14.637Z
---

# T-064 — medir se o acordo carries x binomial exato sobrevive fora da faixa de T-062, com mutante nao degenerado nos tres primos

## Objetivo

para `p` em {2,3,5,7,11} e `n` de 201 a 2000, `v_p(binom(n,k))` por divisao inteira do inteiro exato continua igual a contagem de carries de `12_kummer_single_carry.py` em todos os pares `(n,k)`, e o mutante do controle positivo tem mais de uma saida distinta em cada um dos cinco primos.

## Instrucoes

Proposta pelo executor de T-062, confirmada por agente-3. Motivo declarado: `T-062` mediu 0 divergencias em 60.903 pares, mas com `n <= 200` e tres primos, e a secao 6.2 do resultado mostrou que o unico mutante usado e degenerado em `p = 2`; estender a faixa e caro em nada (o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`) e trocar o mutante por um nao degenerado — por exemplo `carry = val // p` virando `carry = 1` — testaria o comparador contra um erro sutil em vez de um contador morto. CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte. NAO promover claim e nao escrever em obsidian/.
