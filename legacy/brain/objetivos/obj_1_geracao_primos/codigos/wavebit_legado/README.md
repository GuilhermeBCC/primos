# WaveBit V11 — A Síntese Final

## Visão Geral

O **WaveBit V11** é a fusão das duas arquiteturas de pesquisa:
- **SpokeBit:** Roda 210, 48 spokes, LUT tile, paralelismo massivo
- **WaveMatrix:** Projeção holográfica AVX2, wave matrices, tiles AND, popcount vetorial

O resultado é um crivo que atingiu **1.06× do primesieve** em 100 bilhões — a distância mais curta já registrada contra o estado da arte mundial.

---

## 1. O que Cada Arquitetura Contribuiu

```
┌─────────────────────────────────────────────────────────────┐
│                     WaveBit V11                              │
│                                                              │
│  ┌──────────────────────┐  ┌──────────────────────────────┐ │
│  │    Do SpokeBit       │  │    Do WaveMatrix              │ │
│  │                      │  │                               │ │
│  │  • Roda 210          │  │  • Tile memcpy (PS-A)         │ │
│  │    (48 spokes)       │  │  • Tile AND AVX2 (PS-B)       │ │
│  │  • Paralelismo 48T   │  │  • Wave Matrices SIMD 29-251 │ │
│  │  • Tractor nextK     │  │  • AVX2 Popcount              │ │
│  │                      │  │  • Bit-packing 1 bit/K        │ │
│  └──────────────────────┘  └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Ganho da Roda 210 sobre a Roda 30

| Aspecto | Roda 30 (V10) | Roda 210 (V11) | Melhoria |
|---|---|---|---|
| Spokes | 8 | 48 | 6× mais paralelismo |
| Candidatos eliminados | 73.3% | 77.1% | +3.8pp |
| Primos no crivo | {7, 11, 13, ...} | {11, 13, 17, ...} | Primo 7 eliminado |
| OpenMP balance | 8 tasks (desbalanceado) | 48 tasks (perfeito) | Saturação das 12 threads |

---

## 2. Benchmark Definitivo

### V11 vs Primesieve (12 threads)

```
================================================================
  BENCHMARK: V11 vs Primesieve
  Threads: 12 | -O3 -march=native -mavx2 -fopenmp
================================================================

Scale          V11       Primesieve    V11/PS
------  -----------  ------------  --------
1B          0.045s        0.037s    1.22x   OK
10B         0.261s        0.238s    1.10x   OK
100B        3.395s        3.208s    1.06x   OK
1T         60.896s       46.139s    1.32x   OK
2T        183.681s      104.511s    1.76x   OK
```

### Comparação V10 → V11

| Escala | V10/PS | V11/PS | Melhoria |
|---|---|---|---|
| 1B | 1.77× | 1.22× | **−31%** |
| 10B | 1.26× | 1.10× | **−13%** |
| 100B | 1.33× | 1.06× | **−20%** |

> [!IMPORTANT]
> O V11 é **consistentemente mais rápido** que o V10 em todas as escalas, graças à roda 210.

---

## 3. O Pipeline Completo

Para cada segmento de 32KB dentro de cada spoke:

```
SEGMENTO [klo .. khi] (262.144 candidatos K)

FASE 1: Inicialização com PS-A {11, 13}
        └─ memcpy tilado (padrão de 143 bytes, ~230 cópias por segmento)
        └─ Custo: ~0 (substitui o memset)

FASE 2: Tile AND com PS-B {17, 19, 23}
        └─ tile_and_avx2: AND vetorial de 32 bytes/instrução
        └─ Padrão de 7429 bytes, ~4.4 repetições por segmento

FASE 3: Projeção Holográfica SIMD (primos 29..251)
        └─ ~50 wave matrices aplicadas em cadeia
        └─ Cada iteração: load → AND × 50 → store (256 bits)
        └─ Total: ~50 × 1024 instruções AVX2 por segmento

FASE 4: Tractors Escalares (primos > 251)
        └─ Loop clássico rk += P
        └─ nextK propagado entre segmentos (zero recálculo)

FASE 5: Ajustes de Borda
        └─ Mascarar bits excedentes no último byte
        └─ Restaurar primos que são spokes (se klo == 0)

FASE 6: Popcount AVX2
        └─ Contagem via lookup table vetorial
        └─ 32 bytes por iteração, acumulador SAD
```

---

## 4. Análise de Performance por Escala

### Por que o gap cresce em escalas grandes?

O V11 vai de 1.06× (100B) para 1.76× (2T). A causa é o **tractor scan**:

```c
// Em cada segmento, iteramos TODOS os tractors
for (int ti = 0; ti < nT; ti++) {
    if (T[ti].nextK > khi) continue;  // ← Skip, mas O(nT) por segmento
    ...
}
```

Em 2T: √N ≈ 1.41M → ~100K primos de crivo. Desses, a maioria não atinge o segmento atual, mas o loop percorre **todos** mesmo assim.

O primesieve resolve com **bucket sieve**: cada primo é pré-inserido no bucket do segmento onde vai bater. Custo: O(primos que atingem) em vez de O(todos os primos).

> [!TIP]
> Implementar um bucket sieve eficiente (array-based, não linked-list) é a próxima otimização para fechar o gap em escalas > 1T.

---

## 5. Adaptação do calc_kstart para Roda 210

O V10 usava a roda 30 com álgebra modular simples. O V11 adaptou para a roda 210:

```c
static int64_t calc_kstart_210(int P, int O_target) {
    int Pm = P % PRIMORIAL;  // PRIMORIAL = 210
    int Oq = -1;
    
    // Encontrar Oq nos 48 spokes tal que (Pm × Oq) % 210 == O_target
    for (int j = 0; j < 48; j++) {
        if ((Pm * SPOKES[j]) % PRIMORIAL == O_target) {
            Oq = SPOKES[j]; break;
        }
    }
    
    int Kp = P / PRIMORIAL;
    int Kq = (Oq < Pm) ? Kp + 1 : Kp;
    return ((int64_t)P * (PRIMORIAL * (int64_t)Kq + Oq) - O_target) / PRIMORIAL;
}
```

A bijeção `Pm × Oq (mod 210)` funciona porque os 48 coprimos formam um grupo multiplicativo módulo 210.

---

## 6. Descoberta Surpreendente: SpokeBit V5 Superou V11

Após a criação do V11, otimizamos o SpokeBit V4 com tractors (V5), e ele **igualou o primesieve**:

```
SpokeBit V5: 100B em 3.056s  (0.99× primesieve)
WaveBit V11: 100B em 3.395s  (1.06× primesieve)
```

> [!WARNING]
> O SpokeBit V5 é ~10% mais rápido que o V11! Isso sugere que as wave matrices SIMD adicionam overhead (memória L3) que não compensa o ganho do AND vetorial, quando os tractors já são otimizados.

### Implicação

A complexidade das wave matrices (~1.6MB por spoke × 8 spokes em L3) causa cache pressure que anula o ganho do processamento vetorial. O SpokeBit V5, com seu loop escalar ultra-simples (`seg[k>>6] |= 1ULL << (k&63)`), ganha pela **simplicidade** — zero overhead de memória, pipeline da CPU funcionando em modo ideal.

---

## 7. Ranking Final de Todas as Versões

| # | Versão | Arquitetura | 100B | vs PS |
|---|---|---|---|---|
| 🥇 | **SpokeBit V5** | SpokeBit+Tractors | 3.056s | **0.99×** |
| 🥈 | **WaveBit V11** | SpokeBit+WaveMatrix | 3.395s | **1.06×** |
| 🥉 | **WaveMatrix V10** | WaveMatrix pura | 4.040s | **1.33×** |
| 4 | SpokeBit V4 (1T) | SpokeBit pura | 99.2s | ~32× |

---

## 8. Compilação e Execução

```bash
# WaveBit V11
gcc -O3 -march=native -mavx2 -fopenmp \
    -o benchmark_v11.exe benchmark_v11.c -lm

./benchmark_v11.exe
```

---

## 9. Arquivos de Referência

| Arquivo | Descrição |
|---|---|
| [benchmark_v11.c](../benchmark_v11.c) | WaveBit V11 (síntese final) |
| [benchmark_v10_ultimate.c](../pesquisa/SpokeBit/benchmark_v10_ultimate.c) | WaveMatrix V10 |
| [SpokeBitCombinadoV5_OMP.c](../SpokeBitCombinadoV5_OMP.c) | SpokeBit V5 (campeã absoluta) |

---

## 10. Conclusões da Pesquisa

1. **A Roda 210 é superior à Roda 30** para hardware moderno com ≥12 threads. O paralelismo de 48 spokes satura melhor as threads que 8 spokes.

2. **Tractors são essenciais.** A diferença entre recalcular `mod_inv` a cada segmento vs propagar `nextK` é de **32×** em 100B.

3. **Wave matrices têm trade-off.** O ganho do AND vetorial (32 candidatos/instrução) é parcialmente anulado pela pressão de cache (~13MB em L3). Para hardware com L3 grande (>16MB), podem ser vantajosas; para L3 menores, o tractor simples ganha.

4. **A simplicidade venceu.** O SpokeBit V5, com seu loop de 1 instrução (`seg[k>>6] |= 1ULL<<(k&63)`) e tractors, é mais rápido que todas as construções vetoriais sofisticadas. Isso confirma que em crivos modernos, **cache locality > throughput bruto**.

5. **Bucket sieve é o próximo passo.** O gap que cresce em escalas > 1T (1.32× → 1.76×) indica claramente que o scan linear dos tractors é o gargalo dominante. Um bucket sieve array-based (como o do primesieve) pode fechar esse gap.
