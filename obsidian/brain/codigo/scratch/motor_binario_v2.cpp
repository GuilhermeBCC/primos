// MOTOR BINÁRIO PURO v2 — Dois Regimes
// ============================================================
// Regime 1 (primos pequenos): Tile AND puro — branch-free, SIMD-friendly
// Regime 2 (primos grandes):  Scatter direto dos 8 hits por período
//
// Ambos são 100% binários: nenhum calcula gaps aritméticos.
// A diferença é como a máscara precomputada é APLICADA.
//
// Compilar: g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v2.cpp -o motor_binario_v2.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <algorithm>
#include <omp.h>
using namespace std;
using u8 = uint8_t; using u32 = uint32_t; using u64 = uint64_t;

// === ENGRENAGEM 1: Domínio mod 30 ===
const int RESIDUES[8] = {1, 7, 11, 13, 17, 19, 23, 29};
int res_to_bit[30];
void init_domain() {
    memset(res_to_bit, -1, sizeof(res_to_bit));
    for (int i = 0; i < 8; i++) res_to_bit[RESIDUES[i]] = i;
}

// === ENGRENAGEM 2: Estruturas de carimbo ===

// Hit: posição e máscara de um composto dentro do período de p bytes
struct StampHit {
    u32 byte_offset; // posição no período (0..p-1)
    u8  clear_mask;  // máscara AND (ex: 0xFE para limpar bit 0)
};

// Carimbo pequeno: máscara completa de p bytes (para tile AND)
struct SmallStamp {
    u64 prime;
    vector<u8> mask;
};

// Carimbo grande: apenas os 8 pontos de impacto
struct LargeStamp {
    u64 prime;
    StampHit hits[8];
};

// Precomputar os 8 hits para qualquer primo
void compute_hits(u64 p, StampHit hits[8]) {
    for (int ci = 0; ci < 8; ci++) {
        u64 product = p * (u64)RESIDUES[ci];
        u32 byte_idx = (u32)((product / 30) % p);
        int bit = res_to_bit[product % 30];
        hits[ci] = {byte_idx, (u8)(~(1u << bit) & 0xFF)};
    }
}

// Precomputar máscara completa (para primos pequenos)
vector<u8> precompute_mask(u64 p) {
    vector<u8> mask(p, 0xFF);
    StampHit hits[8];
    compute_hits(p, hits);
    for (int i = 0; i < 8; i++) {
        mask[hits[i].byte_offset] &= hits[i].clear_mask;
    }
    return mask;
}

// === REGIME 1: Tile AND para primos pequenos ===
// Aplica a máscara precomputada repetidamente sobre o sieve.
// Operação: sieve[i] &= mask[(offset+i) % p], para todo i.
inline void tile_and(u8* __restrict__ sieve, u64 sieve_size,
                     const u8* __restrict__ mask, u64 mask_size, u64 offset) {
    u64 i = 0;
    // Fase 1: alinhar (mask[offset..mask_size-1])
    u64 phase1 = min(mask_size - offset, sieve_size);
    const u8* src = mask + offset;
    for (u64 k = 0; k < phase1; k++) sieve[k] &= src[k];
    i = phase1;
    // Fase 2: tiles completos (mask[0..mask_size-1])
    while (i + mask_size <= sieve_size) {
        for (u64 k = 0; k < mask_size; k++) sieve[i + k] &= mask[k];
        i += mask_size;
    }
    // Fase 3: tail
    for (u64 k = 0; i + k < sieve_size; k++) sieve[i + k] &= mask[k];
}

// === REGIME 2: Scatter direto para primos grandes ===
// Para cada um dos 8 hits, pula de p em p pelo sieve.
// Total: 8 × (sieve_size/p) operações (vs sieve_size para tile).
inline void scatter_hits(u8* __restrict__ sieve, u64 sieve_size,
                         const StampHit hits[8], u64 p, u64 seg_byte) {
    u64 seg_mod = seg_byte % p;
    for (int h = 0; h < 8; h++) {
        u64 off = hits[h].byte_offset;
        u8 mask = hits[h].clear_mask;
        // Primeira ocorrência no segmento
        u64 first = (off >= seg_mod) ? (off - seg_mod) : (off + p - seg_mod);
        for (u64 pos = first; pos < sieve_size; pos += p) {
            sieve[pos] &= mask;
        }
    }
}

// === MOTOR PRINCIPAL ===
const u32 SIEVE_SIZE = 32768;

u64 count_primes_binary(u64 limit, int num_threads, u64 threshold) {
    if (limit < 2) return 0;
    omp_set_num_threads(num_threads);
    auto t_start = chrono::high_resolution_clock::now();

    // Primos base
    u64 sqrt_limit = (u64)sqrt((double)limit);
    vector<bool> is_p(sqrt_limit + 1, true);
    is_p[0] = is_p[1] = false;
    vector<u64> base_primes;
    for (u64 p = 2; p <= sqrt_limit; p++) {
        if (is_p[p]) {
            base_primes.push_back(p);
            for (u64 m = p * p; m <= sqrt_limit; m += p) is_p[m] = false;
        }
    }

    // Separar primos em dois regimes
    vector<SmallStamp> small_stamps;
    vector<LargeStamp> large_stamps;
    for (u64 p : base_primes) {
        if (p <= 5) continue;
        if (p <= threshold) {
            small_stamps.push_back({p, precompute_mask(p)});
        } else {
            LargeStamp ls; ls.prime = p;
            compute_hits(p, ls.hits);
            large_stamps.push_back(ls);
        }
    }

    auto t_precomp = chrono::high_resolution_clock::now();
    double precomp_s = chrono::duration<double>(t_precomp - t_start).count();

    // Contar 2, 3, 5
    u64 total_count = 0;
    u64 total_bytes = limit / 30 + 1;
    int chunks = num_threads * 4;
    if (chunks < 1) chunks = 1;

    double small_time = 0, large_time = 0;

    #pragma omp parallel reduction(+:total_count,small_time,large_time)
    {
        u8 sieve[SIEVE_SIZE];

        #pragma omp for schedule(dynamic, 1)
        for (int ch = 0; ch < chunks; ch++) {
            u64 ch_start = ((u64)ch * total_bytes) / chunks;
            u64 ch_end = ((u64)(ch + 1) * total_bytes) / chunks;

            // Copiar stamps para o thread (small stamps são compartilhados read-only)
            for (u64 seg_byte = ch_start; seg_byte < ch_end; seg_byte += SIEVE_SIZE) {
                u64 seg_size = min((u64)SIEVE_SIZE, ch_end - seg_byte);
                u64 seg_start_num = seg_byte * 30;
                u64 seg_end_num = seg_start_num + seg_size * 30 - 1;

                // ENGRENAGEM 1: Molde mestre
                memset(sieve, 0xFF, seg_size);

                // Limpar 1
                if (seg_byte == 0) sieve[0] &= 0xFE;

                // Limpar além do limite
                if (seg_end_num > limit) {
                    for (u64 b = max((u64)0, (limit - seg_start_num) / 30); b < seg_size; b++) {
                        u64 base_num = seg_start_num + b * 30;
                        for (int bi = 0; bi < 8; bi++) {
                            if (base_num + RESIDUES[bi] > limit)
                                sieve[b] &= ~(1u << bi);
                        }
                    }
                }

                // REGIME 1: Tile AND para primos pequenos
                auto ts = chrono::high_resolution_clock::now();
                for (auto& st : small_stamps) {
                    u64 p = st.prime;
                    u64 p2 = p * p;
                    if (p2 > seg_end_num) continue;
                    if (p2 > seg_start_num) {
                        u64 p2_local = p2 / 30 - seg_byte;
                        u64 offset = (seg_byte + p2_local) % p;
                        tile_and(sieve + p2_local, seg_size - p2_local,
                                 st.mask.data(), p, offset);
                    } else {
                        tile_and(sieve, seg_size, st.mask.data(), p, seg_byte % p);
                    }
                }
                auto tm = chrono::high_resolution_clock::now();
                small_time += chrono::duration<double>(tm - ts).count();

                // REGIME 2: Scatter para primos grandes
                for (auto& ls : large_stamps) {
                    u64 p = ls.prime;
                    u64 p2 = p * p;
                    if (p2 > seg_end_num) continue;
                    if (p2 > seg_start_num) {
                        u64 p2_local = p2 / 30 - seg_byte;
                        // Scatter a partir de p2_local
                        u64 seg_mod = (seg_byte + p2_local) % p;
                        for (int h = 0; h < 8; h++) {
                            u64 off = ls.hits[h].byte_offset;
                            u8 mask = ls.hits[h].clear_mask;
                            u64 first = (off >= seg_mod) ? (off - seg_mod) : (off + p - seg_mod);
                            for (u64 pos = p2_local + first; pos < seg_size; pos += p)
                                sieve[pos] &= mask;
                        }
                    } else {
                        scatter_hits(sieve, seg_size, ls.hits, p, seg_byte);
                    }
                }
                auto te = chrono::high_resolution_clock::now();
                large_time += chrono::duration<double>(te - tm).count();

                // Popcount
                const u64* words = (const u64*)sieve;
                u64 nw = seg_size / 8;
                u64 cnt = 0;
                for (u64 w = 0; w < nw; w++) cnt += __builtin_popcountll(words[w]);
                for (u64 b = nw * 8; b < seg_size; b++) cnt += __builtin_popcount(sieve[b]);
                total_count += cnt;
            }
        }
    }

    // Somar 2, 3, 5
    if (limit >= 2) total_count++;
    if (limit >= 3) total_count++;
    if (limit >= 5) total_count++;

    auto t_end = chrono::high_resolution_clock::now();
    double wall = chrono::duration<double>(t_end - t_start).count();

    printf("  Threshold:   %llu (small: %zu, large: %zu)\n",
           (unsigned long long)threshold, small_stamps.size(), large_stamps.size());
    printf("  Precomp:     %.4f s\n", precomp_s);
    printf("  Small (tile): %.4f s\n", small_time);
    printf("  Large (scat): %.4f s\n", large_time);
    printf("  Wall:         %.4f s\n", wall);
    printf("  Count:        %llu\n", (unsigned long long)total_count);
    return total_count;
}

// === VALIDAÇÃO E BENCHMARK ===
int main() {
    printf("=== MOTOR BINARIO PURO v2 — Dois Regimes ===\n");
    printf("Regime 1: Tile AND (primos pequenos)\n");
    printf("Regime 2: Scatter 8-hits (primos grandes)\n\n");
    init_domain();

    // Validação single-thread
    printf("[VALIDACAO - single thread, threshold=100]\n");
    struct { u64 limit; u64 expected; } tests[] = {
        {100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},
        {1000000000,50847534}
    };
    bool ok = true;
    for (auto& t : tests) {
        u64 got = count_primes_binary(t.limit, 1, 100);
        bool pass = (got == t.expected);
        printf("  pi(%llu) = %llu %s\n",
               (unsigned long long)t.limit, (unsigned long long)got,
               pass ? "OK" : "FAIL!");
        ok = ok && pass;
        if (!pass) break;
    }
    if (!ok) { printf("VALIDACAO FALHOU\n"); return 1; }
    printf("[VALIDACAO OK]\n\n");

    // Benchmark: sweep de threshold para encontrar o sweet spot
    printf("[SWEEP THRESHOLD — 10^9, single-thread]\n");
    u64 thresholds[] = {30, 50, 100, 200, 500, 1000, 5000};
    for (u64 th : thresholds) {
        printf("\n--- threshold = %llu ---\n", (unsigned long long)th);
        count_primes_binary(1000000000ULL, 1, th);
    }

    // Benchmark final com melhor threshold, multi-thread
    printf("\n\n[BENCHMARK 10^9 — 12 threads, threshold=100]\n");
    count_primes_binary(1000000000ULL, 12, 100);

    printf("\n[BENCHMARK 10^10 — 12 threads, threshold=100]\n");
    count_primes_binary(10000000000ULL, 12, 100);

    return 0;
}
