# Prova agregada da assinatura (5,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o agregado da assinatura `(5,1)`, herdando as provas locais R3 das 4
orbitas.

## Resumo

Esta nota consolida as 4 orbitas do refino `(5,1)`, totalizando 18 masks:

```txt
S_(5,1) = 12p - 108 - 12u.
```

Aqui `p=A^2+B^2`, com `A` impar, `B` par, e `u=A^2-B^2`.

## Decomposicao Orbital

```txt
O01 = -12 - 6u
O02 = -12 - 6u
O03 = 6p - 42
O04 = 6p - 42
```

Somando:

```txt
S_(5,1)
= 2(-12 - 6u) + 2(6p - 42)
= 12p - 108 - 12u.
```

## Orbitas

```txt
O01 = [95, 183, 317]
O02 = [111, 187, 318]
O03 = [119, 125, 159, 189, 287, 311]
O04 = [123, 126, 175, 190, 303, 315]
```

Essas orbitas sao disjuntas e cobrem os 18 masks de assinatura `(5,1)`.

## Provas Locais

- Orbitas com termo quartico O01/O02:
  `teorias/prova_orbitas_51_menos12_menos6u_v1.md`
- Orbitas lineares O03/O04:
  `teorias/prova_orbitas_51_6p42_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_51.py`
- Resultado: `resultados/auditoria_agregada_51.txt`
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
4. a formula agregada `12p-108-12u`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=18`.

**Risco de assinatura errada:** controlado por `signature_ok=True`.

**Risco de promocao indevida:** a promocao R3 vale para o bloco `(5,1)`;
o mapa global precisa de nova versao separada para incorporar os 18 masks.

**Risco de dependencia em ajuste finito:** reduzido porque O01/O02 e O03/O04
ja tem provas locais; a auditoria agregada apenas confere a contabilidade e a
soma direta.

**Conclusao:** promover o agregado `(5,1)` a R3.

## Limitacoes

Esta prova nao atualiza automaticamente a formula global dos 512 masks. Ela
fecha apenas o bloco `(5,1)` no dominio restrito `D`.

## Relacao com o Complemento de (1,2)

O refino anterior mostrou que as 4 orbitas de `(5,1)` sao complementos bitwise
das 4 orbitas de `(1,2)`. A equivalencia estrutural nao preserva a formula:

```txt
S_(1,2) = 30p - 138
S_(5,1) = 12p - 108 - 12u
```

A diferenca e:

```txt
S_(5,1) - S_(1,2) = -18p + 30 - 12u.
```

O termo `u` fica localizado em O01/O02; O03/O04 permanecem lineares em `p`.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando o bloco `(5,1)` e gerar a
versao v10.
