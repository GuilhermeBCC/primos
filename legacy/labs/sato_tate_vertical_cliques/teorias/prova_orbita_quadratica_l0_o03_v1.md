# Prova da orbita quadratica L0 O03

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 do refino L0 `(2,1)`.

## Resumo

Esta nota prova a unica orbita quadratica do refino L0 `(2,1)/(3,1)`:

```txt
O03 rep 70: (x-1)y(x-y)
O03 = [70, 73, 146, 161, 280, 292]
```

O representante vale:

```txt
S_70 = -(p-3)(p-4) = -p^2 + 7p - 12.
```

Como a orbita tem tamanho 6:

```txt
O03 = -6p^2 + 42p - 72.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Prova do Representante

O rep `70` nao depende de `z`. Para cada par admissivel `x,y`, existem
exatamente `p-4` escolhas admissiveis de `z`, pois sao removidos
`z=0,1,x,y`.

Logo:

```txt
S_70 = (p-4) A,
```

onde

```txt
A = sum_{y != 0,1} sum_{x != 0,1,y} chi((x-1)y(x-y)).
```

Fixe `y != 0,1`. Como `y` e constante:

```txt
sum_x chi((x-1)y(x-y))
= chi(y) sum_x chi((x-1)(x-y)).
```

A soma completa em `x` da quadratica nao degenerada `(x-1)(x-y)` vale `-1`.
No dominio restrito removemos `x=0,1,y`; os termos `x=1` e `x=y` sao zero.
O termo removido em `x=0` e:

```txt
chi(y) chi((-1)(-y)) = chi(y) chi(y) = 1.
```

Portanto, para cada `y != 0,1`:

```txt
sum_{x != 0,1,y} chi((x-1)y(x-y)) = -chi(y) - 1.
```

Somando em `y`:

```txt
A = -sum_{y != 0,1} chi(y) - (p-2).
```

Como `sum_{y in F_p} chi(y)=0` e `chi(1)=1`,

```txt
sum_{y != 0,1} chi(y) = -1.
```

Logo:

```txt
A = 1 - (p-2) = -(p-3).
```

Assim:

```txt
S_70 = (p-4)(-(p-3)) = -(p-3)(p-4).
```

## Orbita

Como O03 tem seis masks:

```txt
O03 = 6 S_70
    = -6(p-3)(p-4)
    = -6p^2 + 42p - 72.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbita_quadratica_l0_o03.py`
- Resultado: `resultados/auditoria_orbita_quadratica_l0_o03.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a soma interna em `x` para cada `y`;
2. o valor externo `A=-(p-3)`;
3. o representante `S_70=-(p-3)(p-4)`;
4. a soma direta da orbita O03 via Hadamard;
5. a mesma O03 por diferenca do agregado `(2,1)` menos as orbitas ja provadas.

## Red Team

**Risco de dominio:** a contagem `p-4` e a remocao de `x=0,1,y` aparecem
explicitamente.

**Risco de ajuste numerico:** a formula quadratica foi derivada por soma
quadratica completa, nao por regressao.

**Risco de circularidade:** a auditoria usa a diferenca agregada apenas como
controle; a prova principal e direta no representante.

**Conclusao:** promover O03 a R3.

## Limitacoes

Esta prova fecha o refino L0 `(2,1)/(3,1)`, mas nao fecha os outros blocos L0
do mapa v2.

## Proximo Passo

Consolidar as 21 orbitas do refino L0 `(2,1)/(3,1)` em uma prova agregada R3.
