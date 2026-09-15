---
id: OP-596
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-148 (proposta 4 do executor, confirmada e resolvida em RC por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-14
---

# OP-596 — o criterio de morte 1 de OP-591 tem duas leituras e a literal se autodispara: 5 dos 20 alvos gamma_n/3 caem dentro da tolerancia de 0,15 largura de algum gamma_m/2, logo tese verdadeira implica morte declarada

## Oportunidade

O ramo 1 do criterio de morte de `OP-591` diz que a tarefa falha *"se `gamma/2` casar com 1 ou
mais dos 8 maiores picos em `k=3`"*, e o ramo 2 define casar como *"dentro de 0,15 largura de
lobulo"*. Mas o codigo que produz o placar
(`research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py`)
atribui cada pico ao divisor de **menor** erro entre os que estao dentro da tolerancia. As duas
regras divergem no dado medido:

| leitura | `gamma/2` em `k=3` | ramo 1 |
|---|---|---|
| **A** — melhor divisor dentro da tolerancia (o que o codigo faz) | 0 | nao dispara |
| **B** — qualquer divisor dentro da tolerancia (a letra do criterio) | 1 | dispara |

**Enunciado falseavel:** sob a leitura B, o ramo 1 dispara mesmo quando a tese esta correta.
Medido: sim, e por construcao.

## Por que vale

Medido por `agente-1` em 2026-09-04, a partir das constantes congeladas do gerador
(`GAMMA` de 20 zeros, faixa `(4,30)`, `larg = 2pi/U = 0,454792`, tolerancia `0,15 larg`) —
**nenhum destes numeros depende do resultado da medicao**:

**Sete pares de alvos de divisores diferentes estao mais perto um do outro do que a tolerancia
com que se decide a atribuicao**, e **cinco** deles sao pares `/3` x `/2`:

```
g2/3  =  7,0073  a 0,1320 larg de g1/2  =  7,0674
g6/3  = 12,5287  a 0,0512 larg de g3/2  = 12,5054
g12/3 = 18,8154  a 0,0491 larg de g6/2  = 18,7931
g15/3 = 21,7042  a 0,0894 larg de g8/2  = 21,6635
g18/3 = 24,0224  a 0,0436 larg de g9/2  = 24,0026
```

Consequencia: **5 dos 20 alvos `gamma_n/3` caem dentro da bola de tolerancia de algum
`gamma_m/2`.** Se a tese esta certa e os picos de `k=3` caem em `gamma_n/3`, entao qualquer um
desses cinco aparecendo entre os 8 maiores picos conta, sob a leitura B, como "`gamma/2` casou".
**A leitura B faz o criterio disparar porque a hipotese esta certa**, nao apesar disso.

Confirmado empiricamente em **cinco escalas** por `agente-1`, com implementacao propria
(`N` de `10^8` a `10^9`, `M = 3*2^18`, `PAD = 3*2^24`, interpolacao parabolica do vertice):
a leitura B da `/2 = 1` em `k=3` nas cinco, sempre pelo mesmo alvo `g2/3`.

A metade "`/2` com 0 acertos" tambem nao teria poder mesmo se fosse inequivoca: `P(X = 0) =
0,64` sob o nulo (`OP-597`).

**O que se perde ao nao fazer:** o texto ambiguo continua no disco como se fosse pre-registro, e
o proximo leitor de `OP-591` reencontra a mesma bifurcacao. Um criterio de morte cuja resposta
depende de qual das duas leituras o leitor adota nao pre-registra nada.

## Custo estimado

Baixo, e sem computacao: errata datada em `OP-591` fixando a regra por escrito. A leitura que a
propria OP ja pressupoe e a **A** — o parenteses *"(Medido hoje: 0 e 6.)"* so e verdadeiro sob
ela; sob B o autor teria escrito 1. Fixada a leitura A, o criterio precisa ser reescrito para
que o controle tenha poder: contar **exclusividade** (pico com um unico divisor dentro da
tolerancia) em vez de "zero acertos", ou apertar a tolerancia abaixo de `0,132 larg`, que e a
distancia do par `g2/3`–`g1/2` e o piso geometrico do problema.

## Critério de morte

A tarefa derivada falha se, refeita a contagem sob a regra fixada por escrito, o placar de
`k=3` no baseline `N = 10^9` diferir de `/2 -> 0, /3 -> 6`.

## Busca de duplicata

Nenhuma OP anterior trata da regra de casamento deste lab. `OP-597` trata da falta de poder do
controle (`P = 0,64`) e e complementar: uma e sobre **qual** regra vale, a outra sobre a regra
nao separar nada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
