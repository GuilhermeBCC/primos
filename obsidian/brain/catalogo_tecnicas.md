# Catálogo de Técnicas — Teoria & Hardware

> Registro completo de toda técnica descoberta, pesquisada e aplicada neste projeto.  
> Organizado em dois eixos: **Teoria (Software/Matemática)** e **Hardware (Otimizações de Máquina)**.

---

## PARTE I — TEORIA (Software / Matemática)

---

### T1. Roda Primorial (Wheel Factorization)

**O que é:** Eliminação prévia de todos os múltiplos dos primeiros k primos, reduzindo o espaço de busca antes de qualquer crivo.

**Como funciona:** O primorial P# = 2×3×5×...×Pk define um período. Dentro desse período, apenas os coprimos (números que não são divisíveis por nenhum primo da base) são candidatos.

| Roda    | Base         | Período | Coprimos | Eliminação |
| ------- | ------------ | ------- | -------- | ---------- |
| 6       | {2,3}        | 6       | 2 (1,5)  | 66.7%      |
| 30      | {2,3,5}      | 30      | 8        | 73.3%      |
| **210** | {2,3,5,7}    | 210     | 48       | **77.1%**  |
| 2310    | {2,3,5,7,11} | 2310    | 480      | 79.2%      |

**Conclusão experimental:** A Roda 210 é o sweet spot. A Roda 2310 tem 480 spokes com overhead de gerenciamento que anula o ganho de 2.1pp de eliminação.

**Arquivos:** Validação em `crivo_roda_dinamica.js`, `distribuicao_spokes.js`

---

### T2. Geração Dinâmica de Roda via Inverso Modular

**O que é:** Construção algorítmica de qualquer nível de roda sem tentativa e erro, usando o inverso modular para identificar qual multiplicador k elimina cada spoke.

**Como funciona:**

```
Roda de 6 → Expandir para Roda de 30:
  Para cada spoke S da roda 6, testar k = 0..4:
    k_lixo = (-S × mod_inv(6, 5)) mod 5
    Manter todos os k ≠ k_lixo → novos spokes da roda 30
```

**Descoberta:** Cada nível elimina exatamente 1/(p-1) dos spokes sobreviventes. A fração que sobrevive é:
$$\prod_{p \in base} \frac{p-1}{p}$$

**Validação:** Exata para todas as rodas testadas (6, 30, 210, 2310, 30030).

---

### T3. Decomposição em Spokes (Feixes Independentes)

**O que é:** Separar os coprimos da roda em canais individuais, cada um contendo uma progressão aritmética independente.

**Vantagem fundamental:** Dentro de um spoke com offset O, os múltiplos de um primo P estão espaçados com **stride constante P**. Isso transforma um crivo com stride variável (como o primesieve faz com 8 spokes simultâneos) em 8 ou 48 crivos com stride fixo — muito mais amigável ao pipeline da CPU.

**Fórmula:** No spoke O, o candidato K corresponde ao número N = Primorial × K + O.

---

### T4. Teoria das Ondas (Wave Theory)

**O que é:** A reinterpretação geométrica do crivo: cada primo P gera uma "onda" periódica que marca compostos a cada P posições dentro de cada spoke.

**7 Fórmulas Derivadas:**

| #   | Fórmula                               | Significado                             |
| --- | ------------------------------------- | --------------------------------------- |
| F1  | Kₙ = K_start + n×P                    | Posição do n-ésimo composto             |
| F2  | K_start = (P × d_min - O) / Primorial | Fase inicial da onda                    |
| F3  | Λ(P) = P bytes                        | Período da onda na memória              |
| F4  | Lixo/ciclo = 8                        | Exatamente 8 bits por período           |
| F5  | Sobreviventes = 8Λ × ∏(1 - 1/Pᵢ)      | Superposição exata de ondas             |
| F6  | Bijeção multiplicativa mod 30         | Cada primo gera lixo em todos os spokes |
| F7  | π(N) ≈ (8N/30) × ∏(1 - 1/p) + 3       | Estimativa de contagem (Mertens)        |

**Insight fundamental:** Os primos são os "pontos de silêncio" — posições onde NENHUMA onda bate. Isso conecta diretamente com a função zeta de Riemann ζ(s) = ∏ₚ(1 - p⁻ˢ)⁻¹.

**Arquivo:** `pesquisa/SpokeBit/teoria_ondas_spoke.md`

---

### T5. Bijeção Multiplicativa (Tabela de Cayley)

**O que é:** Os 8 coprimos de 30 (e os 48 coprimos de 210) formam um **grupo multiplicativo** sob módulo do primorial. A multiplicação de qualquer offset por qualquer outro offset produz uma permutação dos offsets.

**Consequência:** Todo primo P > max(base) gera lixo em **todos os spokes**, sem exceção. Não existem "spokes imunes".

**Aplicação prática:** Permite calcular o K_start de qualquer primo em qualquer spoke via uma busca na tabela de Cayley, em vez de tentativa e erro.

---

### T6. Zona Segura e Cadeia Bootstrap

**O que é:** Para cada domínio primorial P#, todos os candidatos abaixo de (P_próximo)² são **garantidamente primos** sem nenhum teste.

**Prova:** O menor "intruso" (primo que pode gerar compostos no domínio) é P_próximo. Seu menor composto é P_próximo², definindo o início do "lixo".

**Cadeia Bootstrap:** Cada nível gera automaticamente todos os intrusos necessários para o próximo nível, pois √(P\_{k+1}#) < P_k# (pelo Postulado de Bertrand). O algoritmo nunca precisa "olhar para frente".

---

### T7. Planta-Baixa em Grafo/Matriz (Isolamento Matemático de Spokes)

**O que é:** A visualização do espaço numérico não como um array linear contínuo, mas como uma Matriz/Grafo onde as colunas representam as raízes coprimas (Spokes) e as linhas representam os incrementos fixos do ciclo primorial ($M_{tot}$). Cada coluna age como uma progressão aritmética modular estritamente isolada.

**Como usar:**
1. Determine a Roda Primorial base (ex: 30030 ou 510510) para obter a matriz completa de canais válidos.
2. Em vez de iterar sobre blocos lineares da reta numérica, distribua canais (Spokes) inteiros de forma estática para as threads de processamento.
3. Dimensione buffers alinhados por thread (Thread-Local) do exato tamanho do Cache L1, garantindo que o avanço dentro da coluna permaneça exclusivamente nos registradores e cache da CPU sem sincronizações ou bloqueios.

**Quando usar:**
- **Essencial para Geração de Primos** em macro-escalas (Terabytes), onde a arquitetura previne *Heap Contention* e colapsos de largura de banda de memória (RAM).
- **Evitar em Buscas Pontuais (Ataque de Fermat)** se a roda primorial $M_{tot}$ for maior que a janela de busca, pois o mapeamento de toda a matriz resulta no Paradoxo do *Wheel Oversieving*. (Nesses casos, use Topologia CRT O(1)).

---

### T8. DNA Primorial (Expansão em Base Mista)

**O que é:** Decompor qualquer número em coordenadas primorial (como um sistema numérico posicional onde cada "dígito" tem uma base diferente: 2, 6, 30, 210, ...).

**Descoberta:** A decomposição segue uma cascata top-down obrigatória. É impossível ter coeficiente na Base 2 sem ter coeficiente na Base 6 (regra de coprimalidade).

**Implicação:** As coordenadas do DNA Primorial não são independentes — são "engrenagens travadas". Isso sugere que a posição de um primo no espaço primorial pode ser mais previsível do que aparenta.

---

### T8. Convergência para Constante de Mertens

**O que é:** A fração de candidatos que sobrevive ao crivo dos primeiros k primos converge para e^(-γ)/ln(√N), onde γ é a constante de Euler-Mascheroni.

**Validação:** Confirmada empiricamente até 10^18. O "total_inf" (fração de compostos descobertos) cresce como 1/ln(P) a cada novo primo, exatamente como previsto pelo 3º Teorema de Mertens.

**Arquivo:** Conversa sobre "Analyzing Prime Density Dynamics"

---

### T9. Previsibilidade de Gaps (Hipótese H5)

**O que é:** Após a aplicação do crivo da roda, os "gaps" entre candidatos sobreviventes seguem padrões extremamente previsíveis — apenas ~18 valores distintos de gap para a roda 210.

**Aplicação potencial:** Uma tabela de salto (jump table) que permite pular a varredura linear. Em vez de verificar bit a bit, saltar diretamente para o próximo candidato vivo.

**Status:** Validada em JavaScript, parcialmente integrada no SpokeBit V1-V4.

---

### T10. Projeção Holográfica (Wave Matrices)

**O que é:** Em vez de marcar compostos um a um (crivo clássico), pré-computar o **padrão completo** de um primo como uma "matriz de onda" e projetá-lo sobre o segmento inteiro com uma operação de AND booleano.

**Analogia:** Se o crivo clássico é "disparar uma bala por vez", a projeção holográfica é "carimbar a folha inteira de uma vez".

**Custo:** Uma wave matrix de primo P ocupa ~SEG_BYTES + P bytes. Para ~50 primos SIMD (29-251), o total é ~1.6MB por spoke.

**Trade-off descoberto:** A pressão de cache (~13MB total em L3) parcialmente anula o ganho do processamento vetorial. Em hardware com L1 dominante, o crivo escalar simples pode ser mais rápido.

---

## PARTE II — HARDWARE (Otimizações de Máquina)

---

### H1. Segmentação L1 (Cache-Aware Sieving)

**O que é:** Processar o crivo em blocos de exatamente 32KB, garantindo que o working set caiba no cache L1 do processador.

**Por que importa:** Um acesso ao L1 leva ~1ns. Um acesso à RAM leva ~50-100ns. Quando o array de crivo estoura o L1, cada marcação de bit causa um cache miss.

**Configuração:**

```
SEG_BYTES = 32768 (32KB)
SEG_BITS  = 262144
```

**Resultado:** Sem segmentação, 500M levava 408ms. Com segmentação L1, levou 213ms (+91%).

---

### H2. Tile AND Pré-computado (Pre-Sieve)

**O que é:** Pré-computar o padrão de marcação de primos pequenos como um bloco de bytes e aplicá-lo via `memcpy` (inicialização) ou `AND` (sobreposição).

**Níveis implementados:**

| Tile | Primos                  | Tamanho               | Aplicação                      |
| ---- | ----------------------- | --------------------- | ------------------------------ |
| PS-A | {7, 11, 13} ou {11, 13} | 1001 ou 143 bytes     | memcpy (substitui memset 0xFF) |
| PS-B | {17, 19, 23}            | 7429 bytes            | AVX2 AND                       |
| LUT  | {11, 13, 17}            | 2431 × 8 = 19KB/spoke | uint64 lookup direto           |

**Resultado:** Primos do tile são eliminados com custo **zero** no crivo — o segmento já nasce com eles marcados.

---

### H3. LUT Tile Zero-Branch

**O que é:** Evolução do tile que pré-computa TODAS as 2431 palavras uint64_t possíveis para cada spoke. O preenchimento do segmento é um loop sem nenhum `if` ou `%`:

```c
int tk = seg_start % TILE_LCM;
for (int w = 0; w < words; w++) {
    seg[w] = tile_lut[spoke][tk];
    tk += 64;
    if (tk >= 2431) tk -= 2431;  // Subtração, não módulo
}
```

**Memória:** 48 spokes × 2431 × 8 bytes = 912KB (cabe no L2).

**Resultado:** Eliminação de ~15% do tempo de setup por segmento vs tile bit-a-bit.

---

### H4. Tractor Propagation (nextK)

**O que é:** Em vez de recalcular `mod_inv` para cada primo a cada segmento, computar a posição inicial **uma única vez** por spoke e propagar `nextK` entre segmentos.

**Antes (V4):**

```c
// PARA CADA SEGMENTO × PARA CADA PRIMO:
int inv = mod_inv(P % 210, p);     // CARO!
int kf = ((-S % p + p) * inv) % p; // CARO!
```

**Depois (V5):**

```c
// UMA VEZ por spoke:
T[i].nextK = kf;  // Computado uma vez

// A cada segmento, apenas propagar:
T[i].nextK = seg_start + rk;  // Sem mod_inv!
```

**Impacto:** De ~49 bilhões de `mod_inv` para 1.3 milhão em 100B. **Ganho de 32×.**

---

### H5. AVX2 AND (Projeção Vetorial)

**O que é:** Usar a instrução `_mm256_and_si256` para aplicar wave matrices e tiles sobre o segmento, processando 256 bits (32 candidatos) por instrução de CPU.

```c
__m256i v_seg = _mm256_load_si256(seg + i);
__m256i v_pat = _mm256_loadu_si256(pattern + i);
_mm256_store_si256(seg + i, _mm256_and_si256(v_seg, v_pat));
```

**Throughput:** 32 bytes/ciclo vs 1 byte/ciclo escalar = **32× teórico**.

**Na prática:** O ganho é menor (~4-8×) devido à latência de memória e ao overhead de alinhamento.

---

### H6. AVX2 Popcount com Lookup Table

**O que é:** Contar bits sobreviventes (primos) usando uma tabela de lookup de 4 bits embutida em registradores AVX2, em vez do `popcnt` escalar.

```c
const __m256i lookup = _mm256_setr_epi8(0,1,1,2,1,2,2,3,...);
__m256i lo = _mm256_and_si256(v, low_mask);
__m256i hi = _mm256_srli_epi16(v, 4);
__m256i cnt = _mm256_add_epi8(
    _mm256_shuffle_epi8(lookup, lo),
    _mm256_shuffle_epi8(lookup, hi));
```

**Throughput:** 32 bytes por iteração com acumulador de 8 bits (flush a cada 31 iterações para evitar overflow).

---

### H7. OpenMP Parallelization

**O que é:** Distribuir os spokes entre threads via `#pragma omp parallel for`.

**Configuração:**

```c
#pragma omp parallel for reduction(+:count) schedule(dynamic)
for (int spoke = 0; spoke < 48; spoke++) { ... }
```

**Por que `schedule(dynamic)`:** Spokes com offsets pequenos (S=1) podem ter mais trabalho que spokes com offsets grandes (S=209) nos primeiros segmentos. O scheduling dinâmico equilibra a carga.

**Resultado com Roda 210:** 48 tasks para 12 threads → excelente balanceamento (4 tasks/thread). Com Roda 30, eram apenas 8 tasks para 12 threads (desbalanceado).

---

### H8. POPCNT e TZCNT Intrinsics

**O que é:** Instruções nativas do processador para operações sobre bits.

| Instrução                 | Operação               | Uso                                |
| ------------------------- | ---------------------- | ---------------------------------- |
| `__builtin_popcountll(x)` | Conta bits 1 em uint64 | Contar primos por palavra          |
| `__builtin_ctzll(x)`      | Trailing zeros         | Encontrar próximo primo na palavra |

**Padrão de coleta rápida:**

```c
uint64_t pm = ~seg[w];  // Inverter: bits 1 = primos
while (pm) {
    int pos = __builtin_ctzll(pm);  // Posição do primo
    count++;
    pm &= pm - 1;  // Limpar bit mais baixo
}
```

---

### H9. Alinhamento de Memória (32-byte aligned)

**O que é:** Garantir que arrays críticos estejam alinhados a 32 bytes para permitir instruções AVX2 alinhadas (`_mm256_load_si256` vs `_mm256_loadu_si256`).

```c
uint64_t* seg = (uint64_t*)_mm_malloc(SEG_WORDS * sizeof(uint64_t), 32);
// ou
uint8_t* seg = _aligned_malloc(SEG_BYTES + 64, 32);
```

**Impacto:** Loads alinhados são ~10-20% mais rápidos que desalinhados em loops hot.

---

### H10. Bucket Sieve (Tentativa)

**O que é:** Agrupar primos grandes em "buckets" por segmento-alvo, para evitar iterar sobre todos os primos a cada segmento.

**Implementação testada:** Ring buffer com 1024 buckets, linked list.

**Resultado:** PIOROU a performance (+23% em 1T vs tractor simples). O overhead da linked list (alocação, travessia de ponteiros, cache misses) anulou o ganho de pular segmentos.

**Lição:** O primesieve usa bucket sieve **array-based** (não linked-list), com alocação bulk e acesso sequencial. Nosso teste com linked list não é comparável.

**Status:** Revertido. Mapeado como próxima otimização com implementação array-based.

---

### H11. Compilação com Flags Otimizados

**Flags críticos:**

```bash
gcc -O3 -march=native -mavx2 -fopenmp -o output input.c -lm
```

| Flag            | Efeito                                                              |
| --------------- | ------------------------------------------------------------------- |
| `-O3`           | Otimização agressiva (inline, loop unroll, vectorize)               |
| `-march=native` | Gera código para o processador exato (habilita popcnt, tzcnt, AVX2) |
| `-mavx2`        | Habilita instruções AVX2 de 256 bits                                |
| `-fopenmp`      | Habilita paralelismo OpenMP                                         |

> [!WARNING]
> Nunca comparar contra binários pré-compilados do primesieve (até 4× mais lentos). Sempre compilar de fonte com as mesmas flags.

---

### H12. GPU Compute (CUDA / WebGPU)

**O que testamos:**

- **CUDA:** 5 versões de wave matrix GPU (RTX 3050), com constant memory, shared memory, multi-stream
- **WebGPU:** Compute shaders para projeção matricial booleana no browser

**Resultado:** O overhead de transferência CPU↔GPU e a latência de lançamento de kernels anulou os ganhos para limites < 10B. A GPU brilha para N > 100B com compute bound, mas o gerenciamento de memória é complexo.

**Status:** Exploratório. Não incorporado na versão final.

---

## PARTE III — TÉCNICAS COMBINADAS

---

### C1. Tile + Tractor (SpokeBit V5)

**Combinação que venceu:** LUT tile para primos pequenos {11,13,17} + tractor propagation para primos > 17.

**Resultado:** 0.99× primesieve em 100B. A separação entre "primos de tile" (tratados via lookup pré-computado) e "primos de tractor" (tratados via propagação de nextK) é a chave da performance.

---

### C2. Tile + Wave Matrix + Tractor (WaveBit V11)

**Combinação sofisticada:** Tile memcpy (PS-A) + Tile AND (PS-B) + Wave matrices SIMD (29-251) + Tractors escalares (>251).

**Resultado:** 1.06× primesieve em 100B. Surpreendentemente, 7% mais lento que C1 apesar de maior sofisticação. A pressão de cache das wave matrices (~13MB em L3) compensou negativamente o ganho do AND vetorial.

---

### C3. Roda 210 + OpenMP 48 (Universal)

**Aplicável a qualquer arquitetura.** A roda 210 com 48 spokes dá:

1. Eliminação adicional de 3.8pp vs roda 30
2. 48 tasks OpenMP (vs 8) → saturação perfeita de CPUs modernas (8-16 cores)
3. Eliminação do primo 7 do crivo (já removido pela roda)

**Resultado:** Ganho de 13-31% sobre as mesmas arquiteturas com roda 30.

---

### C4. Roda P#=30030 + Bitmap Segmentado (V8) 🆕

**O que é:** Usar o primorial P#=30030 como roda (φ=5760 spokes), em vez da roda 210 (48 spokes). Cada segmento cobre 45 períodos (259.200 bits ≈ 32KB).

**Vantagem:** Elimina primos {2,3,5,7,11,13} "de graça" — 80.8% dos inteiros (vs 77.1% da roda 210). Isso são 3.7pp adicionais de compostos eliminados sem custo.

**Resultado single-thread:** **1.37× mais rápido** que sieve wheel-210 equivalente (100M, sem tile/tractor).

**Gargalo:** O mapeamento `n % 30030 → spoke_idx → bit_position` custa ~30 ciclos/hit por divisão. Na roda 210, o stride direto custa ~1 ciclo (`k += p`).

**Arquivos:** `crt_generator_v2.c`, `crt_generator_v3.c`

---

### C5. CRT Pre-Filter + Band Sieve (Primality Oracle) 🆕

**O que é:** Teste de primalidade O(1) combinando tabela CRT (T₁[n % M]) com bitmap segmentado. A tabela CRT elimina ~96% dos compostos; o bitmap cobre o resto.

**Resultado:** **247× mais rápido** que Det. MR-7, **1.7 ns/teste**, validado em 115.200 testes com zero erros.

**Diferencial:** É o **único teste O(1) provadamente correto** (baseado em crivo, não em conjecturas como BPSW).

**Arquivos:** `crt_primality.c`, `crt_primality_extensive.c`

---

## PARTE IV — NOVAS TÉCNICAS 🆕

---

### T11. Predição CRT do SPF (Smallest Prime Factor) 🆕

**O que é:** Usar o Teorema Chinês do Resto para prever o Menor Fator Primo (SPF) de qualquer composto no domínio primorial, sem divisão.

**Como funciona:**

- Escolher K intrusos (primos entre P_k+1 e √P#), e.g. {17,19,23,29}
- Computar M = ∏ intrusos = 215.441
- Para cada spoke s no domínio [1, P#):
  - r = s % M
  - Se algum intruso p | s, então p | r (porque p | M)
  - Logo `T[r] = p` dá o SPF em O(1)

**Cobertura:** K=4 intrusos cobrem **93.9%** dos compostos. Os restantes 6.1% ("invisíveis") têm SPF > √P# e caem numa faixa estreita previsível.

**Limitação:** Fora do domínio [1, P#), a tabela ainda identifica compostos corretamente (se T[r]>0, o intruso p realmente divide n), mas pode ter falsos negativos (compostos com T[r]=0).

**Arquivo:** `predicao_spf_crt.md`

---

### T12. Faixa Deslizante de Invisíveis 🆕

**O que é:** Os compostos que o CRT não detecta ("invisíveis") têm SPF > √P#. Para um segmento [k·P#, (k+1)·P#), esses SPFs estão contidos na faixa estreita (√(k·P#), √((k+1)·P#)].

**Propriedade chave:** O número de primos nessa faixa encolhe como O(1/√k), tornando o custo de resolução dos invisíveis cada vez menor em segmentos mais distantes.

**Implicação para geração:** A banda de primos que precisa ser crivada por segmento é MUITO menor que π(√N). Isso abre caminho para um crivo onde a maior parte do trabalho é pré-computada.

---

### T13. Bitmap de Spokes (Spoke-Indexed Bitmap) 🆕

**O que é:** Indexar o bitmap por `período × φ + spoke_index` em vez de por posição numérica. Cada bit no bitmap corresponde a um candidato coprimo ao primorial.

**Vantagem:** Compressão natural — 80.8% dos inteiros são eliminados pela roda e nunca ocupam espaço no bitmap. Um bitmap de 32KB cobre 1.351.350 inteiros (vs ~262.144 com roda 210).

**Desvantagem:** Mapear um múltiplo de primo p para a posição de bit requer `n % P_SHARP` e lookup — operação cara (~30 ciclos) vs stride direto (~1 ciclo).

---

### T14. Residue Incremental (Evitar mod no inner loop) 🆕

**O que é:** Em vez de computar `n % P#` para cada múltiplo de p, manter o resíduo incrementalmente:

```
r₀ = first_multiple % P_SHARP
Para cada próximo múltiplo: r = (r + p) % P_SHARP
  → equivale a: r += p; if (r >= P_SHARP) r -= P_SHARP
```

**Custo:** 1 soma + 1 comparação por hit (vs divisão de ~30 ciclos).

**Problema:** Ainda precisamos do `spoke_idx[r]` lookup (branch + possível cache miss), e precisamos computar `period = (n-lo)/P_SHARP` para a posição de bit.

**Potencial:** Pode reduzir o custo do inner loop de ~30 ciclos para ~5 ciclos, fechando parte do gap de 13× para o V7.

---

### H13. Stride por Spoke (Spoke-Stride Tractor) 🆕 — NÃO IMPLEMENTADO

**O que é:** Para cada primo p, pre-computar todos os φ(P#)/p spokes atingidos por período e os strides correspondentes no bitmap. Depois, usar tractors com stride fixo no espaço de bitmap (não no espaço numérico).

**Como funcionaria:**

```c
// Pre-computado uma vez por primo p:
// hits[p] = lista de (spoke_bit_offset, stride_in_bits)

// No inner loop:
for (int h = 0; h < nhits[p]; h++) {
    int bit = start_bit[p][h];
    int stride = PHI_SHARP;  // stride no bitmap = 1 período
    while (bit < seg_bits) {
        bmp[bit>>6] |= 1ULL << (bit&63);
        bit += stride;
    }
}
```

**Potencial:** Elimina `n % P_SHARP` completamente. O inner loop fica idêntico ao V7: `bmp[k>>6] |= 1ULL << (k&63); k += stride`. Custo ~1-2 ciclos/hit.

**Desafio:** Cada primo p gera ~p/P_SHARP × φ ≈ p × 0.192 hits por período. Primos pequenos (17) geram ~3 hits; primos grandes (31623 para 100B) geram ~6000 hits — muitos start positions para manter.

---

### H14. Multi-Spoke Sieve (Interleaved Bitmap) 🆕 — ✅ IMPLEMENTADO + VALIDADO

**O que é:** Em vez de indexar o bitmap como `period × φ + spoke`, indexar como `spoke × n_periods + period`. Cada spoke tem bitmap independente de 32KB com stride p trivial.

**Vantagem:** No spoke s, os múltiplos de p estão espaçados uniformemente com stride p (em períodos). O tractor é trivial: `bit += p`. **Zero divisões no inner loop.**

**Resultado:** Implementado em `spokebit_v8.c` (P#=30030, 5760 spokes) — **2.868s em 100B = empate com V7**. Evoluído para `v8_bucket_harmonic.c` (P#=510510, 92.160 spokes) com bucket sieve — **37.41s em 1T = 0.81× primesieve** 🏆.

**Análise:** A chave é que o inner loop é idêntico ao V5 (`bmp[k>>6] |= 1ULL << (k&63); k += P`), mas a roda maior elimina mais compostos "de graça".

---

### H15. Tile Pre-Sieve com Período Não-Potência-de-2 🆕 — ❌ FALHOU

**O que é:** Pre-computar tile de `LCM(19,23) = 437 bits` para eliminar 2 tractors via memcpy/OR.

**Resultado:** **31% mais lento** que tractors diretos (9.48s vs 7.23s em 100B). O overhead de copiar bits desalinhados (período 437 não é potência de 2) supera o ganho de eliminar 2 tractors.

**Lição:** Tiles só funcionam quando o período é múltiplo de 64 bits (potência de 2) ou quando a cópia é byte-aligned. Períodos primos (como 437) requerem operações bit-a-bit com branch por iteração, anulando o ganho.

**Arquivo:** `v8_1_tile.c` (mantido como evidência)

---

## PARTE V — RANKING FINAL (Atualizado 02/05/2026)

### Por Performance — Geração de Primos (1T, 12 threads)

| # | Versão | Técnicas | 1T best | vs PS |
|---|--------|----------|---------|-------|
| 🥇 | **V8 Harmonic (P#=510510)** | T1+T11+H7+H10+**H14** | **34.93s** | **0.76×** 🏆 |
| 🥈 | SpokeBit V7 (bucket) | T1+T3+H1+H3+H4+H7+H8+H10 | 41.35s | 0.90× |
| 🥉 | SpokeBit V5 (tractor) | T1+T3+H1+H3+H4+H7+H8 | 46.70s | 1.02× |
| — | Primesieve | (referência) | ~45.98s | 1.00× |

### Por Performance — Primality Test (1.7ns/teste)

| # | Método | Técnicas | ns/teste | vs MR-7 |
|---|--------|----------|----------|---------|
| 🥇 | **CRT+Bitmap** | T11+T12+T13+C5 | **1.7 ns** | **247×** |
| 🥈 | BPSW | (externo) | ~250 ns | ~1.6× |
| 🥉 | Det MR-7 | (externo) | 411 ns | 1.0× |

### Lição Atualizada

> A **Roda P#=510510** (absorvendo primo 17) com **92.160 spokes independentes** e **bucket sieve** superou todas as versões anteriores E o primesieve. A chave: mais spokes = mais paralelismo OMP + mais compostos eliminados "de graça" pela roda. Tiles com período não-potência-de-2 (H15) são um beco sem saída.

---
