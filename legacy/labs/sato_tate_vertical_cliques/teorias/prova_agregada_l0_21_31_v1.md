# Prova agregada L0 das assinaturas (2,1) e (3,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o bloco L0 das assinaturas `(2,1)` e `(3,1)`.

## Resumo

O refino L0 das assinaturas `(2,1)` e `(3,1)` contem 105 masks agrupados em 21
orbitas `S_3`. Todas as orbitas foram provadas localmente em R3. Somando:

```txt
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822.
```

Separadamente:

```txt
S_(2,1) = -6p^2 + 102p - 366
S_(3,1) = 96p - 456
```

## Decomposicao Orbital

As formulas usadas sao:

```txt
O01: 12p-48
O02: 6p-24
O03: -6p^2+42p-72
O04: 12p-48
O05: 6p-24
O06: 12p-48
O07: 6p-42
O08: 12p-48
O09: 6p-42
O10: 6p-24
O11: 12p-48
O12: -18
O13: 12p-48
O14: 6p-42
O15: 6p-42
O16: -18
O17: 12p-48
O18: 6p-24
O19: -18
O20: 12p-48
O21: 12p-48
```

Agrupando por tipo:

```txt
9(12p-48) + 4(6p-24) + 4(6p-42) + 3(-18)
+ (-6p^2+42p-72)
= -6p^2 + 198p - 822.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_l0_21_31.py`
- Resultado: `resultados/auditoria_agregada_l0_21_31.txt`
- Status: `PASSOU`

A auditoria verifica:

1. cobertura de 105 masks unicos;
2. que todos os masks pertencem as assinaturas `(2,1)` ou `(3,1)`;
3. valor de cada orbita;
4. soma por orbitas;
5. soma direta dos 105 masks via Hadamard;
6. subtotais por assinatura.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=105`.

**Risco de erro de agregacao:** controlado por comparar soma por orbitas e soma
direta.

**Risco de promocao indevida:** esta prova fecha apenas as assinaturas `(2,1)`
e `(3,1)` do bloco L0; os outros blocos L0 do mapa v2 continuam pendentes.

**Conclusao:** promover o bloco L0 `(2,1)/(3,1)` a R3.

## Limitacoes

O mapa global dos 512 masks ainda precisa ser atualizado para incorporar estes
105 masks ao conjunto de cobertura R3.

## Proximo Passo

Atualizar o mapa de cobertura global, elevando a cobertura R3 de 130 para 235
masks, se a auditoria de disjuncao com os blocos anteriores passar.
