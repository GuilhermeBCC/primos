# Prova Candidata de `R5=(p-4)R4` via Parametro Legendre

## Autor

Guilherme Farias Lima

## Status

Prova candidata. Pendente red team linha a linha.

## Nivel de Rigor

R2 beta.

## Resumo

Esta nota encadeia a reducao do par residual pequeno ate a identidade:

```txt
R5(p)=(p-4)R4(p).
```

A prova candidata passa por uma parametrizacao por razao cruzada `lambda`, uma
troca de ordem das somas `u,w`, e uma reducao a tracos Legendre. O ponto
critico e o tratamento correto dos termos especiais: o caso cubico nao zera,
mas cancela exatamente a correcao dos pontos excluidos `A(u)=0`.

## Definicoes

Assuma `p == 1 mod 4`, e seja `chi` o caractere quadratico de `F_p`.

Defina:

```txt
R4 =
sum_{u,v distintos de 0,1}
  chi(u*v*(u-1)*(v-1)*(u-v)).
```

```txt
R5 =
sum_{u,v,w distintos de 0,1}
  chi(u*v*w*(u-1)*(v-1)*(w-1)*(u-v)*(u-w)*(v-w)).
```

Para `lambda != 0,1`, use:

```txt
A(u)=lambda+(1-lambda)u
v_lambda(u)=u/A(u)
t=lambda/(lambda-1).
```

O ponto `u=t` e excluido porque `A(t)=0`.

## Lema 1 - Parametrizacao por `lambda`

Para pares ordenados `(u,v)` distintos e fora de `{0,1}`, a razao cruzada:

```txt
lambda = u(1-v)/(v(1-u))
```

resolve para:

```txt
v = u/(lambda+(1-lambda)u).
```

Logo a soma sobre pares `(u,v)` pode ser decomposta em somas com `lambda`
fixo.

## Lema 2 - Peso de `R4`

Com `v=v_lambda(u)`, temos:

```txt
v-1 = lambda(u-1)/A(u)
u-v = u(1-lambda)(u-1)/A(u).
```

Portanto:

```txt
u*v*(u-1)*(v-1)*(u-v)
= lambda(1-lambda)u^3(u-1)^3/A(u)^3.
```

Como `chi(x^3)=chi(x)`, segue:

```txt
K_lambda(u)
=chi(lambda(1-lambda)u(u-1)/A(u)).
```

Como `A(u)=(1-lambda)(u-t)`, tambem:

```txt
K_lambda(u)=chi(lambda*u(u-1)/(u-t)).
```

Para `u != t`, `chi((u-t)^-1)=chi(u-t)`, entao:

```txt
K_lambda(u)=chi(lambda*u(u-1)(u-t)).
```

Somando e incluindo `u=t`, que contribui zero ao polinomio cubico:

```txt
S0(lambda)=sum_u K_lambda(u)
=chi(lambda)L_p(t),
```

onde:

```txt
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

## Lema 3 - Troca de Ordem e Kernel Quartico

Para:

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)),
```

a identidade com `lambda` fixo e:

```txt
sum_u K_lambda(u)(Q(u,v_lambda(u))-(p-4))=0.
```

Trocando a ordem das somas, aparece:

```txt
K_lambda(u)chi(w(w-1)(w-u)(w-v_lambda(u))).
```

Como:

```txt
w-v_lambda(u)=(wA(u)-u)/A(u),
```

o denominador total entra como quadrado em `chi`. Logo o kernel fica:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

Portanto basta provar:

```txt
S1_quartic(lambda)=(p-4)S0(lambda).
```

## Lema 4 - Reducao Legendre da Quartica Completa

Escreva:

```txt
wA(u)-u = beta*u+delta
beta=w(1-lambda)-1
delta=w*lambda.
```

Se `beta != 0`, a quarta raiz e:

```txt
r=-delta/beta=-w*lambda/(w(1-lambda)-1).
```

A quartica completa e:

```txt
Q4(lambda,w)=sum_u chi(beta*u(u-1)(w-u)(u-r)).
```

Use a transformacao de Mobius:

```txt
y=u(1-w)/(u-w).
```

Ela envia:

```txt
0 -> 0
1 -> 1
w -> infinity
r -> t=lambda/(lambda-1).
```

A transformacao omite o ponto finito:

```txt
y0=1-w.
```

O fator escalar correto e:

```txt
chi(beta*(w-r)).
```

Como:

```txt
beta*(w-r)=w(1-lambda)(w-1),
```

ao multiplicar pelo fator externo `chi(lambda(1-lambda)w(w-1))`, obtemos:

```txt
chi(lambda).
```

Assim, para `w notin {0,1,1/(1-lambda)}`, a parte principal contribui:

```txt
chi(lambda)(L_p(t)-chi((1-w)(-w)(1-w-t))).
```

## Lema 5 - Soma dos Pontos Omitidos

Na soma dos pontos omitidos, ponha:

```txt
y=1-w.
```

Quando:

```txt
w notin {0,1,1/(1-lambda)},
```

temos:

```txt
y notin {1,0,t}.
```

Mas os pontos `y=0,1,t` contribuem zero para:

```txt
chi(y(y-1)(y-t)).
```

Logo:

```txt
sum_w chi((1-w)(-w)(1-w-t)) = L_p(t).
```

Portanto a parte principal nao degenerada soma:

```txt
chi(lambda)((p-3)L_p(t)-L_p(t))
=(p-4)chi(lambda)L_p(t)
=(p-4)S0(lambda).
```

## Lema 6 - Cancelamento Cubico/Excluidos

Ainda falta justificar que excluir `u=t` nos valores nao degenerados de `w`
nao altera a soma final. A correcao desses pontos excluidos e:

```txt
C_excl(lambda)
=
sum_{w notin {0,1,1/(1-lambda)}}
  chi(lambda(1-lambda)w(w-1))chi(w(1-lambda)+lambda).
```

Como:

```txt
w(1-lambda)+lambda=(1-lambda)(w-t),
```

temos:

```txt
C_excl(lambda)
=chi(lambda) sum_{w notin {0,1,w_c}} chi(w(w-1)(w-t)),
```

onde:

```txt
w_c=1/(1-lambda)=1-t.
```

Os termos `w=0,1,t` sao zero, entao:

```txt
C_excl(lambda)
=chi(lambda)(L_p(t)-chi(w_c(w_c-1)(w_c-t))).
```

No caso cubico `w=w_c`, vale `beta=0`. O kernel fica:

```txt
C_cub(lambda)
=chi(lambda) sum_{u != t} chi(u(u-1)(w_c-u)).
```

Como `p == 1 mod 4`, `chi(-1)=1`, entao:

```txt
chi(w_c-u)=chi(u-w_c).
```

Logo:

```txt
C_cub(lambda)
=chi(lambda)(L_p(w_c)-chi(t(t-1)(t-w_c))).
```

Mas `w_c=1-t`. Pela substituicao `y -> 1-y`,

```txt
L_p(1-t)=L_p(t)
```

pois `chi(-1)=1`. Alem disso:

```txt
w_c(w_c-1)(w_c-t)
=-t(t-1)(t-w_c),
```

e novamente `chi(-1)=1`. Portanto:

```txt
C_excl(lambda)=C_cub(lambda).
```

Assim, a correcao por excluir `u=t` nos casos nao degenerados e cancelada
exatamente pelo caso cubico.

## Conclusao

Pelos lemas acima:

```txt
S1_quartic(lambda)=(p-4)S0(lambda)
```

para cada `lambda != 0,1`. Somando sobre `lambda`, obtemos:

```txt
R5=(p-4)R4.
```

Pela reducao anterior:

```txt
(p-4)S4_all = 5S5_all.
```

Consequentemente, o par residual pequeno:

```txt
00b7+03ff
```

cancela.

## Validacao Computacional

- `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`
- `validacoes/reducao_soma_dupla_lambda_quartica.py`
- `validacoes/analise_kernel_quartico_legendre.py`
- `validacoes/parametro_legendre_kernel_quartico.py`
- `validacoes/soma_w_legendre_lambda.py`

Resultados associados:

- `resultados/parametrizacao_classe_razao_cruzada_r5_r4.txt`
- `resultados/reducao_soma_dupla_lambda_quartica.txt`
- `resultados/analise_kernel_quartico_legendre.txt`
- `resultados/parametro_legendre_kernel_quartico.txt`
- `resultados/soma_w_legendre_lambda.txt`

Status experimental: `PASSOU` ate `p=149` no fechamento da soma em `w`.

## Red Team

- Pendente red team linha a linha.
- A prova depende criticamente de `p == 1 mod 4`; se `chi(-1)=-1`, os sinais
  nos lemas 5 e 6 mudam.
- A prova usa extensoes por pontos que contribuem zero; cada extensao deve ser
  auditada para evitar incluir pontos onde denominadores anulam antes da
  limpeza por quadrados.
- A conclusao sobre o par residual pequeno depende das normalizacoes anteriores
  `S4/S5 -> R4/R5`.

## Proximo Passo

Executar red team formal da prova:

1. conferir bijetividade da parametrizacao por `lambda`;
2. conferir todos os pontos excluidos;
3. conferir fatores de Mobius;
4. conferir sinais que usam `p == 1 mod 4`;
5. conferir o encadeamento `R5/R4 -> S5/S4 -> par residual pequeno`.

