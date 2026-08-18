# Prova local das orbitas extremas (1,0) e (5,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada localmente.

## Nivel de Rigor

R3 para as quatro orbitas listadas, condicionado ao dominio `D` usado nas
auditorias anteriores: triplas `(x,y,z)` com todos os nove fatores
`x, x-1, y, y-1, z, z-1, x-y, x-z, y-z` nao nulos.

## Hipotese Central

As orbitas extremas refinadas em `(1,0)/(5,0)` nao exigem termo aritmetico
novo. Elas reduzem a dois lemas locais ja recorrentes:

- representantes `1` e `2`: `-(p-3)(p-4)`;
- representantes `31` e `47`: `p-7`.

## Definicoes

Seja `chi` o caractere quadratico modulo `p`, com `p == 1 mod 4`, e seja `D`
o dominio de triplas sem colisoes nem valores `0/1` nos tres vertices.

As orbitas auditadas sao:

| Assinatura | Orbita | Representante | Masks |
| --- | --- | --- | --- |
| `(1,0)` | O01 | `1` | `[1,4,16]` |
| `(1,0)` | O02 | `2` | `[2,8,32]` |
| `(5,0)` | O01 | `31` | `[31,55,61]` |
| `(5,0)` | O02 | `47` | `[47,59,62]` |

## Desenvolvimento

### Representantes quadraticos `1` e `2`

Para `rep=1`, o termo e `chi(x)`. Fixado `x != 0,1`, ha `p-3` escolhas para
`y` excluindo `0,1,x` e `p-4` escolhas para `z` excluindo `0,1,x,y`.
Logo:

```txt
sum_D chi(x) = (p-3)(p-4) * sum_{x != 0,1} chi(x)
             = -(p-3)(p-4).
```

O caso `rep=2` troca `x` por `x-1`, e a mesma conta da `-(p-3)(p-4)`.
Como cada orbita tem tamanho 3:

```txt
O01 = O02 = -3(p-3)(p-4) = -3p^2 + 21p - 36.
```

### Representantes lineares `31` e `47`

Para `rep=31`, fixe `x,y` com `x,y != 0,1` e `x != y`. O peso externo e
`chi(x(x-1)y(y-1))`. A soma interna em `z` e:

```txt
sum_{z != 0,1,x,y} chi(z) = -1 - chi(x) - chi(y).
```

A auditoria separa as tres partes correspondentes, na ordem
`[-1, -chi(x), -chi(y)]`, e verifica:

```txt
[p-3, -2, -2], total = p-7.
```

Para `rep=47`, a soma interna usa `chi(z-1)`:

```txt
sum_{z != 0,1,x,y} chi(z-1) = -1 - chi(x-1) - chi(y-1),
```

com os mesmos componentes `[p-3, -2, -2]` e total `p-7`.
Como cada orbita tem tamanho 3:

```txt
O01 = O02 = 3p - 21.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_10_50_extremos.py`
- Resultado: `resultados/auditoria_orbitas_10_50_extremos.txt`
- Status: `PASSOU`
- Escala: primos de auditoria herdados do mapa v10/v11.

## Resultado

```txt
S_(1,0) = -6p^2 + 42p - 72
S_(5,0) = 6p - 42
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114
```

## Red Team

**Possivel contraexemplo:** mudanca do dominio `D`; a prova usa a exclusao dos
nove fatores exatamente como nas auditorias do mapa.

**Risco de artefato:** baixo para os representantes `1/2`, pois a contagem e
direta. Para `31/47`, a auditoria imprime componentes internos e soma direta do
representante e da orbita.

**Explicacao alternativa:** a diferenca quadratica-linear nao vem de conteudo
aritmetico novo, mas do numero de variaveis efetivamente livres apos fixar os
fatores carregados pelo caractere.

**Conclusao:** promover as quatro orbitas a R3 local; ainda e necessario criar
auditoria agregada antes de atualizar o mapa global v12.

## Limitacoes

A prova nao cobre os blocos restantes `(0,0)`, `(0,1)`, `(0,2)`, `(6,0)` e
`(6,1)`. Tambem nao altera a interpretacao do termo `T5`; estas orbitas nao o
utilizam.

## Proximos Testes

1. Criar auditoria agregada para `(1,0)/(5,0)`.
2. Se passar, atualizar mapa global v12 com cobertura esperada `501/512`.
3. Refinar o saldo de `11` masks.
