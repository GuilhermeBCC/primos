# Prova das orbitas (5,1) com formula -12-6u

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01 e O02 do refino `(5,1)`.

## Resumo

Esta nota prova as duas orbitas de tamanho 3 da assinatura `(5,1)`:

```txt
O01 rep 95:  x(x-1)y(y-1)z(x-y),       orbita [95, 183, 317]
O02 rep 111: x(x-1)y(y-1)(z-1)(x-y),   orbita [111, 187, 318]
```

Cada representante vale:

```txt
-4 - 2u.
```

Como cada orbita tem tamanho 3:

```txt
O01 = O02 = -12 - 6u.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

Usamos a normalizacao:

```txt
p = A^2 + B^2, A impar, B par, u = A^2 - B^2.
```

Tambem usamos os lemas ja promovidos no lab:

```txt
J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u,
sum_v chi(1-v)a_v = -2,
```

onde

```txt
a_v = -sum_t chi(t(t-1)(t-v)).
```

## Representante 95

O representante `95` e:

```txt
S_95 = sum_D chi(x(x-1)y(y-1)z(x-y)).
```

Para `x,y` admissiveis, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Multiplicando pelo peso externo

```txt
W(x,y)=chi(x(x-1)y(y-1)(x-y)),
```

as tres componentes sao:

```txt
-sum W(x,y)        = -J(p) = -2u,
-sum W(x,y)chi(x) = -2,
-sum W(x,y)chi(y) = -2.
```

A segunda igualdade reduz a soma em `y` a `a_x`:

```txt
sum_y chi(y(y-1)(x-y)) = -a_x,
```

e entao

```txt
-sum W(x,y)chi(x)
= sum_x chi(x-1)a_x
= sum_x chi(1-x)a_x
= -2.
```

A terceira componente e a mesma por simetria em `x,y`.

Logo:

```txt
S_95 = -2u - 2 - 2 = -4 - 2u.
```

## Representante 111

O representante `111` e:

```txt
S_111 = sum_D chi(x(x-1)y(y-1)(z-1)(x-y)).
```

Para `x,y` admissiveis, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

A involucao afim

```txt
(x,y,z) -> (1-x,1-y,1-z)
```

preserva o dominio `D`, troca `z` por `z-1` e preserva os fatores de diferenca
ate sinais. Como `p == 1 mod 4`, `chi(-1)=1`. Assim a decomposicao de `111`
tem os mesmos componentes de `95`:

```txt
[-2u, -2, -2].
```

Portanto:

```txt
S_111 = -4 - 2u.
```

## Orbitas

As orbitas sao:

```txt
O01 = [95, 183, 317]
O02 = [111, 187, 318]
```

Permutacoes de `x,y,z` preservam `D` e, para `p == 1 mod 4`, nao alteram os
valores por sinais de diferencas. Logo:

```txt
O01 = O02 = 3(-4-2u) = -12 - 6u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_51_menos12_menos6u.py`
- Resultado: `resultados/auditoria_orbitas_51_menos12_menos6u.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` e `z-1`;
2. os componentes dos representantes `95` e `111`;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O01 e O02.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de importar lema errado:** o termo `u` vem de `J(p)=2u`; os termos
constantes usam a soma linear em `a_v`. Ambos ja aparecem em provas anteriores
do lab e sao auditados aqui por componentes.

**Risco de extrapolacao:** esta prova nao fecha O03/O04 nem o bloco `(5,1)`
inteiro.

**Conclusao:** promover O01/O02 a R3.

## Limitacoes

Ainda restam as orbitas O03/O04 de `(5,1)`, com formula experimental `6p-42`.

## Proximo Passo

Provar O03/O04:

```txt
O03/O04 = 6p - 42.
```
