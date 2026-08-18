# Resultado — Raw Primary 380k com Cache/Checkpoint de a_p

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor; infraestrutura de retomada validada

## Nivel de Rigor

R1

## Hipotese

Se o passe `raw_logderivative` em `300k` nao for artefato de escala, entao o
mesmo observavel pre-registrado deve passar em `380k`. Se o bloqueio anterior
era operacional, entao cache/checkpoint de `a_p` deve permitir retomar e
reproduzir o run sem recalcular os primos.

## Implementacao

`m2_schoof.cpp` recebeu:

- cache persistente de `a_p` em `dados/ap_cache_lmfdb_12528a1.tsv`;
- append imediato de cada novo `(p, a_p)`;
- log de segmento em `resultados/ap_segment_times_lmfdb_12528a1.log`;
- log `START` por primo nao cacheado e primos lentos em
  `resultados/ap_slow_primes_lmfdb_12528a1.log`;
- modo `raw_primary`, que roda apenas `raw_logderivative`, `arch=none` e o
  criterio calibrado pre-registrado.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: raw_logderivative passa em 380k e cache permite retomada/reproducao
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_primeira: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_380k_raw_primary_cached_output_2026-05-21.txt
saida_retomada: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_380k_raw_primary_cached_rerun_output_2026-05-21.txt
entrada: perfil=lmfdb_12528a1, MAX_P=380000, windows=10 adaptive, modo=raw_primary
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_obtido: raw/none PASS run=4
status: PASSOU EM 380k; RETOMADA VALIDADA
nivel_rigor: R1
```

## Resultado 380k

Primeira execucao com cache parcial:

```txt
loaded cache: 2262
primes: 32300
Tempo a_p: 342.7s
cache hits: 2371
cache misses: 30038
stored: 32300
criterion: PASS run=4
```

Execucao de retomada com cache cheio:

```txt
loaded cache: 32300
primes: 32300
Tempo a_p: 0.0s
cache hits: 32409
cache misses: 0
stored: 32300
criterion: PASS run=4
```

## Tabela Calibrada

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7637 | 1.0259 | 1.0000 | -0.294 | -0.924 | PASS |
| 0.16 | 0.7382 | 1.0147 | 0.9000 | -0.319 | -0.906 | PASS |
| 0.20 | 0.7402 | 1.0507 | 0.7000 | -0.305 | -0.916 | PASS |
| 0.24 | 0.7589 | 1.1200 | 0.7000 | -0.294 | -0.939 | PASS |
| 0.28 | 0.7820 | 1.1882 | 0.6000 | -0.293 | -0.965 | FAIL |

`raw/none`: `PASS (run=4)`.

## Segmentos

```txt
[619,131690]     primes=12186 hits=2149  misses=10037 dt=87.16s
[131691,262762]  primes=10753 hits=0     misses=10753 dt=104.97s
[262763,380000]  primes=9248  hits=0     misses=9248  dt=150.54s
```

Na retomada, os mesmos segmentos tiveram `misses=0` e `seg=0.0s` para o
calculo de `a_p`.

## Interpretacao

O resultado `raw_logderivative` agora foi reproduzido acima de `300k`, mantendo
observavel, sigmas, nulo, arch e limiar fixos. Isso fortalece a hipotese de que
o canal raw e o observavel correto para a formula explicita nesta frente.

A infraestrutura de cache tambem removeu o bloqueio operacional imediato:
`380k` pode ser reproduzido sem recomputar `a_p`.

## Red Team

**Risco de escala:** Medio. `380k` ainda nao substitui `1M`.

**Risco de nulo inadequado:** Medio. O nulo Sato-Tate pareado deve continuar
sendo tratado como calibracao estatistica, nao como prova teorica.

**Risco de infraestrutura:** Reduzido para `380k`; ainda precisa ser testado em
`500k`.

**Conclusao:** candidato R1 forte. Ainda nao promover para R3.

## Proximo Passo

Repetir `500k raw_primary` usando o cache atual. Como `a_p` ate `380k` ja esta
persistido, o custo adicional deve se concentrar apenas nos primos novos de
`380k` a `500k`. Manter o mesmo criterio e nao alterar sigmas/observavel.
