# Prova das orbitas (5,1) com formula 6p-42

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O04 do refino `(5,1)`.

## Resumo

Esta nota prova as duas orbitas de tamanho 6 da assinatura `(5,1)`:

```txt
O03 rep 119: x(x-1)y z(z-1)(x-y),       orbita [119, 125, 159, 189, 287, 311]
O04 rep 123: x(x-1)(y-1)z(z-1)(x-y),   orbita [123, 126, 175, 190, 303, 315]
```

Cada representante vale:

```txt
p - 7.
```

Como cada orbita tem tamanho 6:

```txt
O03 = O04 = 6p - 42.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Soma Interna Comum

Para os reps `119` e `123`, a soma interna comum em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z(z-1))
= -1 - chi(x(x-1)) - chi(y(y-1)).
```

Isto segue de

```txt
sum_z chi(z(z-1)) = -1,
```

removendo os termos `z=x` e `z=y`; os termos `z=0,1` sao zero.

## Representante 119

O representante `119` e:

```txt
S_119 = sum_D chi(x(x-1)y z(z-1)(x-y)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi(x(x-1)y(x-y)),
```

as componentes sao:

```txt
[-2, p-3, -2].
```

Logo:

```txt
S_119 = -2 + (p-3) - 2 = p - 7.
```

## Representante 123

O representante `123` e:

```txt
S_123 = sum_D chi(x(x-1)(y-1)z(z-1)(x-y)).
```

Multiplicando a soma interna comum pelo peso externo

```txt
chi(x(x-1)(y-1)(x-y)),
```

as componentes tambem sao:

```txt
[-2, p-3, -2].
```

Logo:

```txt
S_123 = -2 + (p-3) - 2 = p - 7.
```

## Orbitas

As orbitas sao:

```txt
O03 = [119, 125, 159, 189, 287, 311]
O04 = [123, 126, 175, 190, 303, 315]
```

Cada uma tem tamanho 6. Portanto:

```txt
O03 = O04 = 6(p-7) = 6p - 42.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_51_6p42.py`
- Resultado: `resultados/auditoria_orbitas_51_6p42.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para todos os pares admissiveis;
2. os componentes dos representantes `119` e `123`;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O03 e O04.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa decomposicao em somas de caracteres,
nao regressao finita.

**Risco de extrapolacao:** esta prova fecha O03/O04, mas a consolidacao do
bloco `(5,1)` deve ser registrada separadamente.

**Conclusao:** promover O03/O04 a R3.

## Limitacoes

Esta prova nao atualiza automaticamente o agregado `(5,1)`.

## Proximo Passo

Consolidar as quatro orbitas da assinatura `(5,1)` em prova agregada R3:

```txt
2(-12-6u) + 2(6p-42) = 12p - 108 - 12u.
```
