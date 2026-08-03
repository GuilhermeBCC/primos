# Prova das orbitas lineares da assinatura (1,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O04 do refino `(1,1)`.

## Resumo

Esta nota prova as duas orbitas lineares restantes do refino `(1,1)`:

```txt
O03 rep 80: z(x-y),       orbita [80, 132, 257]
O04 rep 96: (z-1)(x-y),   orbita [96, 136, 258]
```

Cada representante vale:

```txt
2p - 8.
```

Como cada orbita tem tamanho 3:

```txt
O03 = O04 = 6p - 24.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

Para `p == 1 mod 4`, usamos `chi(-1)=1`.

## Componentes Basais

Em ambos os representantes aparece o fator:

```txt
A = chi(x-y).
```

Para cada `x != 0,1`,

```txt
sum_{y != 0,1,x} chi(x-y) = -chi(x) - chi(x-1).
```

Somando em `x != 0,1`:

```txt
sum A = 2.
```

Tambem:

```txt
sum chi(x)A = 3-p,
sum chi(y)A = 3-p,
sum chi(x-1)A = 3-p,
sum chi(y-1)A = 3-p.
```

Estas identidades seguem da soma completa `sum_t chi(t)=0` e da soma quadratica
completa:

```txt
sum_x chi(x(x-1)) = -1.
```

## Prova do Representante 80

O representante `80` e:

```txt
S_80 = sum_D chi(z(x-y)).
```

Fixe `x,y` admissiveis. A soma interna em `z`, com
`z != 0,1,x,y`, e:

```txt
sum chi(z) = -1 - chi(x) - chi(y).
```

Logo:

```txt
S_80 = sum A(-1 - chi(x) - chi(y))
     = -sum A - sum chi(x)A - sum chi(y)A.
```

Substituindo os componentes:

```txt
S_80 = -2 - (3-p) - (3-p)
     = 2p - 8.
```

## Prova do Representante 96

O representante `96` e:

```txt
S_96 = sum_D chi((z-1)(x-y)).
```

Fixe `x,y` admissiveis. A soma interna em `z`, com
`z != 0,1,x,y`, e:

```txt
sum chi(z-1) = -1 - chi(x-1) - chi(y-1).
```

Logo:

```txt
S_96 = sum A(-1 - chi(x-1) - chi(y-1))
     = -sum A - sum chi(x-1)A - sum chi(y-1)A.
```

Substituindo os componentes:

```txt
S_96 = -2 - (3-p) - (3-p)
     = 2p - 8.
```

## Orbitas

Como O03 e O04 tem tamanho 3:

```txt
O03 = 3 S_80 = 6p - 24,
O04 = 3 S_96 = 6p - 24.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_11_lineares.py`
- Resultado: `resultados/auditoria_orbitas_11_lineares.txt`
- Status: `PASSOU`

A auditoria verifica em 14 primos:

1. as somas internas em `z` para cada par `(x,y)`;
2. os componentes `sum A`, `sum chi(x)A`, `sum chi(y)A`,
   `sum chi(x-1)A`, `sum chi(y-1)A`;
3. os valores diretos dos representantes `80` e `96` via Hadamard;
4. as somas diretas das orbitas O03 e O04.

## Red Team

**Risco de dominio:** controlado explicitamente pelas exclusoes
`0,1,x,y`.

**Risco de ajuste numerico:** a formula linear foi derivada por somas completas
de caracteres, nao por regressao.

**Risco de sinal:** a auditoria checa separadamente os componentes `2` e `3-p`.

**Conclusao:** promover O03/O04 a R3.

## Limitacoes

Esta prova fecha as orbitas lineares de `(1,1)`. Ainda falta a consolidacao
agregada do bloco para registrar `(1,1)` inteiro como R3.

## Proximo Passo

Consolidar as quatro orbitas de `(1,1)`:

```txt
O01 + O02 + O03 + O04 = -12p^2 + 96p - 192.
```
