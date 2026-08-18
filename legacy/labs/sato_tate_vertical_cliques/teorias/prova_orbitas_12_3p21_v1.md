# Prova das orbitas 3p-21 da assinatura (1,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01 e O02 do refino `(1,2)`.

## Resumo

Esta nota prova as duas orbitas pequenas do refino `(1,2)`:

```txt
O01 rep 193: x(x-y)(x-z),       orbita [193, 324, 400]
O02 rep 194: (x-1)(x-y)(x-z),   orbita [194, 328, 416]
```

Cada representante vale:

```txt
p - 7.
```

Como cada orbita tem tamanho 3:

```txt
O01 = O02 = 3p - 21.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Soma Interna Comum

Para os reps `193` e `194`, a soma interna comum em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

Isto segue de `sum_z chi(x-z)=0`, removendo os termos `z=0,1,y`; o termo
`z=x` e zero.

## Representante 193

O representante `193` e:

```txt
S_193 = sum_D chi(x(x-y)(x-z)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi(x(x-y)),
```

as componentes sao:

```txt
[-2, -2, p-3].
```

Logo:

```txt
S_193 = -2 - 2 + (p-3) = p - 7.
```

## Representante 194

O representante `194` e:

```txt
S_194 = sum_D chi((x-1)(x-y)(x-z)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi((x-1)(x-y)),
```

as componentes tambem sao:

```txt
[-2, -2, p-3].
```

Logo:

```txt
S_194 = -2 - 2 + (p-3) = p - 7.
```

## Orbitas

As orbitas sao:

```txt
O01 = [193, 324, 400]
O02 = [194, 328, 416]
```

Cada uma tem tamanho 3. Portanto:

```txt
O01 = O02 = 3(p-7) = 3p - 21.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_12_3p21.py`
- Resultado: `resultados/auditoria_orbitas_12_3p21.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para todos os pares admissiveis;
2. as componentes dos representantes `193` e `194`;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O01 e O02.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa decomposicao em somas de caracteres,
nao regressao finita.

**Risco de componente deslocada:** a primeira auditoria experimental revelou que
a decomposicao correta para ambos os reps e `[-2,-2,p-3]`, nao uma componente
`p-3` deslocada. A prova atual registra essa forma corrigida.

**Conclusao:** promover O01/O02 a R3.

## Limitacoes

Esta prova fecha as duas orbitas pequenas de `(1,2)`. A promocao agregada do
bloco `(1,2)` deve ser registrada separadamente, combinando esta nota com
`teorias/prova_orbitas_12_12p48_v1.md`.

## Proximo Passo

Consolidar as quatro orbitas da assinatura `(1,2)` em prova agregada R3:

```txt
O01 + O02 + O03 + O04 = 30p - 138.
```
