# Cancelamentos Residuais de `T5_linear` na Distribuicao Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental exato.

## Nivel de Rigor

R1.

## Resumo

O red team booleano mostrou que os pares residuais:

```txt
00b7 + 03ff
00bb + 00ff
```

nao cancelam como funcoes universais dos `2^10` padroes de arestas em 5 vertices. Esta nota testa a versao mais fraca e mais relevante: se os mesmos pares cancelam quando somados apenas sobre a distribuicao de padroes que ocorre nos 5-conjuntos do grafo de Paley `P_p`.

## Hipotese Testada

Se o cancelamento residual e especifico da aritmetica de Paley, entao:

```txt
sum_{|S|=5} (classe_00b7(S) + classe_03ff(S)) = 0
sum_{|S|=5} (classe_00bb(S) + classe_00ff(S)) = 0
```

para os primos `p == 1 mod 4` testados.

## Validacao Computacional

- Arquivo: `validacoes/validacao_cancelamentos_residuais_paley.py`
- Resultado: `resultados/validacao_cancelamentos_residuais_paley.txt`
- Entrada: primos `13,17,29,37,41,53,61,73,89`
- Metodo: enumeracao exata de todos os 5-conjuntos; agrupamento por padrao de arestas; soma das duas funcoes residuais por padrao.

## Resultado

A validacao passou em todos os primos testados:

```txt
p=13,17,29,37,41,53,61,73,89
sum_00b7_03ff = 0
sum_00bb_00ff = 0
```

O resultado deve ser lido junto com:

- `red_team/cancelamentos_residuais_t5_linear_red_team.md`, que refutou o cancelamento booleano universal;
- `teorias/classificacao_classes_suporte_t5_linear_v1_beta.md`, que identificou os quatro residuais.

## Red Team

**Risco de overclaim:** medio. Mesmo que o cancelamento passe em varios primos, isso ainda nao e prova formal.

**Risco de custo:** medio. A enumeracao exata de 5-conjuntos cresce rapidamente; por isso a validacao para em `p=89`.

**Conclusao permitida:** se passar, registrar como evidencia de cancelamento aritmetico-Paley, nao como identidade booleana.

## Proximo Passo

1. Buscar uma involucao ou simetria de caracteres que explique o cancelamento na distribuicao Paley.
2. Comparar os dois pares com complemento de suporte, dualidade por troca de residuos/nao-residuos, ou translacoes em `F_p`.
3. So depois disso derivar simbolicamente a classe vertical `01ef`.
