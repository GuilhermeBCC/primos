# Prova das orbitas pequenas da assinatura (3,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03, O04, O05 e O06 do refino `(3,0)`.

## Resumo

Esta nota prova as quatro orbitas pequenas da assinatura `(3,0)`:

```txt
O03 rep 21: x y z                 -> 3p-9
O04 rep 22: (x-1) y z             -> 3p-21
O05 rep 26: (x-1)(y-1) z          -> 3p-21
O06 rep 42: (x-1)(y-1)(z-1)       -> 3p-9
```

Os representantes valem:

```txt
S_21 = S_42 = 3p - 9,
S_22 = S_26 = p - 7.
```

Como O03/O06 tem tamanho 1 e O04/O05 tem tamanho 3:

```txt
O03 = O06 = 3p - 9,
O04 = O05 = 3p - 21.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Somas Internas

Para os representantes `21`, `22` e `26`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z) = -1 - chi(x) - chi(y).
```

Para o representante `42`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1) = -1 - chi(x-1) - chi(y-1).
```

Ambas seguem de `sum_z chi(z)=0` ou `sum_z chi(z-1)=0`, removendo os termos
admissivelmente proibidos.

## Componentes dos Representantes

Multiplicando pelas partes externas:

```txt
21: chi(xy)
22: chi((x-1)y)
26: chi((x-1)(y-1))
42: chi((x-1)(y-1))
```

as componentes auditadas sao:

```txt
21: [p-3, p-3, p-3]
22: [-2, -2, p-3]
26: [p-3, -2, -2]
42: [p-3, p-3, p-3]
```

Portanto:

```txt
S_21 = S_42 = 3p - 9,
S_22 = S_26 = p - 7.
```

## Orbitas

As orbitas sao:

```txt
O03 = [21]
O04 = [22, 25, 37]
O05 = [26, 38, 41]
O06 = [42]
```

Logo:

```txt
O03 = 3p - 9,
O04 = 3(p-7) = 3p - 21,
O05 = 3(p-7) = 3p - 21,
O06 = 3p - 9.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_30_pequenas.py`
- Resultado: `resultados/auditoria_orbitas_30_pequenas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` ou `z-1`;
2. as componentes de cada representante;
3. os valores restritos dos representantes via Hadamard;
4. as somas diretas das orbitas O03/O04/O05/O06.

## Red Team

**Risco de dominio:** as exclusoes `z=0,1,x,y` sao verificadas ponto a ponto.

**Risco de ajuste numerico:** a prova usa somas elementares de caracteres, nao
regressao finita.

**Risco de estabilizador:** O03/O06 sao orbitas unitarias e O04/O05 tem tamanho
3; a auditoria checa os masks orbitais completos.

**Conclusao:** promover O03/O04/O05/O06 a R3.

## Limitacoes

Esta prova fecha as orbitas locais de `(3,0)`, mas a promocao agregada do bloco
deve ser registrada separadamente.

## Proximo Passo

Consolidar as 6 orbitas da assinatura `(3,0)` em prova agregada R3.
