# Prova das orbitas 6p-42 do bloco L0

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O07, O09, O14 e O15 do refino L0 `(2,1)/(3,1)`.

## Resumo

Esta nota prova as quatro orbitas `6p-42` do refino L0:

```txt
O07 rep 81: x*z*(x-y)             -> 6p-42
O09 rep 83: x*(x-1)*z*(x-y)       -> 6p-42
O14 rep 98: (x-1)*(z-1)*(x-y)     -> 6p-42
O15 rep 99: x*(x-1)*(z-1)*(x-y)   -> 6p-42
```

Cada representante vale `p-7` no dominio restrito `D`; cada orbita tem tamanho
6, portanto cada orbita vale `6p-42`.

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Somas Internas

Para os reps `81` e `83`, a soma em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Para os reps `98` e `99`, a soma em `z-1` e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

Essas identidades usam `sum_z chi(z)=sum_z chi(z-1)=0`; os termos removidos
`z=0,1,x,y` sao explicitamente descontados.

## Representantes

Para `81`, multiplicando por `chi(x(x-y))`, as componentes sao:

```txt
[p-3, -2, -2].
```

Logo:

```txt
S_81 = p-7.
```

Para `83`, multiplicando por `chi(x(x-1)(x-y))`, as componentes sao:

```txt
[-2, p-3, -2].
```

Logo:

```txt
S_83 = p-7.
```

Para `98`, multiplicando por `chi((x-1)(x-y))`, as componentes sao:

```txt
[p-3, -2, -2].
```

Logo:

```txt
S_98 = p-7.
```

Para `99`, multiplicando por `chi(x(x-1)(x-y))`, as componentes sao:

```txt
[-2, p-3, -2].
```

Logo:

```txt
S_99 = p-7.
```

## Orbitas

As orbitas auditadas sao:

```txt
O07 = [81, 84, 133, 148, 261, 273]
O09 = [83, 92, 135, 180, 269, 305]
O14 = [98, 104, 138, 168, 266, 290]
O15 = [99, 108, 139, 184, 270, 306]
```

Cada orbita tem tamanho 6, entao:

```txt
O07 = O09 = O14 = O15 = 6(p-7) = 6p-42.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_6p42_l0.py`
- Resultado: `resultados/auditoria_orbitas_6p42_l0.txt`
- Status: `PASSOU`

A auditoria verifica:

1. formulas internas em `z` para todos os pares admissiveis;
2. componentes de cada representante;
3. valores restritos dos representantes via Hadamard no dominio `D`;
4. totais das quatro orbitas.

## Red Team

**Risco de dominio:** os pontos proibidos `z=0,1,x,y` sao removidos nas somas
internas.

**Risco de ajuste numerico:** a formula nao vem do ajuste R1; vem das
componentes `[p-3,-2,-2]` ou `[-2,p-3,-2]`.

**Risco de extrapolacao:** esta prova nao fecha as orbitas `12p-48`, `6p-24`
nem a orbita quadratica O03.

**Conclusao:** promover O07/O09/O14/O15 a R3.

## Limitacoes

Restam, no refino L0 `(2,1)/(3,1)`, as orbitas lineares `12p-48`, `6p-24` e a
orbita quadratica O03.

## Proximo Passo

Provar as orbitas `6p-24`:

```txt
O02 rep 69
O05 rep 74
O10 rep 85
O18 rep 106
```
