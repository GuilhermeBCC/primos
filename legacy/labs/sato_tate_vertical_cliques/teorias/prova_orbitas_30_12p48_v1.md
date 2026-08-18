# Prova das orbitas 12p-48 da assinatura (3,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01 e O02 do refino `(3,0)`.

## Resumo

Esta nota prova as duas orbitas `12p-48` da assinatura `(3,0)`:

```txt
O01 rep 7 : x(x-1)y
O02 rep 11: x(x-1)(y-1)
```

Cada representante vale:

```txt
2p - 8.
```

Como cada orbita tem tamanho 6:

```txt
O01 = O02 = 12p - 48.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Prova do Representante 7

O representante `7` nao depende de `z`. Para cada par admissivel `x,y`, existem
exatamente `p-4` escolhas admissiveis de `z`, pois sao removidos
`z=0,1,x,y`.

Logo:

```txt
S_7 = (p-4) A,
```

onde

```txt
A = sum_{x != 0,1} sum_{y != 0,1,x} chi(x(x-1)y).
```

Fixando `x != 0,1`,

```txt
sum_{y != 0,1,x} chi(y) = -1 - chi(x),
```

pois `sum_y chi(y)=0`, o termo `y=0` e zero, e removemos os termos
`y=1` e `y=x`.

Assim:

```txt
A = -sum_{x != 0,1} chi(x(x-1))
    -sum_{x != 0,1} chi(x(x-1))chi(x).
```

A primeira soma completa quadratica vale `-1`. Na segunda, como `x != 0`,
`chi(x)^2=1`, entao:

```txt
sum_{x != 0,1} chi(x(x-1))chi(x)
= sum_{x != 0,1} chi(x-1)
= -1.
```

Logo:

```txt
A = -(-1) - (-1) = 2,
S_7 = 2(p-4) = 2p-8.
```

## Prova do Representante 11

O representante `11` tambem nao depende de `z`, logo:

```txt
S_11 = (p-4) B,
```

onde

```txt
B = sum_{x != 0,1} sum_{y != 0,1,x} chi(x(x-1)(y-1)).
```

Fixando `x != 0,1`,

```txt
sum_{y != 0,1,x} chi(y-1) = -1 - chi(x-1),
```

pois `sum_y chi(y-1)=0`, removemos `y=0`, com valor `chi(-1)=1`, e
`y=x`, com valor `chi(x-1)`; o termo `y=1` e zero.

Assim:

```txt
B = -sum_{x != 0,1} chi(x(x-1))
    -sum_{x != 0,1} chi(x(x-1))chi(x-1).
```

A primeira soma vale `-1`. Na segunda, como `x != 1`,
`chi(x-1)^2=1`, entao:

```txt
sum_{x != 0,1} chi(x(x-1))chi(x-1)
= sum_{x != 0,1} chi(x)
= -1.
```

Logo:

```txt
B = -(-1) - (-1) = 2,
S_11 = 2(p-4) = 2p-8.
```

## Orbitas

As orbitas sao:

```txt
O01 = [7, 13, 19, 28, 49, 52]
O02 = [11, 14, 35, 44, 50, 56]
```

Cada uma tem tamanho 6. Portanto:

```txt
O01 = O02 = 6(2p-8) = 12p-48.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_30_12p48.py`
- Resultado: `resultados/auditoria_orbitas_30_12p48.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a contagem admissivel de `z`, igual a `p-4`;
2. as somas externas dos representantes `7` e `11`, iguais a `2`;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O01 e O02.

## Red Team

**Risco de dominio:** controlado pela contagem explicita das exclusoes
`z=0,1,x,y`.

**Risco de ajuste numerico:** a prova usa somas de caracteres elementares, nao
regressao finita.

**Risco de sinal:** o uso de `chi(-1)=1` no representante `11` depende de
`p == 1 mod 4`, que e a hipotese da frente.

**Conclusao:** promover O01/O02 a R3.

## Limitacoes

Esta prova fecha apenas as duas orbitas maiores de `(3,0)`. As quatro orbitas
pequenas O03/O04/O05/O06 ainda exigem prova local.

## Proximo Passo

Provar O03/O06 com `3p-9` e O04/O05 com `3p-21`.
