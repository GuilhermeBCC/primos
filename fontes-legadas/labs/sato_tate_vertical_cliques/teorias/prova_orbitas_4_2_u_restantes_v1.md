# Prova das orbitas (4,2) restantes com termo u

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O04 e O08.

## Resumo

Esta nota fecha as duas ultimas orbitas `(4,2)` de maior risco:

```txt
O04 rep 221, tamanho 6: -24 - 12u
O08 rep 238, tamanho 6: -24 - 12u
```

No dominio restrito `D`, cada representante vale

```txt
-4 - 2u.
```

A decomposicao e paralela aos blocos polinomiais, mas uma das tres componentes
bidimensionais e o momento torcido de Legendre

```txt
sum_v chi(v(v-1)) a_v = -2u.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

O traco de Legendre e

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Usamos os lemas R3 ja provados:

```txt
sum_v chi(v)a_v = -2,
sum_v chi(v(v-1))a_v = -2u.
```

Os termos `v=0,1` anulam nos pesos quando necessario.

## Proposicao 1 - Rep 221

O representante e

```txt
M_221 = chi(x y(y-1) z (x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x y(y-1)(x-y))`, obtemos:

```txt
C_1 = - sum chi(x y(y-1)(x-y))                         = -2,
C_2 = - sum chi(x y(y-1)(x-y)) chi(x-1)                 = -2u,
C_3 = - sum chi(x y(y-1)(x-y)) chi(y(x-y))              = -2.
```

Assim

```txt
S_221 = -2 - 2u - 2 = -4 - 2u.
```

Esboco da componente `C_2`: com `y=xv`, o peso vira exatamente uma
reparametrizacao do momento `sum chi(v(v-1))a_v`, com sinal positivo no
somatorio externo e sinal negativo vindo de `a_v`; portanto `C_2=-2u`.

## Proposicao 2 - Rep 238

O representante e

```txt
M_238 = chi((x-1)y(y-1)(z-1)(x-y)(x-z)).
```

Fixando `x,y` e somando em `z`:

```txt
sum_{z notin {0,1,x,y}} chi((z-1)(x-z))
= -1 - chi(-x) - chi((y-1)(x-y)).
```

Como `p == 1 mod 4`, `chi(-x)=chi(x)`. Multiplicando pelo peso externo
`chi((x-1)y(y-1)(x-y))`, as tres componentes sao novamente:

```txt
-2, -2u, -2.
```

Logo

```txt
S_238 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O04 = [221, 245, 343, 373, 407, 413]
O08 = [238, 250, 363, 378, 427, 430]
```

Portanto:

```txt
O04 = 6(-4-2u) = -24 - 12u,
O08 = 6(-4-2u) = -24 - 12u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_u_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_u_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares admissiveis;
2. as componentes `[-2,-2u,-2]` para reps `221` e `238`;
3. os valores restritos dos representantes;
4. os totais orbitais O04 e O08.

## Red Team

**Risco de artefato:** a prova trabalha diretamente no dominio restrito `D`;
nao compara contra soma completa.

**Risco de normalizacao:** o termo `u` usa a convencao do lab
`p=A^2+B^2`, `A` impar, `u=A^2-B^2`, equivalente a `J(p)=2u`.

**Risco de prova incompleta:** a componente `-2u` depende do lema R3
`sum chi(v(v-1))a_v=-2u`; esta nota nao reprova esse lema, apenas o reutiliza.

**Conclusao:** promover O04/O08 a R3.

## Limitacoes

O resultado fecha as 9 orbitas `(4,2)` de maior risco junto com as notas:

```txt
prova_orbitas_4_2_bloco_p7_v1.md
prova_orbitas_4_2_polinomiais_restantes_v1.md
```

Ainda falta consolidar a contabilidade das 52 masks de risco em uma nota unica.

## Proximo Passo

Consolidar as 12 orbitas de maior risco (`(4,2)`, `(5,3)`, `(6,3)`) em uma
prova agregada, substituindo o mapa R1 por um bloco R3 completo.
