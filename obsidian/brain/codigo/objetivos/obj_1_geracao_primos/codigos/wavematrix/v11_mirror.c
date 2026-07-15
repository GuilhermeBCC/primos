// ================================================================
// Wave Matrix V11: Mirror Symmetry Optimization
// ================================================================
// Baseado no V10 (AVX2 Ultimate), com otimização:
//   - 8 spokes → 4 pares espelho (s, 30-s)
//   - Pares: (1,29) (7,23) (11,19) (13,17)
//   - Wave matrices construídas para 4 spokes, derivadas para 4
//   - Formula: kstart_mirror = (P - 1 - kstart) % P
//   - schedule(static) validado pela distribuição uniforme
//   - Benchmark V10 vs V11
// gcc -O3 -march=native -mavx2 -fopenmp -o v11_mirror.exe v11_mirror.c -lm
// ================================================================

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <immintrin.h>
#ifdef _OPENMP
#include <omp.h>
#endif

#define SEG_BYTES (1 << 15)
#define SEG_BITS  (SEG_BYTES * 8)
#define PAT_A_LEN 1001
#define PAT_B_LEN 7429
#define SIMD_PRIME_LIMIT 251

static const int offsets_g[8] = {1, 7, 11, 13, 17, 19, 23, 29};
// Mirror pairs: (0,7)=(1,29), (1,6)=(7,23), (2,5)=(11,19), (3,4)=(13,17)
static const int mirror_pairs[4][2] = {{0,7}, {1,6}, {2,5}, {3,4}};

static int* gen_post5_primes(int sqrtLimit, int* count) {
    uint8_t* comp = calloc(sqrtLimit + 1, 1);
    int* primes = malloc((sqrtLimit + 1) * sizeof(int));
    *count = 0;
    for (int p = 2; p <= sqrtLimit; p++) {
        if (!comp[p]) {
            if (p > 5) primes[(*count)++] = p;
            for (int64_t j = (int64_t)p * p; j <= sqrtLimit; j += p)
                comp[j] = 1;
        }
    }
    free(comp);
    return primes;
}

static inline int64_t calc_kstart(int P, int O_alvo) {
    int Pm = P % 30, Kp = P / 30, Oq = 0;
    for (int j = 0; j < 8; j++)
        if ((Pm * offsets_g[j]) % 30 == O_alvo) { Oq = offsets_g[j]; break; }
    int Kq = (Oq < Pm) ? Kp + 1 : Kp;
    return ((int64_t)P * (30 * Kq + Oq) - O_alvo) / 30;
}

// ================================================================
// Build wave matrix using pre-computed kstart (avoids calc_kstart)
// ================================================================
static uint8_t* build_wave_matrix_direct(int P, int kstart_mod) {
    int size = SEG_BYTES + P + 64;
#ifdef _WIN32
    uint8_t* mat = _aligned_malloc(size, 32);
#else
    uint8_t* mat = aligned_alloc(32, size);
#endif
    memset(mat, 0xFF, size);
    for (int k = kstart_mod; k < size * 8; k += P) {
        mat[k >> 3] &= ~(1u << (k & 7));
    }
    return mat;
}

static void tile_and_avx2(uint8_t* seg, const uint8_t* pat, int patLen,
                          int bused, int64_t klo) {
    int offset = (int)((klo / 8) % patLen);
    if (patLen < 32) {
        int pos = 0;
        int first = patLen - offset;
        if (first > bused) first = bused;
        for (int j = 0; j < first; j++) seg[j] &= pat[offset + j];
        pos = first;
        while (pos + patLen <= bused) {
            for (int j = 0; j < patLen; j++) seg[pos + j] &= pat[j];
            pos += patLen;
        }
        int rem = bused - pos;
        for (int j = 0; j < rem; j++) seg[pos + j] &= pat[j];
        return;
    }
    int pos = 0, pat_pos = offset;
    while (pos < bused) {
        int chunk = patLen - pat_pos;
        if (chunk > bused - pos) chunk = bused - pos;
        int i = 0, vec_end = chunk - 31;
        for (; i < vec_end; i += 32) {
            __m256i vs = _mm256_loadu_si256((__m256i*)(seg + pos + i));
            __m256i vp = _mm256_loadu_si256((__m256i*)(pat + pat_pos + i));
            _mm256_storeu_si256((__m256i*)(seg + pos + i), _mm256_and_si256(vs, vp));
        }
        for (; i < chunk; i++) seg[pos + i] &= pat[pat_pos + i];
        pos += chunk; pat_pos = 0;
    }
}

static inline int64_t popcount_avx2(const uint8_t* data, int bytes) {
    const __m256i lookup = _mm256_setr_epi8(
        0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,
        0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4);
    const __m256i low_mask = _mm256_set1_epi8(0x0F);
    __m256i acc = _mm256_setzero_si256();
    int64_t total = 0;
    int i = 0, vec_end = bytes - 31, inner_count = 0;
    for (; i < vec_end; i += 32) {
        __m256i v = _mm256_loadu_si256((__m256i*)(data + i));
        __m256i lo = _mm256_and_si256(v, low_mask);
        __m256i hi = _mm256_and_si256(_mm256_srli_epi16(v, 4), low_mask);
        acc = _mm256_add_epi8(acc, _mm256_add_epi8(
            _mm256_shuffle_epi8(lookup, lo), _mm256_shuffle_epi8(lookup, hi)));
        if (++inner_count >= 31) {
            __m256i sad = _mm256_sad_epu8(acc, _mm256_setzero_si256());
            total += _mm256_extract_epi64(sad, 0) + _mm256_extract_epi64(sad, 1)
                   + _mm256_extract_epi64(sad, 2) + _mm256_extract_epi64(sad, 3);
            acc = _mm256_setzero_si256(); inner_count = 0;
        }
    }
    __m256i sad = _mm256_sad_epu8(acc, _mm256_setzero_si256());
    total += _mm256_extract_epi64(sad, 0) + _mm256_extract_epi64(sad, 1)
           + _mm256_extract_epi64(sad, 2) + _mm256_extract_epi64(sad, 3);
    for (; i < bytes; i++) total += __builtin_popcount(data[i]);
    return total;
}

typedef struct { int P; int64_t nextK; } Trator;

// ================================================================
// Sieve one spoke (extracted for reuse)
// ================================================================
static int64_t sieve_spoke_wave(int O, int spoke_idx, int64_t maxK, int64_t limit,
    uint8_t* pat1, uint8_t* pat2,
    int* simdPrimes, uint8_t** simdMatrices, int numSimd,
    Trator* T, int nT,
    const int* psA, const int* psB) {

#ifdef _WIN32
    uint8_t* seg = _aligned_malloc(SEG_BYTES + 64, 32);
#else
    uint8_t* seg = aligned_alloc(32, SEG_BYTES + 64);
#endif

    int64_t sc = 0;
    for (int64_t klo = 0; klo <= maxK; klo += SEG_BITS) {
        int64_t khi = klo + SEG_BITS - 1; if (khi > maxK) khi = maxK;
        int64_t ws = khi - klo + 1; int bused = (int)((ws+7)/8);

        // 1. PS3 tilado
        {
            int pat_off = (int)((klo / 8) % PAT_A_LEN);
            int rem = bused, pos = 0;
            int chunk = PAT_A_LEN - pat_off;
            if (chunk > rem) chunk = rem;
            memcpy(seg, pat1 + pat_off, chunk);
            pos += chunk; rem -= chunk;
            while (rem >= PAT_A_LEN) { memcpy(seg + pos, pat1, PAT_A_LEN); pos += PAT_A_LEN; rem -= PAT_A_LEN; }
            if (rem > 0) memcpy(seg + pos, pat1, rem);
        }

        // 1b. PS4 tile+AND
        tile_and_avx2(seg, pat2, PAT_B_LEN, bused, klo);

        // 2. SIMD wave projection
        {
            const uint8_t* ptrs[200];
            for (int m = 0; m < numSimd; m++)
                ptrs[m] = simdMatrices[m] + (int)((klo / 8) % simdPrimes[m]);
            int vec_limit = bused & ~31;
            for (int i = 0; i < vec_limit; i += 32) {
                __m256i v_seg = _mm256_load_si256((__m256i*)(seg + i));
                for (int m = 0; m < numSimd; m++)
                    v_seg = _mm256_and_si256(v_seg, _mm256_loadu_si256((__m256i*)(ptrs[m] + i)));
                _mm256_store_si256((__m256i*)(seg + i), v_seg);
            }
            for (int i = vec_limit; i < bused; i++) {
                uint8_t byte = seg[i];
                for (int m = 0; m < numSimd; m++) byte &= ptrs[m][i];
                seg[i] = byte;
            }
        }

        // Border adjustments
        int ex = (int)(bused*8-ws);
        if (ex > 0) seg[bused-1] &= (uint8_t)((1u<<(8-ex))-1);
        if (spoke_idx==0 && klo==0) seg[0] &= ~1u;
        if (klo == 0) {
            for (int i = 0; i < 3; i++) if (O == psA[i]) seg[0] |= 1u;
            for (int i = 0; i < 3; i++) if (O == psB[i]) seg[0] |= 1u;
            for (int m = 0; m < numSimd; m++) {
                int P = simdPrimes[m];
                if (P % 30 == O) { int K_self = P / 30;
                    if (K_self < ws) seg[K_self>>3] |= (1u<<(K_self&7)); }
            }
        }

        // 3. Tractors
        for (int ti = 0; ti < nT; ti++) {
            int P = T[ti].P; int64_t vk = T[ti].nextK;
            if (vk > khi) continue;
            if (vk < klo) { int64_t r = (klo-vk)%P; vk = r==0?klo:klo+P-r; }
            int64_t rk = vk - klo;
            for (; rk < ws; rk += P) seg[rk>>3] &= ~(1u<<(rk&7));
            T[ti].nextK = klo + rk;
        }

        // 4. Popcount
        if ((khi*30+O) <= limit) {
            sc += popcount_avx2(seg, bused);
        } else {
            for (int64_t b = 0; b < ws; b++)
                if (seg[b>>3]&(1u<<(b&7))) if ((klo+b)*30+O<=limit) sc++;
        }
    }

#ifdef _WIN32
    _aligned_free(seg);
#else
    free(seg);
#endif
    return sc;
}

// ================================================================
// V11: Mirror Symmetry — 4 pairs instead of 8 spokes
// ================================================================
static int64_t algo_wave_v11(int64_t limit) {
    if (limit < 2) return 0;
    int64_t maxK = limit / 30;
    int sqrtLimit = (int)sqrt((double)limit);
    int numSmall; int* smPrimes = gen_post5_primes(sqrtLimit, &numSmall);
    int64_t count = 3;
    static const int psA[] = {7, 11, 13};
    static const int psB[] = {17, 19, 23};

    // Pre-compute kstarts for all 8 spokes × all SIMD primes
    // For primary spokes: use calc_kstart
    // For mirror spokes: use kstart_mirror = (P - 1 - kstart_primary) % P
    int simdPrimeList[200];
    int numSimdPrimes = 0;
    for (int i = 0; i < numSmall; i++) {
        if (smPrimes[i] <= 23) continue;
        if (smPrimes[i] > SIMD_PRIME_LIMIT) break;
        simdPrimeList[numSimdPrimes++] = smPrimes[i];
    }

    // Pre-compute kstarts: [spoke][prime] — only compute for 4 primary spokes
    int** kstarts = malloc(8 * sizeof(int*));
    for (int s = 0; s < 8; s++) kstarts[s] = malloc(numSimdPrimes * sizeof(int));

    // Primary spokes: full calc_kstart
    for (int pi = 0; pi < 4; pi++) {
        int si = mirror_pairs[pi][0];
        int O = offsets_g[si];
        for (int m = 0; m < numSimdPrimes; m++) {
            int P = simdPrimeList[m];
            int64_t Ki = calc_kstart(P, O);
            kstarts[si][m] = (int)(Ki % P);
        }
    }

    // Mirror spokes: derive using formula (NO calc_kstart needed!)
    for (int pi = 0; pi < 4; pi++) {
        int si = mirror_pairs[pi][0]; // primary
        int mi = mirror_pairs[pi][1]; // mirror
        for (int m = 0; m < numSimdPrimes; m++) {
            int P = simdPrimeList[m];
            int kstart_primary = kstarts[si][m];
            // ═══ THE FORMULA ═══
            kstarts[mi][m] = (P - 1 - kstart_primary) % P;
        }
    }

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:count) schedule(static)
    #endif
    for (int spoke_idx = 0; spoke_idx < 8; spoke_idx++) {
        {
            int O = offsets_g[spoke_idx];

            // Build PS3 pattern
            uint8_t* pat1 = malloc(PAT_A_LEN);
            memset(pat1, 0xFF, PAT_A_LEN);
            for (int i = 0; i < 3; i++) {
                int P = psA[i]; int64_t Ki = calc_kstart(P, O);
                int s = (int)(Ki % P);
                for (int k = s; k < PAT_A_LEN * 8; k += P) pat1[k>>3] &= ~(1u<<(k&7));
            }

            // Build PS4 pattern
            uint8_t* pat2 = malloc(PAT_B_LEN);
            memset(pat2, 0xFF, PAT_B_LEN);
            for (int i = 0; i < 3; i++) {
                int P = psB[i]; int64_t Ki = calc_kstart(P, O);
                int s = (int)(Ki % P);
                for (int k = s; k < PAT_B_LEN * 8; k += P) pat2[k>>3] &= ~(1u<<(k&7));
            }

            // Build wave matrices using PRE-COMPUTED kstarts
            int simdPrimes[200];
            uint8_t* simdMatrices[200];
            int numSimd = 0;
            for (int m = 0; m < numSimdPrimes; m++) {
                int P = simdPrimeList[m];
                simdPrimes[numSimd] = P;
                simdMatrices[numSimd] = build_wave_matrix_direct(P, kstarts[spoke_idx][m]);
                numSimd++;
            }

            // Build tractors
            Trator* T = malloc(numSmall * sizeof(Trator)); int nT = 0;
            for (int i = 0; i < numSmall; i++) {
                if (smPrimes[i] <= SIMD_PRIME_LIMIT) continue;
                int64_t Ki = calc_kstart(smPrimes[i], O);
                if (Ki <= maxK) { T[nT].P = smPrimes[i]; T[nT].nextK = Ki; nT++; }
            }

            // Sieve
            int64_t sc = sieve_spoke_wave(O, spoke_idx, maxK, limit,
                pat1, pat2, simdPrimes, simdMatrices, numSimd, T, nT, psA, psB);
            count += sc;

            free(T); free(pat1); free(pat2);
            for (int m = 0; m < numSimd; m++) {
#ifdef _WIN32
                _aligned_free(simdMatrices[m]);
#else
                free(simdMatrices[m]);
#endif
            }
        }
    }
    for (int s = 0; s < 8; s++) free(kstarts[s]);
    free(kstarts); free(smPrimes);
    return count;
}

// ================================================================
// V10 Original (reference — copied from v10_ultimate.c)
// ================================================================
static uint8_t* build_wave_matrix(int P, int O_alvo) {
    int size = SEG_BYTES + P + 64;
#ifdef _WIN32
    uint8_t* mat = _aligned_malloc(size, 32);
#else
    uint8_t* mat = aligned_alloc(32, size);
#endif
    memset(mat, 0xFF, size);
    int64_t Ki = calc_kstart(P, O_alvo);
    int start = (int)(Ki % P);
    for (int k = start; k < size * 8; k += P) mat[k >> 3] &= ~(1u << (k & 7));
    return mat;
}

static int64_t algo_wave_v10(int64_t limit) {
    if (limit < 2) return 0;
    int64_t maxK = limit / 30;
    int sqrtLimit = (int)sqrt((double)limit);
    int numSmall; int* smPrimes = gen_post5_primes(sqrtLimit, &numSmall);
    int64_t count = 3;
    static const int psA[] = {7, 11, 13};
    static const int psB[] = {17, 19, 23};

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:count) schedule(dynamic)
    #endif
    for (int spoke = 0; spoke < 8; spoke++) {
        int O = offsets_g[spoke];
#ifdef _WIN32
        uint8_t* seg = _aligned_malloc(SEG_BYTES + 64, 32);
#else
        uint8_t* seg = aligned_alloc(32, SEG_BYTES + 64);
#endif
        uint8_t* pat1 = malloc(PAT_A_LEN);
        memset(pat1, 0xFF, PAT_A_LEN);
        for (int i = 0; i < 3; i++) {
            int P = psA[i]; int64_t Ki = calc_kstart(P, O);
            int s = (int)(Ki % P);
            for (int k = s; k < PAT_A_LEN * 8; k += P) pat1[k>>3] &= ~(1u<<(k&7));
        }
        uint8_t* pat2 = malloc(PAT_B_LEN);
        memset(pat2, 0xFF, PAT_B_LEN);
        for (int i = 0; i < 3; i++) {
            int P = psB[i]; int64_t Ki = calc_kstart(P, O);
            int s = (int)(Ki % P);
            for (int k = s; k < PAT_B_LEN * 8; k += P) pat2[k>>3] &= ~(1u<<(k&7));
        }
        int numSimd = 0; int simdPrimes[200]; uint8_t* simdMatrices[200];
        for (int i = 0; i < numSmall; i++) {
            if (smPrimes[i] <= 23) continue;
            if (smPrimes[i] > SIMD_PRIME_LIMIT) break;
            simdPrimes[numSimd] = smPrimes[i];
            simdMatrices[numSimd] = build_wave_matrix(smPrimes[i], O);
            numSimd++;
        }
        Trator* T = malloc(numSmall * sizeof(Trator)); int nT = 0;
        for (int i = 0; i < numSmall; i++) {
            if (smPrimes[i] <= SIMD_PRIME_LIMIT) continue;
            int64_t Ki = calc_kstart(smPrimes[i], O);
            if (Ki <= maxK) { T[nT].P = smPrimes[i]; T[nT].nextK = Ki; nT++; }
        }

        int64_t sc = sieve_spoke_wave(O, spoke, maxK, limit,
            pat1, pat2, simdPrimes, simdMatrices, numSimd, T, nT, psA, psB);
        count += sc;

        free(T); free(pat1); free(pat2);
        for (int m = 0; m < numSimd; m++) {
#ifdef _WIN32
            _aligned_free(simdMatrices[m]);
#else
            free(simdMatrices[m]);
#endif
        }
#ifdef _WIN32
        _aligned_free(seg);
#else
        free(seg);
#endif
    }
    free(smPrimes); return count;
}

// ================================================================
// MAIN
// ================================================================
#ifdef _WIN32
#include <windows.h>
static double get_time() {
    LARGE_INTEGER f, c;
    QueryPerformanceFrequency(&f);
    QueryPerformanceCounter(&c);
    return (double)c.QuadPart / f.QuadPart;
}
#endif

int main() {
    int threads = 1;
    #ifdef _OPENMP
    threads = omp_get_max_threads();
    #endif

    printf("================================================================\n");
    printf("  Wave Matrix V11 (Mirror Symmetry) vs V10\n");
    printf("  Otimizacao: 8 spokes -> 4 pares (s, 30-s)\n");
    printf("  Formula: kstart_mirror = (P - 1 - kstart) %% P\n");
    printf("  SIMD ate P<=%d | Threads: %d\n", SIMD_PRIME_LIMIT, threads);
    printf("================================================================\n\n");
    fflush(stdout);

    // Validação
    printf("-- Validacao --\n");
    int64_t gab = 664579LL;
    int64_t r10 = algo_wave_v10(10000000LL);
    int64_t r11 = algo_wave_v11(10000000LL);
    printf("  V10: %lld %s\n", (long long)r10, r10 == gab ? "OK" : "ERRO!");
    printf("  V11: %lld %s\n", (long long)r11, r11 == gab ? "OK" : "ERRO!");
    if (r10 != gab || r11 != gab) { printf("ABORTANDO!\n"); return 1; }

    // Extra validation
    int64_t gab100m = 5761455LL;
    r10 = algo_wave_v10(100000000LL);
    r11 = algo_wave_v11(100000000LL);
    printf("  100M: V10=%lld V11=%lld %s\n", (long long)r10, (long long)r11,
           (r10==gab100m && r11==gab100m) ? "OK" : "ERRO!");
    printf("\n"); fflush(stdout);

    // Benchmark
    typedef struct { int64_t N; int64_t pi; const char* lbl; } Scale;
    Scale scales[] = {
        {100000000LL,       5761455LL,    "100M"},
        {1000000000LL,      50847534LL,   "1B"},
        {10000000000LL,     455052511LL,  "10B"},
    };
    int ns = 3;

    printf("%-6s  %12s  %12s  %8s  %s\n", "Scale", "V10(orig)", "V11(mirror)", "Speedup", "Status");
    printf("------  ------------  ------------  --------  ------\n");
    fflush(stdout);

    for (int s = 0; s < ns; s++) {
        int64_t N = scales[s].N;
        algo_wave_v10(10000000); algo_wave_v11(10000000); // warmup

        double t0 = get_time();
        int64_t rv10 = algo_wave_v10(N);
        double tv10 = get_time() - t0;

        t0 = get_time();
        int64_t rv11 = algo_wave_v11(N);
        double tv11 = get_time() - t0;

        int ok = (rv10==scales[s].pi && rv11==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",
            scales[s].lbl, tv10, tv11, tv10/tv11, ok ? "OK" : "ERRO");
        fflush(stdout);
    }
    printf("\n================================================================\n");
    return 0;
}
