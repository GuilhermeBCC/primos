# Prova dos Pesos `W(lambda)` dos Outros Cubicos

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local para os dois cubicos.

## Resumo

Esta nota transporta a prova do cubico representante para os dois cubicos:

```txt
x(1-x)(1-ux),
x(1-x)(1-vx).
```

Ambos usam a mesma formula de peso:

```txt
W(lambda)=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda),
```

e portanto tem total completo:

```txt
-6u_p-6.
```

## Cubico `x(1-x)(1-ux)`

A soma interna completa e diretamente:

```txt
L(u)=sum_x chi(x(1-x)(1-ux)).
```

Agrupando por:

```txt
lambda = u,
```

e somando os termos externos em `v`, a auditoria confirma:

```txt
W(lambda)=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda).
```

## Cubico `x(1-x)(1-vx)`

Analogamente:

```txt
L(v)=sum_x chi(x(1-x)(1-vx)).
```

Agrupando por:

```txt
lambda = v,
```

o mesmo peso `W(lambda)` aparece.

## Soma Agregada

Para ambos:

```txt
sum_lambda W(lambda)L(lambda)
= -S0-S1-S2-3S12.
```

Com:

```txt
S0=2, S1=2, S2=2, S12=2u_p,
```

segue:

```txt
sum_lambda W(lambda)L(lambda)=-6u_p-6.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_pesos_W_lambda_outros_cubicos.py`
- Resultado: `resultados/auditoria_pesos_W_lambda_outros_cubicos.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- a reducao interna para `L(lambda)`;
- `W(lambda)` direto contra a formula fechada;
- componentes `[2,2,2,2u_p]`;
- total completo `-6u_p-6`.

## Red Team

- Escopo restrito a `p == 1 mod 4`.
- A prova reutiliza o componente R3 `S12=2u_p`.
- A igualdade e agregada por `lambda`; nao afirma igualdade fibra a fibra.

## Conclusao

Os tres cubicos completos de grau 3 estao cobertos localmente:

```txt
x(1-ux)(1-vx),
x(1-x)(1-ux),
x(1-x)(1-vx).
```

Todos tem total completo:

```txt
-6u_p-6.
```

Com a borda agregada `6`, cada nucleo restrito correspondente vale:

```txt
-6u_p-12.
```

## Proximo Passo

Atacar o traco completo quartico:

```txt
x(1-x)(1-ux)(1-vx),
```

cujo alvo completo e `-6u_p-12`.
