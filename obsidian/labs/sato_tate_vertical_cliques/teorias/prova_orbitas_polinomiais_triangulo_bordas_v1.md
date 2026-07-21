# Prova das orbitas polinomiais do triangulo com bordas

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O02, O03, O04, O06, O07 e O09 da classe
`triangulo_de_diferencas_com_bordas`.

## Resumo

Esta nota prova as seis orbitas polinomiais restantes da classe triangular:

```txt
O02 rep 449: x*(x-y)*(x-z)*(y-z)                    -> 6p-24
O03 rep 450: (x-1)*(x-y)*(x-z)*(y-z)                -> 6p-24
O04 rep 451: x*(x-1)*(x-y)*(x-z)*(y-z)              -> 6p-24
O06 rep 454: (x-1)*y*(x-y)*(x-z)*(y-z)              -> 6p-42
O07 rep 455: x*(x-1)*y*(x-y)*(x-z)*(y-z)            -> 6p-42
O09 rep 459: x*(x-1)*(y-1)*(x-y)*(x-z)*(y-z)        -> 6p-42
```

Os representantes O02/O03/O04 valem `2p-8`; as orbitas tem tamanho 3. Os
representantes O06/O07/O09 valem `p-7`; as orbitas tem tamanho 6.

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

Para todo `x,y` admissivel, a soma interna comum e:

```txt
sum_{z notin {0,1,x,y}} chi((x-z)(y-z))
= -1 - chi(xy) - chi((x-1)(y-1)).
```

Isto segue da identidade quadratica completa
`sum_z chi((x-z)(y-z))=-1`, removendo `z=0,1,x,y`. Os termos `z=x` e `z=y`
contribuem `0`.

## Orbitas O02/O03/O04

Multiplicando a soma interna comum pelos pesos externos:

```txt
449: chi(x(x-y))
450: chi((x-1)(x-y))
451: chi(x(x-1)(x-y))
```

as componentes sao, respectivamente:

```txt
449: [p-3, p-3, -2]
450: [p-3, -2, p-3]
451: [-2, p-3, p-3]
```

Assim cada representante vale:

```txt
S_449 = S_450 = S_451 = 2p-8.
```

Como as orbitas O02/O03/O04 tem tamanho 3 sob a acao de permutacao das variaveis:

```txt
O02 = O03 = O04 = 3(2p-8) = 6p-24.
```

## Orbitas O06/O07/O09

Para os representantes:

```txt
454: chi((x-1)y(x-y))
455: chi(x(x-1)y(x-y))
459: chi(x(x-1)(y-1)(x-y))
```

a mesma soma interna comum produz as componentes:

```txt
454: [p-3, -2, -2]
455: [-2, p-3, -2]
459: [-2, -2, p-3]
```

Logo:

```txt
S_454 = S_455 = S_459 = p-7.
```

As orbitas O06/O07/O09 tem tamanho 6; portanto:

```txt
O06 = O07 = O09 = 6(p-7) = 6p-42.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py`
- Resultado: `resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para todos os pares admissiveis;
2. as componentes de cada representante;
3. o valor restrito de cada representante via Hadamard no dominio `D`;
4. os totais orbitais das seis orbitas.

## Red Team

**Risco de dominio:** a prova remove explicitamente os pontos proibidos
`z=0,1,x,y`, em vez de usar a soma completa sem correcao.

**Risco de ajuste numerico:** as formulas sao derivadas por componentes
quadraticas; a auditoria numerica apenas verifica a derivacao em 14 primos.

**Risco de acao orbital:** os totais orbitais sao auditados diretamente pelos
masks completos de cada orbita, alem dos representantes.

**Conclusao:** promover O02/O03/O04/O06/O07/O09 a R3.

## Limitacoes

Esta nota fecha a classe `triangulo_de_diferencas_com_bordas`, mas nao prova
automaticamente nenhuma classe fora das assinaturas `(v,3)` com `v <= 3`.

## Proximo Passo

Consolidar as 13 orbitas da classe triangular em uma prova agregada R3 e
atualizar o mapa de complemento dos 512 masks.
