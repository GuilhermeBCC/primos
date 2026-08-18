# Prova das orbitas comuns (2,0)/(4,0) com formula 12p-48

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para as orbitas O03 das assinaturas `(2,0)` e `(4,0)`.

## Resumo

Esta nota prova as duas orbitas comuns detectadas no refino das bordas puras:

```txt
(2,0) O03 = [6, 9, 18, 24, 33, 36]          = 12p - 48
(4,0) O03 = [27, 30, 39, 45, 54, 57]        = 12p - 48
```

Cada orbita tem tamanho 6. Basta mostrar que os representantes `6` e `27`
valem `2p-8`.

## Representante 6

O mask `6` corresponde a:

```txt
(x-1)y.
```

No dominio `D`, para cada par valido `(x,y)`, o terceiro ponto `z` pode assumir
`p-4` valores, pois deve evitar `0,1,x,y`.

Logo o representante vale:

```txt
(p-4) * sum_{x,y}' chi((x-1)y),
```

onde a linha indica `x,y notin {0,1}` e `x != y`.

Para `x` fixo,

```txt
sum_{y notin {0,1,x}} chi(y) = -1 - chi(x).
```

Assim:

```txt
sum_{x,y}' chi((x-1)y)
= sum_x chi(x-1)(-1-chi(x))
= -sum_x chi(x-1) - sum_x chi(x(x-1)).
```

Como `p == 1 mod 4`, `chi(-1)=1`. Portanto:

```txt
sum_{x notin {0,1}} chi(x-1) = -1
sum_x chi(x(x-1)) = -1
```

e a soma base vale:

```txt
2.
```

Logo:

```txt
rep(6) = 2(p-4) = 2p - 8.
```

Como a orbita tem tamanho 6:

```txt
O03_(2,0) = 6(2p-8) = 12p - 48.
```

## Representante 27

O mask `27` corresponde a:

```txt
x(x-1)(y-1)z.
```

Para `x,y` fixos no dominio de base, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Com peso externo:

```txt
W = chi(x(x-1)(y-1)),
```

o representante se decompõe em:

```txt
-sum W - sum W chi(x) - sum W chi(y).
```

A auditoria confirma e a algebra das somas quadraticas fornece:

```txt
-sum W        = -2
-sum W chi(x)= p - 3
-sum W chi(y)= p - 3
```

Portanto:

```txt
rep(27) = -2 + (p-3) + (p-3) = 2p - 8.
```

Como a orbita tem tamanho 6:

```txt
O03_(4,0) = 6(2p-8) = 12p - 48.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_20_40_12p48.py`
- Resultado: `resultados/auditoria_orbitas_20_40_12p48.txt`
- Status: `PASSOU`

A auditoria verifica, para 14 primos:

```txt
rep6_base = 2
rep6_total = 2p - 8
rep27_partes = [-2, p-3, p-3]
rep27_total = 2p - 8
O03_(2,0) = 12p - 48
O03_(4,0) = 12p - 48
```

## Red Team

**Risco de dupla contagem:** as orbitas foram herdadas do refino orbital e
auditadas via soma direta Hadamard.

**Risco de transferir formula por dualidade sem prova:** evitado. Os dois
representantes foram auditados separadamente.

**Risco de esquecer as exclusoes do dominio `D`:** controlado pelas somas
internas, que removem explicitamente `0,1,x,y`.

**Conclusao:** promover O03 de `(2,0)` e O03 de `(4,0)` a R3.

## Limitacoes

Esta prova fecha apenas a orbita comum `12p-48`. As orbitas quadraticas
`-3p^2+21p-36` e as orbitas lineares `3p-21` de `(4,0)` ainda precisam de
provas dedicadas.

## Proximo Passo

Provar as orbitas quadraticas puras:

```txt
(2,0) O01/O02/O04
(4,0) O01
```

todas com formula `-3p^2+21p-36`.
