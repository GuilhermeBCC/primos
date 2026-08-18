# Prova Local do Nucleo `A` pelo Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local.

## Resumo

Esta nota consolida a prova de que o representante `kernel x` da classe
residual comum do par grande satisfaz:

```txt
A_x(p) = -6u_p - 12
```

para `p == 1 mod 4`, onde `u_p=a^2-b^2` quando `p=a^2+b^2`, `a` impar e
`b` par.

## Definicoes

Seja `chi` o caractere quadratico de `F_p`, com `chi(0)=0`. Para
`r,s notin {0,1}` e `r != s`, defina:

```txt
a=chi(r), b=chi(s), c=chi(1-r), d=chi(1-s), e=chi(r-s).
```

O representante `kernel x`, apos a soma interna em `x`, reduz a:

```txt
A_x = - sum_{r,s} c d e (2 + 2a + 2b + 3ab).
```

Portanto:

```txt
A_x = -(2S0 + 2Sr + 2Ss + 3Srs),
```

com:

```txt
S0  = sum c d e,
Sr  = sum a c d e,
Ss  = sum b c d e,
Srs = sum a b c d e.
```

## Lema 1: Soma Interna Quadratica

Para `r notin {0,1}`:

```txt
sum_{s notin {0,1,r}} chi((1-s)(r-s)) = -1 - chi(r).
```

Prova. A soma completa sobre `s in F_p` do produto de duas formas lineares
distintas vale `-1`. Ao remover os pontos proibidos, o ponto `s=0` contribui
`chi(r)`, enquanto `s=1` e `s=r` contribuem zero. Logo a soma restrita vale
`-1-chi(r)`.

## Lema 2: `S0=2`

Usando o Lema 1:

```txt
S0 = sum_r chi(1-r)(-1-chi(r))
   = -sum_r chi(1-r) - sum_r chi(r(1-r)).
```

No dominio `r notin {0,1}`:

```txt
sum_r chi(1-r) = -1,
sum_r chi(r(1-r)) = -1.
```

Logo:

```txt
S0=2.
```

## Lema 3: `Sr=2`

Multiplicando o Lema 1 por `chi(r)chi(1-r)`:

```txt
Sr = sum_r chi(r)chi(1-r)(-1-chi(r))
   = -sum_r chi(r(1-r)) - sum_r chi(1-r)
   = 2.
```

## Lema 4: `Ss=2`

Por simetria entre as variaveis `r` e `s`, segue:

```txt
Ss=2.
```

## Lema 5: `Srs=2u_p`

Como os fatores zeram nas bordas, a soma pode ser estendida para todo
`F_p^2`:

```txt
Srs = sum_{r,s} chi(r(1-r)s(1-s)(r-s)).
```

Os sinais trocados em `r(1-r)s(1-s)` aparecem em numero par, entao:

```txt
Srs = sum_{r,s} chi(r(r-1)s(s-1)(r-s)).
```

Esta e a soma `J(p)` da prova R3
`teorias/prova_composicao_j_2u_v1.md`, que estabelece:

```txt
J(p)=2u_p.
```

Logo:

```txt
Srs=2u_p.
```

## Conclusao

Substituindo os quatro lemas:

```txt
A_x = -(2S0 + 2Sr + 2Ss + 3Srs)
    = -(2*2 + 2*2 + 2*2 + 3*2u_p)
    = -6u_p - 12.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_somas_duplas_kernel_x.py`
- Resultado: `resultados/auditoria_somas_duplas_kernel_x.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa as somas internas, as bordas, a identificacao com `J(p)` via
`Q(p)`, e as quatro identidades globais.

## Red Team

- Arquivo: `red_team/prova_somas_duplas_kernel_x_red_team.md`
- Conclusao: passou como prova local para o representante `kernel x`.
- Risco principal: nao fecha ainda os demais nucleos da decomposicao do par
  grande.

## Limitacoes

- Escopo restrito a `p == 1 mod 4`.
- Prova apenas o representante `kernel x` da classe residual comum.
- O fechamento do par residual grande ainda exige demonstrar que os outros
  sete nucleos residuais sao iguais a `A_x`, que seis nucleos zeram e que o
  nucleo excepcional vale `-8A_x`.

## Proximo Passo

Provar as equivalencias dos outros sete nucleos residuais com o representante
`kernel x` por transformacoes de variaveis ou involucoes em `x,r,s`.
