# Prova de `R5=(p-4)R4` via Parametro Legendre

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada e auditada no lab.

## Nivel de Rigor

R3.

## Resumo

Para `p == 1 mod 4`, esta nota demonstra:

```txt
R5(p)=(p-4)R4(p).
```

Com a normalizacao afim ja auditada, isso implica:

```txt
(p-4)S4_all(p)=5S5_all(p),
```

e fecha o cancelamento do par residual pequeno:

```txt
00b7+03ff=0.
```

A prova usa uma coordenada de razao cruzada `lambda`, reduz a soma a uma
familia de tracos Legendre, e trata explicitamente pontos omitidos e o caso
cubico degenerado.

## 1. Definicoes

Seja `chi` o caractere quadratico de `F_p`, com `p == 1 mod 4`, logo
`chi(-1)=1`.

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

Para `lambda != 0,1`, ponha:

```txt
A(u)=lambda+(1-lambda)u
t=lambda/(lambda-1).
```

Entao `A(t)=0`.

## 2. Parametrizacao por Razao Cruzada

Para pares ordenados validos `(u,v)`, defina:

```txt
lambda = u(1-v)/(v(1-u)).
```

Como `u,v notin {0,1}` e `u != v`, temos `lambda notin {0,1}`. Resolvendo
para `v`:

```txt
v = v_lambda(u)=u/A(u).
```

Assim, a soma sobre pares ordenados `(u,v)` equivale a somar sobre:

```txt
lambda != 0,1
u notin {0,1,t}.
```

## 3. Peso `K_lambda`

Com `v=v_lambda(u)`, temos:

```txt
v-1 = lambda(u-1)/A(u)
u-v = u(1-lambda)(u-1)/A(u).
```

Logo:

```txt
u*v*(u-1)*(v-1)*(u-v)
= lambda(1-lambda)u^3(u-1)^3/A(u)^3.
```

Portanto:

```txt
K_lambda(u)
=chi(lambda(1-lambda)u(u-1)/A(u)).
```

Como `A(u)=(1-lambda)(u-t)`, para `u != t`:

```txt
K_lambda(u)=chi(lambda*u(u-1)/(u-t))
           =chi(lambda*u(u-1)(u-t)).
```

Incluindo `u=t`, que contribui zero na soma cubica:

```txt
S0(lambda)=sum_u K_lambda(u)
=chi(lambda)L_p(t),
```

onde:

```txt
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

## 4. Troca da Soma em `w`

Defina:

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)).
```

O alvo com `lambda` fixo e:

```txt
sum_u K_lambda(u)(Q(u,v_lambda(u))-(p-4))=0.
```

Trocando a ordem das somas:

```txt
K_lambda(u)chi(w(w-1)(w-u)(w-v_lambda(u))).
```

Como:

```txt
w-v_lambda(u)=(wA(u)-u)/A(u),
```

o denominador total entra ao quadrado dentro de `chi`. O kernel fica:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

Portanto basta demonstrar:

```txt
S1_quartic(lambda)=(p-4)S0(lambda).
```

## 5. Reducao da Quartica a Legendre

Escreva:

```txt
wA(u)-u = beta*u+delta
beta=w(1-lambda)-1
delta=w*lambda.
```

Se `beta != 0`, isto e, se:

```txt
w != w_c = 1/(1-lambda),
```

a quarta raiz e:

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

Ela envia `0,1,w,r` para `0,1,infinity,t`, com:

```txt
t=r(1-w)/(r-w)=lambda/(lambda-1).
```

A transformacao omite o ponto `y0=1-w`. O fator escalar remanescente e:

```txt
chi(beta*(w-r)).
```

Como:

```txt
beta*(w-r)=w(1-lambda)(w-1),
```

ao multiplicar pelo fator externo `chi(lambda(1-lambda)w(w-1))`, sobra:

```txt
chi(lambda).
```

Logo, para `w notin {0,1,w_c}`, a contribuicao nao degenerada e:

```txt
chi(lambda)(L_p(t)-chi((1-w)(-w)(1-w-t))).
```

## 6. Soma dos Pontos Omitidos

Com `y=1-w`, quando `w notin {0,1,w_c}`, temos:

```txt
y notin {1,0,t}.
```

Os pontos `y=0,1,t` contribuem zero a `chi(y(y-1)(y-t))`. Portanto:

```txt
sum_{w notin {0,1,w_c}} chi((1-w)(-w)(1-w-t)) = L_p(t).
```

Assim a parte principal nao degenerada soma:

```txt
chi(lambda)((p-3)L_p(t)-L_p(t))
=(p-4)chi(lambda)L_p(t)
=(p-4)S0(lambda).
```

## 7. Caso Cubico e Pontos Excluidos

Resta comparar a correcao dos pontos `u=t` excluidos na etapa nao degenerada
com o caso cubico `w=w_c`.

A correcao dos excluidos e:

```txt
C_excl(lambda)
=
sum_{w notin {0,1,w_c}}
  chi(lambda(1-lambda)w(w-1))chi(w(1-lambda)+lambda).
```

Como:

```txt
w(1-lambda)+lambda=(1-lambda)(w-t),
```

temos:

```txt
C_excl(lambda)
=chi(lambda) sum_{w notin {0,1,w_c}} chi(w(w-1)(w-t)).
```

Incluindo os pontos `w=0,1,t`, que contribuem zero:

```txt
C_excl(lambda)
=chi(lambda)(L_p(t)-chi(w_c(w_c-1)(w_c-t))).
```

No caso cubico `w=w_c`, o kernel e:

```txt
C_cub(lambda)
=chi(lambda) sum_{u != t} chi(u(u-1)(w_c-u)).
```

Como `chi(-1)=1`:

```txt
chi(w_c-u)=chi(u-w_c).
```

Logo:

```txt
C_cub(lambda)
=chi(lambda)(L_p(w_c)-chi(t(t-1)(t-w_c))).
```

Mas `w_c=1-t`. Pela substituicao `y -> 1-y`:

```txt
L_p(w_c)=L_p(1-t)=L_p(t),
```

pois `chi(-1)=1`. Alem disso:

```txt
w_c(w_c-1)(w_c-t)=-t(t-1)(t-w_c),
```

e `chi(-1)=1`. Portanto:

```txt
C_excl(lambda)=C_cub(lambda).
```

O caso cubico cancela exatamente a correcao dos pontos excluidos.

## 8. Conclusao

Para cada `lambda != 0,1`:

```txt
S1_quartic(lambda)=(p-4)S0(lambda).
```

Somando sobre `lambda`, segue:

```txt
R5=(p-4)R4.
```

Pela normalizacao afim:

```txt
24S4_all=p(p-1)R4
120S5_all=p(p-1)R5.
```

Logo:

```txt
R5=(p-4)R4
```

equivale a:

```txt
(p-4)S4_all=5S5_all.
```

Como o par residual pequeno e:

```txt
pair_sum=(1/256)(5S5_all-(p-4)S4_all),
```

obtemos:

```txt
pair_sum=0.
```

## Validacao e Red Team

Validacoes principais:

- `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`
- `validacoes/reducao_soma_dupla_lambda_quartica.py`
- `validacoes/analise_kernel_quartico_legendre.py`
- `validacoes/parametro_legendre_kernel_quartico.py`
- `validacoes/soma_w_legendre_lambda.py`
- `validacoes/red_team_prova_r5_r4_legendre.py`

Red team:

- `red_team/prova_r5_r4_legendre_red_team.md`
- Resultado: `PASSOU_COMO_RED_TEAM`

## Limites

Esta prova usa essencialmente `p == 1 mod 4`. Para `p == 3 mod 4`, sinais nos
passos que usam `chi(-1)=1` mudam.

## Auditoria Final

- Arquivo: `validacoes/auditoria_fechamento_r5_r4_par_residual.py`
- Resultado: `resultados/auditoria_fechamento_r5_r4_par_residual.txt`
- Status: `PASSOU`
- Escopo computacional: primos `p == 1 mod 4`, `13 <= p <= 53`

A auditoria verificou em um unico fluxo:

```txt
R5=(p-4)R4
24S4_all=p(p-1)R4
120S5_all=p(p-1)R5
(p-4)S4_all=5S5_all
pair_sum=0
```

## Proximo Passo

Usar esta prova como base para atacar o par residual grande `00bb+00ff`.
