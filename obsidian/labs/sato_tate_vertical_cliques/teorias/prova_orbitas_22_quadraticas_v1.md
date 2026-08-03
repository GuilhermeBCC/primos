# Prova das orbitas quadraticas da assinatura (2,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O07 e O09 do refino `(2,2)`.

## Resumo

Esta nota prova as duas orbitas quadraticas do refino `(2,2)`:

```txt
O07 rep 212: y z (x-y)(x-z),       orbita [212, 337, 389]
O09 rep 232: (y-1)(z-1)(x-y)(x-z), orbita [232, 354, 394]
```

Cada representante vale:

```txt
-(p-3)(p-4) = -p^2 + 7p - 12.
```

Como cada orbita tem tamanho 3:

```txt
O07 = O09 = -3p^2 + 21p - 36.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Prova do Representante 212

O representante `212` e:

```txt
S_212 = sum_D chi(y z (x-y)(x-z)).
```

Fixe `x != 0,1` e `y != 0,1,x`. Escreva

```txt
A = chi(y(x-y)).
```

A soma interna em `z`, com `z != 0,1,x,y`, e:

```txt
sum_z chi(z(x-z)).
```

A soma completa da quadratica nao degenerada `z(x-z)` vale `-1`. No dominio
restrito removemos `z=0,x`, que sao zeros, alem de:

```txt
z=1: chi(x-1),
z=y: chi(y(x-y)) = A.
```

Logo:

```txt
sum_{z != 0,1,x,y} chi(z(x-z)) = -1 - chi(x-1) - A.
```

Multiplicando por `A`, a contribuicao de cada par `(x,y)` e:

```txt
A(-1 - chi(x-1) - A) = -A - A chi(x-1) - 1.
```

Para cada `x != 0,1`,

```txt
sum_{y != 0,1,x} chi(y(x-y)) = -1 - chi(x-1),
```

pois a soma completa de `y(x-y)` e `-1`, e o unico termo nao nulo removido e
`y=1`, com valor `chi(x-1)`.

Somando em `x != 0,1`, usando `chi(-1)=1`:

```txt
sum_{x != 0,1} chi(x-1) = -1.
```

Assim:

```txt
sum A = -(p-3),
sum A chi(x-1) = -(p-3),
numero de pares (x,y) = (p-2)(p-3).
```

Portanto:

```txt
S_212 = -sum A - sum A chi(x-1) - (p-2)(p-3)
      = 2(p-3) - (p-2)(p-3)
      = -(p-3)(p-4).
```

## Prova do Representante 232

O representante `232` e:

```txt
S_232 = sum_D chi((y-1)(z-1)(x-y)(x-z)).
```

Fixe `x != 0,1` e `y != 0,1,x`. Escreva

```txt
C = chi((y-1)(x-y)).
```

A soma completa em `z` de `(z-1)(x-z)` vale `-1`. No dominio restrito removemos
`z=1,x`, que sao zeros, alem de:

```txt
z=0: chi(-x) = chi(x),
z=y: chi((y-1)(x-y)) = C.
```

Como `p == 1 mod 4`, `chi(-1)=1`; logo:

```txt
sum_{z != 0,1,x,y} chi((z-1)(x-z)) = -1 - chi(x) - C.
```

Multiplicando por `C`, a contribuicao de cada par `(x,y)` e:

```txt
-C - C chi(x) - 1.
```

Para cada `x != 0,1`,

```txt
sum_{y != 0,1,x} chi((y-1)(x-y)) = -1 - chi(x).
```

Somando em `x != 0,1`, temos `sum chi(x) = -1`. Logo:

```txt
sum C = -(p-3),
sum C chi(x) = -(p-3),
```

e portanto:

```txt
S_232 = 2(p-3) - (p-2)(p-3)
      = -(p-3)(p-4).
```

## Orbitas

Como O07 e O09 tem tamanho 3:

```txt
O07 = 3 S_212 = -3(p-3)(p-4) = -3p^2 + 21p - 36,
O09 = 3 S_232 = -3(p-3)(p-4) = -3p^2 + 21p - 36.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_22_quadraticas.py`
- Resultado: `resultados/auditoria_orbitas_22_quadraticas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as somas internas em `z` para cada par `(x,y)`;
2. os componentes `sum A`, `sum A chi(x-1)`, `sum C`, `sum C chi(x)`;
3. os valores diretos dos representantes `212` e `232` via Hadamard;
4. as somas diretas das orbitas O07 e O09.

## Red Team

**Risco de dominio:** controlado explicitamente pelas exclusoes
`0,1,x,y`.

**Risco de ajuste numerico:** a formula quadratica foi derivada por soma
quadratica completa, nao por regressao.

**Risco de sinal:** os termos removidos `z=1` no rep `212` e `z=0` no rep `232`
sao verificados separadamente na auditoria.

**Conclusao:** promover O07/O09 a R3.

## Limitacoes

Esta prova fecha apenas as duas orbitas quadraticas de `(2,2)`. As sete orbitas
lineares ainda exigem provas locais ou auditoria agregada dedicada.

## Proximo Passo

Provar as orbitas lineares `12p-48`: O02, O05 e O08.
