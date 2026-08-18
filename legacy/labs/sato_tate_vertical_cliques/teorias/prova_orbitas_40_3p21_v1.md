# Prova das orbitas lineares (4,0) com formula 3p-21

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para as orbitas lineares restantes da assinatura `(4,0)`:

```txt
O02 = [23, 29, 53]
O04 = [43, 46, 58]
```

## Resumo

As duas orbitas tem tamanho 3 e formula:

```txt
3p - 21.
```

Basta provar que os representantes `23` e `43` valem `p-7`.

## Representante 23

O mask `23` corresponde a:

```txt
x(x-1)y z.
```

Para `x,y` fixos no dominio de base, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z)
= -1 - chi(x) - chi(y).
```

Com peso externo:

```txt
W = chi(x(x-1)y),
```

o representante se decompõe em:

```txt
-sum W - sum W chi(x) - sum W chi(y).
```

A avaliacao elementar das tres somas fornece:

```txt
[-2, -2, p-3].
```

Portanto:

```txt
rep(23) = -2 -2 + (p-3) = p - 7.
```

## Representante 43

O mask `43` corresponde a:

```txt
x(x-1)(y-1)(z-1).
```

Para `x,y` fixos, a soma interna em `z-1` e:

```txt
sum_{z notin {0,1,x,y}} chi(z-1)
= -1 - chi(x-1) - chi(y-1).
```

Com peso externo:

```txt
W = chi(x(x-1)(y-1)),
```

a mesma decomposicao produz:

```txt
[-2, -2, p-3].
```

Logo:

```txt
rep(43) = p - 7.
```

Como cada orbita tem tamanho 3:

```txt
O02 = O04 = 3(p-7) = 3p - 21.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_40_3p21.py`
- Resultado: `resultados/auditoria_orbitas_40_3p21.txt`
- Status: `PASSOU`

A auditoria verifica, para 14 primos:

```txt
rep23_partes = [-2,-2,p-3]
rep43_partes = [-2,-2,p-3]
representantes = p-7
orbitas = 3p-21
```

## Red Team

**Risco de transferir por complemento de vertices:** evitado; os reps `23` e
`43` foram auditados separadamente.

**Risco de confundir com as quadraticas complementares:** controlado. Essas
orbitas sao imagens estruturais de orbitas quadraticas de `(2,0)`, mas a prova
mostra que a soma interna em `z` colapsa para o padrao linear `[-2,-2,p-3]`.

**Risco de dominio:** as exclusoes `z != 0,1,x,y` aparecem explicitamente nas
somas internas.

**Conclusao:** promover `(4,0)` O02/O04 a R3.

## Limitacoes

Esta prova fecha as ultimas orbitas locais de `(4,0)`. Ainda e necessario
consolidar os agregados completos `(2,0)` e `(4,0)` e atualizar o mapa global.

## Proximo Passo

Consolidar:

```txt
S_(2,0) = -9p^2 + 75p - 156
S_(4,0) = -3p^2 + 39p - 126
```
