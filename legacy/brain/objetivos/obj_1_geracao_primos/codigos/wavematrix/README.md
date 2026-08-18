# Arquitetura WaveMatrix — Documentação Completa

## Visão Geral

O **WaveMatrix** reimagina o crivo de Eratóstenes como uma **projeção holográfica**: em vez de marcar compostos um a um, projeta padrões cíclicos de cada primo sobre o segmento inteiro usando operações vetoriais AVX2 (AND de 256 bits por ciclo de CPU).

A ideia central: cada primo pequeno gera uma "onda" — um padrão de bits que se repete com período P. Pré-computar essa onda e aplicá-la via `_mm256_and_si256` é ordens de magnitude mais rápido que iterar bit a bit.

---

## 1. Fundamento Matemático

### 1.1 Roda Mod 30

O WaveMatrix usa a roda clássica de 30 com **8 spokes**:

```
Offsets: {1, 7, 11, 13, 17, 19, 23, 29}
N = 30 × K + O
```

Cada spoke é processado independentemente via OpenMP.

### 1.2 A "Onda" de um Primo

Para um primo P no spoke O, o padrão de compostos se repete a cada P posições de K:

```
P = 11, O = 7:
K_inicio = (11×17 - 7) / 30 = 6
Padrão: marca K = 6, 17, 28, 39, 50, ... (stride = 11)

Este padrão tem período exatamente P = 11 bytes no bit-array
```

Pré-computamos este padrão como um byte array de tamanho P, e depois projetamos com `memcpy`/`AND`.

---

## 2. Camadas de Processamento

O WaveMatrix opera em **camadas hierárquicas**, cada uma otimizada para o tamanho do primo:

### Camada 1: Tile PS-A {7, 11, 13}
- LCM = 1001 bytes
- Padrão pré-computado, aplicado via `memcpy` (inicialização do segmento)
- Custo: **zero** — substitui o `memset(0xFF)` por uma cópia tilada

### Camada 1b: Tile PS-B {17, 19, 23}
- LCM = 7429 bytes
- Aplicado via `tile_and_avx2()`:

```c
// 32 bytes processados por instrução AVX2
__m256i vs = _mm256_loadu_si256(seg + i);
__m256i vp = _mm256_loadu_si256(pat + i);
_mm256_storeu_si256(seg + i, _mm256_and_si256(vs, vp));
```

### Camada 2: Wave Matrices SIMD (P = 29..251)
- Para cada primo, pré-computa uma **wave matrix** de tamanho `SEG_BYTES + P + 64`
- A projeção é um **Produto de Hadamard** vetorial:

```c
// Dentro de cada segmento: AND de TODAS as matrizes simultâneas
for (int i = 0; i < bused; i += 32) {
    __m256i v = _mm256_load_si256(seg + i);
    for (int m = 0; m < numSimd; m++) {
        __m256i vm = _mm256_loadu_si256(waveMatrix[m] + offset + i);
        v = _mm256_and_si256(v, vm);  // Projeção holográfica!
    }
    _mm256_store_si256(seg + i, v);
}
```

- **~50 primos** processados em um único pass vetorial
- Cada iteração do loop processa **256 bits** (32 candidatos) simultaneamente

### Camada 3: Tractors Escalares (P > 251)
- Primos maiores que a janela SIMD são processados pelo loop clássico `rk += P`
- Cada trator propaga `nextK` entre segmentos

### Camada 4: Popcount AVX2
- Contagem final com lookup table AVX2:

```c
// 32 bytes por iteração, acumulador de 8 bits
__m256i popcnt = _mm256_add_epi8(
    _mm256_shuffle_epi8(lookup, lo_nibbles),
    _mm256_shuffle_epi8(lookup, hi_nibbles));
```

---

## 3. Evolução das Versões

### V1–V7: Spoke-Bit Clássico (Roda 30)
- Otimizações incrementais no crivo escalar
- Adição progressiva de pre-sieve, OpenMP, e bucket sieve
- V7 atingiu ~2× do primesieve

### V8: Wave Matrix (Revolução)
- **Arquivo:** [benchmark_v8_wave.c](../pesquisa/SpokeBit/benchmark_v8_wave.c)
- Primeira implementação das projeções holográficas
- Primos 7-97 aplicados via wave matrices em um único pass
- Ganho imediato de 30% sobre V7

### V9: Wave Matrix SIMD
- **Arquivo:** [benchmark_v9_wave_simd.c](../pesquisa/SpokeBit/benchmark_v9_wave_simd.c)
- Adição de AVX2 AND no loop de projeção
- Extensão do SIMD para primos até 251

### V10: Wave Matrix Ultimate 🏆 (A Campeã WaveMatrix)
- **Arquivo:** [benchmark_v10_ultimate.c](../pesquisa/SpokeBit/benchmark_v10_ultimate.c)
- Todas as otimizações combinadas:
  - Tile memcpy (PS-A) + tile AND AVX2 (PS-B)
  - Wave matrices SIMD até 251
  - Tractors escalares > 251
  - AVX2 popcount com lookup table
  - OpenMP nos 8 spokes

---

## 4. Benchmark Definitivo V10

```
================================================================
  BENCHMARK V10: Wave Matrix Ultimate (AVX2) vs Primesieve
  Threads: 12 | GCC -O3 -march=native -fopenmp
================================================================

Scale       Wave V10    Primesieve    V10/PS
------  ------------  ------------  --------
1B            0.064s        0.036s    1.77x  OK
10B           0.307s        0.244s    1.26x  OK
100B          4.040s        3.045s    1.33x  OK
```

> [!NOTE]
> O V10 foi o campeão de longa data antes da criação do V11 e do SpokeBit V5.
> Seu ponto forte era a estabilidade: 1.26-1.33× do primesieve em toda a faixa.

---

## 5. A Inovação Central: Projeção Holográfica

### Por que é diferente de um crivo normal?

**Crivo Tradicional (Eratóstenes):**
```
Para cada primo P:
  Para cada múltiplo de P no segmento:
    Marcar 1 bit como composto
    
Custo: 1 operação por composto
```

**WaveMatrix (Projeção):**
```
Para cada primo P (pré-processado):
  AND do segmento inteiro com a wave matrix de P
  
Custo: 1 instrução AVX2 por 256 bits (32 candidatos!)
```

A razão de aceleração teórica para primos pequenos (P < 251) é **32:1** por operação. Na prática, o ganho é moderado pelo overhead de alinhamento e pela latência de memória.

### Build da Wave Matrix

```c
static uint8_t* build_wave_matrix(int P, int O_alvo) {
    // Tamanho: SEG_BYTES + P + 64 (para permitir offset desalinhado)
    uint8_t* mat = aligned_alloc(32, size);
    memset(mat, 0xFF, size);  // todos candidatos = vivos
    
    // Encontrar primeira posição de colisão
    int64_t Ki = calc_kstart(P, O_alvo);
    int start = Ki % P;
    
    // Marcar TODOS os compostos de P no padrão
    for (int k = start; k < size*8; k += P)
        mat[k >> 3] &= ~(1u << (k & 7));
    
    return mat;  // Padrão se repete a cada P bytes
}
```

### Projeção sobre o Segmento

```c
// Offset da matriz para este segmento
int offset = (klo / 8) % P;

// Ponteiro deslizado para alinhamento
const uint8_t* ptr = waveMatrix + offset;

// AVX2 AND — 32 bytes por instrução
for (int i = 0; i < bused; i += 32) {
    __m256i vs = _mm256_load_si256(seg + i);
    __m256i vm = _mm256_loadu_si256(ptr + i);
    _mm256_store_si256(seg + i, _mm256_and_si256(vs, vm));
}
```

---

## 6. Estrutura de Dados

```
┌─────────────────────────────────────────────────────────┐
│  Segmento (uint8_t seg[32768], alinhado a 32 bytes)     │
│                                                          │
│  1 bit por candidato K                                   │
│  8 bits por byte, 262.144 candidatos por segmento       │
│  Bit = 1: candidato vivo (possível primo)               │
│  Bit = 0: composto confirmado                            │
├─────────────────────────────────────────────────────────┤
│  Tile PS-A (uint8_t pat1[1001])                          │
│  Padrão pré-computado para {7, 11, 13}                  │
│  Aplicado via memcpy na inicialização                    │
├─────────────────────────────────────────────────────────┤
│  Tile PS-B (uint8_t pat2[7429])                          │
│  Padrão pré-computado para {17, 19, 23}                 │
│  Aplicado via AVX2 AND                                   │
├─────────────────────────────────────────────────────────┤
│  Wave Matrices (uint8_t* simdMats[~50])                  │
│  Uma por primo 29..251                                   │
│  Tamanho: ~SEG_BYTES + P cada                            │
│  Aplicadas via Hadamard Product (AVX2 AND em cadeia)    │
├─────────────────────────────────────────────────────────┤
│  Tractors (struct { int P; int64_t nextK; })             │
│  Para primos > 251                                       │
│  Propagação de nextK entre segmentos                     │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Limitações e Trade-offs

### Memória das Wave Matrices
Cada wave matrix ocupa ~SEG_BYTES + P bytes. Com ~50 primos SIMD:
- `50 × 33KB ≈ 1.6MB` por spoke
- Com OpenMP em 8 spokes: `~13MB` total
- Cabe no L3 mas **não** no L1 — cada AND gera um cache miss no primeiro acesso

### O Sweet Spot do SIMD_LIMIT
- **SIMD_LIMIT = 251**: melhor equilíbrio memória/throughput
- Abaixo de 251: o AND AVX2 domina (32 candidatos/instrução)
- Acima de 251: o tractor escalar é mais eficiente (menos overhead de memória)

---

## 8. Compilação e Execução

```bash
gcc -O3 -march=native -mavx2 -fopenmp \
    -o benchmark_v10.exe benchmark_v10_ultimate.c -lm

./benchmark_v10.exe
```

---

## 9. Arquivos de Referência

| Arquivo | Descrição |
|---|---|
| [benchmark_v8_wave.c](../pesquisa/SpokeBit/benchmark_v8_wave.c) | Primeira implementação wave matrix |
| [benchmark_v9_wave_simd.c](../pesquisa/SpokeBit/benchmark_v9_wave_simd.c) | Adição do AVX2 SIMD |
| [benchmark_v10_ultimate.c](../pesquisa/SpokeBit/benchmark_v10_ultimate.c) | Versão final (campeã) |
| [wave_matrix_sieve.c](../pesquisa/SpokeBit/wave_matrix_sieve.c) | Implementação standalone |
| [wave_matrix_sieve.md](../pesquisa/SpokeBit/wave_matrix_sieve.md) | Documentação teórica detalhada |

---

## 10. Legado

O WaveMatrix V10 foi o **recorde absoluto** desta pesquisa por várias semanas (1.26× do primesieve em 10B). Sua contribuição principal não foi o resultado em si, mas a **técnica de projeção holográfica** — que foi posteriormente incorporada ao WaveBit V11, permitindo a síntese final que atingiu 1.06× do primesieve.
