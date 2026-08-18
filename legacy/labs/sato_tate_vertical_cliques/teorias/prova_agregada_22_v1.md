# Prova agregada da assinatura (2,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o agregado da assinatura `(2,2)`, herdando as provas locais R3 das 9
orbitas.

## Resumo

Esta nota consolida as 9 orbitas do refino `(2,2)`, totalizando 45 masks:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## Decomposicao Orbital

```txt
O01 = 9p - 27
O02 = 12p - 48
O03 = 6p - 42
O04 = 6p - 42
O05 = 12p - 48
O06 = 6p - 42
O07 = -3p^2 + 21p - 36
O08 = 12p - 48
O09 = -3p^2 + 21p - 36
```

Somando:

```txt
S_(2,2)
= 9p - 27
  + 3(12p - 48)
  + 3(6p - 42)
  + 2(-3p^2 + 21p - 36)
= -6p^2 + 105p - 369.
```

## Provas Locais

- Quadraticas O07/O09:
  `teorias/prova_orbitas_22_quadraticas_v1.md`
- Orbitas `12p-48` O02/O05/O08:
  `teorias/prova_orbitas_22_12p48_v1.md`
- Lineares finais O01/O03/O04/O06:
  `teorias/prova_orbitas_22_lineares_finais_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_22.py`
- Resultado: `resultados/auditoria_agregada_22.txt`
- Status: `PASSOU`

A auditoria verifica:

```txt
masks_total=45
masks_unicos=45
unique_ok=True
signature_ok=True
```

e, para 14 primos, compara:

1. cada soma orbital direta via Hadamard;
2. a soma das formulas orbitais;
3. a soma direta dos 45 masks;
4. a formula agregada `-6p^2+105p-369`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=45`.

**Risco de assinatura errada:** controlado por `signature_ok=True`.

**Risco de promocao indevida:** a promocao R3 vale para o bloco `(2,2)`;
o mapa global precisa de nova versao separada para incorporar os 45 masks.

**Conclusao:** promover o agregado `(2,2)` a R3.

## Limitacoes

Esta prova nao atualiza automaticamente a formula global dos 512 masks. Ela
fecha apenas o bloco `(2,2)` no dominio restrito `D`.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando o bloco `(2,2)` e gerar a
versao v6.
