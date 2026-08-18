# Prova do Nucleo Excepcional por Pesos `W(lambda)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local para o nucleo excepcional.

## Resumo

Esta nota fecha o ultimo nucleo nao nulo da decomposicao `x` do par residual
grande:

```txt
(1-x)(1-ux)(1-vx).
```

O resultado restrito agregado e:

```txt
48u_p + 96.
```

Como o representante comum satisfaz:

```txt
A_x=-6u_p-12,
```

isto equivale a:

```txt
48u_p+96 = -8A_x.
```

## Reducao Legendre

Defina:

```txt
I_E(u,v)=sum_x chi((1-x)(1-ux)(1-vx)).
```

Com `t=1-x`, as raizes passam a ser:

```txt
0, (u-1)/u, (v-1)/v.
```

Use:

```txt
lambda = v(u-1)/(u(v-1)).
```

Entao:

```txt
I_E(u,v)=chi(u(v-1))L(lambda),
```

onde:

```txt
L(lambda)=sum_t chi(t(1-t)(1-lambda t)).
```

## Peso Externo

Defina:

```txt
W_E(lambda)=sum_{u,v: v(u-1)/(u(v-1))=lambda}
outer_E(u,v)chi(u(v-1)).
```

A auditoria confirma a relacao exata:

```txt
W_E(lambda)=-8W(lambda),
```

onde:

```txt
W(lambda)=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda).
```

Logo:

```txt
W_E(lambda)=8+8chi(lambda)+8chi(1-lambda)
            +24chi(lambda)chi(1-lambda).
```

## Soma Completa

Usando os mesmos componentes Legendre:

```txt
S0=2, S1=2, S2=2, S12=2u_p,
```

temos:

```txt
sum_lambda W_E(lambda)L(lambda)
= -8(-S0-S1-S2-3S12)
= 48u_p + 48.
```

## Borda Restrita

O dominio restrito exclui:

```txt
x in {0,1,1/u,1/v}.
```

Para o nucleo excepcional, as bordas em `x=1`, `x=1/u` e `x=1/v` zeram. A
unica borda nao nula e `x=0`, onde o kernel vale `1`. A soma externa nessa
borda e:

```txt
B_E=sum_{u,v} outer_E(u,v)=-48.
```

Portanto:

```txt
restrito = completo - B_E
         = (48u_p+48) - (-48)
         = 48u_p + 96
         = -8A_x.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_nucleo_excepcional_pesos_W_lambda.py`
- Resultado: `resultados/auditoria_nucleo_excepcional_pesos_W_lambda.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- a identidade interna `I_E=chi(u(v-1))L(lambda)`;
- o peso `W_E(lambda)=-8W(lambda)`;
- os componentes `[2,2,2,2u_p]`;
- a borda agregada `B_E=-48`;
- o valor restrito `48u_p+96=-8A_x`.

## Red Team

- **Escopo:** `p == 1 mod 4`.
- **Dependencia externa:** usa o componente R3 local `S12=2u_p`.
- **Risco de borda:** isolado explicitamente; apenas `x=0` contribui.
- **Nao afirmado:** nao ha igualdade fibra a fibra com os oito nucleos comuns;
  a relacao `-8A_x` e agregada.

## Conclusao

O nucleo excepcional esta fechado localmente:

```txt
sum_{u,v} outer_E(u,v)
sum_{x restrito} chi((1-x)(1-ux)(1-vx))
= -8A_x.
```

Este resultado completa a lista dos 15 nucleos:

```txt
6 nucleos zero,
8 nucleos iguais a A_x,
1 nucleo excepcional igual a -8A_x.
```

## Proximo Passo

Consolidar o fechamento do par residual grande inteiro:

```txt
6*0 + 8A_x - 8A_x = 0.
```
