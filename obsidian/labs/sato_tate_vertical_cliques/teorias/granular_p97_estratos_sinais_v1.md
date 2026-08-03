# Tabela granular `p=97` por estratos de sinais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental

## Nivel de Rigor

R2 computacional local

## Hipotese

Se a rota por estratos nao globais ainda puder produzir informacao, entao o
primeiro caso nao vazio `p=97` deve ser decomposto por `(zeros, negs)` e graus
`e7/e8` antes de qualquer nova normalizacao.

## Predicao

A enumeracao direta deve satisfazer:

- `|D4|=(p-2)(p-3)(p-4)(p-5)`;
- a soma de todos os graus positivos deve reproduzir o residuo `8 mod 92`;
- o valor tambem deve coincidir com `2^14*N_all_positive-|D4|`.

## Validacao Computacional

- Arquivo: `validacoes/granular_p97_estratos_sinais.cpp`
- Saida: `resultados/granular_p97_estratos_sinais.txt`
- Tabela: `resultados/granular_p97_estratos_sinais.csv`
- Escopo: `p=97`, 14 fatores de `c4(Gamma_e)`, dominio `D4`

## Red Team

Esta tabela nao valida `X_k`, `W_3` ou formula modular. Ela e apenas insumo
para reexecutar o mapa de estratos S1-309 no gate completo. Se a soma global
nao reproduzir `8 mod 92`, nenhum dado granular desta execucao deve ser usado.

## Proximo Passo

Reexecutar o mapa de estratos nao globais incluindo `p=97` e classificar se os
agrupamentos simples permanecem todos refutados.
