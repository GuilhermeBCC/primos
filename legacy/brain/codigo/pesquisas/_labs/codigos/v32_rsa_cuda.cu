#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

#define CHECK_CUDA(call) do { \
    cudaError_t e = call; \
    if (e != cudaSuccess) { \
        printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
        fflush(stdout); exit(1); \
    } \
} while(0)

typedef unsigned long long u64;

// 128-bit math for GPU
struct u128 {
    u64 lo;
    u64 hi;
};

__device__ __host__ u128 add128(u128 a, u128 b) {
    u128 r;
    r.lo = a.lo + b.lo;
    r.hi = a.hi + b.hi + (r.lo < a.lo ? 1 : 0);
    return r;
}

__device__ __host__ u128 sub128(u128 a, u128 b) {
    u128 r;
    r.lo = a.lo - b.lo;
    r.hi = a.hi - b.hi - (a.lo < b.lo ? 1 : 0);
    return r;
}

__device__ __host__ u128 mul64_to_128(u64 a, u64 b) {
    u128 r;
    u64 a_lo = (uint32_t)a;
    u64 a_hi = a >> 32;
    u64 b_lo = (uint32_t)b;
    u64 b_hi = b >> 32;

    u64 p0 = a_lo * b_lo;
    u64 p1 = a_lo * b_hi;
    u64 p2 = a_hi * b_lo;
    u64 p3 = a_hi * b_hi;

    u64 mid = p1 + (uint32_t)(p0 >> 32);
    u64 carry_mid = mid < p1 ? 1 : 0;
    mid += p2;
    carry_mid += mid < p2 ? 1 : 0;

    r.lo = ((uint32_t)p0) | (mid << 32);
    r.hi = p3 + (mid >> 32) + (carry_mid << 32);
    return r;
}

__device__ __host__ int cmp128(u128 a, u128 b) {
    if (a.hi > b.hi) return 1;
    if (a.hi < b.hi) return -1;
    if (a.lo > b.lo) return 1;
    if (a.lo < b.lo) return -1;
    return 0;
}

// Check if u128 is perfect square (approximate filter, then exact)
__device__ __host__ u64 isqrt_128(u128 n) {
    u64 L = 0;
    u64 R = 0xFFFFFFFFFFFFFFFFULL;
    u64 ans = 0;
    while(L <= R) {
        u64 M = L + (R - L) / 2;
        u128 M2 = mul64_to_128(M, M);
        if (cmp128(M2, n) == 0) return M;
        if (cmp128(M2, n) < 0) {
            ans = M;
            L = M + 1;
        } else {
            R = M - 1;
        }
    }
    return ans;
}

__device__ int d_found = 0;
__device__ u64 d_ans_A = 0;

__global__ void kern_fermat_hybrid(u128 N, u64 start_A, u64* spokes, int num_spokes, u64 M_primorial, u64 iters) {
    u64 tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid >= iters) return;

    if (d_found) return;

    // A = start_A + tid * M_primorial + spokes[...]
    // To parallelize properly: tid defines the cycle and the spoke
    u64 cycle = tid / num_spokes;
    int spoke_idx = tid % num_spokes;
    
    u64 A = start_A + cycle * M_primorial + spokes[spoke_idx];

    u128 A2 = mul64_to_128(A, A);
    if (cmp128(A2, N) <= 0) return; // A must be > sqrt(N)

    u128 X = sub128(A2, N); // X = A^2 - N

    // Quick filter mod 64
    uint32_t mod64 = X.lo & 63;
    // Magic bitmask for quadratic residues mod 64:
    // squares mod 64 can only be: 0, 1, 4, 9, 16, 17, 25, 33, 36, 41, 49, 57
    u64 mask = (1ULL<<0)|(1ULL<<1)|(1ULL<<4)|(1ULL<<9)|(1ULL<<16)|(1ULL<<17)|(1ULL<<25)|(1ULL<<33)|(1ULL<<36)|(1ULL<<41)|(1ULL<<49)|(1ULL<<57);
    if ((mask & (1ULL << mod64)) == 0) return;

    u64 B = isqrt_128(X);
    if (B > 0) {
        u128 B2 = mul64_to_128(B, B);
        if (cmp128(B2, X) == 0) {
            if (atomicCAS(&d_found, 0, 1) == 0) {
                d_ans_A = A;
            }
        }
    }
}

// Host helper to generate spokes
int is_quad_res(u64 x, u64 p) {
    x = x % p;
    for(u64 i=0; i<p; i++) {
        if ((i*i)%p == x) return 1;
    }
    return 0;
}

int main() {
    printf("================================================================\n");
    printf("  V32 FATORADOR HIBRIDO PRIMORIAL CUDA (z=3) - RSA Semiprimes\n");
    printf("================================================================\n");

    // Let's generate a 128-bit RSA target: P and Q around 64 bits
    // P = 14352887640428399567
    // Q = 14352887640428394601
    u128 N;
    u64 P_orig = 14352887640428399567ULL;
    u64 Q_orig = 14352887640428394601ULL;
    N = mul64_to_128(P_orig, Q_orig);
    
    printf("  Target RSA-128 Key N = %016llx%016llx\n", N.hi, N.lo);

    // Primorial M = 2 * 3 * 5 * 7 * 11 * 13 * 17 = 510510
    u64 M = 2 * 3 * 5 * 7 * 11 * 13 * 17;
    printf("  [1] Building Primorial Sieve for M = %llu...\n", M);
    
    u64* h_spokes = (u64*)malloc(M * sizeof(u64));
    int num_spokes = 0;

    u64 N_mod_M = 0;
    // Calculate N % M
    // N = hi * 2^64 + lo
    u64 hi_mod = N.hi % M;
    u64 pow2_64_mod = (0xFFFFFFFFFFFFFFFFULL % M + 1) % M;
    N_mod_M = (hi_mod * pow2_64_mod + N.lo % M) % M;

    // For each A in 0..M-1
    for(u64 A=0; A<M; A++) {
        u64 A2 = (A * A) % M;
        u64 X = (A2 >= N_mod_M) ? (A2 - N_mod_M) : (A2 + M - N_mod_M);
        
        // Check if X is a quadratic residue for each prime factor of M
        if (!is_quad_res(X, 2)) continue;
        if (!is_quad_res(X, 3)) continue;
        if (!is_quad_res(X, 5)) continue;
        if (!is_quad_res(X, 7)) continue;
        if (!is_quad_res(X, 11)) continue;
        if (!is_quad_res(X, 13)) continue;
        if (!is_quad_res(X, 17)) continue;

        h_spokes[num_spokes++] = A;
    }
    printf("      Spokes (Raizes Validas mod M): %d (Reducao de %.2f%%)\n", 
           num_spokes, 100.0 * (M - num_spokes) / M);

    u64 sqrt_N = isqrt_128(N);
    printf("  [2] Starting A (ceil(sqrt(N))) = %llu\n", sqrt_N + 1);

    u64 start_A = sqrt_N + 1;
    // Align start_A to M
    u64 base_A = (start_A / M) * M;
    
    u64* d_spokes;
    CHECK_CUDA(cudaMalloc(&d_spokes, num_spokes * sizeof(u64)));
    CHECK_CUDA(cudaMemcpy(d_spokes, h_spokes, num_spokes * sizeof(u64), cudaMemcpyHostToDevice));

    // We will search for a few billion iterations
    u64 total_search_space = 100000000ULL; // 100M threads -> 100M * M/num_spokes range
    
    printf("  [3] Launching GPU Thermodynamic Oven (s=3) -> %llu threads...\n", total_search_space);
    
    time_t t0 = time(NULL);
    int threads_per_block = 256;
    int blocks = (total_search_space + threads_per_block - 1) / threads_per_block;
    
    cudaEvent_t start, stop;
    cudaEventCreate(&start);
    cudaEventCreate(&stop);

    cudaEventRecord(start);
    kern_fermat_hybrid<<<blocks, threads_per_block>>>(N, base_A, d_spokes, num_spokes, M, total_search_space);
    cudaEventRecord(stop);
    CHECK_CUDA(cudaDeviceSynchronize());

    float milliseconds = 0;
    cudaEventElapsedTime(&milliseconds, start, stop);
    printf("  [!] Tempo Puro de GPU (Kernel Execution): %.3f ms\n", milliseconds);
    
    int found = 0;
    cudaMemcpyFromSymbol(&found, d_found, sizeof(int));
    if(found) {
        u64 ans_A = 0;
        cudaMemcpyFromSymbol(&ans_A, d_ans_A, sizeof(u64));
        u128 A2 = mul64_to_128(ans_A, ans_A);
        u128 X = sub128(A2, N);
        u64 B = isqrt_128(X);
        
        u64 P_found = ans_A - B;
        u64 Q_found = ans_A + B;
        
        printf("\n  ==============================================================\n");
        printf("  CHAVE RSA QUEBRADA (FERMAT-PRIMORIAL)!\n");
        printf("  A = %llu | B = %llu\n", ans_A, B);
        printf("  Fator P = %llu\n", P_found);
        printf("  Fator Q = %llu\n", Q_found);
        printf("  Tempo Total: %ld segundos\n", (long)(time(NULL)-t0));
        printf("  ==============================================================\n\n");
    } else {
        printf("  [!] Fatores nao encontrados na janela de pesquisa.\n");
    }

    free(h_spokes);
    cudaFree(d_spokes);
    return 0;
}
