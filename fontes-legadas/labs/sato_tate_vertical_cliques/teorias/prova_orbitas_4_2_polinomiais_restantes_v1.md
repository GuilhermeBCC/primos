# Prova das orbitas (4,2) polinomiais restantes

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O09.

## Resumo

Esta nota prova as duas orbitas `(4,2)` polinomiais que restavam apos o bloco
`p-7`:

```txt
O03 rep 219, tamanho 6: 12p - 48
O09 rep 252, tamanho 3: 9p - 27
```

No dominio restrito `D`, os representantes valem:

```txt
S_219 = 2p - 8,
S_252 = 3p - 9.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Proposicao 1 - Rep 219

O representante e

```txt
M_219 = chi(x(x-1)(y-1)z(x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e a mesma do bloco
`p-7`:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x(x-1)(y-1)(x-y))`, obtemos tres
componentes:

```txt
C_1 = - sum chi(x(x-1)(y-1)(x-y))                    = -2,
C_2 = - sum chi(x(x-1)(y-1)(x-y)) chi(x-1)            = p-3,
C_3 = - sum chi(x(x-1)(y-1)(x-y)) chi(y(x-y))         = p-3.
```

Logo

```txt
S_219 = -2 + (p-3) + (p-3) = 2p - 8.
```

Como O03 tem tamanho 6:

```txt
O03 = 6(2p-8) = 12p - 48.
```

## Proposicao 2 - Rep 252

O representante e

```txt
M_252 = chi(y(y-1)z(z-1)(x-y)(x-z)).
```

Agora fixamos `y,z notin {0,1}`, `y != z`, e somamos em `x`:

```txt
sum_{x notin {0,1,y,z}} chi((x-y)(x-z))
= -1 - chi(yz) - chi((1-y)(1-z)).
```

Multiplicando pelo peso externo `chi(y(y-1)z(z-1))`, as tres componentes sao:

```txt
D_1 = - sum chi(y(y-1)z(z-1))                         = p-3,
D_2 = - sum chi(y(y-1)z(z-1)) chi(yz)                 = p-3,
D_3 = - sum chi(y(y-1)z(z-1)) chi((1-y)(1-z))         = p-3.
```

Portanto

```txt
S_252 = 3(p-3) = 3p - 9.
```

Como O09 tem tamanho 3:

```txt
O09 = 3(3p-9) = 9p - 27.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para rep `219`;
2. a formula interna em `x` para rep `252`;
3. as componentes `[-2,p-3,p-3]` e `[p-3,p-3,p-3]`;
4. os valores restritos dos reps `219` e `252`;
5. os totais orbitais O03 e O09.

## Red Team

**Risco de artefato:** o mesmo risco dos blocos anteriores: misturar soma
completa com soma restrita. A prova trabalha diretamente em `D`.

**Risco de sinal:** as orbitas por permutacao usam `chi(-1)=1`; o escopo segue
`p == 1 mod 4`.

**Conclusao:** promover O03 e O09 a R3.

## Limitacoes

Restam apenas as duas orbitas `(4,2)` com termo `u`:

```txt
O04 rep 221: -24 - 12u
O08 rep 238: -24 - 12u
```

## Proximo Passo

Provar O04/O08. A expectativa e que uma das componentes bidimensionais deixe de
ser polinomial e exponha o momento `J=2u`.
