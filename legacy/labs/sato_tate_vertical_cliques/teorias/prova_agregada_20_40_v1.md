# Prova agregada das assinaturas (2,0) e (4,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para os agregados das assinaturas `(2,0)` e `(4,0)`, herdando as provas
locais R3 das orbitas.

## Resumo

Esta nota consolida os dois blocos de borda pura:

```txt
S_(2,0) = -9p^2 + 75p - 156
S_(4,0) = -3p^2 + 39p - 126
```

O agregado combinado e:

```txt
S_(2,0) + S_(4,0) = -12p^2 + 114p - 282.
```

## Decomposicao de (2,0)

```txt
O01 = [3, 12, 48]                    = -3p^2 + 21p - 36
O02 = [5, 17, 20]                    = -3p^2 + 21p - 36
O03 = [6, 9, 18, 24, 33, 36]         = 12p - 48
O04 = [10, 34, 40]                   = -3p^2 + 21p - 36
```

Somando:

```txt
S_(2,0)
= 3(-3p^2 + 21p - 36) + (12p - 48)
= -9p^2 + 75p - 156.
```

## Decomposicao de (4,0)

```txt
O01 = [15, 51, 60]                   = -3p^2 + 21p - 36
O02 = [23, 29, 53]                   = 3p - 21
O03 = [27, 30, 39, 45, 54, 57]       = 12p - 48
O04 = [43, 46, 58]                   = 3p - 21
```

Somando:

```txt
S_(4,0)
= (-3p^2 + 21p - 36) + 2(3p - 21) + (12p - 48)
= -3p^2 + 39p - 126.
```

## Provas Locais

- Orbita comum `12p-48`:
  `teorias/prova_orbitas_20_40_12p48_v1.md`
- Orbitas quadraticas puras:
  `teorias/prova_orbitas_20_40_quadraticas_v1.md`
- Orbitas lineares de `(4,0)`:
  `teorias/prova_orbitas_40_3p21_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_20_40.py`
- Resultado: `resultados/auditoria_agregada_20_40.txt`
- Status: `PASSOU`

A auditoria verifica:

```txt
masks20_total=15
masks20_unicos=15
masks40_total=15
masks40_unicos=15
masks_combinados_total=30
masks_combinados_unicos=30
signature20_ok=True
signature40_ok=True
```

e, para 14 primos, compara:

1. cada soma orbital direta via Hadamard;
2. a soma das formulas orbitais de `(2,0)`;
3. a soma das formulas orbitais de `(4,0)`;
4. as somas diretas dos 15 masks de cada assinatura;
5. a soma direta combinada dos 30 masks.

## Red Team

**Risco de dupla contagem:** controlado por `masks_combinados_unicos=30`.

**Risco de assinatura errada:** controlado por `signature20_ok=True` e
`signature40_ok=True`.

**Risco de transferencia indevida por dualidade:** controlado por provas locais
separadas. A dualidade por complemento de vertices e estrutural, mas nao
preserva todas as formulas orbitalmente.

**Conclusao:** promover os agregados `(2,0)` e `(4,0)` a R3.

## Limitacoes

Esta prova ainda nao atualiza automaticamente o mapa global dos 512 masks. Ela
fecha apenas os dois blocos de borda pura no dominio restrito `D`.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando os 30 masks de `(2,0)/(4,0)`
e gerar a versao v11.
