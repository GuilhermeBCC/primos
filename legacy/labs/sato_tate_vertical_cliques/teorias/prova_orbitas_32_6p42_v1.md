# Prova das orbitas 6p-42 da assinatura (3,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para O01, O02, O07, O08, O09 e O12 do refino `(3,2)`.

## Resumo

Esta nota prova as seis orbitas do refino `(3,2)` com formula:

```txt
O01 = O02 = O07 = O08 = O09 = O12 = 6p - 42.
```

Cada orbita tem tamanho 6. Os representantes:

```txt
199 = x(x-1)y(x-y)(x-z)
203 = x(x-1)(y-1)(x-y)(x-z)
217 = x(y-1)z(x-y)(x-z)
218 = (x-1)(y-1)z(x-y)(x-z)
220 = y(y-1)z(x-y)(x-z)
236 = y(y-1)(z-1)(x-y)(x-z)
```

valem individualmente:

```txt
p - 7.
```

## Somas Internas

No dominio restrito `D`, com `x,y` admissiveis, usamos:

```txt
sum_{z notin {0,1,x,y}} chi(x-z)
= -chi(x) - chi(x-1) - chi(x-y),
```

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)),
```

e:

```txt
sum_{z notin {0,1,x,y}} chi((z-1)(x-z))
= -1 - chi(x) - chi((y-1)(x-y)).
```

As igualdades vêm das somas completas `sum_z chi(x-z)=0`,
`sum_z chi(z(x-z))=-1` e `sum_z chi((z-1)(x-z))=-1`, com os pontos removidos
explicitamente.

## Componentes

Multiplicando cada soma interna pelo peso externo do representante, obtemos:

```txt
rep 199: [p-3, -2, -2]
rep 203: [-2, p-3, -2]
rep 217: [p-3, -2, -2]
rep 218: [-2, p-3, -2]
rep 220: [-2, -2, p-3]
rep 236: [-2, -2, p-3]
```

Logo, cada representante vale:

```txt
(p-3)-2-2 = p-7.
```

## Orbitas

As orbitas auditadas sao:

```txt
O01 = [199, 211, 333, 348, 433, 436]
O02 = [203, 227, 334, 364, 434, 440]
O07 = [217, 229, 342, 357, 406, 409]
O08 = [218, 230, 346, 361, 422, 425]
O09 = [220, 244, 339, 369, 391, 397]
O12 = [236, 248, 355, 370, 395, 398]
```

Como cada orbita tem tamanho 6:

```txt
O01 = O02 = O07 = O08 = O09 = O12 = 6(p-7) = 6p-42.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_32_6p42.py`
- Resultado: `resultados/auditoria_orbitas_32_6p42.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares admissiveis;
2. os componentes de cada representante;
3. os valores restritos via Hadamard no dominio `D`;
4. as somas das seis orbitas completas.

## Red Team

**Risco de ajuste numerico:** controlado; a prova nao usa interpolacao.

**Risco de dominio:** os pontos proibidos `z=0,1,x,y` aparecem explicitamente
nas somas internas.

**Risco de extrapolacao:** a prova fecha apenas as orbitas `6p-42`; as orbitas
pequenas `3p-21` e `9p-27` ainda exigem prova.

**Conclusao:** promover O01, O02, O07, O08, O09 e O12 a R3.

## Proximo Passo

Provar as orbitas pequenas:

```txt
O05/O11 = 3p-21
O06/O10 = 9p-27
```
