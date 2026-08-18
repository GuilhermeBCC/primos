# Prova de S_T5 = 15T5 - 42u - 84 nas 36 masks centrais

## Autor

Guilherme Farias Lima

## Status

Prova de composicao dos blocos R3 que formam as 36 masks centrais das tres
assinaturas que carregam `T5`.

## Nivel de Rigor

R3.

## Resumo

As tres assinaturas centrais da expansao de `c_3(Gamma)` contem 36 monomios.
Elas se particionam em:

```txt
15 masks T5              -> 15T5
21 masks corretivas      -> -84 - 42u
```

Logo:

```txt
S_T5 = 15T5 - 42u - 84.
```

## Hipotese

Se `p == 1 mod 4`, entao a soma restrita das 36 masks das assinaturas
`(vertex,pair) in {(4,3),(5,2),(6,2)}` e exatamente

```txt
15T5(p) - 42u - 84.
```

## Definicoes

O dominio restrito `D` e dado por:

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z != 0.
```

Para uma mask `m`, escrevemos:

```txt
S_m = sum_D prod_{i in m} chi(f_i),
```

com fatores ordenados:

```txt
0:x, 1:x-1, 2:y, 3:y-1, 4:z, 5:z-1, 6:x-y, 7:x-z, 8:y-z.
```

Tambem:

```txt
T5(p) = sum_{v != 0,1} chi(v)a_v^2 + p - 3,
a_v = - sum_t chi(t(t-1)(t-v)).
```

## Particao das 36 masks

As 15 masks do bloco `T5` sao:

```txt
253, 254, 255, 375, 379, 383, 415, 431, 447,
475, 478, 487, 493, 502, 505.
```

As 21 masks corretivas sao as demais masks das assinaturas `(4,3)`, `(5,2)` e
`(6,2)`:

```txt
223, 239, 247, 251, 351, 367, 381, 382, 439, 443, 445, 446,
463, 471, 477, 491, 494, 499, 501, 506, 508.
```

Essa particao e disjunta e cobre exatamente as 36 masks centrais.

## Proposicao 1 - Bloco T5

Pelas provas:

- `teorias/prova_monomios_t5_g1_g2_v1.md`;
- `teorias/prova_monomios_t5_g3_v1.md`;

cada uma das 15 masks do bloco `T5` vale individualmente `T5(p)`. Portanto:

```txt
sum_{m in T5_masks} S_m = 15T5(p).
```

## Proposicao 2 - Bloco corretivo

Por `teorias/prova_orbitas_corretivas_21_v1.md`, as 21 masks corretivas se
agrupam em 5 orbitas `S_3` e somam:

```txt
sum_{m in corrective_masks} S_m = -84 - 42u.
```

## Teorema - Soma central

Como os dois blocos sao disjuntos e cobrem as 36 masks centrais:

```txt
S_T5
= sum_{m in central_masks} S_m
= sum_{m in T5_masks} S_m + sum_{m in corrective_masks} S_m
= 15T5(p) - 42u - 84.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_ST5_36_monomios.py`
- Resultado: `resultados/auditoria_ST5_36_monomios.txt`
- Status: `PASSOU`
- Escopo: 13 primos `p == 1 mod 4`, `13..149`; checa particao, soma direta
  por Hadamard das 36 masks, subtotal `15T5`, subtotal corretivo e formula
  agregada.

## Red Team

- **Contraexemplo simples:** uma mask faltante ou duplicada deslocaria a soma.
  A auditoria checa disjuncao, cobertura e cardinalidade `15+21=36`.
- **Risco de artefato:** a auditoria recompila as somas de masks por contagem
  de padroes de sinais, sem importar os validadores anteriores.
- **Escopo:** depende do mesmo escopo dos blocos: `p == 1 mod 4` e dominio
  restrito com `chi(f)^2` preservado como restricao.
- **Conclusao:** promover `S_T5 = 15T5 - 42u - 84` a R3 no escopo das 36 masks.

## Limitacoes

Esta prova nao cobre o complemento das 512 masks. Ela fecha apenas o bloco
central que contem `T5` e os corretivos sem `T5`.

## Referencias Internas

- `teorias/prova_monomios_t5_g1_g2_v1.md`
- `teorias/prova_monomios_t5_g3_v1.md`
- `teorias/prova_orbitas_corretivas_21_v1.md`
- `validacoes/validacao_bloco_t5_assinaturas.py`
- `resultados/validacao_bloco_t5_assinaturas.txt`
