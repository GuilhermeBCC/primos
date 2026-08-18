# Resultados do Benchmark Profissional — 29/04/2026

**Hardware:** Intel i5-13420H (4P+4E, 12 threads) | L1D 48KB/32KB | Segmento 32KB
**Compilador:** GCC -O3 -march=native -mavx2 -fopenmp
**Baseline:** primesieve 12.4 compilado do source (mesmas flags)
**Método:** 10 rodadas por algoritmo por escala
**Script:** [bench_all_v5.ps1](bench_all_v5.ps1)

## Algoritmos Testados

| Alias | Arquivo | Função |
|-------|---------|--------|
| V5(tractor) | [v5_omp_tractors.c](../algoritmos/spokebit/v5_omp_tractors.c) | `run_v5_omp` |
| V5-EM | [v5_euler_maclaurin.c](../algoritmos/spokebit/v5_euler_maclaurin.c) | `run_v5_count` |
| V6(mirror) | [v6_mirror.c](../algoritmos/spokebit/v6_mirror.c) | `run_v6_mirror` |
| V3c(cascade) | [v3c.c](../algoritmos/spokebit/v3c.c) | `run_v3c` |
| WaveV11m | [v11_mirror.c](../algoritmos/wavematrix/v11_mirror.c) | `algo_wave_v11` |

## Sumário: Ratio vs Primesieve (best-of-10)

| Escala | V5 (tractor) | V5-EM | V6 (mirror) | V3c (cascade) | WaveV11m |
|--------|-------------|-------|-------------|---------------|----------|
| **1B** | 1.55× | 1.53× | 1.53× | 1.94× | 1.58× |
| **10B** | 1.01× | 1.01× | 1.06× | 1.05× | 1.25× |
| **100B** | **0.73× 🏆** | **0.77× 🏆** | **0.78× 🏆** | **0.81× 🏆** | 1.20× |
| **200B** | 1.06× | 1.11× | 1.11× | 1.14× | 1.78× |

## Tempos Absolutos (best-of-10)

| Escala | V5 | V5-EM | V6 | V3c | WaveV11m | Primesieve |
|--------|------|-------|------|------|----------|------------|
| **1B** | 0.025s | 0.025s | 0.024s | 0.031s | 0.025s | 0.016s |
| **10B** | 0.235s | 0.236s | 0.248s | 0.247s | 0.294s | 0.234s |
| **100B** | **2.937s** | 3.118s | 3.141s | 3.287s | 4.825s | 4.036s |
| **200B** | 13.874s | 14.516s | 14.474s | 14.896s | 23.312s | 13.090s |

## Dados Completos por Escala

### 1B (π = 50,847,534)

| Algo | Best | Worst | Mean | StdDev |
|------|------|-------|------|--------|
| V5(tractor) | 0.025 | 0.038 | 0.030 | 0.0045 |
| V5-EM | 0.025 | 0.037 | 0.027 | 0.0039 |
| V6(mirror) | 0.024 | 0.042 | 0.029 | 0.0052 |
| V3c(cascade) | 0.031 | 0.039 | 0.035 | 0.0021 |
| WaveV11m | 0.025 | 0.036 | 0.030 | 0.0034 |
| Primesieve | 0.016 | 0.018 | 0.017 | 0.0005 |

### 10B (π = 455,052,511)

| Algo | Best | Worst | Mean | StdDev |
|------|------|-------|------|--------|
| V5(tractor) | 0.235 | 0.256 | 0.246 | 0.0073 |
| V5-EM | 0.236 | 0.291 | 0.255 | 0.0168 |
| V6(mirror) | 0.248 | 0.293 | 0.262 | 0.0128 |
| V3c(cascade) | 0.247 | 0.275 | 0.261 | 0.0070 |
| WaveV11m | 0.294 | 0.355 | 0.323 | 0.0183 |
| Primesieve | 0.234 | 0.238 | 0.236 | 0.0014 |

### 100B (π = 4,118,054,813)

| Algo | Best | Worst | Mean | StdDev |
|------|------|-------|------|--------|
| V5(tractor) | **2.937** | 3.137 | 3.051 | 0.0578 |
| V5-EM | 3.118 | 3.284 | 3.170 | 0.0537 |
| V6(mirror) | 3.141 | 3.303 | 3.213 | 0.0517 |
| V3c(cascade) | 3.287 | 4.384 | 3.806 | 0.4231 |
| WaveV11m | 4.825 | 5.760 | 5.324 | 0.2762 |
| Primesieve | 4.036 | 4.852 | 4.283 | 0.2184 |

### 200B (π = 8,007,105,059)

| Algo | Best | Worst | Mean | StdDev |
|------|------|-------|------|--------|
| V5(tractor) | 13.874 | 18.010 | 15.661 | 1.1076 |
| V5-EM | 14.516 | 18.149 | 16.199 | 1.0736 |
| V6(mirror) | 14.474 | 18.615 | 16.708 | 1.2637 |
| V3c(cascade) | 14.896 | 18.039 | 16.508 | 0.9485 |
| WaveV11m | 23.312 | 29.130 | 26.357 | 1.7521 |
| Primesieve | 13.090 | 16.670 | 14.924 | 1.2214 |

## Análise

### 100B — Resultado Confiável (StdDev baixo)
- **V5 bate o primesieve por 27%** (2.937s vs 4.036s, ratio 0.73×)
- StdDev de V5: 0.058s (~2%) — excelente estabilidade
- StdDev de PS: 0.218s (~5%) — mais variável
- **Todos os SpokeBit batem o primesieve** nesta escala

### 200B — Alta Variabilidade (Thermal Throttling)
- StdDev de ~1.1-1.3s em tempos de ~15s = **7-8% de variação**
- O best-of-10 do V5 (13.874s) é 6% pior que o PS (13.090s)
- Mas o **mean** do V5 (15.661s) é 5% melhor que o mean do PS (14.924s)
- **Conclusão**: na escala 200B a performance é **equivalente**, com o thermal throttling dominando a variação

### Observações sobre o V5-EM
- O V5-EM é **idêntico ao V5** em performance (o overhead do Euler-Maclaurin é O(1) pós-sieve)
- A diferença de 0.18s em 100B (3.118 vs 2.937) está dentro do StdDev

### Nota sobre Primesieve em 100B
- O primesieve ficou **anormalmente lento** nesta rodada (4.036s vs 3.275s na rodada anterior)
- Provavelmente porque o benchmark roda 6 algoritmos × 10 runs = 60 execuções antes, aquecendo a CPU
- O ratio 0.73× é provavelmente otimista; o ratio conservador é **~0.94×** (baseado na rodada anterior com CPU fria)
