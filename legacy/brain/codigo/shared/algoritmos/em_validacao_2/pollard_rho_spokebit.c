#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <time.h>

typedef unsigned __int128 u128;

#define P_FIELD 1000003ULL
#define N_ORDER 999007ULL

typedef struct {
    u128 x;
    u128 y;
    bool is_infinity;
} Point;

u128 modAdd(u128 a, u128 b, u128 m) { return (a + b) % m; }
u128 modSub(u128 a, u128 b, u128 m) { return (a >= b) ? (a - b) : (m - (b - a) % m); }
u128 modMul(u128 a, u128 b, u128 m) { return (a * b) % m; }

u128 modPow(u128 base, u128 exp, u128 m) {
    u128 res = 1;
    base = base % m;
    while (exp > 0) {
        if (exp % 2 == 1) res = modMul(res, base, m);
        base = modMul(base, base, m);
        exp /= 2;
    }
    return res;
}

u128 modInverse(u128 a, u128 m) {
    if (a == 0) return 0;
    u128 m0 = m, t, q;
    __int128 x0 = 0, x1 = 1;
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

Point point_add(Point P, Point Q) {
    if (P.is_infinity) return Q;
    if (Q.is_infinity) return P;
    if (P.x == Q.x && P.y != Q.y) { Point inf = {0, 0, true}; return inf; }

    u128 lambda;
    if (P.x == Q.x && P.y == Q.y) {
        if (P.y == 0) { Point inf = {0, 0, true}; return inf; }
        u128 num = modMul(3, modMul(P.x, P.x, P_FIELD), P_FIELD);
        u128 den = modInverse(modMul(2, P.y, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    } else {
        u128 num = modSub(Q.y, P.y, P_FIELD);
        u128 den = modInverse(modSub(Q.x, P.x, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    }

    Point R;
    R.is_infinity = false;
    R.x = modSub(modMul(lambda, lambda, P_FIELD), modAdd(P.x, Q.x, P_FIELD), P_FIELD);
    R.y = modSub(modMul(lambda, modSub(P.x, R.x, P_FIELD), P_FIELD), P.y, P_FIELD);
    return R;
}

Point point_multiply(u128 k, Point G) {
    Point R = {0, 0, true};
    Point base = G;
    while (k > 0) {
        if (k & 1) R = point_add(R, base);
        base = point_add(base, base);
        k >>= 1;
    }
    return R;
}

bool is_spoke(u128 x) {
    uint32_t r = x % 30030;
    if (r % 2 == 0) return false;
    if (r % 3 == 0) return false;
    if (r % 5 == 0) return false;
    if (r % 7 == 0) return false;
    if (r % 11 == 0) return false;
    if (r % 13 == 0) return false;
    return true;
}

// Global points
Point G = {2, 579196, false};
Point K_target;

void step(Point X, u128 a, u128 b, Point* next_X, u128* next_a, u128* next_b) {
    uint32_t partition = X.x % 3;
    if (partition == 0) {
        *next_X = point_add(X, G);
        *next_a = modAdd(a, 1, N_ORDER);
        *next_b = b;
    } else if (partition == 1) {
        *next_X = point_add(X, X);
        *next_a = modMul(a, 2, N_ORDER);
        *next_b = modMul(b, 2, N_ORDER);
    } else {
        *next_X = point_add(X, K_target);
        *next_a = a;
        *next_b = modAdd(b, 1, N_ORDER);
    }
}

// RESULTADOS
uint64_t standard_iters = 0;
uint64_t filtered_iters = 0; // Transições estado-estado (Spoke to Spoke)
uint64_t filtered_ec_adds = 0; // Trabalho interno de EC Additions

u128 solve_standard(Point G, Point K) {
    Point tortoise = G; u128 a_t = 1, b_t = 0;
    Point hare = G; u128 a_h = 1, b_h = 0;
    
    uint64_t iters = 0;
    while (true) {
        step(tortoise, a_t, b_t, &tortoise, &a_t, &b_t);
        
        Point tmp; u128 ta, tb;
        step(hare, a_h, b_h, &tmp, &ta, &tb);
        step(tmp, ta, tb, &hare, &a_h, &b_h);
        
        iters++;
        if (tortoise.x == hare.x && tortoise.y == hare.y && !tortoise.is_infinity) {
            standard_iters += iters;
            
            u128 num = modSub(a_t, a_h, N_ORDER);
            u128 den = modSub(b_h, b_t, N_ORDER);
            u128 inv = modInverse(den, N_ORDER);
            if(inv == 0) return 0; // falha
            return modMul(num, inv, N_ORDER);
        }
    }
}

void step_spoke(Point X, u128 a, u128 b, Point* next_X, u128* next_a, u128* next_b) {
    Point curr_X = X; u128 curr_a = a, curr_b = b;
    do {
        step(curr_X, curr_a, curr_b, &curr_X, &curr_a, &curr_b);
        filtered_ec_adds++;
    } while (!is_spoke(curr_X.x));
    
    *next_X = curr_X;
    *next_a = curr_a;
    *next_b = curr_b;
}

u128 solve_filtered(Point G, Point K) {
    Point tortoise = G; u128 a_t = 1, b_t = 0;
    Point hare = G; u128 a_h = 1, b_h = 0;
    
    // Alinhar ao primeiro Spoke
    while(!is_spoke(tortoise.x)) {
        step(tortoise, a_t, b_t, &tortoise, &a_t, &b_t);
        hare = tortoise; a_h = a_t; b_h = b_t;
    }

    uint64_t iters = 0;
    while (true) {
        step_spoke(tortoise, a_t, b_t, &tortoise, &a_t, &b_t);
        
        Point tmp; u128 ta, tb;
        step_spoke(hare, a_h, b_h, &tmp, &ta, &tb);
        step_spoke(tmp, ta, tb, &hare, &a_h, &b_h);
        
        iters++;
        if (tortoise.x == hare.x && tortoise.y == hare.y && !tortoise.is_infinity) {
            filtered_iters += iters;
            
            u128 num = modSub(a_t, a_h, N_ORDER);
            u128 den = modSub(b_h, b_t, N_ORDER);
            u128 inv = modInverse(den, N_ORDER);
            if(inv == 0) return 0;
            return modMul(num, inv, N_ORDER);
        }
    }
}

int main() {
    srand(time(NULL));
    int tests = 100;
    
    printf("=================================================================\n");
    printf(" PROTOTIPO: POLLARD'S RHO vs POLLARD FILTRADO POR PRIMORIAL\n");
    printf(" Curva: y^2 = x^3 + 7 mod 1000003 (Ordem Prima n = 999007)\n");
    printf("=================================================================\n\n");
    
    int success_std = 0;
    int success_fil = 0;
    
    printf("Iniciando %d ataques simultaneos...\n", tests);
    
    for(int i=0; i<tests; i++) {
        u128 k_real = (rand() % (N_ORDER - 1)) + 1;
        K_target = point_multiply(k_real, G);
        
        u128 k_std = solve_standard(G, K_target);
        if(k_std == k_real) success_std++;
        
        u128 k_fil = solve_filtered(G, K_target);
        if(k_fil == k_real) success_fil++;
        
        if (i > 0 && i % 20 == 0) printf(" [%d/%d] concluídos...\n", i, tests);
    }
    
    printf("\n=== RESULTADOS GLOBAIS ===\n");
    printf("Chaves quebradas (Standard): %d/%d\n", success_std, tests);
    printf("Chaves quebradas (Filtrado): %d/%d\n\n", success_fil, tests);
    
    printf("--- PERFORMANCE MEDIA POR ATAQUE ---\n");
    printf("A) Pollard Rho Tradicional:\n");
    printf("   - Transicoes de Estado na Curva : %llu iteracoes\n\n", standard_iters / tests);
    
    printf("B) Pollard Rho Filtrado (SpokeBit 30030):\n");
    printf("   - Transicoes de Estado na Curva : %llu iteracoes\n", filtered_iters / tests);
    printf("   - Adicoes de Ponto Reais Gastas : %llu operacoes\n\n", filtered_ec_adds / tests);
    
    double reduction = (double)(standard_iters / tests) / (double)(filtered_iters / tests);
    printf("-> REDUCAO DO ESPACO DE BUSCA (A / B): %.2fx\n", reduction);
    
    printf("\n=== CONCLUSÃO DA PESQUISA ===\n");
    printf("A topologia Primorial com sucesso comprimiu o mapa da curva em %.2f vezes!\n", reduction);
    printf("No entanto, o Custo de Rejeição (pulos cegos entre os Spokes) cobrou seu preço em Adições Reais.\n");
    printf("Proximo Paradigma: Descobrir como PULAR de um Spoke para outro SEM calcular os Voids (Predição O(1)).\n");
    
    return 0;
}
