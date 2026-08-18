# Prova das orbitas lineares da assinatura (4,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para O02, O05, O07, O08 e O09 do refino `(4,1)`.

## Resumo

Esta nota prova as cinco orbitas lineares restantes do bloco `(4,1)`:

```txt
O02 = 6p - 42
O05 = 6p - 42
O08 = 6p - 42
O07 = 6p - 24
O09 = 6p - 24
```

Os representantes sao:

```txt
87  = x(x-1)y z (x-y)          -> p-7
107 = x(x-1)(y-1)(z-1)(x-y)    -> p-7
118 = (x-1)y z(z-1)(x-y)       -> p-7
117 = x y z(z-1)(x-y)          -> 2p-8
122 = (x-1)(y-1)z(z-1)(x-y)    -> 2p-8
```

## Somas Internas

No dominio `D`, para `x,y` admissiveis:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y),
```

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1),
```

e:

```txt
sum_{z notin {0,1,x,y}} chi(z(z-1))
= -1 - chi(x(x-1)) - chi(y(y-1)).
```

Essas identidades usam as somas completas `sum_z chi(z)=0`,
`sum_z chi(z-1)=0` e `sum_z chi(z(z-1))=-1`, removendo explicitamente os
pontos proibidos.

## Representantes com valor p-7

Para `87`, multiplicando a soma interna por:

```txt
chi(x(x-1)y(x-y)),
```

as componentes sao:

```txt
[-2, p-3, -2].
```

Logo `S_87 = p-7`.

Para `107`, com peso:

```txt
chi(x(x-1)(y-1)(x-y)),
```

e soma interna em `chi(z-1)`, as componentes tambem sao:

```txt
[-2, p-3, -2].
```

Logo `S_107 = p-7`.

Para `118`, com peso:

```txt
chi((x-1)y(x-y)),
```

e soma interna em `chi(z(z-1))`, as componentes sao:

```txt
[p-3, -2, -2].
```

Logo `S_118 = p-7`.

Como O02/O05/O08 tem tamanho 6:

```txt
O02 = O05 = O08 = 6(p-7) = 6p-42.
```

## Representantes com valor 2p-8

Para `117`, com peso:

```txt
chi(xy(x-y)),
```

e soma interna em `chi(z(z-1))`, as componentes sao:

```txt
[-2, p-3, p-3].
```

Logo:

```txt
S_117 = 2p-8.
```

Para `122`, com peso:

```txt
chi((x-1)(y-1)(x-y)),
```

as componentes tambem sao:

```txt
[-2, p-3, p-3].
```

Logo:

```txt
S_122 = 2p-8.
```

Como O07/O09 tem tamanho 3:

```txt
O07 = O09 = 3(2p-8) = 6p-24.
```

## Orbitas Auditadas

```txt
O02 = [87, 93, 151, 181, 285, 309]
O05 = [107, 110, 171, 186, 302, 314]
O07 = [117, 157, 279]
O08 = [118, 121, 158, 173, 283, 295]
O09 = [122, 174, 299]
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_41_lineares.py`
- Resultado: `resultados/auditoria_orbitas_41_lineares.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. as formulas internas em `z`;
2. componentes de cada representante;
3. valores restritos via Hadamard no dominio `D`;
4. totais das cinco orbitas.

## Red Team

**Risco de ajuste numerico:** controlado; a prova nao usa interpolacao.

**Risco de dominio:** os quatro pontos removidos `0,1,x,y` aparecem
explicitamente nas somas internas.

**Risco de extrapolacao:** a prova fecha apenas as orbitas lineares de `(4,1)`;
a consolidacao agregada ainda deve ser auditada separadamente.

**Conclusao:** promover O02, O05, O07, O08 e O09 a R3.

## Proximo Passo

Consolidar as 9 orbitas do bloco `(4,1)` em uma prova agregada R3.
