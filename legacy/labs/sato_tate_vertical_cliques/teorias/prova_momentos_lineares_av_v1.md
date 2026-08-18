# Prova dos Momentos Lineares de a_v e Fechamento das Identidades Auxiliares das Orbitas Corretivas

## Autor

Guilherme Farias Lima

## Status

Prova formal dos lemas auxiliares, com auditoria independente executada.
Promovido a R3 para os lemas isolados.

## Nivel de Rigor

R3 (lemas isolados); ver secao "O que ainda falta" para o escopo exato.

## Contexto

A nota `teorias/prova_beta_orbitas_corretivas_c3_gamma.md` reduziu as 5
orbitas corretivas de `c_3(Gamma)` a quatro identidades pendentes:

```txt
(i)   J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u
(ii)  sum_v peso(v) a_v = -2 - 2u        (orbitas 4/5)
(iii) somas em v,t das orbitas 1 e 2 = -2 - 2u
(iv)  bordas = -2
```

A identidade (i) foi promovida a R3 em `teorias/prova_composicao_j_2u_v1.md`.
Esta nota fecha (ii), (iii) e (iv), reduzindo tudo a quatro lemas elementares
mais uma involucao afim nova que identifica a orbita 2 com a orbita 1.

## Definicoes

`p == 1 mod 4`, `chi` quadratico com `chi(0)=0`, `chi(-1)=1`.
`p = a^2+b^2`, `a` impar, `b` par, `u = a^2-b^2`.

Traco de Legendre, definido pela formula para todo `v`:

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Valores de borda da formula: `a_0 = a_1 = 1` (calculados no Lema B).

## Lema 0 - Soma quadratica completa

Para `A != 0` e `D = B^2 - 4AC`:

```txt
sum_x chi(Ax^2+Bx+C) = -chi(A)      se D != 0,
                     = (p-1)chi(A)  se D = 0.
```

**Prova.** Completando o quadrado, `Ax^2+Bx+C = A((x+B/2A)^2 - D/4A^2)`.
Se `D=0`, a soma e `chi(A) sum_s chi(s^2) = (p-1)chi(A)`. Se `D != 0`,
escreva `c = D/4A^2 != 0`; a soma e `chi(A) sum_s chi(s^2-c)`. O numero de
solucoes de `s^2 - c = w` e `1 + chi(... )`; diretamente:
`sum_s chi(s^2-c) = sum_w chi(w) #{s : s^2 = w + c} = sum_w chi(w)(1+chi(w+c))
= 0 + sum_w chi(w)chi(w+c)`. Substituindo `w = c z`:
`sum_z chi(z)chi(z+1) = sum_{z != 0} chi(1+1/z) = sum_{m != 1} chi(m) = -1`.
Logo a soma e `-chi(A)`. QED.

Casos usados adiante:

```txt
sum_z chi((z-x)(z-y)) = -1                     (x != y)     [orbita 3]
J(chi,chi) = sum_v chi(v)chi(1-v) = -chi(-1) = -1
```

(Para `J(chi,chi)`: `v(1-v) = -(v^2-v)`, quadratica com discriminante 1,
coeficiente lider `-1`, logo a soma e `-chi(-1) = -1`.)

## Lema B - Momento linear puro

```txt
sum_{v != 0,1} a_v = -2.
```

**Prova.** Sobre todos os `v`:
`sum_v a_v = - sum_t chi(t(t-1)) sum_v chi(t-v) = 0`, pois a soma interna
sobre `v` percorre todos os residuos. Os valores de borda:
`a_0 = - sum_t chi(t^2(t-1)) = - sum_{t != 0} chi(t-1) = -(0 - chi(-1)) = 1`;
`a_1 = - sum_t chi(t(t-1)^2) = - sum_{t != 1} chi(t) = -(0 - chi(1)) = 1`.
Logo `sum_{v != 0,1} a_v = 0 - a_0 - a_1 = -2`. QED.

## Lema C - Momento linear torcido por chi(v)

```txt
sum_{v != 0,1} chi(v) a_v = -2,
sum_{v != 0,1} chi(1-v) a_v = -2.
```

**Prova.** Sobre todos os `v`:
`sum_v chi(v) a_v = - sum_t chi(t(t-1)) sum_v chi(v)chi(t-v)`.
Os termos `t=0,1` anulam pelo fator `chi(t(t-1))`. Para `t != 0`, a
substituicao `v = ts` da `sum_v chi(v)chi(t-v) = chi(t)^2 J(chi,chi) = -1`.
Logo `sum_v chi(v)a_v = sum_{t != 0,1} chi(t(t-1)) = J(chi,chi) = -1`
(usando `chi(t(t-1)) = chi(t)chi(t-1)` e `chi(-1)=1`).
O termo `v=0` anula por `chi(0)=0`; o termo `v=1` vale `chi(1)a_1 = 1`.
Logo `sum_{v != 0,1} chi(v)a_v = -1 - 1 = -2`.

Para a segunda soma, a simetria `v -> 1-v` da familia de Legendre:
`a_{1-v} = - sum_t chi(t(t-1)(t-1+v))`; substituindo `t -> 1-t`,
`= - sum_t chi((1-t)(-t)(v-t)) = - chi(-1)^2 sum_t chi(t(t-1)... )`;
explicitamente `(1-t)(-t)(v-t) = (t-1)t(v-t)`, e
`chi((t-1)t(v-t)) = chi(-1)chi(t(t-1)(t-v)) = chi(t(t-1)(t-v))`.
Logo `a_{1-v} = a_v`, e a segunda soma segue da primeira trocando o indice.
QED.

## Lema D - Momento linear torcido por chi(v(v-1)) (corolario de J=2u)

```txt
sum_{v != 0,1} chi(v(v-1)) a_v = -2u.
```

**Prova.** Os termos `v=0,1` anulam pelo peso. Expandindo `a_v`:

```txt
sum_v chi(v(v-1)) a_v = - sum_{v,t} chi(v(v-1)) chi(t(t-1)(t-v))
                      = - sum_{t,v} chi(t(t-1)v(v-1)(t-v))
                      = - J_ordered = -2u,
```

pela identidade `J_ordered = 2u` promovida a R3 em
`teorias/prova_composicao_j_2u_v1.md`. QED.

## Proposicao E - Involucao afim: orbita 2 = orbita 1

A involucao `(x,y,z) -> (1-x, 1-y, 1-z)` e uma bijecao do dominio restrito
(todos os 9 fatores `x, x-1, y, y-1, z, z-1, x-y, x-z, y-z` nao nulos) nele
mesmo, pois permuta os fatores a menos de sinais:

```txt
x <-> x-1 (a menos de sinal), y <-> y-1, z <-> z-1,
x-y -> y-x, x-z -> z-x, y-z -> z-y.
```

Sob essa involucao, o monomio da orbita 2 vai no da orbita 1:

```txt
chi(x(x-1)y(y-1)(z-1)(x-y)(x-z))  |->  chi(x(x-1)y(y-1)z(x-y)(x-z)),
```

com fator total `chi(-1)^3 = 1`. Portanto os representantes tem somas
iguais termo a termo, e `orbita_2 = orbita_1` exatamente - nao apenas em
valor, mas por bijecao explicita. A "soma cubica em v,t" da orbita 2 deixa
de ser uma identidade independente.

(Analogamente, ja registrado: a orbita 5 e a transladada da orbita 4 por
`(x,y,z) -> (x-1,y-1,z-1)`.)

## Corolario F - Fechamento das identidades (ii), (iii), (iv)

**Orbita 4** (apos `y=xv`, validado em
`validacoes/validacao_reparam_orbita_corretiva_4.py`): com
`c = chi(v(1-v)) = chi(v(v-1))`,

```txt
parte linear = sum_{v != 0,1} c(1+c) a_v
             = sum chi(v(v-1))a_v + sum a_v        [c^2=1]
             = -2u - 2                              [Lemas D e B]

borda = sum_{v != 0,1} c(1+chi(v-1))
      = J(chi,chi) + sum chi(v)                     [c*chi(v-1)=chi(v)]
      = -1 - 1 = -2                                 [Lema 0]
```

Total do representante: `-4-2u`; orbita (3 termos): `-12-6u`.

**Orbita 1** (apos `y=xv, z=xt`, validado em
`validacoes/validacao_reparam_orbita_corretiva_1.py`): a soma interna em `t`
do peso `chi(t(1-t))` sobre `t != 0,1,v` vale `J(chi,chi) - c = -1-c`, e a
parte linear colapsa, com `w=1/v` (usando `chi(1-1/w) = chi(w-1)chi(w)` e
`chi(v^2(1-v)) = chi(1-v)`):

```txt
parte linear = sum_{w != 0,1} chi(w(w-1))(1+chi(w-1)) a_w
             = sum chi(w(w-1))a_w + sum chi(w)a_w   [chi((w-1)^2)=1]
             = -2u - 2                               [Lemas D e C]

borda = - sum_{v != 0,1} chi(v(1-v)) sum_{t != 0,1,v} chi(v-t)
      = sum chi(v(1-v))(chi(v)+chi(v-1))            [soma completa = 0]
      = sum chi(1-v) + sum chi(v) = -1-1 = -2
```

Total do representante: `-4-2u`; orbita (6 termos): `-24-12u`.

**Orbita 2** `= orbita 1 = -24-12u` pela Proposicao E.

**Orbita 3**: ja reduzida por `sum_z chi((z-x)(z-y)) = -1` (Lema 0) e
`J = 2u` (R3), dando `-12-6u`.

**Orbita 5** `= orbita 4 = -12-6u` por translacao.

Soma das 5 orbitas: `2(-24-12u) + 3(-12-6u) = -84-42u`, exatamente o alvo
`soma_21_corretivos = -84 - 42u`.

## O que ainda falta para R3 completo de S_T5 = 15T5 - 42u - 84

1. As reparametrizacoes das orbitas (mudancas `y=xv`, `z=xt`, contabilidade
   das bordas `chi(f)^2`) estao validadas contra soma direta tripla em primos
   pequenos, mas a contabilidade formal completa de cada borda ainda esta em
   nivel de nota beta. Os VALORES de cada peca agora estao provados.
2. O bloco `15T5` dos 15 monomios ainda nao tem prova simbolica; e o proximo
   alvo estrutural.

## Auditoria Independente

Arquivo: `validacoes/auditoria_momentos_lineares_av.py`
Resultado: `resultados/auditoria_momentos_lineares_av.txt`

## Red Team

- O Lema D herda o rigor de `J=2u`; se a convencao de `a_v` mudar (sinal ou
  bordas `v=0,1`), os valores `a_0=a_1=1` e os totais `-2` mudam junto - a
  auditoria fixa a convencao exata.
- A involucao da Proposicao E depende de `chi(-1)=1`; fora de `p == 1 mod 4`
  o fator seria `chi(-1)^3 = -1` e as orbitas 1 e 2 difeririam por sinal.
- Precedencia: os Lemas 0, B, C sao classicos (somas quadraticas e momentos
  da familia de Legendre aparecem em qualquer tratamento padrao; ver
  Ireland-Rosen e a literatura de hipergeometria finita ja fichada). O Lema D
  e o empacotamento do `J=2u` conhecido (Katre-Rajwade 1987 via
  Dawsey-McCarthy Lemma 3.5). Nenhuma novidade e reivindicada nos lemas; a
  novidade candidata segue sendo a decomposicao monomial de `c_3(Gamma)`.

## Referencias Internas

- `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`
- `teorias/prova_composicao_j_2u_v1.md`
- `validacoes/validacao_reparam_orbita_corretiva_1.py` a `_5.py`
- `validacoes/auditoria_momentos_lineares_av.py`
- `resultados/auditoria_momentos_lineares_av.txt`
