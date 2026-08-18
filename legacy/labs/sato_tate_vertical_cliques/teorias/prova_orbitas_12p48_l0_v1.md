# Prova das orbitas 12p-48 do bloco L0

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01, O04, O06, O08, O11, O13, O17, O20 e O21 do refino L0
`(2,1)/(3,1)`.

## Resumo

Esta nota prova as nove orbitas `12p-48` do refino L0. Cada representante
auditado vale `2p-8`; cada orbita tem tamanho 6, portanto cada orbita vale
`12p-48`.

Representantes:

```txt
O01 rep  67: x(x-1)(x-y)
O04 rep  71: x(x-1)y(x-y)
O06 rep  75: x(x-1)(y-1)(x-y)
O08 rep  82: (x-1)z(x-y)
O11 rep  86: (x-1)yz(x-y)
O13 rep  97: x(z-1)(x-y)
O17 rep 102: (x-1)y(z-1)(x-y)
O20 rep 113: xz(z-1)(x-y)
O21 rep 114: (x-1)z(z-1)(x-y)
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Tipos de Soma Interna

Os reps `67`, `71` e `75` nao dependem de `z`; para cada `x,y` admissivel ha
`p-4` escolhas admissiveis de `z`. As somas externas correspondentes valem `2`,
logo cada um vale:

```txt
2(p-4)=2p-8.
```

Os reps `82`, `86` usam:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y),
```

e os reps `97`, `102` usam:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

Nesses casos as componentes sao:

```txt
[p-3, -2, p-3].
```

Os reps `113`, `114` usam:

```txt
sum_{z notin {0,1,x,y}} chi(z(z-1))
= -1 - chi(x(x-1)) - chi(y(y-1)).
```

As componentes sao:

```txt
[p-3, p-3, -2].
```

Em todos os casos:

```txt
S_rep = 2p-8.
```

## Orbitas

As orbitas auditadas sao:

```txt
O01 = [67, 76, 131, 176, 268, 304]
O04 = [71, 77, 147, 177, 284, 308]
O06 = [75, 78, 163, 178, 300, 312]
O08 = [82, 88, 134, 164, 265, 289]
O11 = [86, 89, 150, 165, 281, 293]
O13 = [97, 100, 137, 152, 262, 274]
O17 = [102, 105, 154, 169, 282, 294]
O20 = [113, 116, 141, 156, 263, 275]
O21 = [114, 120, 142, 172, 267, 291]
```

Cada orbita tem tamanho 6, entao:

```txt
O01 = O04 = O06 = O08 = O11 = O13 = O17 = O20 = O21
= 6(2p-8) = 12p-48.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_12p48_l0.py`
- Resultado: `resultados/auditoria_orbitas_12p48_l0.txt`
- Status: `PASSOU`

A auditoria verifica:

1. contagem interna `p-4` nos reps sem `z`;
2. formulas internas em `z`, `z-1` e `z(z-1)`;
3. componentes de cada representante;
4. valores restritos dos representantes via Hadamard no dominio `D`;
5. totais das nove orbitas.

## Red Team

**Risco de dominio:** cada soma interna remove explicitamente `z=0,1,x,y`.

**Risco de ajuste numerico:** a prova usa componentes, nao regressao finita.

**Risco de extrapolacao:** esta prova nao fecha a orbita quadratica O03.

**Conclusao:** promover O01/O04/O06/O08/O11/O13/O17/O20/O21 a R3.

## Limitacoes

No refino L0 `(2,1)/(3,1)`, resta apenas a orbita quadratica O03:

```txt
O03 rep 70: -6p^2 + 42p - 72.
```

## Proximo Passo

Provar O03 separadamente e depois consolidar o bloco L0 `(2,1)/(3,1)`.
