# Prova local da orbita final (6,1) com termo u

## Autor

Guilherme Farias Lima

## Status

Proposicao validada localmente.

## Nivel de Rigor

R3 local, condicionado ao dominio restrito `D` usado no mapa v12 e a identidade
interna R3 `J(p)=2u`.

## Hipotese Central

A orbita final `(6,1)`:

```txt
[127, 191, 319]
```

vale:

```txt
-12 - 6u.
```

O representante `127` deve valer `-4-2u`; a orbita tem tamanho 3 por
permutacao de `x,y,z`.

## Definicoes

Trabalhamos em `p == 1 mod 4`, com `chi(-1)=1`, e no dominio `D` das triplas
ordenadas `(x,y,z)` com:

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z != 0.
```

O representante `127` e:

```txt
S127 = sum_D chi(x(x-1)y(y-1)z(z-1)(x-y)).
```

Usamos a identidade interna:

```txt
J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

## Desenvolvimento

Fixe `x,y` admissiveis. A soma completa em `z` satisfaz:

```txt
sum_z chi(z(z-1)) = -1.
```

Como o dominio restrito remove `z=x` e `z=y` alem de `0,1` (onde o termo ja
zera na soma completa), obtemos:

```txt
sum_{z != 0,1,x,y} chi(z(z-1))
= -1 - chi(x(x-1)) - chi(y(y-1)).
```

Logo:

```txt
S127 =
- sum chi(x(x-1)y(y-1)(x-y))
- sum chi(y(y-1)(x-y))
- sum chi(x(x-1)(x-y)).
```

O primeiro termo e `-J(p)=-2u`.

Para a primeira borda, fixe `y != 0,1`:

```txt
sum_{x != 0,1,y} chi(x-y)
= -chi(-y) - chi(1-y)
= -chi(y) - chi(y-1).
```

Multiplicando por `chi(y(y-1))` e somando em `y != 0,1`:

```txt
sum_y chi(y(y-1))[-chi(y)-chi(y-1)]
= - sum_y chi(y-1) - sum_y chi(y)
= 2.
```

Como a borda aparece com sinal negativo, ela contribui `-2`. A segunda borda e
simetrica e tambem contribui `-2`.

Portanto:

```txt
S127 = -2u - 2 - 2 = -4 - 2u.
```

Como `[127,191,319]` sao as tres imagens por permutacao das variaveis:

```txt
O_(6,1) = 3S127 = -12 - 6u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbita_61_u_final.py`
- Resultado: `resultados/auditoria_orbita_61_u_final.txt`
- Status: `PASSOU`
- Escopo: primos da auditoria v12.

## Red Team

**Possivel contraexemplo:** perder as restricoes de `D` ao substituir
`chi(f)^2` por `1`. A prova preserva explicitamente a remocao de `z=x` e
`z=y`, que gera as duas bordas.

**Risco de artefato:** baixo; a auditoria compara decomposicao colapsada,
representante direto e soma direta da orbita Hadamard.

**Dependencia:** a componente aritmetica usa `J(p)=2u`; se essa identidade for
retratada, esta prova deve ser rebaixada.

**Conclusao:** promover a orbita `[127,191,319]` a R3 local.

## Limitacoes

Esta prova fecha apenas a orbita aritmetica do saldo v12. As quatro orbitas
polinomiais finais ainda precisam de prova local antes da auditoria final dos
512 masks.

## Proximos Testes

1. Provar `[0]`, `[63]`, `[64,128,256]` e `[192,320,384]`.
2. Criar auditoria agregada do saldo v12.
3. Criar auditoria final dos 512 masks.
