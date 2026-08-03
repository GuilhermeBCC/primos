# Prova agregada da assinatura (1,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o agregado da assinatura `(1,1)`, herdando as provas locais R3 das 4
orbitas.

## Resumo

Esta nota consolida as 4 orbitas do refino `(1,1)`, totalizando 18 masks:

```txt
S_(1,1) = -12p^2 + 96p - 192.
```

## Decomposicao Orbital

```txt
O01 = -6p^2 + 42p - 72
O02 = -6p^2 + 42p - 72
O03 = 6p - 24
O04 = 6p - 24
```

Somando:

```txt
S_(1,1)
= 2(-6p^2 + 42p - 72) + 2(6p - 24)
= -12p^2 + 96p - 192.
```

## Provas Locais

- Orbitas quadraticas O01/O02:
  `teorias/prova_orbitas_11_quadraticas_v1.md`
- Orbitas lineares O03/O04:
  `teorias/prova_orbitas_11_lineares_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_11.py`
- Resultado: `resultados/auditoria_agregada_11.txt`
- Status: `PASSOU`

A auditoria verifica:

```txt
masks_total=18
masks_unicos=18
unique_ok=True
signature_ok=True
```

e, para 14 primos, compara:

1. cada soma orbital direta via Hadamard;
2. a soma das formulas orbitais;
3. a soma direta dos 18 masks;
4. a formula agregada `-12p^2+96p-192`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=18`.

**Risco de assinatura errada:** controlado por `signature_ok=True`.

**Risco de promocao indevida:** a promocao R3 vale para o bloco `(1,1)`;
o mapa global precisa de nova versao separada para incorporar os 18 masks.

**Conclusao:** promover o agregado `(1,1)` a R3.

## Limitacoes

Esta prova nao atualiza automaticamente a formula global dos 512 masks. Ela
fecha apenas o bloco `(1,1)` no dominio restrito `D`.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando o bloco `(1,1)` e gerar a
versao v8.
