# Prova local das orbitas polinomiais finais do saldo v12

## Autor

Guilherme Farias Lima

## Status

Proposicao validada localmente.

## Nivel de Rigor

R3 local.

## Hipotese Central

As quatro orbitas polinomiais restantes do saldo v12 fecham por contagens
elementares no dominio restrito `D`, sem `u` nem `T5`.

## Orbitas

| Orbita | Masks | Formula |
| --- | --- | --- |
| O01 | `[0]` | `p^3 - 9p^2 + 26p - 24` |
| O02 | `[63]` | `3p - 9` |
| O03 | `[64,128,256]` | `6p - 24` |
| O05 | `[192,320,384]` | `-3p^2 + 21p - 36` |

## Desenvolvimento

### O01: mask vazio

O mask `0` conta diretamente o dominio:

```txt
|D| = (p-2)(p-3)(p-4) = p^3 - 9p^2 + 26p - 24.
```

### O02: todos os fatores de vertices

Para `f(t)=chi(t(t-1))` em `A=F_p\{0,1\}`:

```txt
sum_A f = -1,  sum_A f^2 = p-2,  sum_A f^3 = -1.
```

A soma ordenada sobre triplas distintas e:

```txt
(sum f)^3 - 3(sum f)(sum f^2) + 2sum f^3
= -1 + 3(p-2) - 2
= 3p - 9.
```

### O03: um fator de par

Para o representante `64`, fixe `y != 0,1`. Entao:

```txt
sum_{x != 0,1,y} chi(x-y) = -chi(y) - chi(y-1).
```

Somando em `y`:

```txt
sum_y [-chi(y)-chi(y-1)] = 2.
```

Como ha `p-4` escolhas para `z`, cada representante vale `2p-8`. A orbita tem
tamanho 3:

```txt
O03 = 3(2p-8) = 6p - 24.
```

### O05: dois fatores de par incidentes

Para o representante `192`, fixe `x != 0,1` e some em pares ordenados
distintos `y,z` no conjunto `A_x=F_p\{0,1,x\}`:

```txt
sum_{y != z in A_x} chi(x-y)chi(x-z)
= (sum_{t in A_x} chi(x-t))^2 - |A_x|.
```

Como:

```txt
sum_{t in A_x} chi(x-t) = -chi(x) - chi(x-1),
```

a soma em `x` resulta:

```txt
sum_{x != 0,1} (2 + 2chi(x(x-1)) - (p-3))
= -(p-3)(p-4).
```

Com tres representantes:

```txt
O05 = -3(p-3)(p-4) = -3p^2 + 21p - 36.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_polinomiais_saldo_v12.py`
- Resultado: `resultados/auditoria_orbitas_polinomiais_saldo_v12.txt`
- Status: `PASSOU`
- Escopo: primos da auditoria v12.

## Red Team

**Possivel contraexemplo:** erro por esquecer a exclusao de `0`, `1` ou
diagonais. A auditoria compara forma colapsada, representante direto e soma
Hadamard da orbita.

**Risco de artefato:** baixo; as quatro formulas sao deduzidas por contagens
elementares e verificadas computacionalmente.

**Conclusao:** promover as quatro orbitas polinomiais finais a R3 local.

## Proximo Passo

Combinar esta prova com `prova_orbita_61_u_final_v1.md` em uma auditoria
agregada do saldo v12. Se passar, criar auditoria final dos 512 masks.
