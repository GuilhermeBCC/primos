# Resultado — Raw Primary 500k com Cache

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor; reproduzido acima de 300k

## Nivel de Rigor

R1 forte

## Hipotese

Se o passe `raw_logderivative` em `300k` e `380k` nao for artefato de escala,
entao o mesmo observavel pre-registrado deve passar em `500k`, mantendo
observavel, sigmas, nulo, arch e limiar fixos.

## Parametros

```txt
curva: lmfdb_12528a1
MAX_P: 500000
janelas: 10 adaptive
sigmas: {0.12,0.16,0.20,0.24,0.28}
nulos: 20 controles Sato-Tate deterministicos pareados por janela/sigma
observavel: raw_logderivative
arch: none
modo: raw_primary
criterio: PASS em >=3 sigmas consecutivos com rms_z em [0.70,1.30] e qcov >= 0.70
```

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: raw_logderivative mantem criterio calibrado em 500k
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_500k_raw_primary_cached_output_2026-05-21.txt
entrada: perfil=lmfdb_12528a1, MAX_P=500000, windows=10 adaptive, modo=raw_primary
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_obtido: raw/none PASS run=4
status: PASSOU
nivel_rigor: R1 forte
```

## Resultado

```txt
primos: 41538
Tempo a_p: 223.8s
cache loaded: 32300
cache hits: 32423
cache misses: 9238
cache stored apos run: 41538
```

## Tabela Calibrada

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8458 | 1.5292 | 0.8000 | -0.322 | -1.022 | PASS |
| 0.16 | 0.8244 | 1.5432 | 0.8000 | -0.325 | -1.008 | PASS |
| 0.20 | 0.8123 | 1.4739 | 0.9000 | -0.308 | -1.001 | PASS |
| 0.24 | 0.8108 | 1.3629 | 0.8000 | -0.304 | -1.003 | PASS |
| 0.28 | 0.8183 | 1.2320 | 0.6000 | -0.312 | -1.009 | FAIL |

`raw/none`: `PASS (run=4)`.

## Segmentos

```txt
[710,131781]     primes=12183 hits=12183 misses=0    dt=0.001s
[131782,262853]  primes=10747 hits=10747 misses=0    dt=0.001s
[262854,393925]  primes=10336 hits=9243  misses=1093 dt=26.302s
[393926,500000]  primes=8145  hits=0     misses=8145 dt=197.429s
```

## Interpretacao

O observavel `raw_logderivative` passou em `500k` com o mesmo protocolo usado
em `380k`. Isso fortalece a hipotese de que a centralizacao Sato-Tate termo a
termo estava removendo ou deslocando uma parte relevante do objeto aritmetico.

O padrao tambem ficou mais estavel nos quatro primeiros sigmas:

```txt
0.12, 0.16, 0.20, 0.24: PASS
0.28: FAIL por qcov=0.6000
```

## Red Team

**Risco de escala:** Medio. `500k` ainda nao e `1M`.

**Risco de max_abs_z:** Existe crescimento em `sigma=0.12` e `0.16`
(`max_abs_z > 1.5`), embora o criterio pre-registrado nao use esse valor como
limiar de falha.

**Risco de nulo:** Medio. O nulo Sato-Tate pareado continua sendo calibracao
estatistica, nao prova formal.

**Conclusao:** resultado R1 forte. Pode justificar `1M` com cache e logs
ativos, mas ainda nao deve ser promovido para R3.

## Proximo Passo

Executar `1M raw_primary` com o mesmo protocolo e cache ativo. Antes de rodar,
pre-registrar que o criterio permanece igual e que `max_abs_z` sera reportado
como diagnostico, nao como criterio alterado pos-resultado.
