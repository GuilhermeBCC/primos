# Prova das orbitas 6p-24 do bloco L0

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O02, O05, O10 e O18 do refino L0 `(2,1)/(3,1)`.

## Resumo

Esta nota prova as quatro orbitas `6p-24` do refino L0:

```txt
O02 rep  69: x*y*(x-y)                  -> 6p-24
O05 rep  74: (x-1)*(y-1)*(x-y)          -> 6p-24
O10 rep  85: x*y*z*(x-y)                -> 6p-24
O18 rep 106: (x-1)*(y-1)*(z-1)*(x-y)    -> 6p-24
```

Cada representante vale `2p-8` no dominio restrito `D`; cada orbita tem tamanho
3, portanto cada orbita vale `6p-24`.

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Reps sem fator em z

Para `69` e `74`, o monomio nao depende de `z`. Para cada par admissivel
`x,y`, existem exatamente `p-4` valores admissiveis de `z`, pois sao removidos
`0,1,x,y`.

Para `69`:

```txt
S_69 = (p-4) sum_{x,y} chi(xy(x-y)).
```

A soma externa vale `2`, logo:

```txt
S_69 = 2(p-4) = 2p-8.
```

Para `74`:

```txt
S_74 = (p-4) sum_{x,y} chi((x-1)(y-1)(x-y)).
```

A soma externa tambem vale `2`, logo:

```txt
S_74 = 2p-8.
```

## Reps com z ou z-1

Para `85`, a soma interna e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Multiplicando por `chi(xy(x-y))`, as componentes sao:

```txt
[-2, p-3, p-3].
```

Logo:

```txt
S_85 = 2p-8.
```

Para `106`, a soma interna e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

Multiplicando por `chi((x-1)(y-1)(x-y))`, as componentes tambem sao:

```txt
[-2, p-3, p-3].
```

Logo:

```txt
S_106 = 2p-8.
```

## Orbitas

As orbitas auditadas sao:

```txt
O02 = [69, 145, 276]
O05 = [74, 162, 296]
O10 = [85, 149, 277]
O18 = [106, 170, 298]
```

Cada orbita tem tamanho 3, entao:

```txt
O02 = O05 = O10 = O18 = 3(2p-8) = 6p-24.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_6p24_l0.py`
- Resultado: `resultados/auditoria_orbitas_6p24_l0.txt`
- Status: `PASSOU`

A auditoria verifica:

1. contagem interna `p-4` para os reps sem `z`;
2. formulas internas em `z` ou `z-1` para os reps com fator em `z`;
3. componentes dos quatro representantes;
4. valores restritos dos representantes via Hadamard no dominio `D`;
5. totais das quatro orbitas.

## Red Team

**Risco de dominio:** a quantidade `p-4` e as formulas internas removem
explicitamente `z=0,1,x,y`.

**Risco de ajuste numerico:** os representantes sao calculados por componentes,
nao por regressao.

**Risco de extrapolacao:** esta prova nao fecha as orbitas `12p-48` nem a
orbita quadratica O03.

**Conclusao:** promover O02/O05/O10/O18 a R3.

## Limitacoes

Restam, no refino L0 `(2,1)/(3,1)`, as orbitas `12p-48` e a orbita quadratica
O03.

## Proximo Passo

Provar as orbitas `12p-48`:

```txt
O01 rep 67
O04 rep 71
O06 rep 75
O08 rep 82
O11 rep 86
O13 rep 97
O17 rep 102
O20 rep 113
O21 rep 114
```
