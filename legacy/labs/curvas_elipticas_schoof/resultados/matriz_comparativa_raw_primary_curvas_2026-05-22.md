# Matriz Comparativa — Raw Primary entre Curvas

## Autor

Guilherme Farias Lima

## Status

Analise secundaria pre-registrada

## Nivel de Rigor

R1

## Pre-Registro

Arquivo:

```txt
obsidian/labs/curvas_elipticas_schoof/hipoteses/matriz_comparativa_raw_primary_curvas_2026-05-22.md
```

## Escopo

Esta matriz usa apenas metricas ja impressas nos outputs `raw_primary`. Ela nao
altera o R3 experimental de `12528.a1`, nao cria criterio novo e nao promove
diagnosticos secundarios a prova.

## Outputs Usados

```txt
12528.a1 1M:
  resultados/m2_12528a1_1M_raw_primary_output_2026-05-21.txt

12528.a1 500k:
  resultados/m2_12528a1_500k_raw_primary_cached_output_2026-05-21.txt

generic_3_5 300k:
  resultados/m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt

secp256k1_cm 300k:
  resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt
```

## Matriz Global

| curva/escala | primos | S2 | LD_norm | drift_mu | drift_mu_LD | run | status |
|---|---:|---:|---:|---:|---:|---:|---|
| 12528.a1 1M | 78498 | -7.83 | -1018.71 | -0.00009978 | -0.01297756 | 5 | PASS |
| 12528.a1 500k | 41538 | 74.88 | 455.50 | 0.00180280 | 0.01096589 | 4 | PASS |
| generic_3_5 300k | 25997 | 22.66 | 12.30 | 0.00087169 | 0.00047332 | 5 | PASS |
| secp256k1_cm 300k | 25997 | 250.11 | 2524.84 | 0.00962070 | 0.09712043 | 4 | PASS |

## Matriz por Sigma

### 12528.a1 — 1M

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7474 | 1.0936 | 0.8000 | -0.347 | -0.864 | PASS |
| 0.16 | 0.7328 | 1.0573 | 0.9000 | -0.356 | -0.845 | PASS |
| 0.20 | 0.7365 | 1.0949 | 0.8000 | -0.370 | -0.844 | PASS |
| 0.24 | 0.7594 | 1.1584 | 0.7000 | -0.400 | -0.847 | PASS |
| 0.28 | 0.7906 | 1.2143 | 0.7000 | -0.435 | -0.851 | PASS |

### 12528.a1 — 500k

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8458 | 1.5292 | 0.8000 | -0.322 | -1.022 | PASS |
| 0.16 | 0.8244 | 1.5432 | 0.8000 | -0.325 | -1.008 | PASS |
| 0.20 | 0.8123 | 1.4739 | 0.9000 | -0.308 | -1.001 | PASS |
| 0.24 | 0.8108 | 1.3629 | 0.8000 | -0.304 | -1.003 | PASS |
| 0.28 | 0.8183 | 1.2320 | 0.6000 | -0.312 | -1.009 | FAIL |

### generic_3_5 — 300k

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8159 | 1.2357 | 0.8000 | -0.565 | -0.898 | PASS |
| 0.16 | 0.7846 | 1.1815 | 0.8000 | -0.628 | -0.828 | PASS |
| 0.20 | 0.7834 | 1.2487 | 0.9000 | -0.626 | -0.807 | PASS |
| 0.24 | 0.7932 | 1.3335 | 0.9000 | -0.605 | -0.804 | PASS |
| 0.28 | 0.7982 | 1.4207 | 0.9000 | -0.579 | -0.799 | PASS |

### secp256k1_cm — 300k

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8628 | 1.7745 | 0.8000 | +0.026 | -0.049 | PASS |
| 0.16 | 0.7781 | 1.4686 | 0.8000 | -0.136 | +0.039 | PASS |
| 0.20 | 0.7422 | 1.5246 | 0.9000 | -0.278 | +0.102 | PASS |
| 0.24 | 0.7232 | 1.5366 | 1.0000 | -0.382 | +0.147 | PASS |
| 0.28 | 0.6974 | 1.5346 | 0.9000 | -0.452 | +0.182 | FAIL |

## Diagnosticos Comparativos

### 1. O criterio principal nao separa classes

As tres curvas passam no criterio principal em pelo menos uma escala:

```txt
12528.a1: PASS run=5 em 1M
generic_3_5: PASS run=5 em 300k
secp256k1_cm: PASS run=4 em 300k
```

Logo, o criterio `raw_primary` deve ser interpretado como estabilidade do
protocolo contra o nulo pareado, nao como assinatura exclusiva de uma curva ou
como separador CM/nao-CM.

### 2. A curva CM se destaca no drift

Em `300k`, `secp256k1_cm` tem drift muito maior:

```txt
generic_3_5:    drift_mu=0.00087169, drift_mu_LD=0.00047332
secp256k1_cm:   drift_mu=0.00962070, drift_mu_LD=0.09712043
```

Isso e coerente com comportamento CM/resonante, mas ainda e diagnostico
experimental, nao prova formal.

### 3. A curva CM se destaca em max_abs_z

`secp256k1_cm` apresenta `max_abs_z` maior:

```txt
secp256k1_cm: max_abs_z ate 1.7745
generic_3_5:  max_abs_z ate 1.4207
12528.a1 1M:  max_abs_z ate 1.2143
```

Esse campo foi pre-registrado apenas como diagnostico. Nao deve ser
retroativamente usado como limiar.

### 4. Sinal por blocos distingue a curva CM

Para `12528.a1` e `generic_3_5`, `low_z` e `high_z` sao negativos em todos os
sigmas listados. Em `secp256k1_cm`, ha troca de sinal:

```txt
sigma=0.12: low_z=+0.026, high_z=-0.049
sigma>=0.16: low_z negativo, high_z positivo
```

Esse e o diagnostico contrastivo mais interessante para um teste futuro.

## Conclusao

O R3 experimental de `12528.a1` permanece valido como estabilidade do protocolo
`raw_logderivative` em escala ate `1M`. A matriz mostra, porem, que o criterio
principal nao e exclusivo da curva: ele tambem passa em `generic_3_5` e
`secp256k1_cm`.

A diferenca entre classes aparece nos diagnosticos secundarios:

- drift muito maior em `secp256k1_cm`;
- `max_abs_z` maior em `secp256k1_cm`;
- troca de sinal `low_z/high_z` em `secp256k1_cm`.

## Proxima Hipotese Testavel

Pre-registrar um criterio secundario de contraste CM/nao-CM baseado somente em
diagnosticos ja observados, por exemplo:

```txt
CM contrastivo se:
  drift_mu_LD for pelo menos 10x maior que o controle nao-CM
  e houver troca de sinal entre low_z/high_z em pelo menos 3 sigmas
```

Esse criterio ainda e R0/R1. Precisa ser testado em outras curvas antes de
qualquer promocao.
