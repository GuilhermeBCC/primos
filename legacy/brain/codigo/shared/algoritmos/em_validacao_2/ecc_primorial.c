#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <time.h>

typedef unsigned __int128 u128;

// Primo grande para simular o campo finito da curva (10^18 + 3, congruente a 3 mod 4)
#define P_FIELD 1000000000000000003ULL

// Modulos da sua pesquisa Primorial
#define P_SHARP 30030ULL
#define M_CRT 215441ULL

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
    // Pelo Pequeno Teorema de Fermat (m é primo)
    return modPow(a, m - 2, m);
}

// Soma de pontos na curva y^2 = x^3 + a*x + b
Point point_add(Point P, Point Q, u128 a_curve) {
    if (P.is_infinity) return Q;
    if (Q.is_infinity) return P;

    if (P.x == Q.x && P.y != Q.y) {
        Point inf = {0, 0, true};
        return inf;
    }

    u128 lambda;
    if (P.x == Q.x && P.y == Q.y) {
        if (P.y == 0) {
            Point inf = {0, 0, true};
            return inf;
        }
        // lambda = (3 * x^2 + a) / (2 * y)
        u128 num = modAdd(modMul(3, modMul(P.x, P.x, P_FIELD), P_FIELD), a_curve, P_FIELD);
        u128 den = modInverse(modMul(2, P.y, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    } else {
        // lambda = (y2 - y1) / (x2 - x1)
        u128 num = modSub(Q.y, P.y, P_FIELD);
        u128 den = modInverse(modSub(Q.x, P.x, P_FIELD), P_FIELD);
        lambda = modMul(num, den, P_FIELD);
    }

    Point R;
    R.is_infinity = false;
    // x3 = lambda^2 - x1 - x2
    R.x = modSub(modMul(lambda, lambda, P_FIELD), modAdd(P.x, Q.x, P_FIELD), P_FIELD);
    // y3 = lambda * (x1 - x3) - y1
    R.y = modSub(modMul(lambda, modSub(P.x, R.x, P_FIELD), P_FIELD), P.y, P_FIELD);
    
    return R;
}

// Multiplicação Escalar K = k * G (Double-and-Add)
Point point_multiply(u128 k, Point G, u128 a_curve) {
    Point R = {0, 0, true}; // Infinito
    Point base = G;
    
    while (k > 0) {
        if (k & 1) R = point_add(R, base, a_curve);
        base = point_add(base, base, a_curve);
        k >>= 1;
    }
    return R;
}

// Encontrar um ponto inicial válido na curva y^2 = x^3 + 7
Point find_base_point() {
    u128 x = 1;
    while (true) {
        u128 rhs = modAdd(modMul(x, modMul(x, x, P_FIELD), P_FIELD), 7, P_FIELD);
        // Verifica se rhs é resíduo quadrático (Critério de Euler)
        if (modPow(rhs, (P_FIELD - 1) / 2, P_FIELD) == 1) {
            u128 y = modPow(rhs, (P_FIELD + 1) / 4, P_FIELD); // Raiz quadrada mod P
            Point G = {x, y, false};
            return G;
        }
        x++;
    }
}

int main() {
    printf("===============================================================\n");
    printf(" MOTOR DOS PRIMOS vs ECDLP (Mapeamento de Ondas Curva Eliptica)\n");
    printf("===============================================================\n\n");
    
    Point G = find_base_point();
    printf("[+] Ponto Gerador (G) encontrado na curva y^2 = x^3 + 7 (mod 10^18+3)\n");
    printf("    Gx = %llu\n", (uint64_t)G.x);
    printf("    Gy = %llu\n\n", (uint64_t)G.y);

    int amostras = 500000;
    printf("[+] Gerando %d Chaves Publicas (K = k * G)...\n", amostras);
    
    // Contadores para o Primorial P# (30030)
    int buckets[30030] = {0};
    
    // Multiplicação ponto a ponto (simulando chaves aleatórias ou sequenciais)
    // Em vez de aleatório, vamos ver a *frequência* das coordenadas X mod 30030
    Point current_K = G; // k = 1
    
    clock_t start = clock();
    for(int k = 1; k <= amostras; k++) {
        // Aproveitamos a soma sequencial em vez de multiplicar do zero
        current_K = point_add(current_K, G, 0); 
        
        uint32_t residuo = (uint32_t)(current_K.x % P_SHARP);
        buckets[residuo]++;
    }
    clock_t end = clock();
    
    double time_ms = (double)(end - start) * 1000.0 / CLOCKS_PER_SEC;
    printf("[+] Analise concluida em %.2f ms!\n\n", time_ms);
    
    // Analisando a topologia: Os Xs caem mais em compostos ou primos?
    int count_spokes = 0;
    int count_voids = 0;
    
    // SPOKES DA RODA 30030 (Aproximadamente 5760 posicoes coprimas)
    // Para simplificar no C, verificamos coprimalidade com 2,3,5,7,11,13
    int primes[] = {2,3,5,7,11,13};
    for(int r = 0; r < P_SHARP; r++) {
        bool is_spoke = true;
        for(int p=0; p<6; p++) {
            if(r % primes[p] == 0) { is_spoke = false; break; }
        }
        
        if(is_spoke) {
            count_spokes += buckets[r];
        } else {
            count_voids += buckets[r];
        }
    }
    
    double freq_spokes = (double)count_spokes / amostras * 100.0;
    double freq_voids = (double)count_voids / amostras * 100.0;
    
    // Na matematica uniforme pura (aleatoria), os spokes representam 19.18% da roda (5760/30030)
    // Os voids representam 80.82%.
    
    printf("=== ASSINATURA TOPOLOGICA DA CURVA ===\n");
    printf("Total de pontos K analisados: %d\n", amostras);
    printf("Ocorrencia em SPOKES (Primos/Coprimos): %d (%.2f%%) [Esperado Uniforme: ~19.18%%]\n", count_spokes, freq_spokes);
    printf("Ocorrencia em VOIDS  (Multiplos base) : %d (%.2f%%) [Esperado Uniforme: ~80.82%%]\n", count_voids, freq_voids);
    
    if(freq_spokes > 19.5 || freq_spokes < 18.8) {
        printf("\n[!!!] ANOMALIA HARMÔNICA DETECTADA! A curva tem um viez topologico!\n");
    } else {
        printf("\n[-] Distribuicao aparenta ser puramente uniforme (Resistencia maxima contra crivos).\n");
        printf("[-] Estrategia: Precisamos tentar o Pohlig-Hellman com Fatiamento CRT ou estudar a variancia das ondas (K.x modulo M_CRT).\n");
    }

    return 0;
}
