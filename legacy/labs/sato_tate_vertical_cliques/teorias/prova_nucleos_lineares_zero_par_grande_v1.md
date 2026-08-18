# Prova Local dos Nucleos Lineares Zero do Par Grande

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local.

## Resumo

Esta nota fecha os tres nucleos lineares zero da decomposicao em `x` do par
residual grande:

```txt
1-ux, 1-vx, 1-x.
```

O mecanismo e direto: para cada par valido `(u,v)`, a soma interna em `x` e
uma soma de caractere linear completa menos os quatro pontos proibidos
`0,1,1/u,1/v`. Ao multiplicar pelos termos externos correspondentes e somar em
`u,v`, cada nucleo tem contribuicao global zero.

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

Como a soma completa de um caractere quadratico aplicado a uma forma linear
nao constante e zero, as somas restritas sao apenas o negativo dos valores nos
pontos removidos que nao anulam o fator.

Para o nucleo `1-ux`:

```txt
sum_x chi(1-ux) = -(1 + c + be).
```

Para o nucleo `1-vx`:

```txt
sum_x chi(1-vx) = -(1 + d + ae).
```

Para o nucleo `1-x`:

```txt
sum_x chi(1-x) = -(1 + ac + bd).
```

## Contribuicoes Externas

Os termos externos herdados da expansao sao:

```txt
K_{1-ux}:  chi(u(1-u)(1-v))
        -2chi(uv(1-u)(1-v)(u-v))
        + chi(uv(1-v)(u-v)).

K_{1-vx}: -2chi(uv(1-u)(1-v)(u-v))
        + chi(uv(1-u)(u-v))
        + chi(v(1-u)(1-v)).

K_{1-x}:  chi(u(1-u)(u-v))
        -2chi(uv(1-u)(1-v)(u-v))
        + chi(v(1-v)(u-v)).
```

A expansao produto das somas internas acima contra estes termos externos foi
auditada diretamente em `validacoes/auditoria_nucleos_lineares_zero_par_grande.py`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_nucleos_lineares_zero_par_grande.py`
- Resultado: `resultados/auditoria_nucleos_lineares_zero_par_grande.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto entre soma interna direta e formula fechada;
- recomposicao da contribuicao por termos externos;
- contribuicao global zero para os tres nucleos.

## Red Team

- Possivel erro de borda: coberto ponto a ponto pela auditoria.
- Possivel erro de sinal: as formulas usam somente avaliacoes nos pontos
  proibidos; a auditoria compara contra soma direta em `x`.
- Risco remanescente: esta prova fecha apenas os tres nucleos lineares, nao os
  tres nucleos quadraticos zero.

## Conclusao

Os nucleos:

```txt
1-ux, 1-vx, 1-x
```

ficam promovidos localmente a R3 como nucleos zero.

## Proximo Passo

Atacar os tres nucleos quadraticos zero:

```txt
1-ux*1-vx, 1-x*1-ux, 1-x*1-vx.
```
