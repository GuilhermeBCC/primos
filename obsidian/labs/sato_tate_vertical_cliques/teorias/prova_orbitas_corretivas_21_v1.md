# Prova das 21 orbitas corretivas sem T5

## Autor

Guilherme Farias Lima

## Status

Prova formal da contabilidade das 21 orbitas corretivas sem `T5` na expansao
de `c_3(Gamma)`, com auditoria computacional independente.

## Nivel de Rigor

R3.

## Resumo

Na expansao dos 512 monomios de `c_3(Gamma)`, as tres assinaturas que carregam
`T5` contem 36 monomios:

```txt
15 monomios T5      = 15T5
21 monomios corretivos = -84 - 42u
```

O bloco `15T5` foi fechado em `prova_monomios_t5_g1_g2_v1.md` e
`prova_monomios_t5_g3_v1.md`. Esta nota fecha a segunda parte:

```txt
soma_21_corretivos = -84 - 42u.
```

## Hipotese

Se `p == 1 mod 4`, os 21 monomios corretivos se agrupam em 5 orbitas sob
`S_3`, e cada representante preserva exatamente as restricoes dos fatores nao
selecionados via `chi(f)^2`. Com essa contabilidade, as 5 orbitas valem:

```txt
O1 = -24 - 12u
O2 = -24 - 12u
O3 = -12 - 6u
O4 = -12 - 6u
O5 = -12 - 6u.
```

## Definicoes

Trabalhamos no dominio restrito `D` dos triplos ordenados `(x,y,z)` tais que

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z != 0.
```

Este dominio e parte da expressao: fatores nao selecionados como `chi(f)` ainda
aparecem como `chi(f)^2`, isto e, como restricoes `f != 0`.

Usamos:

```txt
chi(0)=0, chi(-1)=1, p == 1 mod 4,
a_v = - sum_t chi(t(t-1)(t-v)),
p = a^2+b^2, a impar, b par, u = a^2-b^2.
```

Lemas R3 ja provados em `prova_momentos_lineares_av_v1.md`:

```txt
L0: sum_z chi((z-x)(z-y)) = -1, se x != y.
LB: sum_{v != 0,1} a_v = -2.
LC: sum_{v != 0,1} chi(v)a_v = -2.
LD: sum_{v != 0,1} chi(v(v-1))a_v = -2u.
J:  sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

## Estrutura das orbitas

Os 21 monomios corretivos sao exatamente as 5 orbitas:

```txt
O1, tamanho 6, rep x*x-1*y*y-1*z*x-y*x-z
O2, tamanho 6, rep x*x-1*y*y-1*z-1*x-y*x-z
O3, tamanho 3, rep x*x-1*y*y-1*x-y*x-z*y-z
O4, tamanho 3, rep x*x-1*y*z*x-y*x-z*y-z
O5, tamanho 3, rep x*x-1*y-1*z-1*x-y*x-z*y-z
```

A auditoria `validacoes/auditoria_contabilidade_21_corretivos.py` verifica que
essas orbitas sao fechadas sob `S_3`, disjuntas, cobrem os 21 masks esperados e
que suas somas diretas coincidem com as formulas acima.

## Orbita O3

Representante:

```txt
S3 = sum_D chi(x(x-1)y(y-1)(x-y)(x-z)(y-z)).
```

Para `x,y` admissiveis, a soma completa em `z` e

```txt
sum_z chi((z-x)(z-y)) = -1.
```

Mas o dominio restrito remove `z=0` e `z=1`. Como `x,y` ja sao distintos de
`0,1`:

```txt
sum_{z != 0,1} chi((z-x)(z-y))
= -1 - chi(xy) - chi((x-1)(y-1)).
```

Logo:

```txt
S3
= - sum_{x,y} chi(x(x-1)y(y-1)(x-y))
   - sum_{x,y} chi((x-1)(y-1)(x-y))
   - sum_{x,y} chi(xy(x-y)).
```

O primeiro termo e `-J = -2u`. Para a primeira borda:

```txt
- sum chi(x(x-1)y(y-1)(x-y))chi(xy)
= - sum chi((x-1)(y-1)(x-y)).
```

Com `x != 0,1` fixo, a soma completa em `y` de
`chi((y-1)(x-y))` e `-1`. A soma restrita tambem remove `y=0`; os termos
`y=1,x` ja anulam. Portanto:

```txt
- sum_{x != 0,1} chi(x-1)(-1 - chi(x))
= sum chi(x-1) + sum chi(x(x-1))
= -1 - 1 = -2.
```

A segunda borda e a transladada simultanea `X=x-1`, `Y=y-1` da primeira:

```txt
- sum chi(x(x-1)y(y-1)(x-y))chi((x-1)(y-1))
= - sum chi(xy(x-y)),
```

e tambem contribui `-2`. Assim:

```txt
S3 = -4 - 2u.
```

Como a orbita tem 3 representantes por permutacao:

```txt
O3 = 3S3 = -12 - 6u.
```

## Orbita O4

Representante:

```txt
S4 = sum_D chi(x(x-1)y z (x-y)(x-z)(y-z)).
```

Use `y=xv`. As restricoes do dominio viram:

```txt
x != 0,1; v != 0,1; xv != 1; z != 0,1,x,xv.
```

A soma completa em `z` e:

```txt
sum_z chi(z(z-x)(z-xv)) = -chi(x)a_v.
```

Depois de remover a borda `z=1` e somar em `x`, a contabilidade preservada por
`chi(f)^2` da:

```txt
parte linear = sum_{v != 0,1} c(1+c)a_v,
borda        = sum_{v != 0,1} c(1+chi(v-1)),
c = chi(v(1-v)).
```

Pelos lemas `LB`, `LD` e `L0`:

```txt
parte linear = sum chi(v(v-1))a_v + sum a_v = -2u - 2,
borda        = J(chi,chi) + sum chi(v) = -1 - 1 = -2.
```

Logo:

```txt
S4 = -4 - 2u,  O4 = 3S4 = -12 - 6u.
```

## Orbita O5

O representante de O5 e a translacao simultanea de O4:

```txt
(X,Y,Z) = (x-1,y-1,z-1).
```

Ela preserva o dominio restrito e leva o representante de O5 para a mesma
forma de O4, com a borda `Z=-1` no lugar de `z=1`. A mesma soma em `v` resulta:

```txt
S5 = -4 - 2u,  O5 = -12 - 6u.
```

## Orbita O1

Representante:

```txt
S1 = sum_D chi(x(x-1)y(y-1)z(x-y)(x-z)).
```

Use `y=xv`, `z=xt`. As restricoes do dominio sao:

```txt
v,t notin {0,1}, v != t, x != 0,1, 1/v, 1/t.
```

A soma completa em `x` e:

```txt
sum_x chi(x(x-1)(xv-1)) = -chi(v)a_{1/v}.
```

A restricao `z-1 != 0` remove a borda `x=1/t`. A contabilidade resultante,
apos `w=1/v`, e:

```txt
parte linear = sum_{w != 0,1} chi(w(w-1))(1+chi(w-1))a_w,
borda        = sum chi(v(1-v))(chi(v)+chi(v-1)).
```

Pelos lemas `LD` e `LC`:

```txt
parte linear = -2u - 2,
borda        = -2.
```

Assim:

```txt
S1 = -4 - 2u,  O1 = 6S1 = -24 - 12u.
```

## Orbita O2

A involucao afim

```txt
(x,y,z) -> (1-x,1-y,1-z)
```

preserva o dominio restrito e troca o representante de O2 pelo de O1. Os sinais
dos fatores de diferenca contribuem `chi(-1)^3 = 1`, pois `p == 1 mod 4`.
Portanto:

```txt
O2 = O1 = -24 - 12u.
```

## Soma dos 21 corretivos

Somando:

```txt
O1 + O2 + O3 + O4 + O5
= 2(-24-12u) + 3(-12-6u)
= -84 - 42u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_contabilidade_21_corretivos.py`
- Resultado: `resultados/auditoria_contabilidade_21_corretivos.txt`
- Status: `PASSOU`
- Escopo: 11 primos `p == 1 mod 4`, `13..101`; checa orbitas, somas diretas
  dos 21 masks, decomposicoes dos representantes e total agregado.

## Red Team

- **Contraexemplo simples:** se fatores `chi(f)^2` forem descartados como `1`
  sem manter as restricoes, O3 muda de valor. A prova preserva explicitamente
  `z=0,1` e as bordas correspondentes.
- **Risco de artefato:** a auditoria compara os valores fechados com somas
  diretas por masks, nao apenas com formulas colapsadas.
- **Dependencia de escopo:** usa `chi(-1)=1`; fora de `p == 1 mod 4`, a
  involucao que identifica O2 e O1 pode mudar sinal.
- **Conclusao:** promover a contabilidade dos 21 corretivos a R3 no escopo
  `p == 1 mod 4`.

## Limitacoes

Esta nota fecha apenas as 36 assinaturas que contem o bloco `T5` mais seus
corretivos. O complemento dos 512 monomios ainda precisa ser tratado para uma
prova completa de `c_3(Gamma)` a partir da expansao integral.

## Referencias Internas

- `teorias/prova_momentos_lineares_av_v1.md`
- `teorias/prova_monomios_t5_g1_g2_v1.md`
- `teorias/prova_monomios_t5_g3_v1.md`
- `validacoes/analise_orbitas_21_corretivos.py`
- `resultados/analise_orbitas_21_corretivos.txt`
