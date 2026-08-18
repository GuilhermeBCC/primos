# Prova das orbitas constantes L0

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O12, O16 e O19 do refino L0 `(2,1)/(3,1)`.

## Resumo

Esta nota prova as tres orbitas constantes do refino L0:

```txt
O12 rep  90: (x-1)(y-1)z(x-y)      -> -18
O16 rep 101: xy(z-1)(x-y)          -> -18
O19 rep 112: z(z-1)(x-y)           -> -18
```

Cada representante vale `-6` no dominio restrito `D`; cada orbita tem tamanho
3, portanto cada orbita vale `-18`.

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Lemas de Soma Interna

Para `x,y notin {0,1}` e `x != y`, removendo `z=0,1,x,y`:

```txt
sum chi(z) = -1 - chi(x) - chi(y),
```

pois `sum_z chi(z)=0`.

Tambem:

```txt
sum chi(z-1) = -1 - chi(x-1) - chi(y-1),
```

pois `sum_z chi(z-1)=0` e `chi(-1)=1` para `p == 1 mod 4`.

Por fim:

```txt
sum chi(z(z-1)) = -1 - chi(x(x-1)) - chi(y(y-1)),
```

pois `sum_z chi(z(z-1))=-1` para quadratica nao degenerada; os termos
`z=0,1` contribuem zero.

## Representantes

Para o rep `90`, a soma interna em `z` e multiplicada por:

```txt
chi((x-1)(y-1)(x-y)).
```

As tres componentes sao:

```txt
[-2, -2, -2].
```

Logo:

```txt
S_90 = -6.
```

Para o rep `101`, a soma interna em `z-1` e multiplicada por:

```txt
chi(xy(x-y)).
```

As tres componentes tambem sao:

```txt
[-2, -2, -2].
```

Logo:

```txt
S_101 = -6.
```

Para o rep `112`, a soma interna em `z(z-1)` e multiplicada por:

```txt
chi(x-y).
```

As tres componentes sao:

```txt
[-2, -2, -2].
```

Logo:

```txt
S_112 = -6.
```

## Orbitas

As orbitas auditadas sao:

```txt
O12 = [90, 166, 297]
O16 = [101, 153, 278]
O19 = [112, 140, 259]
```

Como cada orbita tem tamanho 3:

```txt
O12 = O16 = O19 = 3(-6) = -18.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_constantes_l0.py`
- Resultado: `resultados/auditoria_orbitas_constantes_l0.txt`
- Status: `PASSOU`

A auditoria verifica:

1. formulas internas em `z` para todos os pares admissiveis;
2. componentes `[-2,-2,-2]` de cada representante;
3. valores restritos dos representantes via Hadamard no dominio `D`;
4. totais das tres orbitas.

## Red Team

**Risco de dominio:** os pontos removidos `z=0,1,x,y` aparecem
explicitamente nas formulas internas.

**Risco de simetria orbital:** a auditoria soma todos os masks de cada orbita,
nao apenas o representante.

**Risco de extrapolacao:** esta prova nao fecha as demais 18 orbitas do refino
L0.

**Conclusao:** promover O12/O16/O19 a R3.

## Limitacoes

As orbitas lineares e a orbita quadratica O03 do refino L0 continuam pendentes.

## Proximo Passo

Provar as orbitas `6p-42` do mesmo refino:

```txt
O07 rep 81
O09 rep 83
O14 rep 98
O15 rep 99
```
