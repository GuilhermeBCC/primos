# Prova dos Pesos `W(lambda)` do Cubico Representante

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local para o cubico representante.

## Resumo

Esta nota fecha o traco completo do cubico representante:

```txt
x(1-ux)(1-vx).
```

O resultado completo agregado e:

```txt
-6u_p - 6.
```

Com a correcao de borda `6` registrada em
`teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md`, a soma restrita
do nucleo volta a:

```txt
-6u_p - 12.
```

## Reducao Legendre

Pela mudanca `t=ux`:

```txt
sum_x chi(x(1-ux)(1-vx)) = chi(u)L(lambda),
lambda = v/u,
```

onde:

```txt
L(lambda)=sum_t chi(t(1-t)(1-lambda t)).
```

## Peso Externo

Defina:

```txt
W(lambda)=sum_u outer(u,lambda u)chi(u),
```

com `u notin {0,1,1/lambda}` e `lambda notin {0,1}`.

Expandindo os 12 termos externos do nucleo `x*1-ux*1-vx`, reduzindo quadrados
de caracteres e somando em `u`, obtem-se:

```txt
W(lambda) =
-1 - chi(lambda) - chi(1-lambda) - 3chi(lambda)chi(1-lambda).
```

## Soma Agregada

Portanto:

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

As quatro somas sao exatamente as somas duplas ja fechadas na prova local do
representante `kernel x`:

```txt
S0=2, S1=2, S2=2, S12=2u_p.
```

Logo:

```txt
sum_lambda W(lambda)L(lambda)
= -2 - 2 - 2 - 3(2u_p)
= -6u_p - 6.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_pesos_W_lambda_cubico_representante.py`
- Resultado: `resultados/auditoria_pesos_W_lambda_cubico_representante.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- `W(lambda)` direto contra a formula fechada;
- componentes `[S0,S1,S2,S12]=[2,2,2,2u_p]`;
- total agregado `-6u_p-6`.

## Red Team

- **Erro de dominio corrigido previamente:** cada classe `lambda` tem `p-3`
  valores de `u`, nao `p-4`, pois sao excluidos `0`, `1` e `1/lambda`.
- **Dependencia externa:** usa a identidade R3 local `S12=2u_p`, ja ancorada em
  `teorias/prova_nucleo_A_kernel_x_v1.md` e na prova R3 de `J(p)=2u_p`.
- **Escopo:** `p == 1 mod 4`.

## Conclusao

O traco completo do cubico representante esta fechado localmente:

```txt
sum_{u,v} outer(u,v) sum_x chi(x(1-ux)(1-vx)) = -6u_p - 6.
```

Consequentemente, incluindo a borda agregada `6`, o nucleo restrito vale:

```txt
-6u_p - 12.
```

## Proximo Passo

Transportar esta prova para os outros dois cubicos ou repetir a mesma
construcao de pesos `W(lambda)` para eles. Em seguida, atacar o quartico.
