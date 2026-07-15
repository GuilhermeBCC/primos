# Prova Beta da Avaliacao Total Selberg para J

> Atualizacao de 2026-06-30: o elo entre a soma de Selberg total e a soma em
> coordenadas `(A,B)` foi promovido isoladamente a R3 em
> `teorias/prova_selberg_total_para_AB_v1.md`. A cadeia posterior tambem possui
> provas R3 separadas. A passagem split/irredutivel para `J_ordered` continua
> pendente de auditoria antes da promocao da identidade global.

## Autor

Guilherme Farias Lima

## Status

Reducao beta. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

Esta nota reduz a avaliacao total Selberg

```txt
Se_full = sum_{c monico deg 2} mu(c) chi(c(0)c(1)) rho(D(c))
```

a uma soma bidimensional explicita:

```txt
Se_full = sum_{A,B in F_p} chi(AB) rho^-1((B-A-1)^2-4A).
```

A validacao confirma que esta soma coincide com:

```txt
J(rho^-1,rho^-1)^2 = conjugado(J(rho,rho)^2).
```

Ainda falta uma prova simbolica completa da soma reduzida. A etapa por fibras foi avancada em `teorias/prova_beta_ND_legendre_v1.md`, que valida a reducao de `N_D` a tracos de Legendre torcidos.

## Definicoes

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p` e `rho` um caractere quartico com `rho^2=chi`.

Para:

```txt
c(T)=T^2+sT+t,
```

temos:

```txt
c(0)=t,
c(1)=1+s+t,
D(c)=s^2-4t.
```

Defina:

```txt
Se_full = sum_{s,t in F_p} mu(T^2+sT+t) chi(t(1+s+t)) rho(s^2-4t).
```

## Lema 1 - Mobius Quadratico

Para polinomios quadraticos monicos sobre `F_p`:

```txt
mu(T^2+sT+t)=chi(s^2-4t).
```

com a convencao `chi(0)=0`.

Justificativa:

- se `D=0`, o polinomio nao e squarefree e `mu=0`;
- se `D` e quadrado nao nulo, o polinomio split tem dois fatores lineares distintos e `mu=(-1)^2=1`;
- se `D` e nao quadrado, o polinomio e irredutivel de grau 2 e `mu=(-1)^1=-1`.

Como `rho^2=chi`:

```txt
mu(c)rho(D(c)) = chi(D(c))rho(D(c)) = rho^-1(D(c)).
```

## Lema 2 - Coordenadas A,B

Coloque:

```txt
A=t,
B=1+s+t.
```

Entao:

```txt
s=B-A-1,
D(c)=(B-A-1)^2-4A,
c(0)c(1)=AB.
```

Como `(s,t) -> (A,B)` e bijecao de `F_p^2`, segue:

```txt
Se_full
= sum_{A,B in F_p} chi(AB) rho^-1((B-A-1)^2-4A).
```

## Hipotese Reduzida

A lacuna atual e provar:

```txt
sum_{A,B in F_p} chi(AB) rho^-1((B-A-1)^2-4A)
= J(rho^-1,rho^-1)^2.
```

onde:

```txt
J(rho^-1,rho^-1)=sum_x rho^-1(x)rho^-1(1-x).
```

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_reducao_total_selberg_por_ab.py
```

Resultado:

```txt
resultados/validacao_reducao_total_selberg_por_ab.txt
```

Saida:

```txt
status: PASSOU
limite: valida a reducao A,B; ainda falta uma prova simbolica da soma reduzida
```

Primos testados:

```txt
5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113
```

## Red Team

**Hipotese avaliada:** a soma reduzida em `A,B` poderia separar por fibras em `A`.

**Resultado:** falso. Teste exploratorio mostrou falha de identidade por fibra para `p=13,17,29`; por exemplo, para `p=13`, `A=1`, a linha reduzida e `(-1,0)`, enquanto o alvo separavel `rho^-1(A(1-A))J(rho^-1,rho^-1)` e `(0,0)`.

**Conclusao:** a prova nao deve tentar uma fatoracao linha-a-linha em `A`, assim como a ponte original nao podia ser provada por fibras em `x`.

## Limitacoes

- A reducao `Se_full -> soma A,B` esta demonstrada formalmente.
- A igualdade da soma `A,B` com `J(rho^-1,rho^-1)^2` esta validada, mas nao demonstrada.
- A prova por fibras em `A` foi refutada.
- A reducao por fibras de discriminante esta em `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md`; ela reduz o problema a `N_D=sum_u chi((u^2-D)((u+2)^2-D))`.
- A nota `teorias/prova_beta_ND_legendre_v1.md` valida `N_D=-1-chi(1-D)a_{1/(1-D)}` e a soma transformada, mas ainda falta prova simbolica completa do mapa birracional/twist e da ultima identidade de Jacobi.
- Falta localizar uma identidade classica de Selberg/Dixon/Jacobi que avalie diretamente a soma `A,B`.

## Proximo Passo

O ataque por fibras agora passa pela expressao:

```txt
-1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1))a_lambda.
```

Rotas restantes:

1. expandir `a_lambda` e provar a identidade por ortogonalidade multiplicativa;
2. escrever a transformacao birracional da quartica para Legendre;
3. buscar uma forma exata em Evans/Patterson/Anderson para o caso `n=2`.

## Referencias Internas

- `teorias/prova_beta_split_selberg_j_v1.md`
- `validacoes/validacao_reducao_total_selberg_por_ab.py`
- `resultados/validacao_reducao_total_selberg_por_ab.txt`
- `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md`
- `validacoes/validacao_fibras_discriminante_selberg_ab.py`
- `resultados/validacao_fibras_discriminante_selberg_ab.txt`
- `teorias/prova_beta_ND_legendre_v1.md`
- `validacoes/validacao_ND_legendre_transform.py`
- `resultados/validacao_ND_legendre_transform.txt`
- `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`
