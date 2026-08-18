# Prova agregada do bloco (4,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para o bloco completo da assinatura `(4,1)`.

## Enunciado

No dominio restrito `D`, a soma dos 45 masks da assinatura `(4,1)` e:

```txt
S_(4,1) = 6up + 30p - 60u - 246.
```

## Decomposicao por Orbitas

O refino `teorias/refino_l0_assinatura_41_v1_beta.md` particionou os 45 masks
em 9 orbitas `S_3`:

```txt
O01 = 6u(p-4)
O02 = 6p-42
O03 = -24-12u
O04 = -24-12u
O05 = 6p-42
O06 = -24-12u
O07 = 6p-24
O08 = 6p-42
O09 = 6p-24
```

Somando:

```txt
S_(4,1)
= 6u(p-4) + 3(6p-42) + 3(-24-12u) + 2(6p-24)
= 6up + 30p - 60u - 246.
```

## Provas Locais

As orbitas usadas acima foram fechadas em:

```txt
O01:
  teorias/prova_orbita_41_o01_v1.md
  validacoes/auditoria_orbita_41_o01.py

O03/O04/O06:
  teorias/prova_orbitas_41_menos24_menos12u_v1.md
  validacoes/auditoria_orbitas_41_menos24_menos12u.py

O02/O05/O07/O08/O09:
  teorias/prova_orbitas_41_lineares_v1.md
  validacoes/auditoria_orbitas_41_lineares.py
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_41.py`
- Resultado: `resultados/auditoria_agregada_41.txt`
- Status: `PASSOU`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`

A auditoria verifica:

1. `masks_total=45`;
2. `masks_unicos=45`;
3. todos os masks tem assinatura `(4,1)`;
4. cada orbita bate com sua formula local;
5. a soma direta dos 45 masks bate com `6up+30p-60u-246`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=45`.

**Risco de assinatura incorreta:** controlado por `signature_ok=True`.

**Risco de promocao indevida por ajuste:** a formula agregada e soma de provas
locais R3 e tambem foi auditada por soma direta.

**Conclusao:** promover o bloco `(4,1)` completo a R3.

## Proximo Passo

Atualizar o mapa global de cobertura, incorporando estes 45 masks ao mapa v3.
