# Prova agregada da classe triangulo com bordas

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para a soma agregada da classe `triangulo_de_diferencas_com_bordas`.

## Resumo

A classe `triangulo_de_diferencas_com_bordas` contem 42 masks agrupados em 13
orbitas sob permutacao de `x,y,z`. As 13 orbitas ja foram provadas localmente em
R3; somando as formulas:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```

Equivalente:

```txt
S_triangulo_bordas = 36(p-7) + 4u(p-10).
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Decomposicao Orbital

As orbitas e valores usados sao:

```txt
O01: -6
O02: 6p-24
O03: 6p-24
O04: 6p-24
O05: -12-6u
O06: 6p-42
O07: 6p-42
O08: -12-6u
O09: 6p-42
O10: 2u(p-4)
O11: -12-6u
O12: -12-6u
O13: 2u(p-4)
```

Somando os termos polinomiais:

```txt
(O02+O03+O04) + (O06+O07+O09) + O01
= 3(6p-24) + 3(6p-42) - 6
= 36p - 204.
```

Somando os termos com `u`:

```txt
O05+O08+O11+O12+O10+O13
= 4(-12-6u) + 2(2u(p-4))
= -48 + 4up - 40u.
```

Logo:

```txt
S_triangulo_bordas
= (36p - 204) + (-48 + 4up - 40u)
= 36p - 252 + 4u(p-10).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_triangulo_bordas.py`
- Resultado: `resultados/auditoria_agregada_triangulo_bordas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. que os 42 masks sao unicos;
2. o valor de cada uma das 13 orbitas;
3. a soma agregada por orbitas;
4. a soma direta dos 42 masks pelo Hadamard no dominio `D`.

## Red Team

**Risco de dupla contagem:** mitigado pela checagem `masks_total=42` e
`masks_unicos=42`.

**Risco de erro de agregacao:** mitigado por comparar soma por orbitas e soma
direta dos 42 masks.

**Risco de extrapolacao:** esta prova cobre apenas a classe triangular
`(v,3)`, `v <= 3`; nao fecha o complemento completo dos 512 masks.

**Conclusao:** promover a soma agregada da classe triangular a R3.

## Limitacoes

Ainda falta recomputar o mapa complementar global incorporando este bloco como
unidade fechada. O resultado nao altera o bloco central `15T5-42u-84`.

## Proximo Passo

Atualizar o mapa de complemento dos 512 masks com:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```
