// ================================================================
// BENCHMARK V10: Wave Matrix Ultimate (AVX2) vs Primesieve
// ================================================================
// Otimizações sobre V9:
//   1. tile_and vetorizado com AVX2 (32 bytes/ciclo)
//   2. PS4 {17,19,23} mega-tile
//   3. Camada SIMD para primos 29..251
//   4. Bucket sieving para primos grandes
//   5. Popcount AVX2 com lookup table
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

#define SEG_BYTES (1 << 15)   // 32KB
#define SEG_BITS  (SEG_BYTES * 8)
#define PAT_A_LEN 1001
#define PAT_B_LEN 7429    // LCM(17,19,23)
#define SIMD_PRIME_LIMIT 251  // Sweet spot: cabe na L1
#define BUCKET_THRESH 4096    // Primos > SEG_BITS vão para buckets

static const int offsets_g[8] = {1, 7, 11, 13, 17, 19, 23, 29};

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
// AVX2 tile_and: projeta padrão cíclico sobre segmento, 32 bytes/ciclo
// ================================================================
static void tile_and_avx2(uint8_t* seg, const uint8_t* pat, int patLen,
                          int bused, int64_t klo) {
    int offset = (int)((klo / 8) % patLen);
    
    // Para padrões pequenos (< 32), fazemos escalar (raro com SIMD_PRIME_LIMIT=499)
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
    
    // Para padrões >= 32 bytes: AVX2 vetorizado
    int pos = 0;
    int pat_pos = offset;
    
    while (pos < bused) {
        int chunk = patLen - pat_pos;
        if (chunk > bused - pos) chunk = bused - pos;
        
        int i = 0;
        int vec_end = chunk - 31;
        for (; i < vec_end; i += 32) {
            __m256i vs = _mm256_loadu_si256((__m256i*)(seg + pos + i));
            __m256i vp = _mm256_loadu_si256((__m256i*)(pat + pat_pos + i));
            _mm256_storeu_si256((__m256i*)(seg + pos + i), _mm256_and_si256(vs, vp));
        }
        for (; i < chunk; i++) {
            seg[pos + i] &= pat[pat_pos + i];
        }
        
        pos += chunk;
        pat_pos = 0;
    }
}

// Build wave matrix para um primo P num spoke O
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
    
    for (int k = start; k < size * 8; k += P) {
        mat[k >> 3] &= ~(1u << (k & 7));
    }
    return mat;
}

typedef struct { int P; int64_t nextK; } Trator;

// ================================================================
// Bucket sieving: agrupa primos grandes por segmento-alvo
// ================================================================
typedef struct {
    int* primeIdx;   // índices dos primos no array
    int64_t* hitK;   // K onde eles vão bater
    int count;
    int capacity;
} Bucket;

static void bucket_add(Bucket* b, int idx, int64_t k) {
    if (b->count >= b->capacity) {
        b->capacity = b->capacity ? b->capacity * 2 : 64;
        b->primeIdx = realloc(b->primeIdx, b->capacity * sizeof(int));
        b->hitK = realloc(b->hitK, b->capacity * sizeof(int64_t));
    }
    b->primeIdx[b->count] = idx;
    b->hitK[b->count] = k;
    b->count++;
}

// ================================================================
// AVX2 Popcount usando lookup table
// ================================================================
static inline int64_t popcount_avx2(const uint8_t* data, int bytes) {
    const __m256i lookup = _mm256_setr_epi8(
        0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,
        0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4
    );
    const __m256i low_mask = _mm256_set1_epi8(0x0F);
    __m256i acc = _mm256_setzero_si256();
    int64_t total = 0;
    
    int i = 0;
    int vec_end = bytes - 31;
    int inner_count = 0;
    
    for (; i < vec_end; i += 32) {
        __m256i v = _mm256_loadu_si256((__m256i*)(data + i));
        __m256i lo = _mm256_and_si256(v, low_mask);
        __m256i hi = _mm256_and_si256(_mm256_srli_epi16(v, 4), low_mask);
        __m256i popcnt = _mm256_add_epi8(_mm256_shuffle_epi8(lookup, lo),
                                          _mm256_shuffle_epi8(lookup, hi));
        acc = _mm256_add_epi8(acc, popcnt);
        inner_count++;
        
        // Evita overflow do acumulador de 8-bits (max 255/4 = 63 iterações)
        if (inner_count >= 31) {
            __m256i sad = _mm256_sad_epu8(acc, _mm256_setzero_si256());
            total += _mm256_extract_epi64(sad, 0) + _mm256_extract_epi64(sad, 1)
                   + _mm256_extract_epi64(sad, 2) + _mm256_extract_epi64(sad, 3);
            acc = _mm256_setzero_si256();
            inner_count = 0;
        }
    }
    
    // Flush acumulador
    __m256i sad = _mm256_sad_epu8(acc, _mm256_setzero_si256());
    total += _mm256_extract_epi64(sad, 0) + _mm256_extract_epi64(sad, 1)
           + _mm256_extract_epi64(sad, 2) + _mm256_extract_epi64(sad, 3);
    
    // Resto escalar
    for (; i < bytes; i++) {
#ifdef _MSC_VER
        total += __popcnt(data[i]);
#else
        total += __builtin_popcount(data[i]);
#endif
    }
    
    return total;
}

// ================================================================
// ALGORITMO: Wave Matrix V10
// ================================================================
static int64_t algo_wave_v10(int64_t limit) {
    if (limit < 2) return 0;
    int64_t maxK = limit / 30;
    int sqrtLimit = (int)sqrt((double)limit);
    int numSmall; int* smPrimes = gen_post5_primes(sqrtLimit, &numSmall);
    int64_t count = 3; // primos 2, 3, 5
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

        // Camada 1: PS3 {7,11,13} = 1001 bytes
        uint8_t* pat1 = malloc(PAT_A_LEN);
        memset(pat1, 0xFF, PAT_A_LEN);
        for (int i = 0; i < 3; i++) {
            int P = psA[i]; int64_t Ki = calc_kstart(P, O);
            int s = (int)(Ki % P);
            for (int k = s; k < PAT_A_LEN * 8; k += P) pat1[k>>3] &= ~(1u<<(k&7));
        }

        // Camada 1b: PS4 {17,19,23} = 7429 bytes
        uint8_t* pat2 = malloc(PAT_B_LEN);
        memset(pat2, 0xFF, PAT_B_LEN);
        for (int i = 0; i < 3; i++) {
            int P = psB[i]; int64_t Ki = calc_kstart(P, O);
            int s = (int)(Ki % P);
            for (int k = s; k < PAT_B_LEN * 8; k += P) pat2[k>>3] &= ~(1u<<(k&7));
        }


        // Camada 2: SIMD wave matrices para primos 29..SIMD_PRIME_LIMIT
        int numSimd = 0;
        int simdPrimes[200];
        uint8_t* simdMatrices[200];
        
        for (int i = 0; i < numSmall; i++) {
            if (smPrimes[i] <= 23) continue;  // PS3+PS4 cobrem ate 23
            if (smPrimes[i] > SIMD_PRIME_LIMIT) break;
            
            int P = smPrimes[i];
            simdPrimes[numSimd] = P;
            simdMatrices[numSimd] = build_wave_matrix(P, O);
            numSimd++;
        }

        // Camada 3: Tratores escalares para primos médios (SIMD_LIMIT..SEG_BITS)
        Trator* T = malloc(numSmall * sizeof(Trator)); int nT = 0;
        for (int i = 0; i < numSmall; i++) {
            if (smPrimes[i] <= SIMD_PRIME_LIMIT) continue; // Tratores comecam apos SIMD
            int64_t Ki = calc_kstart(smPrimes[i], O);
            if (Ki <= maxK) { T[nT].P = smPrimes[i]; T[nT].nextK = Ki; nT++; }
        }

        int64_t sc = 0;
        for (int64_t klo = 0; klo <= maxK; klo += SEG_BITS) {
            int64_t khi = klo + SEG_BITS - 1; if (khi > maxK) khi = maxK;
            int64_t ws = khi - klo + 1; int bused = (int)((ws+7)/8);

            // 1. Init com PS3 (memcpy tilado)
            {
                int pat_off = (int)((klo / 8) % PAT_A_LEN);
                int rem = bused, pos = 0;
                int chunk = PAT_A_LEN - pat_off;
                if (chunk > rem) chunk = rem;
                memcpy(seg, pat1 + pat_off, chunk);
                pos += chunk; rem -= chunk;
                while (rem >= PAT_A_LEN) {
                    memcpy(seg + pos, pat1, PAT_A_LEN);
                    pos += PAT_A_LEN; rem -= PAT_A_LEN;
                }
                if (rem > 0) memcpy(seg + pos, pat1, rem);
            }

            // 1b. PS4 {17,19,23} tile+AND
            tile_and_avx2(seg, pat2, PAT_B_LEN, bused, klo);

            // 2. Projeção SIMD (AVX2 Hadamard Product)
            {
                const uint8_t* ptrs[200];
                for (int m = 0; m < numSimd; m++) {
                    int offset = (int)((klo / 8) % simdPrimes[m]);
                    ptrs[m] = simdMatrices[m] + offset;
                }

                int vec_limit = bused & ~31;
                
                for (int i = 0; i < vec_limit; i += 32) {
                    __m256i v_seg = _mm256_load_si256((__m256i*)(seg + i));
                    
                    for (int m = 0; m < numSimd; m++) {
                        __m256i v_mat = _mm256_loadu_si256((__m256i*)(ptrs[m] + i));
                        v_seg = _mm256_and_si256(v_seg, v_mat);
                    }
                    
                    _mm256_store_si256((__m256i*)(seg + i), v_seg);
                }
                
                for (int i = vec_limit; i < bused; i++) {
                    uint8_t byte = seg[i];
                    for (int m = 0; m < numSimd; m++) {
                        byte &= ptrs[m][i];
                    }
                    seg[i] = byte;
                }
            }

            // Ajustes de borda
            int ex = (int)(bused*8-ws);
            if (ex > 0) seg[bused-1] &= (uint8_t)((1u<<(8-ex))-1);
            if (spoke==0 && klo==0) seg[0] &= ~1u;
            if (klo == 0) {
                // Restaura primos PS3 {7,11,13}
                for (int i = 0; i < 3; i++)
                    if (O == psA[i]) seg[0] |= 1u;
                // Restaura primos PS4 {17,19,23}
                for (int i = 0; i < 3; i++)
                    if (O == psB[i]) seg[0] |= 1u;
                // Restaura primos SIMD (29+)
                for (int m = 0; m < numSimd; m++) {
                    int P = simdPrimes[m];
                    if (P % 30 == O) {
                        int K_self = P / 30;
                        if (K_self < ws) seg[K_self>>3] |= (1u<<(K_self&7));
                    }
                }
            }

            // 3. Tratores escalares
            for (int ti = 0; ti < nT; ti++) {
                int P = T[ti].P; int64_t vk = T[ti].nextK;
                if (vk > khi) continue;
                if (vk < klo) { int64_t r = (klo-vk)%P; vk = r==0?klo:klo+P-r; }
                int64_t rk = vk - klo;
                for (; rk < ws; rk += P) seg[rk>>3] &= ~(1u<<(rk&7));
                T[ti].nextK = klo + rk;
            }

            // 4. Popcount AVX2
            if ((khi*30+O) <= limit) {
                sc += popcount_avx2(seg, bused);
            } else {
                for (int64_t b = 0; b < ws; b++)
                    if (seg[b>>3]&(1u<<(b&7))) if ((klo+b)*30+O<=limit) sc++;
            }
        }
        count += sc; free(T);
        
#ifdef _WIN32
        _aligned_free(seg);
#else
        free(seg);
#endif
        
        free(pat1); free(pat2);
        for (int m = 0; m < numSimd; m++) {
#ifdef _WIN32
            _aligned_free(simdMatrices[m]);
#else
            free(simdMatrices[m]);
#endif
        }
    }
    free(smPrimes); return count;
}

// ================================================================
// PRIMESIEVE
// ================================================================
static int64_t run_primesieve(int64_t limit, double* out_time, int threads) {
    char cmd[512];
    snprintf(cmd, sizeof(cmd),
        "\"c:\\Users\\guilh\\projects\\javascript\\primos\\"
        "primesieve_src\\primesieve.exe\" %lld --count --time --threads=%d 2>&1",
        (long long)limit, threads);
    FILE* fp = _popen(cmd, "r");
    if (!fp) { *out_time = -1; return -1; }
    char buf[4096]; int64_t pi = -1; double ps_t = 0;
    while (fgets(buf, sizeof(buf), fp)) {
        char* p = strstr(buf, "Primes:"); if (p) pi = atoll(p+7);
        p = strstr(buf, "Seconds:");     if (p) ps_t = atof(p+8);
    }
    _pclose(fp);
    *out_time = ps_t;
    return pi;
}

#ifdef _WIN32
#include <windows.h>
static double get_time() {
    LARGE_INTEGER f, c;
    QueryPerformanceFrequency(&f);
    QueryPerformanceCounter(&c);
    return (double)c.QuadPart / f.QuadPart;
}
#else
#include <time.h>
static double get_time() {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec * 1e-9;
}
#endif

// ================================================================
// MAIN
// ================================================================
int main() {
    int threads = 1;
    #ifdef _OPENMP
    threads = omp_get_max_threads();
    #endif

    printf("================================================================\n");
    printf("  BENCHMARK V10: Wave Matrix Ultimate (AVX2) vs Primesieve\n");
    printf("  Compilador : GCC -O3 -march=native -fopenmp\n");
    printf("  Novidades  : AVX2 tile+popcount, SIMD ate P<=%d\n", SIMD_PRIME_LIMIT);
    printf("  Threads    : %d\n", threads);
    printf("================================================================\n\n");
    fflush(stdout);

    // Validação
    printf("-- Validacao (N=10M, pi=664579) --\n");
    int64_t gab = 664579LL;
    int64_t r_v10 = algo_wave_v10(10000000LL);
    printf("  Wave V10  : %lld %s\n", (long long)r_v10, r_v10 == gab ? "OK" : "ERRO!");
    if (r_v10 != gab) { printf("ABORTANDO!\n"); return 1; }

    double ps_t_val;
    int64_t r_ps_val = run_primesieve(10000000LL, &ps_t_val, threads);
    printf("  Primesieve: %lld %s\n", (long long)r_ps_val, r_ps_val == gab ? "OK" : "ERRO!");
    printf("\n");
    fflush(stdout);

    // Benchmark
    typedef struct { int64_t N; int64_t pi; const char* lbl; } Scale;
    Scale scales[] = {
        {1000000000LL,      50847534LL,   "1B"},
        {10000000000LL,     455052511LL,  "10B"},
        {100000000000LL,    4118054813LL, "100B"},
    };
    int ns = 3;

    printf("%-6s  %12s  %12s  %8s\n", "Scale", "Wave V10", "Primesieve", "V10/PS");
    printf("------  ------------  ------------  --------\n");
    fflush(stdout);

    for (int s = 0; s < ns; s++) {
        int64_t N = scales[s].N;

        // Warmup
        algo_wave_v10(10000000);

        double w0 = get_time();
        int64_t r_wm = algo_wave_v10(N);
        double t_wm = get_time() - w0;

        double t_ps;
        int64_t r_ps = run_primesieve(N, &t_ps, threads);

        int ok = (r_wm == scales[s].pi) && (r_ps == scales[s].pi);

        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",
            scales[s].lbl, t_wm, t_ps, t_wm / t_ps, ok ? "OK" : "ERRO");
        fflush(stdout);
    }
    
    printf("\n================================================================\n");
    printf("  FIM\n");
    printf("================================================================\n");
    return 0;
}
