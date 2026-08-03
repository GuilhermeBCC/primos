# Prova das orbitas pequenas da assinatura (3,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para O05, O06, O10 e O11 do refino `(3,2)`.

## Resumo

Esta nota prova as quatro orbitas pequenas restantes do refino `(3,2)`:

```txt
O05 = 3p - 21
O11 = 3p - 21
O06 = 9p - 27
O10 = 9p - 27
```

Os representantes sao:

```txt
213 = x y z (x-y)(x-z)             -> p-7
234 = (x-1)(y-1)(z-1)(x-y)(x-z)   -> p-7
214 = (x-1)y z (x-y)(x-z)         -> 3p-9
233 = x(y-1)(z-1)(x-y)(x-z)       -> 3p-9
```

Cada orbita tem tamanho 3.

## Somas Internas

Para `x,y` admissiveis no dominio `D`:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)),
```

e:

```txt
sum_{z notin {0,1,x,y}} chi((z-1)(x-z))
= -1 - chi(x) - chi((y-1)(x-y)).
```

## Componentes

Multiplicando pelos pesos externos dos representantes:

```txt
rep 213: [-2, -2, p-3]       => p-7
rep 234: [-2, -2, p-3]       => p-7
rep 214: [p-3, p-3, p-3]     => 3p-9
rep 233: [p-3, p-3, p-3]     => 3p-9
```

## Orbitas

As orbitas auditadas sao:

```txt
O05 = [213, 341, 405]
O06 = [214, 345, 421]
O10 = [233, 358, 410]
O11 = [234, 362, 426]
```

Logo:

```txt
O05 = O11 = 3(p-7) = 3p-21,
O06 = O10 = 3(3p-9) = 9p-27.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_32_pequenas.py`
- Resultado: `resultados/auditoria_orbitas_32_pequenas.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. formulas internas em `z`;
2. componentes dos representantes;
3. valores restritos via Hadamard no dominio `D`;
4. totais das quatro orbitas.

## Red Team

**Risco de ajuste numerico:** controlado; a prova usa componentes, nao regressao.

**Risco de dominio:** os pontos proibidos `z=0,1,x,y` sao removidos
explicitamente.

**Risco de estabilizador:** as orbitas tem tamanho 3; a auditoria checa os tres
masks de cada orbita.

**Conclusao:** promover O05, O06, O10 e O11 a R3.

## Proximo Passo

Consolidar as 12 orbitas da assinatura `(3,2)` em prova agregada R3.
