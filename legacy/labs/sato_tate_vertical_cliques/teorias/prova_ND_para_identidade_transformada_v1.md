# Fibras N_D e identidade transformada

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada

## Nivel de Rigor

R3

## Enunciado

Para `p == 1 mod 4`, defina

```txt
N_D=sum_u chi((u^2-D)((u+2)^2-D)).
```

Entao

```txt
N_0=p-2,
N_1=-2,
N_D=-1-chi(1-D)a_{1/(1-D)}  se D != 0,1,
```

onde `a_lambda=-sum_x chi(x(x-1)(x-lambda))`. Consequentemente, para qualquer caractere quartico `B`,

```txt
sum_D B(D)N_D
=-1-sum_{lambda != 0,1} B(lambda(lambda-1))a_lambda.
```

## Prova da Fibra Regular

Translade `v=u+1`, coloque `t=v^2` e escreva

```txt
Q_D(t)=t^2-2(1+D)t+(1-D)^2.
```

Como o numero de solucoes de `v^2=t` e `1+chi(t)`,

```txt
N_D=sum_t chi(Q_D(t))+sum_t chi(t Q_D(t)).
```

Para `D != 0`, o discriminante de `Q_D` e `16D != 0`; a soma quadratica padrao vale `-1`. Logo

```txt
N_D=-1+T_D,
T_D=sum_t chi(t(t^2-2(1+D)t+(1-D)^2)).
```

A curva associada a `T_D` tem modelo

```txt
E_D: y^2=t(t^2+a t+b),
a=-2(1+D), b=(1-D)^2.
```

Ela possui o ponto de ordem 2 `(0,0)`. A 2-isogenia padrao

```txt
(t,y) -> (y^2/t^2, y(b-t^2)/t^2)
```

leva a

```txt
y^2=x(x^2-2a x+a^2-4b).
```

Como `a^2-4b=16D`, a escala `x=4X`, `y=8Y` produz

```txt
E'_D: Y^2=X(X+1)(X+D).
```

Curvas isogenas sobre `F_p` tem o mesmo traco de Frobenius; portanto seus somatorios quadraticos afins coincidem.

Se `S(lambda)=sum_z chi(z(z-1)(z-lambda))`, a troca `X=-Dz` fornece

```txt
sum_X chi(X(X+1)(X+D))=chi(D)S(1/D).
```

Agora ponha `lambda_0=1/D`. A mudanca afim que permuta as raizes de Legendre mostra

```txt
S(lambda_0/(lambda_0-1))=chi(1-lambda_0)S(lambda_0).
```

Como `lambda_0/(lambda_0-1)=1/(1-D)`, obtemos

```txt
T_D=chi(1-D)S(1/(1-D)).
```

Por `a_lambda=-S(lambda)`, segue

```txt
N_D=-1-chi(1-D)a_{1/(1-D)}.
```

## Casos Singulares

Para `D=0`, o produto e `u^2(u+2)^2`; todos os termos, exceto `u=0,-2`, contribuem `1`. Assim `N_0=p-2`.

Para `D=1`, com `v=u+1`, o produto e `v^2(v^2-4)`. A soma `sum_v chi(v^2-4)=-1`, mas o termo `v=0`, igual a `1` nessa soma auxiliar, deve ser removido porque o fator `v^2` zera. Logo `N_1=-2`.

## Soma Ponderada

O termo `D=0` nao contribui. O termo `D=1` vale `-2`. Para os demais `D`, a parte constante contribui

```txt
-sum_{D != 0,1}B(D)=1,
```

pois `sum_D B(D)=0` e `B(1)=1`. Resta a constante total `-1`.

Na bijecao `lambda=1/(1-D)`, temos `D=(lambda-1)/lambda` e

```txt
B(D)chi(1-D)=B(lambda(lambda-1)).
```

Portanto

```txt
sum_D B(D)N_D
=-1-sum_{lambda != 0,1}B(lambda(lambda-1))a_lambda.
```

## Validacao Independente

- Arquivo: `validacoes/auditoria_ND_para_identidade_transformada.py`
- Resultado: `resultados/auditoria_ND_para_identidade_transformada.txt`
- Escalas: 13 primos de 13 a 113.
- Cobertura: todos os `D` de cada campo.
- Controles por fibra: soma quadratica, isogenia, escala, transformacao `S3`, formula final e singulares.
- Status: zero falhas em todas as etapas.

## Escopo e Limitacoes

O resultado fecha `N_D -> identidade transformada`. Ele nao audita a reparametrizacao anterior da soma dupla em `(A,B)` para as fibras `(D,u)`.

## Referencias Internas

- `teorias/auditoria_ND_para_identidade_transformada_v1.md`
- `teorias/prova_identidade_transformada_para_U_v1.md`
- `validacoes/auditoria_ND_para_identidade_transformada.py`
- `resultados/auditoria_ND_para_identidade_transformada.txt`
