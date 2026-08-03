# Prova das orbitas lineares finais da assinatura (2,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01, O03, O04 e O06 do refino `(2,2)`.

## Resumo

Esta nota prova as quatro orbitas lineares finais da assinatura `(2,2)`:

```txt
O01 rep 195: x(x-1)(x-y)(x-z)        -> 9p-27
O03 rep 198: (x-1)y(x-y)(x-z)        -> 6p-42
O04 rep 201: x(y-1)(x-y)(x-z)        -> 6p-42
O06 rep 204: y(y-1)(x-y)(x-z)        -> 6p-42
```

Os representantes valem:

```txt
S_195 = 3p - 9,
S_198 = S_201 = S_204 = p - 7.
```

Como O01 tem tamanho 3 e O03/O04/O06 tem tamanho 6:

```txt
O01 = 9p - 27,
O03 = O04 = O06 = 6p - 42.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Soma Interna Comum

Para todos os quatro representantes, fixando `x != 0,1` e
`y != 0,1,x`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

Isto vem da soma completa `sum_z chi(x-z)=0`, removendo `z=0,1,y`; o termo
`z=x` e zero.

## Componentes dos Representantes

Multiplicando a soma interna pelos pesos externos:

```txt
195: chi(x(x-1)(x-y))
198: chi((x-1)y(x-y))
201: chi(x(y-1)(x-y))
204: chi(y(y-1)(x-y))
```

as componentes auditadas sao:

```txt
195: [p-3, p-3, p-3]
198: [-2, p-3, -2]
201: [p-3, -2, -2]
204: [-2, -2, p-3]
```

Portanto:

```txt
S_195 = 3p - 9,
S_198 = S_201 = S_204 = p - 7.
```

## Orbitas

As orbitas sao:

```txt
O01 = [195, 332, 432]
O03 = [198, 210, 329, 344, 417, 420]
O04 = [201, 225, 326, 356, 402, 408]
O06 = [204, 240, 323, 368, 387, 396]
```

Logo:

```txt
O01 = 3(3p-9) = 9p-27,
O03 = O04 = O06 = 6(p-7) = 6p-42.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_22_lineares_finais.py`
- Resultado: `resultados/auditoria_orbitas_22_lineares_finais.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para todos os pares admissiveis;
2. as componentes de cada representante;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O01/O03/O04/O06.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa decomposicao em somas de caracteres,
nao regressao finita.

**Risco de mistura orbital:** O01 tem tamanho 3 e O03/O04/O06 tem tamanho 6; a
auditoria checa esses tamanhos pelos masks completos.

**Conclusao:** promover O01/O03/O04/O06 a R3.

## Limitacoes

Esta prova fecha as orbitas restantes de `(2,2)`, mas a promocao do bloco
agregado exige auditoria agregada separada.

## Proximo Passo

Consolidar as 9 orbitas da assinatura `(2,2)` em prova agregada R3.
