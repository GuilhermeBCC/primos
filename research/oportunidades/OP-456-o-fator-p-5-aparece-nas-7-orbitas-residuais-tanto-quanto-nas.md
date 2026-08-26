---
id: OP-456
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-074
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-456 — o fator (p-5) aparece nas 7 orbitas residuais tanto quanto nas 29 fechadas, e nunca foi medido nas 571

## Oportunidade

`(p-5)` divide `f(p) = T_O(p)/|O|` em todas as 571 orbitas da familia, inclusive nas 190 que
falham o gate — e portanto e propriedade da acao e nao da familia sobrevivente — ou so divide
nas que passam o gate, e ai e assinatura do gate.

## Por que vale

Medido em T-074 (BLOCO 8): `(p-5) | f(p)` nas 7 orbitas residuais em 20 de 20 primos, e em
mais nenhum dos 12 divisores testados de forma comparavel — `p-3`, `p-4` e `p-6` dao 0/20.
As duas familias fechadas de T-075 carregam o mesmo fator (`-2|O|(p-5)(u_C+2)` e
`2|O|(p-4)(p-5)u_C`), e T-053 §7.3 explica `(p-5)` pelo gate `mod (p-5)`.

Ou seja: o residuo compartilha com as 29 fechadas exatamente o fator que a teoria do gate
preve, e diverge em todo o resto.

Ganho concreto: em qualquer dos dois desfechos, a linha de T-077/T-078 sobre o que separa
familias ganha um invariante que hoje nao tem.

O que se perde ao nao fazer: a unica estrutura aritmetica positiva que T-074 produziu fica so
como anomalia dentro de um resultado que terminou em `falhou`.

## Custo estimado

Baixo-medio: `T_O` das 571 orbitas ja existe persistido para os primos do corpus atual
(`gate_orbitas_s1_311.csv` e `research/evidencias/dados/`); a medicao e uma divisibilidade
exata em BigInt sobre dado congelado. Nao precisa de primos novos.

## Critério de morte

Falha se `(p-5)` nao dividir `f(p)` em todas as orbitas que passam o gate, nos primos ja
persistidos — porque ai nem a leitura fraca se sustenta e o 20/20 das 7 era coincidencia de
amostra. Falha tambem se a divisibilidade valer identicamente em todas as 571 e tambem em
`p-3`, `p-4` ou `p-6`, porque ai o fator nao separa nada e nao e invariante util.

## Busca de duplicata

Buscado por "p-5" e "divisor" na fila aberta em 2026-08-26. T-053 §7.3 e T-075 mencionam o
fator, mas nenhum o mede fora da familia que passa o gate; nenhuma oportunidade aberta o cobre.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
