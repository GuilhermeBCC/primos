# Prova Local dos Nucleos Quadraticos Zero do Par Grande

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local.

## Resumo

Esta nota fecha os tres nucleos quadraticos zero da decomposicao em `x` do par
residual grande:

```txt
1-ux*1-vx, 1-x*1-ux, 1-x*1-vx.
```

Combinada com `teorias/prova_nucleos_lineares_zero_par_grande_v1.md`, ela
fecha localmente os seis nucleos zero da decomposicao.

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

Como a soma completa de `chi` sobre produto de duas formas lineares distintas
vale `-chi` do coeficiente quadratico, as somas restritas sao:

```txt
sum_x chi((1-ux)(1-vx)) = -(1 + ab + cd),
sum_x chi((1-x)(1-ux))  = -(1 + a  + de),
sum_x chi((1-x)(1-vx))  = -(1 + b  + ce).
```

As tres formulas foram auditadas ponto a ponto contra a soma direta em `x`.

## Nucleo `1-ux*1-vx`

O termo externo e:

```txt
cde - 2abcde + abe.
```

Multiplicando pela soma interna `-(1+ab+cd)` e reduzindo por `a^2=b^2=c^2=d^2=1`:

```txt
(cde - 2abcde + abe) * (-(1+ab+cd))
  = cde - 2e + abe.
```

As somas auxiliares sao:

```txt
sum cde = 2,
sum e = 2,
sum abe = 2.
```

Logo:

```txt
sum (cde - 2e + abe) = 2 - 4 + 2 = 0.
```

## Nucleo `1-x*1-ux`

O termo externo e:

```txt
abc - 2abcde + bcde.
```

Multiplicando pela soma interna `-(1+a+de)`:

```txt
(abc - 2abcde + bcde) * (-(1+a+de))
  = abc - 2bc + bcde.
```

As somas auxiliares sao:

```txt
sum abc = 2,
sum bc = 2,
sum bcde = 2.
```

Logo:

```txt
sum (abc - 2bc + bcde) = 2 - 4 + 2 = 0.
```

## Nucleo `1-x*1-vx`

O termo externo e:

```txt
acde - 2abcde + abd.
```

Multiplicando pela soma interna `-(1+b+ce)`:

```txt
(acde - 2abcde + abd) * (-(1+b+ce))
  = acde - 2ad + abd.
```

As somas auxiliares sao:

```txt
sum acde = 2,
sum ad = 2,
sum abd = 2.
```

Logo:

```txt
sum (acde - 2ad + abd) = 2 - 4 + 2 = 0.
```

## Justificativa das Somas Auxiliares

As somas `sum cde`, `sum bcde` e `sum acde` ja aparecem na prova local do
representante `kernel x`:

```txt
S0=2, Sv=2, Su=2.
```

As demais somas seguem por somas quadraticas ou lineares com bordas removidas.
Por exemplo, para `u notin {0,1}`:

```txt
sum_{v notin {0,1,u}} chi(u-v) = -chi(u)-chi(1-u),
sum_{v notin {0,1,u}} chi(v(u-v)) = -1-chi(1-u),
sum_{v notin {0,1,u}} chi(v) = -1-chi(u),
sum_{v notin {0,1,u}} chi(1-v) = -1-chi(1-u),
sum_{v notin {0,1,u}} chi(v(1-v)) = -1-chi(u(1-u)).
```

Somando em `u` e usando:

```txt
sum_u chi(u) = -1,
sum_u chi(1-u) = -1,
sum_u chi(u(1-u)) = -1,
```

obtem-se:

```txt
sum e = sum abe = sum abc = sum bc = sum ad = sum abd = 2.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_nucleos_quadraticos_zero_par_grande.py`
- Resultado: `resultados/auditoria_nucleos_quadraticos_zero_par_grande.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto entre soma interna direta e formula fechada;
- componentes auxiliares iguais a `2`;
- contribuicao global zero para os tres nucleos.

## Red Team

- Possivel erro de borda: coberto ponto a ponto pela auditoria.
- Possivel erro em componente auxiliar: a primeira versao da auditoria media
  `Sbd`, que nao entra na decomposicao do terceiro nucleo; isso foi corrigido
  para `Sad` e `Sabd` antes da promocao.
- Risco remanescente: esta prova fecha os seis nucleos zero, mas nao prova as
  igualdades dos oito nucleos residuais nem o nucleo excepcional.

## Conclusao

Os nucleos:

```txt
1-ux*1-vx, 1-x*1-ux, 1-x*1-vx
```

ficam promovidos localmente a R3 como nucleos zero. Com a prova dos tres
nucleos lineares zero, a subidentidade "6 nucleos zero" esta fechada
localmente.

## Proximo Passo

Provar que os sete nucleos residuais restantes sao iguais ao representante
`kernel x`, cuja formula local ja foi consolidada como:

```txt
A_x(p)=-6u_p-12.
```
