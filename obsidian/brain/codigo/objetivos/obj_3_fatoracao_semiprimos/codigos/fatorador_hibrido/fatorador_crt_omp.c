#include <stdio.h>
#include <stdint.h>
#include <string.h>
#include <stdlib.h>
#include <windows.h>
#include <omp.h>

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

u128 gcd(u128 a, u128 b) {
    while (b != 0) { u128 temp = b; b = a % b; a = temp; }
    return a;
}

u128 modInverse(u128 a, u128 m) {
    u128 m0 = m, t, q; __int128 x0 = 0, x1 = 1;
    if (m == 1) return 0;
    while (a > 1) { q = a / m; t = m; m = a % m; a = t; t = x0; x0 = x1 - q * x0; x1 = t; }
    if (x1 < 0) x1 += m0;
    return x1;
}

// CRT SLICING BASES
#define M1 30030ULL
#define H_M1 15015ULL
#define M2 215441ULL

int valid_a1[H_M1];
int count_a1 = 0;

int valid_a2[M2];
int count_a2 = 0;

void generate_M1(u128 N) {
    u128 S_N = N % M1;
    char hits[H_M1] = {0};
    for(u128 i=1; i<M1; i++) {
        if(gcd(i, M1) == 1) {
            u128 S_Q = (S_N * modInverse(i, M1)) % M1;
            u128 S_A = ((i + S_Q) / 2) % H_M1;
            hits[S_A] = 1;
        }
    }
    for(int i=0; i<H_M1; i++) {
        if(hits[i]) valid_a1[count_a1++] = i;
    }
}

void generate_M2(u128 N) {
    u128 S_N = N % M2;
    char* hits = calloc(M2, 1);
    u128 inv2 = modInverse(2, M2);
    for(u128 i=1; i<M2; i++) {
        if(gcd(i, M2) == 1) {
            u128 S_Q = (S_N * modInverse(i, M2)) % M2;
            u128 S_A = ((i + S_Q) * inv2) % M2;
            hits[S_A] = 1;
        }
    }
    for(int i=0; i<M2; i++) {
        if(hits[i]) valid_a2[count_a2++] = i;
    }
    free(hits);
}

void hybridFactorizeCRT_OMP(u128 N) {
    printf("\n[+] Iniciando Fatoracao Hibrida OMP (Calculo Topologico Sem Memoria)...\n");
    
    LARGE_INTEGER freq, start, end;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&start);
    
    u128 M_tot = H_M1 * M2;
    u128 y1 = modInverse(M2 % H_M1, H_M1);
    u128 y2 = modInverse(H_M1 % M2, M2);
    
    u128 startA = isqrt128(N);
    if (startA * startA < N) startA++;
    
    u128 base_mod = startA % M_tot;
    u128 block_start = startA - base_mod;
    
    volatile int found = 0;
    u128 found_P = 0, found_Q = 0;

    // Distribuindo os 378 canais primários (M1) nas Threads (Zero-Memory RAM)
    #pragma omp parallel for schedule(dynamic)
    for(int i = 0; i < count_a1; i++) {
        if (found) continue; // Early exit
        
        u128 a1 = valid_a1[i];
        u128 term1 = (a1 * M2) % M_tot;
        term1 = (term1 * y1) % M_tot;
        
        for(int j = 0; j < count_a2; j++) {
            if (found) break; // Early exit
            
            u128 a2 = valid_a2[j];
            u128 term2 = (a2 * H_M1) % M_tot;
            term2 = (term2 * y2) % M_tot;
            
            u128 A_mod = (term1 + term2) % M_tot;
            u128 A = block_start + A_mod;
            if (A < startA) A += M_tot;
            
            // Loop principal
            while(!found && A < startA + M_tot * 10) {
                u128 B_sq = A * A - N;
                
                int m16 = (int)(B_sq & 15);
                if(m16 == 0 || m16 == 1 || m16 == 4 || m16 == 9) {
                    u128 root = isqrt128(B_sq);
                    if(root * root == B_sq) {
                        found = 1;
                        found_P = A - root;
                        found_Q = A + root;
                        break;
                    }
                }
                A += M_tot;
            }
        }
    }
    
    if (found) {
        QueryPerformanceCounter(&end);
        double time_ms = (double)(end.QuadPart - start.QuadPart) * 1000.0 / freq.QuadPart;
        printf("[VITORIA ABSOLUTA OMP] Fatores encontrados em %.3f ms!\n", time_ms);
        printf("P = "); print_u128(found_P); printf("\n");
        printf("Q = "); print_u128(found_Q); printf("\n");
    }
}

int main() {
    // Chave simulada VALIDA derivada da sua Genesis Key (04678afdb0fe5548)
    u128 N = parse_u128("100725812861126171536399519649904991");
    
    printf("=================================================\n");
    printf("  FATORADOR OMP: CANAIS INDEPENDENTES E CRT\n");
    printf("  Alvo N: "); print_u128(N); printf("\n");
    printf("=================================================\n\n");
    
    LARGE_INTEGER freq, start, end;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&start);
    
    generate_M1(N);
    generate_M2(N);
    
    QueryPerformanceCounter(&end);
    double t_ms = (double)(end.QuadPart - start.QuadPart) * 1000.0 / freq.QuadPart;
    printf("[+] Fatias M1 e M2 geradas em %.3f ms (Setup Imediato).\n", t_ms);
    
    hybridFactorizeCRT_OMP(N);
    
    return 0;
}
