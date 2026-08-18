# Prova agregada do bloco (3,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para o bloco completo da assinatura `(3,2)`.

## Enunciado

No dominio restrito `D`, a soma dos 60 masks da assinatura `(3,2)` e:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## Decomposicao por Orbitas

O refino `teorias/refino_assinatura_32_v1_beta.md` particionou os 60 masks em
12 orbitas `S_3`:

```txt
O01 = 6p-42
O02 = 6p-42
O03 = -24-12u
O04 = -24-12u
O05 = 3p-21
O06 = 9p-27
O07 = 6p-42
O08 = 6p-42
O09 = 6p-42
O10 = 9p-27
O11 = 3p-21
O12 = 6p-42
```

Somando:

```txt
S_(3,2)
= 6(6p-42) + 2(-24-12u) + 2(3p-21) + 2(9p-27)
= 60p - 396 - 24u.
```

## Provas Locais

As orbitas usadas acima foram fechadas em:

```txt
O03/O04:
  teorias/prova_orbitas_32_menos24_menos12u_v1.md
  validacoes/auditoria_orbitas_32_menos24_menos12u.py

O01/O02/O07/O08/O09/O12:
  teorias/prova_orbitas_32_6p42_v1.md
  validacoes/auditoria_orbitas_32_6p42.py

O05/O06/O10/O11:
  teorias/prova_orbitas_32_pequenas_v1.md
  validacoes/auditoria_orbitas_32_pequenas.py
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_32.py`
- Resultado: `resultados/auditoria_agregada_32.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. `masks_total=60`;
2. `masks_unicos=60`;
3. todos os masks tem assinatura `(3,2)`;
4. cada orbita bate com sua formula local;
5. a soma direta dos 60 masks bate com `60p-396-24u`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=60`.

**Risco de assinatura incorreta:** controlado por `signature_ok=True`.

**Risco de promocao indevida por ajuste:** a formula agregada e soma de provas
locais R3 e tambem foi auditada por soma direta.

**Conclusao:** promover o bloco `(3,2)` completo a R3.

## Proximo Passo

Atualizar o mapa global de cobertura, incorporando estes 60 masks ao mapa v4.
