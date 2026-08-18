# Prova agregada da assinatura (3,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o agregado da assinatura `(3,0)`, herdando as provas locais R3 das 6
orbitas.

## Resumo

Esta nota consolida as 6 orbitas do refino `(3,0)`, totalizando 20 masks:

```txt
S_(3,0) = 36p - 156.
```

## Decomposicao Orbital

```txt
O01 = 12p - 48
O02 = 12p - 48
O03 = 3p - 9
O04 = 3p - 21
O05 = 3p - 21
O06 = 3p - 9
```

Somando:

```txt
S_(3,0)
= 2(12p - 48) + 2(3p - 9) + 2(3p - 21)
= 36p - 156.
```

## Provas Locais

- Orbitas `12p-48` O01/O02:
  `teorias/prova_orbitas_30_12p48_v1.md`
- Orbitas pequenas O03/O04/O05/O06:
  `teorias/prova_orbitas_30_pequenas_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_30.py`
- Resultado: `resultados/auditoria_agregada_30.txt`
- Status: `PASSOU`

A auditoria verifica:

```txt
masks_total=20
masks_unicos=20
unique_ok=True
signature_ok=True
```

e, para 14 primos, compara:

1. cada soma orbital direta via Hadamard;
2. a soma das formulas orbitais;
3. a soma direta dos 20 masks;
4. a formula agregada `36p-156`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=20`.

**Risco de assinatura errada:** controlado por `signature_ok=True`.

**Risco de promocao indevida:** a promocao R3 vale para o bloco `(3,0)`;
o mapa global precisa de nova versao separada para incorporar os 20 masks.

**Conclusao:** promover o agregado `(3,0)` a R3.

## Limitacoes

Esta prova nao atualiza automaticamente a formula global dos 512 masks. Ela
fecha apenas o bloco `(3,0)` no dominio restrito `D`.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando o bloco `(3,0)` e gerar a
versao v7.
