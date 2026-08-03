# Prova agregada da assinatura (1,2)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para o agregado da assinatura `(1,2)`, herdando as provas locais R3 das 4
orbitas.

## Resumo

Esta nota consolida as 4 orbitas do refino `(1,2)`, totalizando 18 masks:

```txt
S_(1,2) = 30p - 138.
```

## Decomposicao Orbital

```txt
O01 = 3p - 21
O02 = 3p - 21
O03 = 12p - 48
O04 = 12p - 48
```

Somando:

```txt
S_(1,2)
= 2(3p - 21) + 2(12p - 48)
= 30p - 138.
```

## Orbitas

```txt
O01 = [193, 324, 400]
O02 = [194, 328, 416]
O03 = [196, 208, 321, 336, 385, 388]
O04 = [200, 224, 322, 352, 386, 392]
```

Essas orbitas sao disjuntas e cobrem os 18 masks de assinatura `(1,2)`.

## Provas Locais

- Orbitas pequenas O01/O02:
  `teorias/prova_orbitas_12_3p21_v1.md`
- Orbitas grandes O03/O04:
  `teorias/prova_orbitas_12_12p48_v1.md`

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_12.py`
- Resultado: `resultados/auditoria_agregada_12.txt`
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
4. a formula agregada `30p-138`.

## Red Team

**Risco de dupla contagem:** controlado por `masks_unicos=18`.

**Risco de assinatura errada:** controlado por `signature_ok=True`.

**Risco de promocao indevida:** a promocao R3 vale para o bloco `(1,2)`;
o mapa global precisa de nova versao separada para incorporar os 18 masks.

**Risco de componente incorreta:** a prova de O01/O02 ja registrou a correcao
da decomposicao dos reps `193/194` para `[-2,-2,p-3]`.

**Conclusao:** promover o agregado `(1,2)` a R3.

## Limitacoes

Esta prova nao atualiza automaticamente a formula global dos 512 masks. Ela
fecha apenas o bloco `(1,2)` no dominio restrito `D`.

## Relacao com o Mapa Global

O mapa global v8 ainda registra cobertura de 423/512 masks antes de incorporar
`(1,2)`. Como este bloco tem 18 masks disjuntos do saldo v8, a proxima versao
do mapa deve testar cobertura esperada de 441/512 masks.

## Proximo Passo

Atualizar o mapa global de cobertura incorporando o bloco `(1,2)` e gerar a
versao v9, ou refinar primeiro `(5,1)` se a prioridade for comparar o possivel
complemento/translacao antes de mexer no mapa.
