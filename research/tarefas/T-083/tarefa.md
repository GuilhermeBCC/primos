---
id: T-083
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-083
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se, enumeradas todas as mutacoes de uma edicao no laco (limiar do `if`, termos de `val`, expressao do `carry`, passo de `x` e `y`, condicao do `while`), nenhuma produzir taxa de divergencia abaixo de 1% simultaneamente nos cinco primos — e nesse caso o resultado e a menor taxa alcancada, o mutante que a alcancou, e a declaracao de que a deteccao de erro sutil NAO e demonstravel com mutante de uma edicao neste laco, ficando o poder do controle limitado a erro grosseiro.
criado_em: 2026-08-20T17:37:25.834Z
atualizado_em: 2026-08-20T22:36:23.007Z
---

# T-083 — medir o piso de deteccao do comparador de carries com mutante de taxa baixa, e nao so a existencia de mutante que acusa

## Objetivo

entre todos os mutantes de UMA edicao no laco de `12_kummer_single_carry.py`, existe ao menos um que diverge de `v_p(binom(n,k))` em menos de 1% dos pares nos cinco primos `{2,3,5,7,11}` com `n` de 201 a 2000, e o comparador de `verificacao-kummer-estendida.py` o detecta.

## Instrucoes

Proposta pelo executor de T-064, confirmada por agente-2. Motivo declarado: `T-064` mediu 0 divergencias em 9.913.500 pares com controle positivo que acusa 71,5% dos pares em `p = 2`; um comparador que acha um erro presente em 7 de cada 10 pares nao foi aferido contra o erro raro, que e exatamente a classe que a extensao de faixa existia para poder encontrar. Sem esse piso, o `passou` de `T-064` sustenta "o laco nao tem erro grosseiro nesta faixa" e nao "o laco nao tem erro sutil nesta faixa", e os dois vem sendo lidos como a mesma frase. CRITERIO DE MORTE: a tarefa falha se, enumeradas todas as mutacoes de uma edicao no laco (limiar do `if`, termos de `val`, expressao do `carry`, passo de `x` e `y`, condicao do `while`), nenhuma produzir taxa de divergencia abaixo de 1% simultaneamente nos cinco primos — e nesse caso o resultado e a menor taxa alcancada, o mutante que a alcancou, e a declaracao de que a deteccao de erro sutil NAO e demonstravel com mutante de uma edicao neste laco, ficando o poder do controle limitado a erro grosseiro. NAO promover claim e nao escrever em obsidian/.
