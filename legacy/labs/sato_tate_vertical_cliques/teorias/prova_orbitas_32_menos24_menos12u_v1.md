# Prova das orbitas -24-12u da assinatura (3,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para O03 e O04 do refino `(3,2)`.

## Resumo

Esta nota prova as duas orbitas do refino `(3,2)` com formula:

```txt
O03 = O04 = -24 - 12u.
```

Cada orbita tem tamanho 6. Os representantes:

```txt
205 = x y(y-1)(x-y)(x-z)
206 = (x-1)y(y-1)(x-y)(x-z)
```

valem individualmente:

```txt
-4 - 2u.
```

## Identidade Usada

Usamos a identidade R3:

```txt
J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

## Soma Interna

Para `x,y` admissiveis no dominio `D`, somando em `z`:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y).
```

A igualdade vem de `sum_z chi(x-z)=0`; o termo `z=x` e nulo e os pontos
`z=0,1,y` sao removidos explicitamente.

## Representante 205

Para:

```txt
205 = x y(y-1)(x-y)(x-z),
```

o peso externo e:

```txt
chi(x y(y-1)(x-y)).
```

Multiplicando pelas tres componentes da soma interna:

```txt
-chi(x), -chi(x-1), -chi(x-y),
```

obtemos:

```txt
[-2, -2u, -2].
```

Logo:

```txt
S_205 = -4 - 2u.
```

## Representante 206

Para:

```txt
206 = (x-1)y(y-1)(x-y)(x-z),
```

o peso externo e:

```txt
chi((x-1)y(y-1)(x-y)).
```

As componentes passam a ser:

```txt
[-2u, -2, -2].
```

Logo:

```txt
S_206 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O03 = [205, 241, 327, 372, 403, 412]
O04 = [206, 242, 331, 376, 419, 428]
```

Como cada orbita tem tamanho 6:

```txt
O03 = O04 = 6(-4-2u) = -24 - 12u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_32_menos24_menos12u.py`
- Resultado: `resultados/auditoria_orbitas_32_menos24_menos12u.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. a formula interna em `z` para cada par admissivel;
2. componentes de cada representante;
3. valores restritos dos representantes via Hadamard no dominio `D`;
4. totais das duas orbitas completas.

## Red Team

**Risco de ajuste numerico:** controlado; a prova nao usa interpolacao.

**Risco de dominio:** os pontos proibidos `z=0,1,x,y` sao removidos
explicitamente.

**Risco de normalizacao de `u`:** herdado da identidade R3 `J(p)=2u`.

**Conclusao:** promover O03/O04 a R3.

## Proximo Passo

Provar as seis orbitas `(3,2)` com formula `6p-42`: O01, O02, O07, O08, O09 e
O12.
