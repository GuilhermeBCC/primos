# Prova das orbitas 12p-48 da assinatura (1,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O04 do refino `(1,2)`.

## Resumo

Esta nota prova as duas orbitas maiores do refino `(1,2)`:

```txt
O03 rep 196: y(x-y)(x-z),       orbita [196, 208, 321, 336, 385, 388]
O04 rep 200: (y-1)(x-y)(x-z),   orbita [200, 224, 322, 352, 386, 392]
```

Cada representante vale:

```txt
2p - 8.
```

Como cada orbita tem tamanho 6:

```txt
O03 = O04 = 12p - 48.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Soma Interna Comum

Para os reps `196` e `200`, a soma interna comum em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

Isto segue de `sum_z chi(x-z)=0`, removendo os termos `z=0,1,y`; o termo
`z=x` e zero.

## Representante 196

O representante `196` e:

```txt
S_196 = sum_D chi(y(x-y)(x-z)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi(y(x-y)),
```

as componentes sao:

```txt
[-2, p-3, p-3].
```

Logo:

```txt
S_196 = -2 + (p-3) + (p-3) = 2p - 8.
```

## Representante 200

O representante `200` e:

```txt
S_200 = sum_D chi((y-1)(x-y)(x-z)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi((y-1)(x-y)),
```

as componentes sao:

```txt
[p-3, -2, p-3].
```

Logo:

```txt
S_200 = (p-3) - 2 + (p-3) = 2p - 8.
```

## Orbitas

As orbitas sao:

```txt
O03 = [196, 208, 321, 336, 385, 388]
O04 = [200, 224, 322, 352, 386, 392]
```

Cada uma tem tamanho 6. Portanto:

```txt
O03 = O04 = 6(2p-8) = 12p - 48.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_12_12p48.py`
- Resultado: `resultados/auditoria_orbitas_12_12p48.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para todos os pares admissiveis;
2. as componentes dos representantes `196` e `200`;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O03 e O04.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa decomposicao em somas de caracteres,
nao regressao finita.

**Risco de extrapolacao:** esta prova nao fecha O01/O02 nem o bloco inteiro
`(1,2)`.

**Conclusao:** promover O03/O04 a R3.

## Limitacoes

Ainda restam as orbitas O01/O02 de `(1,2)`, com formula experimental `3p-21`.

## Proximo Passo

Provar O01/O02:

```txt
O01 rep 193: 3p-21
O02 rep 194: 3p-21
```
