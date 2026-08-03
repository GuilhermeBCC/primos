# Prova Local dos Nucleos Residuais de Grau 2 do Par Grande

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local.

## Resumo

Esta nota prova que os tres nucleos residuais de grau 2:

```txt
x*1-ux, x*1-vx, x*1-x
```

tem a mesma contribuicao do representante `kernel x`:

```txt
A_x(p) = -6u_p - 12.
```

Assim, quatro dos oito nucleos da classe residual comum estao fechados
localmente: `x` e os tres nucleos acima.

## Definicoes

Use:

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v).
```

A soma em `x` ocorre sobre:

```txt
x notin {0,1,1/u,1/v}.
```

## Somas Internas

As somas completas dos produtos quadraticos em `x` menos as bordas dao:

```txt
sum_x chi(x(1-ux)) = -(a+c+e),
sum_x chi(x(1-vx)) = -(b+d+e),
sum_x chi(x(1-x))  = -(1+c+d).
```

O ponto critico e que, por exemplo:

```txt
chi((1/v)(1-u/v)) = chi(v-u) = e
```

para `p == 1 mod 4`; nao ha fator extra `chi(v)`.

## Nucleo `x*1-ux`

O termo externo e:

```txt
ab c d + ab d e + b c d e.
```

Multiplicando por `-(a+c+e)` e reduzindo quadrados:

```txt
-2 b c d - 2 ab d - 3 ab c d e - 2 b d e.
```

As somas auxiliares sao:

```txt
sum bcd = 2,
sum abd = 2,
sum bd e = 2,
sum abcde = 2u_p.
```

Logo:

```txt
K_{x(1-ux)} = -4 - 4 - 6u_p - 4 = -6u_p - 12.
```

## Nucleo `x*1-vx`

O termo externo e:

```txt
a c d e + ab c d + ab c e.
```

Multiplicando por `-(b+d+e)`:

```txt
-3 ab c d e - 2 ac e - 2 ac d - 2 ab c.
```

As somas auxiliares sao:

```txt
sum ace = 2,
sum acd = 2,
sum abc = 2,
sum abcde = 2u_p.
```

Logo:

```txt
K_{x(1-vx)} = -6u_p - 12.
```

## Nucleo `x*1-x`

O termo externo e:

```txt
ab c d e + ab c e + ab d e.
```

Multiplicando por `-(1+c+d)`:

```txt
-3 ab c d e - 2 ab d e - 2 ab c e - 2 ab e.
```

As somas auxiliares sao:

```txt
sum abde = 2,
sum abce = 2,
sum abe = 2,
sum abcde = 2u_p.
```

Logo:

```txt
K_{x(1-x)} = -6u_p - 12.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_nucleos_residuais_grau2_par_grande.py`
- Resultado: `resultados/auditoria_nucleos_residuais_grau2_par_grande.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto entre soma interna direta e formula fechada;
- totais dos tres nucleos iguais a `-6u_p-12`;
- consistencia com o representante `kernel x`.

## Red Team

- Possivel erro de borda: coberto ponto a ponto pela auditoria.
- Possivel erro de fator em `x=1/u` ou `x=1/v`: identificado durante a
  derivacao e corrigido antes da validacao final.
- Risco remanescente: esta nota nao fecha os quatro nucleos residuais de grau
  3/4 nem o nucleo excepcional.

## Conclusao

Os nucleos:

```txt
x*1-ux, x*1-vx, x*1-x
```

ficam promovidos localmente a R3 e pertencem a classe comum:

```txt
A(p) = -6u_p - 12.
```

## Proximo Passo

Provar os quatro nucleos residuais restantes:

```txt
x*1-ux*1-vx,
x*1-x*1-ux,
x*1-x*1-vx,
x*1-x*1-ux*1-vx.
```
