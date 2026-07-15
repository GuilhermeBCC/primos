# Bloqueio de Performance — Raw Primary 500k/380k

## Autor

Guilherme Farias Lima

## Status

Bloqueado computacionalmente

## Nivel de Rigor

R1

## Objetivo

Repetir o passe `raw_logderivative` observado em `300k` numa escala
intermediaria, sem alterar observavel, sigmas, nulo, arch ou limiar.

## Pre-Registros

- `hipoteses/raw_logderivative_pre_registro_500k_2026-05-21.md`
- `hipoteses/raw_logderivative_pre_registro_380k_2026-05-21.md`

## Tentativa 500k

```txt
comando: m2_schoof_validation.exe lmfdb_12528a1 500000 500000 10 raw_primary
saida: resultados/m2_12528a1_500k_raw_primary_output_2026-05-21.txt
ground_truth: 22/22 PASS
ultimo progresso: 78.8% (33393 primes, 607.3s)
status: interrompido por ausencia de progresso no trecho final
```

Esta tentativa nao produziu tabela calibrada. Portanto, nao conta como falha
estatistica do observavel.

## Tentativa 380k

```txt
comando: m2_schoof_validation.exe lmfdb_12528a1 380000 380000 10 raw_primary
saida: resultados/m2_12528a1_380k_raw_primary_output_2026-05-21.txt
ground_truth: 22/22 PASS
ultimo progresso: 69.1% (23052 primes, 502.6s)
status: interrompido por ausencia de progresso antes da tabela calibrada
```

Esta tentativa tambem nao produziu tabela calibrada. Portanto, nao conta como
falha estatistica do observavel.

## Interpretacao

O bloqueio atual nao e matematico nem estatistico. E computacional: o motor de
calculo de `a_p` por curva/Schoof fica imprevisivelmente caro em alguns
segmentos acima da escala de `300k`.

O resultado `raw_logderivative PASS run=3` em `300k` permanece promissor, mas
nao foi reproduzido em escala intermediaria por falta de conclusao do run.

## Melhor Proximo Caminho

Antes de novo teste estatistico acima de `300k`, implementar engenharia de
execucao:

1. checkpoint/resume de `prime_obs` e `samples`;
2. log de tempo por segmento e por primo lento;
3. limite/skip diagnostico para identificar primos que travam;
4. cache persistente de `a_p` para nao recomputar os mesmos primos;
5. opcionalmente paralelizar segmentos independentes.

## Criterio para Retomar Estatistica

So retomar `380k`, `500k` ou `1M` quando o motor conseguir:

```txt
concluir 380k raw_primary
salvar tabela calibrada
reusar cache em nova execucao
reportar primos lentos
```

Sem isso, rodar escalas maiores mistura hipotese estatistica com falha de
infraestrutura.
