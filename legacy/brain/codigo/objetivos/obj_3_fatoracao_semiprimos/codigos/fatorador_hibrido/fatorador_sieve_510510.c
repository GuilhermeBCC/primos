#include <stdio.h>
#include <stdint.h>
#include <string.h>
#include <stdlib.h>
#include <windows.h>
#include <omp.h>
#include <math.h>

typedef unsigned __int128 u128;

void print_u128(u128 n) {
    if (n == 0) { printf("0"); return; }
    char buf[40]; int i = 0;
    while (n > 0) { buf[i++] = (n % 10) + '0'; n /= 10; }
    while (i > 0) { putchar(buf[--i]); }
}

u128 parse_u128(const char* str) {
    u128 res = 0;
    while (*str) { res = res * 10 + (*str - '0'); str++; }
    return res;
}

u128 isqrt128(u128 n) {
    if (n == 0) return 0;
    u128 x0 = n / 2;
    if (x0 != 0) {
        u128 x1 = (x0 + n / x0) / 2;
        while (x1 < x0) { x0 = x1; x1 = (x0 + n / x0) / 2; }
        return x0;
    }
    return 1;
}

#define SEG_SIZE 262144 // 256KB Janela (Fit in L2 Cache)

int small_primes[] = {
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97,
    101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199,
    211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331,
    337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457,
    461, 463, 467, 479, 487, 491, 499
};
int num_primes = sizeof(small_primes) / sizeof(small_primes[0]);

typedef struct {
    int* invalid_roots;
    int count;
} PrimeFilter;

PrimeFilter filters[500];

// Verifica se 'x' e residuo quadratico modulo 'p'
int is_qr(int x, int p) {
    if (x == 0) return 1;
    for (int i = 1; i < p; i++) {
        if ((i * i) % p == x) return 1;
    }
    return 0;
}

void precompute_filters(u128 N) {
    for (int i = 0; i < num_primes; i++) {
        int p = small_primes[i];
        filters[i].invalid_roots = (int*)malloc(p * sizeof(int));
        filters[i].count = 0;
        
        int n_mod = (int)(N % p);
        
        // Para p=2, usamos mod 16 para maior forca de filtragem
        if (p == 2) {
            filters[i].invalid_roots = (int*)malloc(16 * sizeof(int));
            int n_mod16 = (int)(N % 16);
            for (int v = 0; v < 16; v++) {
                int B_sq = (v * v - n_mod16) % 16;
                if (B_sq < 0) B_sq += 16;
                // B^2 mod 16 so pode ser 0, 1, 4, 9
                if (B_sq != 0 && B_sq != 1 && B_sq != 4 && B_sq != 9) {
                    filters[i].invalid_roots[filters[i].count++] = v;
                }
            }
        } else {
            for (int v = 0; v < p; v++) {
                int B_sq = (v * v - n_mod) % p;
                if (B_sq < 0) B_sq += p;
                
                if (!is_qr(B_sq, p)) {
                    filters[i].invalid_roots[filters[i].count++] = v;
                }
            }
        }
    }
}

void factorize_sieve(u128 N) {
    LARGE_INTEGER freq, start, end;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&start);

    u128 startA = isqrt128(N);
    if (startA * startA < N) startA++;
    
    QueryPerformanceCounter(&end);
    double t_isqrt = (double)(end.QuadPart - start.QuadPart) * 1000.0 / freq.QuadPart;
    printf("[DEBUG] isqrt128 demorou %.3f ms\n", t_isqrt);
    
    char* sieve = (char*)malloc(SEG_SIZE);
    
    volatile int found = 0;
    u128 found_P = 0, found_Q = 0;

    int max_threads = omp_get_max_threads();
    QueryPerformanceCounter(&start);
    
    #pragma omp parallel shared(found, found_P, found_Q)
    {
        char* local_sieve = (char*)malloc(SEG_SIZE);
        int tid = omp_get_thread_num();
        
        // Cada thread pega um segmento de SEG_SIZE
        u128 block_startA = startA + (u128)tid * SEG_SIZE;
        
        while (!found) {
            memset(local_sieve, 0, SEG_SIZE);
            
            // Sieving Phase
            for (int i = 0; i < num_primes; i++) {
                int p = small_primes[i];
                int mod_base = (p == 2) ? 16 : p;
                
                u128 base_mod = block_startA % mod_base;
                int count = filters[i].count;
                int* roots = filters[i].invalid_roots;
                
                for (int j = 0; j < count; j++) {
                    int v = roots[j];
                    int start_k = (v - (int)base_mod) % mod_base;
                    if (start_k < 0) start_k += mod_base;
                    
                    for (int k = start_k; k < SEG_SIZE; k += mod_base) {
                        local_sieve[k] = 1;
                    }
                }
            }
            
            // Scanning Phase
            for (int k = 0; k < SEG_SIZE; k++) {
                if (found) break;
                if (local_sieve[k] == 0) {
                    u128 A = block_startA + k;
                    u128 B_sq = A * A - N;
                    u128 root = isqrt128(B_sq);
                    if (root * root == B_sq) {
                        #pragma omp critical
                        {
                            if (!found) {
                                found = 1;
                                found_P = A - root;
                                found_Q = A + root;
                            }
                        }
                    }
                }
            }
            
            block_startA += (u128)max_threads * SEG_SIZE;
        }
        free(local_sieve);
    }
    
    QueryPerformanceCounter(&end);
    double time_ms = (double)(end.QuadPart - start.QuadPart) * 1000.0 / freq.QuadPart;
    printf("[+] Fatores encontrados com JANELA SIEVE em %.3f ms!\n", time_ms);
    printf("P = "); print_u128(found_P); printf("\n");
    printf("Q = "); print_u128(found_Q); printf("\n");
}

int main() {
    setvbuf(stdout, NULL, _IONBF, 0);
    u128 N = parse_u128("100010000000000000320050999999999999031");
    
    printf("=================================================\n");
    printf("  FATORADOR SIEVE OMP: ATAQUE DE JANELA (BITMAP)\n");
    printf("  Alvo N: "); print_u128(N); printf("\n");
    printf("=================================================\n\n");
    
    LARGE_INTEGER freq, start, end;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&start);
    
    precompute_filters(N);
    
    QueryPerformanceCounter(&end);
    double t_ms = (double)(end.QuadPart - start.QuadPart) * 1000.0 / freq.QuadPart;
    printf("[+] Filtros pre-computados em %.3f ms.\n", t_ms);
    
    factorize_sieve(N);
    
    return 0;
}
