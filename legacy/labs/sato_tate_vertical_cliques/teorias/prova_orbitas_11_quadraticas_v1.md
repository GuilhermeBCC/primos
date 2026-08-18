# Prova das orbitas quadraticas da assinatura (1,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O01 e O02 do refino `(1,1)`.

## Resumo

Esta nota prova as duas orbitas quadraticas do refino `(1,1)`:

```txt
O01 rep 65: x(x-y),       orbita [65, 68, 129, 144, 260, 272]
O02 rep 66: (x-1)(x-y),   orbita [66, 72, 130, 160, 264, 288]
```

Cada representante vale:

```txt
-(p-3)(p-4) = -p^2 + 7p - 12.
```

Como cada orbita tem tamanho 6:

```txt
O01 = O02 = -6p^2 + 42p - 72.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

Para `p == 1 mod 4`, usamos `chi(-1)=1`.

## Prova do Representante 65

O representante `65` e:

```txt
S_65 = sum_D chi(x(x-y)).
```

O peso nao depende de `z`. Fixe `x,y` com

```txt
x != 0,1,
y != 0,1,x.
```

No dominio `D`, a variavel `z` deve evitar:

```txt
z = 0, 1, x, y.
```

Esses quatro valores sao distintos sob as restricoes acima. Logo ha exatamente
`p-4` escolhas admissiveis de `z`.

Assim,

```txt
S_65 = (p-4) E_65,
```

onde

```txt
E_65 = sum_{x != 0,1} sum_{y != 0,1,x} chi(x(x-y)).
```

Para cada `x != 0,1`,

```txt
sum_{y != 0,1,x} chi(x-y)
  = -chi(x) - chi(x-1),
```

pois a soma completa `sum_y chi(x-y)` vale `0`, e os termos removidos nao nulos
sao `y=0` e `y=1`. O termo `y=x` tem valor `chi(0)=0`.

Multiplicando por `chi(x)`:

```txt
sum_{y != 0,1,x} chi(x(x-y))
  = -1 - chi(x(x-1)).
```

Somando em `x != 0,1`,

```txt
E_65 = -(p-2) - sum_{x != 0,1} chi(x(x-1)).
```

A soma quadratica completa `sum_x chi(x(x-1))` vale `-1`; os pontos `x=0,1`
contribuem `0`. Portanto:

```txt
E_65 = -(p-2) - (-1) = 3-p.
```

Logo:

```txt
S_65 = (p-4)(3-p) = -(p-3)(p-4).
```

## Prova do Representante 66

O representante `66` e:

```txt
S_66 = sum_D chi((x-1)(x-y)).
```

Novamente o peso nao depende de `z`, entao:

```txt
S_66 = (p-4) E_66,
```

com

```txt
E_66 = sum_{x != 0,1} sum_{y != 0,1,x} chi((x-1)(x-y)).
```

Usando a mesma identidade interna:

```txt
sum_{y != 0,1,x} chi(x-y)
  = -chi(x) - chi(x-1).
```

Multiplicando por `chi(x-1)`:

```txt
sum_{y != 0,1,x} chi((x-1)(x-y))
  = -chi(x(x-1)) - 1.
```

Assim:

```txt
E_66 = -sum_{x != 0,1} chi(x(x-1)) - (p-2)
     = 3-p.
```

Portanto:

```txt
S_66 = (p-4)(3-p) = -(p-3)(p-4).
```

## Orbitas

Como O01 e O02 tem tamanho 6:

```txt
O01 = 6 S_65 = -6(p-3)(p-4) = -6p^2 + 42p - 72,
O02 = 6 S_66 = -6(p-3)(p-4) = -6p^2 + 42p - 72.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_11_quadraticas.py`
- Resultado: `resultados/auditoria_orbitas_11_quadraticas.txt`
- Status: `PASSOU`

A auditoria verifica em 14 primos:

1. a identidade interna por `x`;
2. a contagem de `p-4` escolhas admissiveis de `z`;
3. os valores diretos dos representantes `65` e `66` via Hadamard;
4. as somas diretas das orbitas O01 e O02.

## Red Team

**Risco de dominio:** controlado explicitamente pelas exclusoes
`0,1,x,y`.

**Risco de ajuste numerico:** a formula quadratica foi derivada por soma de
caracteres e contagem de fibras, nao por regressao.

**Risco de sinal:** a auditoria checa `E_65=E_66=3-p` e os valores diretos no
dominio `D`.

**Conclusao:** promover O01/O02 a R3.

## Limitacoes

Esta prova fecha apenas as duas orbitas quadraticas de `(1,1)`. As orbitas
lineares O03/O04 ainda exigem prova local antes de consolidar o bloco.

## Proximo Passo

Provar as orbitas lineares:

```txt
O03 rep 80: z(x-y)
O04 rep 96: (z-1)(x-y)
```

Formula experimental:

```txt
O03 = O04 = 6p - 24.
```
