# Prova do bloco p-7 nas orbitas (4,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para as cinco orbitas listadas abaixo.

## Resumo

Esta nota prova o bloco de orbitas `(4,2)` cujo representante no dominio
restrito `D` vale

```txt
p - 7.
```

As orbitas provadas sao:

```txt
O01 rep 207, tamanho 6: 6p - 42
O02 rep 215, tamanho 3: 3p - 21
O05 rep 222, tamanho 6: 6p - 42
O06 rep 235, tamanho 3: 3p - 21
O07 rep 237, tamanho 6: 6p - 42
```

As orbitas `O06` e `O07` seguem de `O02` e `O05` pela involucao global
`(x,y,z)->(1-x,1-y,1-z)`.

## Definicoes

O dominio restrito `D` e o conjunto de triplas onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

As somas abaixo usam `x,y notin {0,1}`, `x != y`, e somam `z` em
`F_p \ {0,1,x,y}`. Como os representantes deste bloco sempre contem o fator
`x-z`, excluir `z=x` nao altera a soma, mas mantem a notacao alinhada com `D`.

## Lema 1 - Rep 207

Para

```txt
M_207 = chi(x(x-1)y(y-1)(x-y)(x-z)),
```

fixando `(x,y)` temos

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

Logo `S_207` se decompoe em tres somas:

```txt
S_207 = A_1 + A_2 + A_3,
```

com

```txt
A_1 = - sum chi(x(x-1)y(y-1)(x-y)) chi(x)     = -2,
A_2 = - sum chi(x(x-1)y(y-1)(x-y)) chi(x-1)   = -2,
A_3 = - sum chi(x(x-1)y(y-1)(x-y)) chi(x-y)   = p-3.
```

Portanto

```txt
S_207 = -2 -2 + (p-3) = p-7.
```

## Lema 2 - Reps 215 e 222

Para

```txt
M_215 = chi(x(x-1)y z (x-y)(x-z)),
M_222 = chi((x-1)y(y-1) z (x-y)(x-z)),
```

a soma interna comum e

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelos pesos externos correspondentes, em ambos os casos a soma
se decompoe nos mesmos tres valores:

```txt
B_1 = -2,
B_2 = -2,
B_3 = p-3.
```

Assim

```txt
S_215 = S_222 = p-7.
```

## Involucao Global

A involucao

```txt
(x,y,z) -> (1-x,1-y,1-z)
```

preserva o dominio `D` e permuta os fatores de vertice:

```txt
x <-> x-1, y <-> y-1, z <-> z-1.
```

Os fatores de diferenca mudam apenas por sinais. Como `p == 1 mod 4`,
`chi(-1)=1`.

Ela envia:

```txt
215 -> 235,
222 -> 237.
```

Logo

```txt
S_235 = S_215 = p-7,
S_237 = S_222 = p-7.
```

## Orbitas

As orbitas `S_3` auditadas sao:

```txt
O01 = [207, 243, 335, 380, 435, 444]
O02 = [215, 349, 437]
O05 = [222, 246, 347, 377, 423, 429]
O06 = [235, 366, 442]
O07 = [237, 249, 359, 374, 411, 414]
```

Portanto:

```txt
O01 = 6(p-7) = 6p - 42
O02 = 3(p-7) = 3p - 21
O05 = 6(p-7) = 6p - 42
O06 = 3(p-7) = 3p - 21
O07 = 6(p-7) = 6p - 42
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_bloco_p7.py`
- Resultado: `resultados/auditoria_orbitas_4_2_bloco_p7.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares `(x,y)` admissiveis;
2. as tres componentes `-2`, `-2`, `p-3` para reps `207`, `215`, `222`;
3. o valor restrito `p-7` para reps `207`, `215`, `222`, `235`, `237`;
4. a igualdade por involucao global `215->235` e `222->237`;
5. os totais orbitais das cinco orbitas.

## Red Team

**Risco de artefato:** comparar soma completa com soma restrita. Aqui a prova
trabalha diretamente no dominio `D`, pela soma interna em `z` com exclusoes
`{0,1,x,y}`.

**Risco de sinal:** permutacoes e a involucao global usam `chi(-1)=1`; fora de
`p == 1 mod 4` os sinais devem ser reavaliados.

**Conclusao:** promover este bloco `p-7` a R3.

## Limitacoes

Esta nota nao cobre as quatro orbitas `(4,2)` restantes:

```txt
O03: 12p - 48
O04: -24 - 12u
O08: -24 - 12u
O09: 9p - 27
```

## Proximo Passo

Provar `O03` e `O09`, que ainda sao polinomiais, antes de atacar as orbitas
`O04/O08` com termo `u`.
