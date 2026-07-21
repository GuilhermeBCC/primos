# Prova das orbitas unitarias do triangulo com bordas

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01, O10 e O13 da classe `triangulo_de_diferencas_com_bordas`.

## Resumo

Esta nota prova as tres orbitas unitarias do refino
`triangulo_de_diferencas_com_bordas`:

```txt
O01 rep 448: chi((x-y)(x-z)(y-z)) = -6
O10 rep 469: chi(xyz(x-y)(x-z)(y-z)) = 2u(p-4)
O13 rep 490: chi((x-1)(y-1)(z-1)(x-y)(x-z)(y-z)) = 2u(p-4)
```

Todas as somas sao no dominio restrito `D`, onde os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Proposicao 1 - Rep 448

Fixe `x,y notin {0,1}`, `x != y`. A soma interna em `z` e

```txt
sum_{z notin {0,1,x,y}} chi((x-z)(y-z))
= -1 - chi(xy) - chi((x-1)(y-1)).
```

Multiplicando pelo peso externo `chi(x-y)`, obtemos tres componentes:

```txt
- sum chi(x-y)                         = -2,
- sum chi(x-y)chi(xy)                  = -2,
- sum chi(x-y)chi((x-1)(y-1))          = -2.
```

Logo

```txt
S_448 = -6.
```

## Proposicao 2 - Rep 469

Considere primeiro a soma completa:

```txt
S_469^full = sum_{x,y,z} chi(xyz(x-y)(x-z)(y-z)).
```

Fixe `x != 0` e escreva `y=xv`. A soma em `z` e

```txt
sum_z chi(z(z-x)(z-y)) = -chi(x) a_v,
```

onde

```txt
a_v = -sum_t chi(t(t-1)(t-v)).
```

O peso externo e

```txt
chi(xy(x-y)) = chi(x) chi(v(1-v)).
```

Portanto

```txt
S_469^full
= -(p-1) sum_{v != 0,1} chi(v(v-1))a_v
= 2u(p-1),
```

usando o lema R3 `sum chi(v(v-1))a_v=-2u`.

O dominio `D` remove as tres bordas `x=1`, `y=1`, `z=1`. Cada uma vale `2u`:

```txt
sum_{y,z} chi(yz(1-y)(1-z)(y-z)) = J(p) = 2u,
```

e as intersecoes duas-a-duas anulam porque algum fator de diferenca zera.

Assim

```txt
S_469^D = 2u(p-1) - 3(2u) = 2u(p-4).
```

## Proposicao 3 - Rep 490

A translacao global

```txt
(x,y,z) -> (x+1,y+1,z+1)
```

ou, equivalentemente, a troca de variaveis inversa `x -> x-1`, envia o dominio
restrito `D` nele mesmo e leva o rep `469` ao rep `490`:

```txt
xyz(x-y)(x-z)(y-z)
  -> (x-1)(y-1)(z-1)(x-y)(x-z)(y-z).
```

Logo

```txt
S_490^D = S_469^D = 2u(p-4).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py`
- Resultado: `resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. componentes `[-2,-2,-2]` para rep `448`;
2. soma completa de `469`: `2u(p-1)`;
3. bordas `x=1`, `y=1`, `z=1` de `469`: todas `2u`;
4. soma restrita de `469`: `2u(p-4)`;
5. soma restrita de `490`: `2u(p-4)`;
6. equivalencia termo a termo por translacao global `469 -> 490`.

## Red Team

**Risco de dominio:** a prova de `469` usa soma completa e depois remove
bordas. A auditoria mede as duas camadas separadamente.

**Risco de normalizacao:** o termo `u` usa a convencao `u=A^2-B^2`, equivalente
a `J(p)=2u`.

**Risco de sinal:** o escopo segue `p == 1 mod 4`; fora dele sinais das
diferencas podem mudar.

**Conclusao:** promover O01/O10/O13 a R3.

## Limitacoes

Restam 10 orbitas da classe `triangulo_de_diferencas_com_bordas` sem prova R3.

## Proximo Passo

Provar as quatro orbitas com formula `-12-6u`:

```txt
O05 rep 453
O08 rep 458
O11 rep 470
O12 rep 474
```

Elas provavelmente sao bordas das orbitas unitarias `469/490`, em analogia com
as orbitas `(5,3)` reps `479/495`.
