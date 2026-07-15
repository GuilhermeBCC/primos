# Auditoria do elo N_D para a identidade transformada

## Autor

Guilherme Farias Lima

## Status

Prova beta com auditoria por fibra

## Nivel de Rigor

R3 candidato

## Hipotese

Para `D != 0,1`, a soma

```txt
N_D=sum_u chi((u^2-D)((u+2)^2-D))
```

reduz por uma 2-isogenia a

```txt
N_D=-1-chi(1-D)a_{1/(1-D)}.
```

Os casos singulares sao `N_0=p-2` e `N_1=-2`.

## Derivacao Candidata

Com `v=u+1`, `c=1-D` e `t=v^2`, escreva

```txt
Q_D(t)=t^2-2(1+D)t+(1-D)^2.
```

Usando o numero de raizes de `v^2=t`:

```txt
N_D=sum_t (1+chi(t))chi(Q_D(t))=-1+T_D,
T_D=sum_t chi(t Q_D(t)),
```

pois o discriminante de `Q_D` e `16D` e `D != 0`.

A curva `y^2=t(t^2+a t+b)`, com `a=-2(1+D)` e `b=(1-D)^2`, possui 2-isogenia padrao para

```txt
y^2=x(x^2-2a x+a^2-4b).
```

Como `a^2-4b=16D`, a escala `x=4X`, `y=8Y` da

```txt
Y^2=X(X+1)(X+D).
```

Isogenias preservam o traco de Frobenius. A troca `X=-Dz` relaciona essa curva a Legendre com parametro `1/D`. A transformacao de Legendre `lambda -> lambda/(lambda-1)` leva `1/D` a `1/(1-D)` e fornece o twist `chi(1-D)`.

## Predicao

Para cada `D != 0,1`, devem passar separadamente:

1. `N_D=-1+T_D`;
2. igualdade de tracos pela 2-isogenia;
3. escala para Legendre `1/D`;
4. transformacao `1/D -> 1/(1-D)`;
5. formula final da fibra.

## Criterio de Sucesso

Zero falhas por `D` em pelo menos cinco primos, casos singulares exatos e transformada ponderada igual ao `Se` R3.

## Criterio de Fracasso

Qualquer falha local, inclusive se a soma global coincidir.

## Criterio de Morte da Hipotese

**Criterio de morte:** uma unica falha exata apos validar as definicoes basais.

**Numero maximo de tentativas antes de pivotar:** duas.

**Sinal minimo para continuar:** zero falhas em todas as etapas e escalas.

**Custo estimado de continuar:** medio.

## Validacao

- Arquivo: `validacoes/auditoria_ND_para_identidade_transformada.py`
- Resultado: `resultados/auditoria_ND_para_identidade_transformada.txt`
- Aleatoriedade: nenhuma.

## Red Team

Os casos `D=0,1` sao tratados fora da familia regular. O teste registra falhas por etapa, impedindo que duas normalizacoes erradas se cancelem.

