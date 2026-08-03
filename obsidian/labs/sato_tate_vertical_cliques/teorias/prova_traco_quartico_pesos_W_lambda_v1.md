# Prova do Traco Quartico por Pesos `W(lambda)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local para o traco quartico completo.

## Resumo

Esta nota fecha o traco completo do nucleo quartico:

```txt
x(1-x)(1-ux)(1-vx).
```

O total completo agregado e:

```txt
-6u_p - 12.
```

Este e o quarto traco completo pendente dos nucleos residuais de grau `3/4`.
Com as tres provas cubicas anteriores, todos os quatro tracos completos
isolados em `teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md`
ficam cobertos localmente.

## Reducao Legendre

Defina:

```txt
I_4(u,v)=sum_x chi(x(1-x)(1-ux)(1-vx)).
```

Para `u,v` no dominio valido e `u != v`, use:

```txt
lambda = (u-1)/(u-v).
```

A transformacao birracional associada a razao cruzada das raizes
`0,1,1/u,1/v` reduz a quartica a uma familia de Legendre com uma correcao
elementar:

```txt
I_4(u,v)=chi(u-v)L(lambda)-chi(uv),
```

onde:

```txt
L(lambda)=sum_t chi(t(1-t)(1-lambda t)).
```

## Peso Externo

Defina o peso externo ponderado por `chi(u-v)`:

```txt
W(lambda)=sum_{u,v: (u-1)/(u-v)=lambda} outer(u,v)chi(u-v).
```

A auditoria direta e a simplificacao por caracteres confirmam a mesma funcao
de peso dos cubicos:

```txt
W(lambda) =
-1 - chi(lambda) - chi(1-lambda) - 3chi(lambda)chi(1-lambda).
```

## Correcao Elementar

O termo extra `-chi(uv)` produz a correcao agregada:

```txt
B=sum_{u,v} outer(u,v)chi(uv)=6.
```

Logo o total quartico e:

```txt
sum_lambda W(lambda)L(lambda) - B.
```

## Soma Agregada

Como nas provas cubicas:

```txt
sum_lambda W(lambda)L(lambda)
= -S0 - S1 - S2 - 3S12,
```

com:

```txt
S0  = sum_lambda L(lambda),
S1  = sum_lambda chi(lambda)L(lambda),
S2  = sum_lambda chi(1-lambda)L(lambda),
S12 = sum_lambda chi(lambda)chi(1-lambda)L(lambda).
```

As quatro componentes ja estao fechadas localmente:

```txt
S0=2, S1=2, S2=2, S12=2u_p.
```

Portanto:

```txt
sum_lambda W(lambda)L(lambda)
= -2 - 2 - 2 - 3(2u_p)
= -6u_p - 6.
```

Subtraindo a correcao `B=6`:

```txt
sum_{u,v} outer(u,v)I_4(u,v)
= (-6u_p-6) - 6
= -6u_p - 12.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_traco_quartico_pesos_W_lambda.py`
- Resultado: `resultados/auditoria_traco_quartico_pesos_W_lambda.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- a identidade interna ponto a ponto
  `I_4(u,v)=chi(u-v)L((u-1)/(u-v))-chi(uv)`;
- `W(lambda)` direto contra a formula fechada;
- componentes `[S0,S1,S2,S12]=[2,2,2,2u_p]`;
- correcao agregada `B=6`;
- total completo `-6u_p-12`.

## Red Team

- **Escopo:** `p == 1 mod 4`.
- **Dependencia externa:** reutiliza o componente R3 local `S12=2u_p`.
- **Risco de artefato controlado:** a auditoria separa a identidade interna,
  o peso externo, a correcao `B=6` e o total final.
- **Nao afirmado:** nao ha igualdade fibra a fibra com os cubicos; a igualdade e
  agregada por `lambda`.

## Conclusao

O traco completo quartico esta fechado localmente:

```txt
sum_{u,v} outer(u,v) sum_x chi(x(1-x)(1-ux)(1-vx)) = -6u_p - 12.
```

Com isso, os quatro tracos completos de grau `3/4` estao cobertos:

```txt
x(1-ux)(1-vx)              -> -6u_p - 6,
x(1-x)(1-ux)               -> -6u_p - 6,
x(1-x)(1-vx)               -> -6u_p - 6,
x(1-x)(1-ux)(1-vx)         -> -6u_p - 12.
```

## Proximo Passo

Usar estes quatro fechamentos para concluir as relacoes entre os nucleos
residuais comuns e depois atacar o nucleo excepcional:

```txt
1-x*1-ux*1-vx = -8A_x = 48u_p + 96.
```
