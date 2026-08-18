# Prova Beta das Somas Duplas do Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Prova beta apoiada por auditoria computacional.

## Nivel de Rigor

R2 beta.

## Resumo

Esta nota formaliza a reducao do nucleo residual comum `A` do par grande para
quatro somas duplas:

```txt
S0  = sum c d e,
Su  = sum a c d e,
Sv  = sum b c d e,
Suv = sum a b c d e,
```

onde:

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v),
```

e a soma ocorre sobre:

```txt
u,v notin {0,1}, u != v.
```

As identidades alvo sao:

```txt
S0=2,  Su=2,  Sv=2,  Suv=2u(p).
```

Consequentemente:

```txt
A(p)=-(2S0+2Su+2Sv+3Suv)=-6u(p)-12.
```

## Lema 1: Soma Quadratica Interna

Para `u notin {0,1}`:

```txt
sum_{v notin {0,1,u}} chi((1-v)(u-v)) = -1 - chi(u).
```

Justificativa: a soma completa

```txt
sum_v chi((1-v)(u-v))
```

vale `-1`, pois e produto de duas formas lineares distintas. O termo removido
`v=0` vale `chi(u)`, enquanto `v=1` e `v=u` sao zeros. Logo a soma restrita e
`-1-chi(u)`.

## Lema 2: `S0=2`

Usando o Lema 1:

```txt
S0 = sum_u chi(1-u)(-1-chi(u))
   = -sum_u chi(1-u) - sum_u chi(u(1-u)).
```

No dominio `u notin {0,1}`:

```txt
sum_u chi(1-u) = -1,
sum_u chi(u(1-u)) = -1.
```

Portanto:

```txt
S0 = 2.
```

## Lema 3: `Su=2`

Multiplicando o Lema 1 por `chi(u)chi(1-u)`:

```txt
Su = sum_u chi(u)chi(1-u)(-1-chi(u))
   = -sum_u chi(u(1-u)) - sum_u chi(1-u)
   = 2.
```

## Lema 4: `Sv=2`

Por simetria entre `u` e `v`, segue:

```txt
Sv=2.
```

## Lema 5: `Suv=2u(p)`

Temos:

```txt
Suv = sum_{u,v} chi(u(1-u)v(1-v)(u-v)).
```

Para `u notin {0,1}`, a soma interna em `v` pode ser estendida a todo
`F_p`, pois os pontos `v=0,1,u` anulam o produto:

```txt
sum_v chi(v(1-v)(u-v)).
```

Como `p == 1 mod 4`,

```txt
v(1-v)(u-v) = v(v-1)(v-u)
```

em caracteres quadraticos. Definindo:

```txt
a_u = -sum_v chi(v(v-1)(v-u)),
```

obtemos:

```txt
Suv = -sum_u chi(u(u-1)) a_u.
```

Este e exatamente o elo `Q(p)` ja validado no lab:

```txt
Q(p) = -sum_u chi(u(u-1)) a_u = 2u(p).
```

Logo:

```txt
Suv=2u(p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_somas_duplas_kernel_x.py`
- Resultado: `resultados/auditoria_somas_duplas_kernel_x.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- formulas internas do Lema 1;
- identificacao das fibras de `Suv` com os tracos `a_u`;
- `S0=Su=Sv=2`;
- `Suv=Q=2u`.

## Red Team

- Risco de artefato: baixo para os lemas 1-4, que sao somas quadraticas
  elementares.
- Risco remanescente: o Lema 5 depende do elo `Q=2u` ja estabelecido no lab.
  Esta nota nao reprova esse elo do zero.
- Conclusao: manter como R2 beta ate revisar a cadeia completa `Q=2u` dentro
  desta prova ou referenciar formalmente a prova R3 existente.

## Proximo Passo

Red-teamar a prova beta linha a linha, especialmente:

1. remocao dos pontos de borda;
2. sinal em `v(1-v)(u-v)=v(v-1)(v-u)`;
3. equivalencia exata entre `Suv` e o `Q(p)` usado na prova `J(p)=2u`.

