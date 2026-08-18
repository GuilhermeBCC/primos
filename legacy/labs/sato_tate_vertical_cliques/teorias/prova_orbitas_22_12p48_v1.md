# Prova das orbitas 12p-48 da assinatura (2,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O02, O05 e O08 do refino `(2,2)`.

## Resumo

Esta nota prova as tres orbitas `12p-48` da assinatura `(2,2)`:

```txt
O02 rep 197: x y (x-y)(x-z)
O05 rep 202: (x-1)(y-1)(x-y)(x-z)
O08 rep 216: (y-1) z (x-y)(x-z)
```

Cada representante vale:

```txt
2p - 8.
```

Como cada orbita tem tamanho 6:

```txt
O02 = O05 = O08 = 12p - 48.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Representantes 197 e 202

Para os reps `197` e `202`, a soma interna comum em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

Isto segue de `sum_z chi(x-z)=0`, removendo os termos `z=0,1,y`; o termo
`z=x` e zero.

Multiplicando pelos pesos externos:

```txt
197: chi(x y (x-y))
202: chi((x-1)(y-1)(x-y))
```

as componentes auditadas sao:

```txt
197: [p-3, -2, p-3]
202: [-2, p-3, p-3]
```

Logo:

```txt
S_197 = S_202 = 2p - 8.
```

## Representante 216

Para o rep `216`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z)).
```

A soma completa da quadratica nao degenerada `z(x-z)` vale `-1`. Removendo
`z=0,x`, que sao zeros, e tambem:

```txt
z=1: chi(x-1),
z=y: chi(y(x-y)),
```

obtemos:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo

```txt
chi((y-1)(x-y)),
```

as componentes auditadas sao:

```txt
[p-3, -2, p-3].
```

Logo:

```txt
S_216 = 2p - 8.
```

## Orbitas

As orbitas sao:

```txt
O02 = [197, 209, 325, 340, 401, 404]
O05 = [202, 226, 330, 360, 418, 424]
O08 = [216, 228, 338, 353, 390, 393]
```

Cada uma tem tamanho 6. Portanto:

```txt
O02 = O05 = O08 = 6(2p-8) = 12p-48.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_22_12p48.py`
- Resultado: `resultados/auditoria_orbitas_22_12p48.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares admissiveis;
2. as componentes de cada representante;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O02, O05 e O08.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa decomposicao em somas de caracteres,
nao regressao finita.

**Risco de extrapolacao:** esta prova nao fecha as orbitas `6p-42` nem O01.

**Conclusao:** promover O02/O05/O08 a R3.

## Limitacoes

Ainda restam quatro orbitas lineares em `(2,2)`: O03, O04, O06 e O01.

## Proximo Passo

Provar O03/O04/O06 com `6p-42` e O01 com `9p-27`.
