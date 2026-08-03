# Prova das orbitas quadraticas puras (2,0)/(4,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para as orbitas quadraticas puras:

```txt
(2,0) O01 = [3, 12, 48]
(2,0) O02 = [5, 17, 20]
(2,0) O04 = [10, 34, 40]
(4,0) O01 = [15, 51, 60]
```

## Resumo

As quatro orbitas acima tem a mesma formula:

```txt
-3p^2 + 21p - 36 = -3(p-3)(p-4).
```

Cada orbita tem tamanho 3. Basta provar que os representantes `3`, `5`, `10`
e `15` valem:

```txt
-(p-3)(p-4).
```

## Mecanismo Comum

Todos os quatro representantes dependem apenas de `x` e `y`. Para cada par
valido `(x,y)`, o ponto `z` pode assumir `p-4` valores, pois deve evitar
`0,1,x,y`.

Assim, cada representante e:

```txt
(p-4) * B,
```

onde `B` e uma soma em `(x,y)` com `x,y notin {0,1}` e `x != y`.

## Representantes (2,0)

### Rep 3

```txt
rep 3 = x(x-1)
```

Para cada `x`, a soma em `y` apenas conta os `p-3` valores permitidos. Logo:

```txt
B_3 = (p-3) sum_{x notin {0,1}} chi(x(x-1)).
```

Como:

```txt
sum_x chi(x(x-1)) = -1,
```

e os termos `x=0,1` sao zero:

```txt
B_3 = -(p-3).
```

### Rep 5

```txt
rep 5 = xy
```

Se `A={2,...,p-1}` no corpo finito, entao:

```txt
B_5 = sum_{x,y in A, x != y} chi(x)chi(y)
    = (sum_{x in A} chi(x))^2 - sum_{x in A} chi(x)^2.
```

Aqui `sum_{x in A} chi(x)=-1` e `sum_{x in A} chi(x)^2=p-2`, portanto:

```txt
B_5 = 1-(p-2)=-(p-3).
```

### Rep 10

```txt
rep 10 = (x-1)(y-1)
```

Por translacao `x -> x-1`, a mesma conta de `rep 5` vale:

```txt
B_10 = -(p-3).
```

## Representante (4,0)

### Rep 15

```txt
rep 15 = x(x-1)y(y-1)
```

Defina:

```txt
a_x = chi(x(x-1)).
```

Entao:

```txt
B_15 = sum_{x,y notin {0,1}, x != y} a_x a_y
     = (sum_x a_x)^2 - sum_x a_x^2.
```

Como `sum_x a_x=-1` e, para `x notin {0,1}`, `a_x^2=1`, temos:

```txt
B_15 = 1-(p-2)=-(p-3).
```

## Conclusao

Para todos os quatro representantes:

```txt
rep = -(p-3)(p-4).
```

Como cada orbita tem tamanho 3:

```txt
orbita = -3(p-3)(p-4) = -3p^2 + 21p - 36.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_20_40_quadraticas.py`
- Resultado: `resultados/auditoria_orbitas_20_40_quadraticas.txt`
- Status: `PASSOU`

A auditoria verifica, para 14 primos:

```txt
base = -(p-3)
representante = -(p-3)(p-4)
orbita = -3p^2 + 21p - 36
```

para os reps `3`, `5`, `10` e `15`.

## Red Team

**Risco de extrapolar por simetria:** controlado: cada representante e auditado
separadamente.

**Risco de esquecer a restricao `x != y`:** controlado na deducao por subtrair
explicitamente a diagonal.

**Risco de esquecer o ponto livre `z`:** controlado pelo fator `p-4`, que vem
das exclusoes `z != 0,1,x,y`.

**Conclusao:** promover as quatro orbitas quadraticas a R3.

## Limitacoes

Esta prova ainda nao fecha as orbitas lineares `(4,0)` O02/O04, nem consolida
os agregados completos `(2,0)` e `(4,0)`.

## Proximo Passo

Provar as orbitas lineares de `(4,0)`:

```txt
O02 = [23, 29, 53] = 3p - 21
O04 = [43, 46, 58] = 3p - 21
```
