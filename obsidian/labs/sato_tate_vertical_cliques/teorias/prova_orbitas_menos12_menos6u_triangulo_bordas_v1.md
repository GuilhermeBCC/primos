# Prova das orbitas -12-6u do triangulo com bordas

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O05, O08, O11 e O12 da classe `triangulo_de_diferencas_com_bordas`.

## Resumo

Esta nota prova as quatro orbitas com formula orbital `-12-6u`:

```txt
O05 rep 453: x*y*(x-y)*(x-z)*(y-z)
O08 rep 458: (x-1)*(y-1)*(x-y)*(x-z)*(y-z)
O11 rep 470: (x-1)*y*z*(x-y)*(x-z)*(y-z)
O12 rep 474: (x-1)*(y-1)*z*(x-y)*(x-z)*(y-z)
```

Cada representante vale `-4-2u` no dominio restrito `D`; cada orbita tem
tamanho 3, portanto cada orbita vale `-12-6u`.

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

Usamos:

```txt
a_v = -sum_t chi(t(t-1)(t-v)),
sum chi(v)a_v = -2,
sum chi(v(v-1))a_v = -2u.
```

## Reps 453 e 458

Para `453`, fixando `x,y` e somando em `z`:

```txt
sum_{z notin {0,1,x,y}} chi((x-z)(y-z))
= -1 - chi(xy) - chi((x-1)(y-1)).
```

Multiplicando por `chi(xy(x-y))`, as componentes sao:

```txt
-2, -2, -2u.
```

Logo:

```txt
S_453 = -4 - 2u.
```

Para `458`, o peso externo e `chi((x-1)(y-1)(x-y))`. A mesma soma interna em
`z` produz as componentes:

```txt
-2, -2u, -2.
```

Logo:

```txt
S_458 = -4 - 2u.
```

## Reps 470 e 474

Para `470`, fixando `x,y`:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z)(y-z))
= -chi(x) a_{y/x} - chi((x-1)(y-1)).
```

Multiplicando por `chi((x-1)y(x-y))`, a segunda componente e `-2`. A primeira
componente, usando `y=xv`, e:

```txt
- sum_{v != 0,1} chi(v(1-v))a_v
  sum_{x != 0,1,1/v} chi(x(x-1)).
```

Como

```txt
sum_{x != 0,1,1/v} chi(x(x-1)) = -1 - chi(1-v),
```

essa componente vale:

```txt
sum chi(v(v-1))a_v + sum chi(v)a_v = -2u - 2.
```

Portanto:

```txt
S_470 = (-2u-2) - 2 = -4 - 2u.
```

O rep `474` e análogo: com peso `chi((x-1)(y-1)(x-y))`, a mesma soma interna
produz componentes `[-2u-2, -2]`, logo:

```txt
S_474 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O05 = [453, 465, 468]
O08 = [458, 482, 488]
O11 = [470, 473, 485]
O12 = [474, 486, 489]
```

Cada uma tem tamanho 3, entao:

```txt
O05 = O08 = O11 = O12 = 3(-4-2u) = -12-6u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py`
- Resultado: `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. formulas internas em `z` para todos os pares admissiveis;
2. componentes de cada representante;
3. valores restritos dos quatro representantes;
4. totais orbitais das quatro orbitas.

## Red Team

**Risco de dominio:** a prova trabalha diretamente em `D`, nao por ajuste de
soma completa.

**Risco de normalizacao:** o termo `u` usa `u=A^2-B^2`, equivalente a
`J(p)=2u`.

**Risco de prova incompleta:** `474` e tratado por analogia estrutural, mas a
auditoria verifica ponto a ponto a formula interna e os componentes.

**Conclusao:** promover O05/O08/O11/O12 a R3.

## Limitacoes

Restam seis orbitas da classe `triangulo_de_diferencas_com_bordas` sem prova
R3.

## Proximo Passo

Provar as seis orbitas polinomiais restantes:

```txt
O02/O03/O04: 6p-24
O06/O07/O09: 6p-42
```
