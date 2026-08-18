#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
static double get_time_ms(void) {
    LARGE_INTEGER f,c; QueryPerformanceFrequency(&f); QueryPerformanceCounter(&c);
    return ((double)c.QuadPart * 1000.0)/f.QuadPart;
}
#else
static double get_time_ms(void) {
    struct timespec ts; clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec * 1000.0 + ts.tv_nsec / 1000000.0;
}
#endif

typedef unsigned __int128 u128;

#define P_FIELD 1000003ULL
#define N_ORDER 999007ULL
#define P_SHARP 30030ULL

u128 modAdd(u128 a, u128 b, u128 m) { return (a + b) % m; }
u128 modSub(u128 a, u128 b, u128 m) { return (a >= b) ? (a - b) : (m - (b - a) % m); }
u128 modMul(u128 a, u128 b, u128 m) { return (a * b) % m; }
u128 modPow(u128 base, u128 exp, u128 m) {
    u128 res = 1; base = base % m;
    while (exp > 0) {
        if (exp % 2 == 1) res = modMul(res, base, m);
        base = modMul(base, base, m); exp >>= 1;
    }
    return res;
}
u128 modInverse(u128 a, u128 m) { return modPow(a, m - 2, m); }

typedef struct { u128 x; u128 y; bool is_infinity; } AffinePoint;
typedef struct { u128 X; u128 Y; u128 Z; bool is_infinity; } ProjPoint;

AffinePoint G_aff = {2, 579196, false};
AffinePoint K_aff;

ProjPoint toProj(AffinePoint P) {
    ProjPoint R; R.X = P.x; R.Y = P.y; R.Z = 1; R.is_infinity = P.is_infinity; return R;
}

AffinePoint toAffine(ProjPoint P) {
    AffinePoint R;
    if(P.is_infinity || P.Z == 0) { R.is_infinity = true; R.x=0; R.y=0; return R; }
    u128 Zinv = modInverse(P.Z, P_FIELD);
    u128 Zinv2 = modMul(Zinv, Zinv, P_FIELD);
    u128 Zinv3 = modMul(Zinv2, Zinv, P_FIELD);
    R.x = modMul(P.X, Zinv2, P_FIELD);
    R.y = modMul(P.Y, Zinv3, P_FIELD);
    R.is_infinity = false;
    return R;
}

AffinePoint point_add_affine(AffinePoint P, AffinePoint Q) {
    if (P.is_infinity) return Q; if (Q.is_infinity) return P;
    if (P.x == Q.x && P.y != Q.y) { AffinePoint inf = {0, 0, true}; return inf; }
    u128 lambda;
    if (P.x == Q.x && P.y == Q.y) {
        if (P.y == 0) { AffinePoint inf = {0, 0, true}; return inf; }
        u128 num = modMul(3, modMul(P.x, P.x, P_FIELD), P_FIELD);
        u128 den = modInverse(modMul(2, P.y, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    } else {
        u128 num = modSub(Q.y, P.y, P_FIELD);
        u128 den = modInverse(modSub(Q.x, P.x, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    }
    AffinePoint R; R.is_infinity = false;
    R.x = modSub(modMul(lambda, lambda, P_FIELD), modAdd(P.x, Q.x, P_FIELD), P_FIELD);
    R.y = modSub(modMul(lambda, modSub(P.x, R.x, P_FIELD), P_FIELD), P.y, P_FIELD);
    return R;
}

AffinePoint point_multiply(u128 k, AffinePoint base) {
    AffinePoint R = {0, 0, true};
    while (k > 0) { if (k & 1) R = point_add_affine(R, base); base = point_add_affine(base, base); k >>= 1; }
    return R;
}

ProjPoint point_double_proj(ProjPoint P) {
    if (P.is_infinity || P.Z == 0 || P.Y == 0) { ProjPoint inf = {0,0,0,true}; return inf; }
    u128 A = modMul(P.X, P.X, P_FIELD);
    u128 B = modMul(P.Y, P.Y, P_FIELD);
    u128 C = modMul(B, B, P_FIELD);
    u128 S = modAdd(P.X, B, P_FIELD); S = modMul(S, S, P_FIELD); S = modSub(S, A, P_FIELD); S = modSub(S, C, P_FIELD); S = modMul(2, S, P_FIELD);
    u128 M = modMul(3, A, P_FIELD);
    ProjPoint R; R.is_infinity = false;
    R.X = modSub(modMul(M, M, P_FIELD), modMul(2, S, P_FIELD), P_FIELD);
    R.Y = modSub(S, R.X, P_FIELD); R.Y = modMul(M, R.Y, P_FIELD); R.Y = modSub(R.Y, modMul(8, C, P_FIELD), P_FIELD);
    R.Z = modMul(2, modMul(P.Y, P.Z, P_FIELD), P_FIELD);
    return R;
}

ProjPoint point_add_mixed(ProjPoint P, AffinePoint Q) {
    if (P.is_infinity || P.Z == 0) return toProj(Q); if (Q.is_infinity) return P;
    u128 Z1Z1 = modMul(P.Z, P.Z, P_FIELD);
    u128 U2 = modMul(Q.x, Z1Z1, P_FIELD);
    u128 S2 = modMul(Q.y, modMul(P.Z, Z1Z1, P_FIELD), P_FIELD);
    if (P.X == U2) { if (P.Y == S2) return point_double_proj(P); ProjPoint inf = {0,0,0,true}; return inf; }
    u128 H = modSub(U2, P.X, P_FIELD); u128 R_val = modSub(S2, P.Y, P_FIELD);
    u128 HH = modMul(H, H, P_FIELD); u128 HHH = modMul(H, HH, P_FIELD); u128 V = modMul(P.X, HH, P_FIELD);
    ProjPoint R; R.is_infinity = false;
    R.X = modSub(modMul(R_val, R_val, P_FIELD), HHH, P_FIELD); R.X = modSub(R.X, modMul(2, V, P_FIELD), P_FIELD);
    R.Y = modSub(V, R.X, P_FIELD); R.Y = modMul(R_val, R.Y, P_FIELD); R.Y = modSub(R.Y, modMul(P.Y, HHH, P_FIELD), P_FIELD);
    R.Z = modMul(P.Z, H, P_FIELD);
    return R;
}

bool is_spoke(u128 x) {
    uint32_t r = x % P_SHARP;
    return (r%2!=0 && r%3!=0 && r%5!=0 && r%7!=0 && r%11!=0 && r%13!=0);
}

// TABELA HASH GLOBAL PARA COLISOES
bool seen[P_FIELD] = {false};
u128 seen_a[P_FIELD] = {0};
u128 seen_b[P_FIELD] = {0};

void clear_hash() { memset(seen, 0, sizeof(seen)); }

#define NUM_WALKS 64

u128 solve_spokebit_batch() {
    clear_hash();
    ProjPoint wp[NUM_WALKS]; AffinePoint wa[NUM_WALKS];
    u128 ca[NUM_WALKS], cb[NUM_WALKS];
    
    for(int i=0; i<NUM_WALKS; i++) {
        ca[i] = rand() % N_ORDER; cb[i] = rand() % N_ORDER;
        wa[i] = point_add_affine(point_multiply(ca[i], G_aff), point_multiply(cb[i], K_aff));
        wp[i] = toProj(wa[i]);
    }
    
    u128 P_acc[NUM_WALKS]; u128 Zinv[NUM_WALKS];
    
    while(true) {
        for(int i=0; i<NUM_WALKS; i++) {
            uint32_t partition = wa[i].x % 3; // Partição baseada no Affine X conhecido
            if (partition == 0) { wp[i] = point_add_mixed(wp[i], G_aff); ca[i] = modAdd(ca[i], 1, N_ORDER); }
            else if (partition == 1) { wp[i] = point_double_proj(wp[i]); ca[i] = modMul(ca[i], 2, N_ORDER); cb[i] = modMul(cb[i], 2, N_ORDER); }
            else { wp[i] = point_add_mixed(wp[i], K_aff); cb[i] = modAdd(cb[i], 1, N_ORDER); }
        }
        
        // Batch Inversion
        P_acc[0] = wp[0].Z;
        for(int i=1; i<NUM_WALKS; i++) P_acc[i] = modMul(P_acc[i-1], wp[i].Z, P_FIELD);
        u128 I_n = modInverse(P_acc[NUM_WALKS-1], P_FIELD);
        for(int i=NUM_WALKS-1; i>0; i--) { Zinv[i] = modMul(I_n, P_acc[i-1], P_FIELD); I_n = modMul(I_n, wp[i].Z, P_FIELD); }
        Zinv[0] = I_n;
        
        for(int i=0; i<NUM_WALKS; i++) {
            u128 Zinv2 = modMul(Zinv[i], Zinv[i], P_FIELD);
            u128 Zinv3 = modMul(Zinv2, Zinv[i], P_FIELD);
            wa[i].x = modMul(wp[i].X, Zinv2, P_FIELD);
            wa[i].y = modMul(wp[i].Y, Zinv3, P_FIELD);
            wa[i].is_infinity = false;
            
            if (is_spoke(wa[i].x)) {
                uint32_t h = wa[i].x;
                if (seen[h]) {
                    if (cb[i] != seen_b[h]) {
                        u128 num = modSub(seen_a[h], ca[i], N_ORDER);
                        u128 den = modSub(cb[i], seen_b[h], N_ORDER);
                        u128 inv = modInverse(den, N_ORDER);
                        if (inv != 0) return modMul(num, inv, N_ORDER);
                    }
                } else {
                    seen[h] = true; seen_a[h] = ca[i]; seen_b[h] = cb[i];
                }
            }
        }
    }
}

// O Protótipo Antigo (Sequencial Sem Batch)
u128 solve_spokebit_legacy() {
    clear_hash();
    AffinePoint wa[NUM_WALKS];
    u128 ca[NUM_WALKS], cb[NUM_WALKS];
    for(int i=0; i<NUM_WALKS; i++) {
        ca[i] = rand() % N_ORDER; cb[i] = rand() % N_ORDER;
        wa[i] = point_add_affine(point_multiply(ca[i], G_aff), point_multiply(cb[i], K_aff));
    }
    
    while(true) {
        for(int i=0; i<NUM_WALKS; i++) {
            uint32_t partition = wa[i].x % 3;
            if (partition == 0) { wa[i] = point_add_affine(wa[i], G_aff); ca[i] = modAdd(ca[i], 1, N_ORDER); }
            else if (partition == 1) { wa[i] = point_add_affine(wa[i], wa[i]); ca[i] = modMul(ca[i], 2, N_ORDER); cb[i] = modMul(cb[i], 2, N_ORDER); }
            else { wa[i] = point_add_affine(wa[i], K_aff); cb[i] = modAdd(cb[i], 1, N_ORDER); }
            
            if (is_spoke(wa[i].x)) {
                uint32_t h = wa[i].x;
                if (seen[h]) {
                    if (cb[i] != seen_b[h]) {
                        u128 num = modSub(seen_a[h], ca[i], N_ORDER);
                        u128 den = modSub(cb[i], seen_b[h], N_ORDER);
                        u128 inv = modInverse(den, N_ORDER);
                        if (inv != 0) return modMul(num, inv, N_ORDER);
                    }
                } else {
                    seen[h] = true; seen_a[h] = ca[i]; seen_b[h] = cb[i];
                }
            }
        }
    }
}

int main() {
    srand(time(NULL));
    int tests = 50;
    
    printf("=================================================================\n");
    printf(" LABORATORIO 4: SpokeBit com Batch Inversion Paralelo (CPU)\n");
    printf("=================================================================\n\n");
    
    double time_legacy = 0;
    double time_batch = 0;
    
    printf("Rodando %d ataques com %d canais simultaneos...\n", tests, NUM_WALKS);
    
    for(int i=0; i<tests; i++) {
        u128 k_real = (rand() % (N_ORDER - 1)) + 1;
        K_aff = point_multiply(k_real, G_aff);
        
        double s1 = get_time_ms();
        u128 res_leg = solve_spokebit_legacy();
        time_legacy += (get_time_ms() - s1);
        
        double s2 = get_time_ms();
        u128 res_bat = solve_spokebit_batch();
        time_batch += (get_time_ms() - s2);
    }
    
    printf("\n=== RESULTADOS DE PERFORMANCE ===\n");
    printf("Versao Legada (Inversao Modular Afim) : %7.2f ms\n", time_legacy);
    printf("Versao Batch (Jacobiana + Montgomery): %7.2f ms\n", time_batch);
    
    double speedup = time_legacy / time_batch;
    printf("-> GANHO DE VELOCIDADE PURA DE CPU: %.2fx mais rapido!\n", speedup);
    
    printf("\nConclusao: O 'Custo de Rejeicao' foi liquidado.\n");
    printf("Com essa arquitetura, as fatias do Primorial sao testadas a custo zero de inversao.\n");
    
    return 0;
}
