# Prova das orbitas -24-12u da assinatura (4,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para O03, O04 e O06 do refino `(4,1)`.

## Resumo

Esta nota prova as tres orbitas do refino `(4,1)` com formula:

```txt
O03 = O04 = O06 = -24 - 12u.
```

Cada orbita tem tamanho 6. Os representantes:

```txt
91  = x(x-1)(y-1)z(x-y)
103 = x(x-1)y(z-1)(x-y)
115 = x(x-1)z(z-1)(x-y)
```

valem individualmente:

```txt
-4 - 2u.
```

## Identidades Usadas

No escopo `p == 1 mod 4`, usamos:

```txt
J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

Tambem usamos as somas quadraticas elementares que aparecem ao excluir os
pontos de borda do dominio `D`; elas contribuem `-2` em cada uma das duas
componentes constantes.

## Representante 91

Fixe `x,y` admissiveis e some em `z`. Para:

```txt
91 = x(x-1)(y-1)z(x-y),
```

o peso externo e:

```txt
chi(x(x-1)(y-1)(x-y)).
```

No dominio `D`, a soma interna e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Multiplicando pelo peso externo e somando em `x,y`, as tres componentes sao:

```txt
-2, -2, -2u.
```

Logo:

```txt
S_91 = -4 - 2u.
```

## Representante 103

Para:

```txt
103 = x(x-1)y(z-1)(x-y),
```

o peso externo e:

```txt
chi(x(x-1)y(x-y)).
```

A soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

Novamente, as componentes sao:

```txt
-2, -2, -2u.
```

Portanto:

```txt
S_103 = -4 - 2u.
```

## Representante 115

Para:

```txt
115 = x(x-1)z(z-1)(x-y),
```

fixe `x,z` e some em `y`. O peso externo e:

```txt
chi(x(x-1)z(z-1)).
```

A soma interna e:

```txt
sum_{y notin {0,1,x,z}} chi(x-y)
= -chi(x) - chi(x-1) - chi(x-z).
```

As duas primeiras componentes sao somas quadraticas elementares `-2`; a ultima
e `-J(p)=-2u`. Assim:

```txt
S_115 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O03 = [91, 94, 167, 182, 301, 313]
O04 = [103, 109, 155, 185, 286, 310]
O06 = [115, 124, 143, 188, 271, 307]
```

Como cada orbita tem tamanho 6:

```txt
O03 = O04 = O06 = 6(-4-2u) = -24 - 12u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_41_menos24_menos12u.py`
- Resultado: `resultados/auditoria_orbitas_41_menos24_menos12u.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. formulas internas para cada par admissivel;
2. componentes `[-2,-2,-2u]`;
3. valor restrito dos representantes;
4. somas das tres orbitas completas.

## Red Team

**Risco de analogia indevida:** controlado por auditoria separada para cada
representante, incluindo a formula interna ponto a ponto.

**Risco de dominio:** a prova trabalha no dominio `D`, com as exclusoes
`0,1,x,y` ou `0,1,x,z` explicitadas.

**Risco de normalizacao de `u`:** herdado de `J(p)=2u`, ja promovido a R3 em
`teorias/prova_composicao_j_2u_v1.md`.

**Conclusao:** promover O03, O04 e O06 a R3.

## Limitacoes

Ainda restam no bloco `(4,1)` as orbitas lineares:

```txt
O02/O05/O08 = 6p-42
O07/O09 = 6p-24
```
