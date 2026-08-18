#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <string.h>
#include <omp.h>

// SpokeBit V8.1 - Harmonic Bucket Sieve + Tile Pre-Sieve {19,23}
// Base: P# = 510510 (absorve primos 2..17) → 92160 spokes
// Tile: LCM(19,23) = 437 bits pre-computed per spoke → elimina ~25K ops/seg

#define BASE 510510LL
#define SPOKES_COUNT 92160

#define SEG_BITS_SHIFT 18
#define SEG_BITS (1LL << SEG_BITS_SHIFT)  // 262144 bits (32KB L1)
#define SEG_MASK (SEG_BITS - 1)
#define SEG_WORDS (SEG_BITS / 64)

/* Tile for primes {19, 23}: period = LCM(19,23) = 437 */
#define TILE_PERIOD 437
#define TILE_WORDS  ((TILE_PERIOD + 63) / 64)  /* 7 uint64 */

int64_t spokes[SPOKES_COUNT];

void init_spokes() {
    int c = 0;
    for (int i = 1; i < 510510; i++) {
        if (i%2 && i%3 && i%5 && i%7 && i%11 && i%13 && i%17) {
            spokes[c++] = i;
        }
    }
}

int64_t modInverse(int64_t a, int64_t m) {
    int64_t m0 = m, t, q;
    int64_t x0 = 0, x1 = 1;
    if (m == 1) return 0;
    while (a > 1) {
        q = a / m;
        t = m;
        m = a % m;
        a = t;
        t = x0;
        x0 = x1 - q * x0;
        x1 = t;
    }
    if (x1 < 0) x1 += m0;
    return x1;
}

int64_t* get_primes_up_to(int64_t n, int64_t* count) {
    uint8_t* isP = (uint8_t*)calloc(n + 1, 1);
    for (int64_t i = 2; i <= n; i++) isP[i] = 1;
    for (int64_t i = 2; i * i <= n; i++)
        if (isP[i]) for (int64_t j = i*i; j <= n; j += i) isP[j] = 0;
    int64_t c = 0;
    /* Skip primes absorbed by the wheel: 2..17. Also skip 19,23 (tile primes) */
    for (int64_t i = 29; i <= n; i++) if (isP[i]) c++;
    int64_t* p = (int64_t*)malloc(c * sizeof(int64_t));
    c = 0;
    for (int64_t i = 29; i <= n; i++) if (isP[i]) p[c++] = i;
    free(isP);
    *count = c;
    return p;
}

typedef struct {
    uint32_t prime;
    uint32_t offset;
} Hit;

#define BUCKET_CAPACITY 511
typedef struct Bucket {
    uint32_t count;
    Hit hits[BUCKET_CAPACITY];
    struct Bucket* next;
} Bucket;

/* Build tile for primes 19 and 23 in the given spoke.
 * tile[] has TILE_WORDS uint64 entries.
 * kf19/kf23 are the first hit positions (period indices) for this spoke. */
static void build_tile(uint64_t tile[TILE_WORDS], int64_t kf19, int64_t kf23) {
    memset(tile, 0, TILE_WORDS * 8);
    /* Mark multiples of 19 within [0, TILE_PERIOD) */
    for (int64_t k = kf19 % 19; k < TILE_PERIOD; k += 19)
        tile[k >> 6] |= 1ULL << (k & 63);
    /* Mark multiples of 23 */
    for (int64_t k = kf23 % 23; k < TILE_PERIOD; k += 23)
        tile[k >> 6] |= 1ULL << (k & 63);
}

/* Apply tile to segment bitmap using fast word-level roll.
 * We maintain a running position within the tile and copy bits. */
static void apply_tile(uint64_t* bmp, const uint64_t tile[TILE_WORDS],
                       int tile_offset, int64_t limit_k) {
    /* For each bit position in bitmap, we need to check
     * tile[(tile_offset + k) % TILE_PERIOD].
     * Instead of mod per bit, we unroll the tile into the bitmap
     * by iterating in chunks of TILE_PERIOD. */
    int64_t k = 0;
    int tp = tile_offset;

    /* Process full tile periods */
    while (k + TILE_PERIOD <= limit_k) {
        /* Copy TILE_PERIOD bits starting from position tp in tile
         * to position k in bitmap. Handle bit alignment. */
        for (int i = 0; i < TILE_PERIOD; i++) {
            int src = (tp + i);
            if (src >= TILE_PERIOD) src -= TILE_PERIOD;
            if (tile[src >> 6] & (1ULL << (src & 63)))
                bmp[(k + i) >> 6] |= 1ULL << ((k + i) & 63);
        }
        k += TILE_PERIOD;
        /* tp stays the same since we advanced by exactly TILE_PERIOD */
    }

    /* Remaining bits */
    while (k < limit_k) {
        if (tile[tp >> 6] & (1ULL << (tp & 63)))
            bmp[k >> 6] |= 1ULL << (k & 63);
        k++;
        tp++;
        if (tp >= TILE_PERIOD) tp = 0;
    }
}

int64_t run_v8_bucket(int64_t limit) {
    if (limit < BASE) return 0;
    init_spokes();

    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    int64_t* inv_map = (int64_t*)malloc(p_count * sizeof(int64_t));
    for (int64_t i = 0; i < p_count; i++)
        inv_map[i] = modInverse(BASE % intrusos[i], intrusos[i]);

    /* Also precompute inverse for tile primes 19, 23 */
    int64_t inv19 = modInverse(BASE % 19, 19);
    int64_t inv23 = modInverse(BASE % 23, 23);

    int64_t global_primes = 9; // 2,3,5,7,11,13,17,19,23
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;

    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic)
    for (int s = 0; s < SPOKES_COUNT; s++) {
        int64_t S = spokes[s];

        uint64_t* bmp = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));

        /* Compute tile for primes 19, 23 in this spoke */
        int64_t v19 = S % 19;
        int64_t kf19 = ((-v19 * inv19) % 19 + 19) % 19;
        if (S + kf19 * BASE == 19) kf19 += 19;

        int64_t v23 = S % 23;
        int64_t kf23 = ((-v23 * inv23) % 23 + 23) % 23;
        if (S + kf23 * BASE == 23) kf23 += 23;

        uint64_t tile[TILE_WORDS];
        build_tile(tile, kf19, kf23);

        /* Track tile offset across segments */
        int tile_offset = 0;  /* At seg 0, tile starts at position 0 */

        /* Separate small/large primes (excluding tile primes 19,23) */
        uint32_t* small_p = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        uint64_t* small_next_k = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        int num_small = 0;

        Bucket** buckets = (Bucket**)calloc(NUM_SEGMENTS + 1, sizeof(Bucket*));
        int64_t pool_capacity = NUM_SEGMENTS * 4 + p_count;
        Bucket* pool = (Bucket*)malloc(pool_capacity * sizeof(Bucket));
        int pool_ptr = 0;

        for (int64_t i = 0; i < p_count; i++) {
            int64_t P = intrusos[i];
            int64_t v_mod = S % P;
            int64_t kf = ((-v_mod * inv_map[i]) % P + P) % P;
            if (S + kf * BASE == P) kf += P;

            if (P < SEG_BITS) {
                small_p[num_small] = (uint32_t)P;
                small_next_k[num_small] = kf;
                num_small++;
            } else {
                int64_t seg_idx = kf >> SEG_BITS_SHIFT;
                uint32_t offset = (uint32_t)(kf & SEG_MASK);
                if (seg_idx < NUM_SEGMENTS) {
                    Bucket* b = buckets[seg_idx];
                    if (!b || b->count == BUCKET_CAPACITY) {
                        b = &pool[pool_ptr++];
                        b->count = 0;
                        b->next = buckets[seg_idx];
                        buckets[seg_idx] = b;
                    }
                    b->hits[b->count++] = (Hit){(uint32_t)P, offset};
                }
            }
        }

        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
            /* Phase 0: Apply tile (replaces memset + two tractor sweeps) */
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;

            /* Initialize bitmap from tile pattern */
            memset(bmp, 0, SEG_WORDS * 8);
            apply_tile(bmp, tile, tile_offset, limit_k);
            tile_offset = (tile_offset + (int)(limit_k % TILE_PERIOD)) % TILE_PERIOD;

            /* Phase 1: Small Primes Tractor */
            for (int i = 0; i < num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k < (uint64_t)limit_k) {
                    bmp[k >> 6] |= (1ULL << (k & 63));
                    k += P;
                }
                small_next_k[i] = seg_start + k;
            }

            /* Phase 2: Large Primes Bucket */
            Bucket* free_list = NULL;
            Bucket* b = buckets[seg];
            while (b) {
                int c = b->count;
                for (int i = 0; i < c; i++) {
                    uint32_t P = b->hits[i].prime;
                    uint32_t offset = b->hits[i].offset;
                    if (offset < limit_k)
                        bmp[offset >> 6] |= (1ULL << (offset & 63));

                    uint32_t next_k_off = offset + P;
                    uint32_t jump = next_k_off >> SEG_BITS_SHIFT;
                    uint32_t next_seg = seg + jump;
                    if (next_seg < NUM_SEGMENTS) {
                        uint32_t next_offset = next_k_off & SEG_MASK;
                        Bucket* target = buckets[next_seg];
                        if (!target || target->count == BUCKET_CAPACITY) {
                            if (free_list) {
                                target = free_list;
                                free_list = free_list->next;
                            } else {
                                target = &pool[pool_ptr++];
                            }
                            target->count = 0;
                            target->next = buckets[next_seg];
                            buckets[next_seg] = target;
                        }
                        target->hits[target->count++] = (Hit){P, next_offset};
                    }
                }
                Bucket* next_b = b->next;
                b->next = free_list;
                free_list = b;
                b = next_b;
            }

            /* Phase 3: Popcount */
            int64_t local_count = 0;
            if (seg_end == k_max_global) {
                for (int64_t k = 0; k < limit_k; k++) {
                    int64_t val = S + (seg_start + k) * BASE;
                    if (val > limit) break;
                    if (val > 1 && !((bmp[k >> 6] >> (k & 63)) & 1))
                        local_count++;
                }
            } else {
                for (int64_t w = 0; w < SEG_WORDS; w++)
                    local_count += 64 - __builtin_popcountll(bmp[w]);
                if (seg_start == 0 && S == 1) local_count--;
            }
            global_primes += local_count;
        }

        free(bmp);
        free(small_p);
        free(small_next_k);
        free(buckets);
        free(pool);
    }

    free(intrusos);
    free(inv_map);
    return global_primes;
}

int main(int c, char** v) {
    if (c < 2) return 1;
    int64_t L = atoll(v[1]);
    run_v8_bucket(1000000LL);

    double t0 = omp_get_wtime();
    int64_t pi = run_v8_bucket(L);
    double t1 = omp_get_wtime();

    printf("PI=%lld TIME=%.4f\n", (long long)pi, t1 - t0);
    return 0;
}
