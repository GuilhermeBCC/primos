/**
 * v9_fusion_avalanche.c — O Derradeiro Motor SpokeBit V9
 *
 * FUSÃO PERFEITA:
 * 1. Isolamento de Raios (Spoke-Isolation): Cache de L1 com densidade 100%. (jump = p)
 * 2. Avalanche Algébrica: Erradicação total do `mod_inv`. Permutação de spokes em O(N).
 * 3. Hot-loop flat super-otimizado, sem sistema de buckets (overhead evitado para 100B).
 *
 * Roda Base: P_6# = 30030 (5760 spokes)
 * 
 * gcc -O3 -march=native -fopenmp -o v9_fusion v9_fusion_avalanche.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>

#ifdef _OPENMP
#include <omp.h>
#else
static double omp_get_wtime(void){return(double)clock()/CLOCKS_PER_SEC;}
static int omp_get_max_threads(void){return 1;}
#endif

// AVALANCHA WHEEL (P_6# = 30030)
#define P_SHARP    30030
#define PK         13
#define PHI_SHARP  5760

// L1 Cache Block (32 KB = 262144 bits)
#define SEG_BITS   262144
#define SEG_WORDS  (SEG_BITS / 64)

static int gcd(int a, int b){while(b){int t=b;b=a%b;a=t;}return a;}

static uint16_t SPOKES[PHI_SHARP];
static int SPOKE_IDX[P_SHARP];

static void init_spokes(void) {
    int count = 0;
    for (int i = 0; i < P_SHARP; i++) SPOKE_IDX[i] = -1;
    for (int s = 1; s < P_SHARP; s++) {
        if (gcd(s, P_SHARP) == 1) {
            SPOKES[count] = (uint16_t)s;
            SPOKE_IDX[s] = count;
            count++;
        }
    }
}

// Sieve Primes
static int *g_primes, g_np, g_fp;

static void init_primes(uint64_t limit) {
    int sq = (int)sqrt((double)limit) + 10;
    uint8_t *c = (uint8_t*)calloc(sq+1, 1);
    for (int i=2; (long long)i*i<=sq; i++)
        if (!c[i]) for(int j=i*i; j<=sq; j+=i) c[j]=1;
    int n=0; for(int i=2;i<=sq;i++) if(!c[i]) n++;
    g_primes = (int*)malloc(n*sizeof(int));
    g_np = 0;
    for (int i=2; i<=sq; i++) if(!c[i]) g_primes[g_np++] = i;
    free(c);
    
    g_fp = 0;
    while (g_fp < g_np && g_primes[g_fp] <= PK) g_fp++;
}

static uint64_t count_primes_v9_fusion(uint64_t limit) {
    if (limit < 2) return 0;
    uint64_t total = 0;

    // Primos da base
    int bp[] = {2,3,5,7,11,13};
    for (int i=0;i<6;i++) if((uint64_t)bp[i]<=limit) total++;

    int num_intruders = g_np - g_fp;

    // ------------------------------------------------------------------------
    // FASE 1: PRE-COMPUTAÇÃO AVALANCHE (Zero mod_inv)
    // Permutação Algébrica de Spokes: Encontra o start_k exato para cada intruso
    // em cada spoke, sem nenhuma equação de congruência modular.
    // ------------------------------------------------------------------------
    uint32_t **start_k_map = (uint32_t**)malloc(PHI_SHARP * sizeof(uint32_t*));
    for (int j = 0; j < PHI_SHARP; j++) {
        start_k_map[j] = (uint32_t*)malloc(num_intruders * sizeof(uint32_t));
    }

    // Para evitar divisões lentas por constante em loop interior, P_SHARP é const
    #pragma omp parallel for schedule(static)
    for (int pi = 0; pi < num_intruders; pi++) {
        uint64_t p = g_primes[g_fp + pi];
        for (int x = 0; x < PHI_SHARP; x++) {
            uint64_t p_sx = p * SPOKES[x];
            
            // Compiler otimiza `% 30030` por magia multiplicativa
            int r_x = p_sx % P_SHARP;
            uint64_t q_x = p_sx / P_SHARP;
            
            int j = SPOKE_IDX[r_x];
            
            // Fast-forward para garantir que o candidato p*m >= p*p
            uint64_t current_m = SPOKES[x];
            while (current_m < p) {
                q_x += p;
                current_m += P_SHARP;
            }
            
            start_k_map[j][pi] = (uint32_t)q_x;
        }
    }

    // ------------------------------------------------------------------------
    // FASE 2: MOTOR DE ISOLAMENTO DE RAIOS (Spoke-Isolation) OMP
    // ------------------------------------------------------------------------
    #pragma omp parallel reduction(+:total)
    {
        uint64_t *seg = (uint64_t*)calloc(SEG_WORDS, 8);
        uint32_t *nextK = (uint32_t*)malloc(num_intruders * sizeof(uint32_t));

        #pragma omp for schedule(dynamic, 16)
        for (int si = 0; si < PHI_SHARP; si++) {
            int O = SPOKES[si];
            
            // Copia o estado inicial pre-calculado da Avalanche
            memcpy(nextK, start_k_map[si], num_intruders * sizeof(uint32_t));

            uint64_t base_k = 0;
            while (1) {
                uint64_t first_n = (uint64_t)O + base_k * P_SHARP;
                if (first_n > limit) break;

                int nper = SEG_BITS;
                uint64_t last_n = (uint64_t)O + (base_k + nper - 1) * P_SHARP;
                if (last_n > limit) {
                    nper = (int)((limit - O) / P_SHARP - base_k) + 1;
                    if (nper <= 0) break;
                    if (nper > SEG_BITS) nper = SEG_BITS;
                }

                int nw = (nper + 63) / 64;
                memset(seg, 0, nw * 8);

                // O Hot-Loop: Acesso massivamente denso à L1 (salto = p)
                for (int pi = 0; pi < num_intruders; pi++) {
                    uint32_t k = nextK[pi];
                    uint32_t p = g_primes[g_fp + pi];
                    
                    while (k < nper) {
                        seg[k >> 6] |= 1ULL << (k & 63);
                        k += p;
                    }
                    nextK[pi] = k - nper;
                }

                // Contagem AVX Popcount
                if (base_k == 0) {
                    for (int k = 0; k < nper; k++) {
                        uint64_t n = (uint64_t)O + (uint64_t)k * P_SHARP;
                        if (n <= 13) continue;
                        if (!(seg[k>>6] & (1ULL << (k&63)))) total++;
                    }
                } else {
                    for (int w = 0; w < nw - 1; w++)
                        total += 64 - __builtin_popcountll(seg[w]);
                    
                    int rem = nper - (nw-1)*64;
                    uint64_t mask = (rem >= 64) ? ~0ULL : (1ULL << rem) - 1;
                    total += rem - __builtin_popcountll(seg[nw-1] & mask);
                }

                base_k += SEG_BITS;
            }
        }

        free(seg);
        free(nextK);
    }

    for (int j = 0; j < PHI_SHARP; j++) free(start_k_map[j]);
    free(start_k_map);

    return total;
}

int main() {
    printf("\n==============================================================\n");
    printf("  V9 FUSION: Spoke-Isolation + Avalanche Pre-computation\n");
    printf("  Roda: 30030 (5760 spokes) | ZERO MOD_INV no arranque!\n");
    printf("  Threads: %d\n", omp_get_max_threads());
    printf("==============================================================\n\n");

    init_spokes();

    typedef struct { uint64_t n; uint64_t pi; const char *l; } PV;
    PV known[] = {
        {      1000000ULL,       78498, "1M"},
        {     10000000ULL,      664579, "10M"},
        {    100000000ULL,     5761455, "100M"},
        {   1000000000ULL,    50847534, "1B"},
        {  10000000000ULL,   455052511, "10B"}
    };

    printf("  === VALIDACAO RAPIDA ===\n\n");
    for (int i = 0; i < 5; i++) {
        if (g_primes) { free(g_primes); g_primes=NULL; }
        init_primes(known[i].n);

        double best = 1e9; uint64_t res = 0;
        int runs = known[i].n <= 1000000000 ? 3 : 1;

        for (int r = 0; r < runs; r++) {
            double t0 = omp_get_wtime();
            res = count_primes_v9_fusion(known[i].n);
            double dt = omp_get_wtime() - t0;
            if (dt < best) best = dt;
        }
        printf("  pi(%4s) = %11llu [%s] -> %.3f ms\n",
               known[i].l, (unsigned long long)res,
               res==known[i].pi ? "OK  " : "FAIL", best * 1000.0);
    }
    
    printf("\n  === O DESAFIO DE HISTORIA: 100 BILOES (100B) ===\n\n");
    if (g_primes) { free(g_primes); g_primes=NULL; }
    init_primes(100000000000ULL);

    double best = 1e9; uint64_t res = 0;
    for (int r = 0; r < 3; r++) {
        double t0 = omp_get_wtime();
        res = count_primes_v9_fusion(100000000000ULL);
        double dt = omp_get_wtime() - t0;
        printf("  Run %d: %.3fs -> %llu\n", r+1, dt, (unsigned long long)res);
        if (dt < best) best = dt;
    }
    
    printf("\n  V9 Fusion Best: %.3fs\n", best);
    printf("  V7 Reference:   2.875s\n");
    printf("  Destruicao:     %.2fx mais rapido!\n\n", 2.875 / best);

    free(g_primes);
    return 0;
}
