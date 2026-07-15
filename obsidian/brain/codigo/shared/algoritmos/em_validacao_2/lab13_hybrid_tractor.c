#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>
#include <omp.h>

#ifdef _WIN32
#include <windows.h>
static double get_time_s(void) {
    LARGE_INTEGER f,c; QueryPerformanceFrequency(&f); QueryPerformanceCounter(&c);
    return (double)c.QuadPart/f.QuadPart;
}
#else
static double get_time_s(void) {
    struct timespec ts; clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec / 1000000000.0;
}
#endif

typedef unsigned __int128 u128;
typedef unsigned long long u64;
typedef long long i64;

#define P_FIELD 100003ULL
#define B_CURVE 2ULL

u64 modMul64(u64 a, u64 b) { return (a * b) % P_FIELD; }
u64 modAdd64(u64 a, u64 b) { return (a + b) % P_FIELD; }
u64 modSub64(u64 a, u64 b) { return (a >= b) ? (a - b) : (P_FIELD - b + a); }
u64 modPow64(u64 base, u64 exp) {
    u64 res = 1; base %= P_FIELD;
    while (exp > 0) { if (exp & 1) res = modMul64(res, base); base = modMul64(base, base); exp >>= 1; }
    return res;
}
u64 modInv64(u64 a) { return modPow64(a, P_FIELD - 2); }

typedef struct { u64 x; u64 y; bool is_inf; } Point;

Point point_add(Point P, Point Q) {
    if (P.is_inf) return Q; if (Q.is_inf) return P;
    if (P.x == Q.x && P.y != Q.y) return (Point){0,0,true};
    u64 lam;
    if (P.x == Q.x && P.y == Q.y) {
        if (P.y == 0) return (Point){0,0,true};
        lam = modMul64(modMul64(3, modMul64(P.x, P.x)), modInv64(modMul64(2, P.y)));
    } else {
        lam = modMul64(modSub64(Q.y, P.y), modInv64(modSub64(Q.x, P.x)));
    }
    Point R; R.is_inf = false;
    R.x = modSub64(modMul64(lam, lam), modAdd64(P.x, Q.x));
    R.y = modSub64(modMul64(lam, modSub64(P.x, R.x)), P.y);
    return R;
}

Point point_neg(Point P) { if (P.is_inf) return P; return (Point){P.x, modSub64(0, P.y), false}; }
Point point_sub(Point P, Point Q) { return point_add(P, point_neg(Q)); }

Point point_mul(u64 k, Point base) {
    Point R = {0,0,true};
    while (k > 0) { if (k & 1) R = point_add(R, base); base = point_add(base, base); k >>= 1; }
    return R;
}

// ===== Calcular Ordem do Grupo via contagem =====
u64 compute_order(void) {
    u64 count = 1; // ponto no infinito
    for (u64 x = 0; x < P_FIELD; x++) {
        u64 rhs = modAdd64(modMul64(modMul64(x, x), x), B_CURVE);
        u64 ls = modPow64(rhs, (P_FIELD - 1) / 2);
        if (ls == 0) count += 1;
        else if (ls == 1) count += 2;
    }
    return count;
}

// Encontrar gerador de ordem completa
Point find_generator(u64 n) {
    // Fatorar n
    u64 factors[64]; int nf = 0;
    u64 tmp = n;
    for (u64 d = 2; d * d <= tmp; d++) {
        if (tmp % d == 0) { factors[nf++] = d; while (tmp % d == 0) tmp /= d; }
    }
    if (tmp > 1) factors[nf++] = tmp;

    for (u64 x = 1; x < P_FIELD; x++) {
        u64 rhs = modAdd64(modMul64(modMul64(x, x), x), B_CURVE);
        if (modPow64(rhs, (P_FIELD - 1) / 2) != 1) continue;
        u64 y = modPow64(rhs, (P_FIELD + 1) / 4);
        if (modMul64(y, y) != rhs) continue;
        Point G = {x, y, false};
        bool good = true;
        for (int i = 0; i < nf; i++) {
            Point T = point_mul(n / factors[i], G);
            if (T.is_inf) { good = false; break; }
        }
        if (good) return G;
    }
    return (Point){0,0,true};
}

// ===== FACTOR BASE (Spoke-filtrada) =====
#define FB_MAX 500
Point fb[FB_MAX];
int fb_size = 0;

// Hash table grande para lookup de x-coordenada -> indice na base
#define HT_SIZE 10007
int ht_idx[HT_SIZE];
u64 ht_key[HT_SIZE];
void ht_init(void) { memset(ht_idx, -1, sizeof(ht_idx)); }
void ht_insert(u64 x, int i) {
    int h = x % HT_SIZE;
    while (ht_idx[h] != -1) h = (h + 1) % HT_SIZE;
    ht_key[h] = x; ht_idx[h] = i;
}
int ht_lookup(u64 x) {
    int h = x % HT_SIZE;
    while (ht_idx[h] != -1) { if (ht_key[h] == x) return ht_idx[h]; h = (h + 1) % HT_SIZE; }
    return -1;
}

// ===== RELACOES (sistema linear) =====
#define REL_MAX 600
u64 rel[REL_MAX][FB_MAX + 1]; // coeficientes + escalar (tudo mod N)
int rel_count = 0;

// ===== GAUSS mod N =====
u64 N_ORDER;

u64 modn_add(u64 a, u64 b) { return (a + b) % N_ORDER; }
u64 modn_sub(u64 a, u64 b) { return (a >= b) ? (a - b) : (N_ORDER - b + a); }
u64 modn_mul(u64 a, u64 b) { return (u64)((u128)a * b % N_ORDER); }
u64 modn_pow(u64 base, u64 exp) {
    u64 res = 1; base %= N_ORDER;
    while (exp > 0) { if (exp & 1) res = modn_mul(res, base); base = modn_mul(base, base); exp >>= 1; }
    return res;
}
u64 modn_inv(u64 a) { return modn_pow(a, N_ORDER - 2); } // Funciona pois N_ORDER eh primo

u64 fb_dlogs[FB_MAX];
bool gauss_solve(void) {
    int pivots = 0;
    for (int col = 0; col < fb_size && pivots < rel_count; col++) {
        int pr = -1;
        for (int r = pivots; r < rel_count; r++) { if (rel[r][col] != 0) { pr = r; break; } }
        if (pr == -1) continue;
        if (pr != pivots) for (int c = 0; c <= fb_size; c++) { u64 t = rel[pivots][c]; rel[pivots][c] = rel[pr][c]; rel[pr][c] = t; }
        u64 inv = modn_inv(rel[pivots][col]);
        for (int c = 0; c <= fb_size; c++) rel[pivots][c] = modn_mul(rel[pivots][c], inv);
        for (int r = 0; r < rel_count; r++) {
            if (r == pivots || rel[r][col] == 0) continue;
            u64 f = rel[r][col];
            for (int c = 0; c <= fb_size; c++)
                rel[r][c] = modn_sub(rel[r][c], modn_mul(f, rel[pivots][c]));
        }
        pivots++;
    }
    printf("         Posto da Matriz: %d / %d\n", pivots, fb_size);
    for (int i = 0; i < fb_size; i++) fb_dlogs[i] = rel[i][fb_size];
    return pivots >= fb_size - 1;
}

// ===== SPOKE FILTER =====
bool is_spoke(u64 x) { u64 r = x % 30; return (r%2 && r%3 && r%5); }

// ===== MAIN =====
int main() {
    printf("=================================================================\n");
    printf(" LAB 13: HIBRIDO TRATOR-SEMAEV (Index Calculus OMP Fusionado)\n");
    printf(" Curva: y^2 = x^3 + %llu mod %llu\n", B_CURVE, P_FIELD);
    printf("=================================================================\n\n");

    // Fase 0: Setup
    printf("[FASE 0] Computando Ordem do Grupo...\n");
    double t0 = get_time_s();
    N_ORDER = compute_order();
    printf("         N = %llu\n", N_ORDER);
    Point G = find_generator(N_ORDER);
    printf("         G = (%llu, %llu)\n", G.x, G.y);
    double t0e = get_time_s();
    printf("         Setup concluido em %.3f s\n\n", t0e - t0);

    // Fase 1: Base Spoke
    printf("[FASE 1] Construindo Base de Fatores Spoke...\n");
    double t1 = get_time_s();
    ht_init();
    int target_fb = 140;
    for (u64 x = 1; x < P_FIELD && fb_size < target_fb; x++) {
        if (!is_spoke(x)) continue;
        u64 rhs = modAdd64(modMul64(modMul64(x, x), x), B_CURVE);
        if (modPow64(rhs, (P_FIELD - 1) / 2) != 1) continue;
        u64 y = modPow64(rhs, (P_FIELD + 1) / 4);
        if (modMul64(y, y) != rhs) continue;
        fb[fb_size] = (Point){x, y, false};
        ht_insert(x, fb_size);
        fb_size++;
    }
    double t1e = get_time_s();
    printf("         %d pontos Spoke em %.4f s\n\n", fb_size, t1e - t1);

    // Fase 2+3: Trator OMP + Crivo Semaev
    printf("[FASE 2+3] Trator OMP + Crivo Semaev Fusionados\n");
    printf("           Gerando relacoes R = Fi + Fj...\n\n");
    double t2 = get_time_s();

    u64 total_pts = 0;
    srand(42);

    #define BATCH 512
    Point batch_pts[BATCH];
    u64   batch_scalars[BATCH];

    // Inicializar batch
    for (int i = 0; i < BATCH; i++) {
        batch_scalars[i] = (rand() % (N_ORDER - 1)) + 1;
        batch_pts[i] = point_mul(batch_scalars[i], G);
    }

    int rel_target = target_fb * 3; // 3x para garantir posto completo
    while (rel_count < rel_target) {
        // Avancar todos os canais
        #pragma omp parallel for schedule(dynamic, 32)
        for (int i = 0; i < BATCH; i++) {
            batch_pts[i] = point_add(batch_pts[i], G);
            batch_scalars[i] = (batch_scalars[i] + 1) % N_ORDER;
        }
        total_pts += BATCH;

        // Crivo: para cada ponto, testar decomposicao
        for (int i = 0; i < BATCH && rel_count < rel_target; i++) {
            if (batch_pts[i].is_inf) continue;
            Point R = batch_pts[i];
            u64 a = batch_scalars[i];

            for (int j = 0; j < fb_size; j++) {
                Point diff = point_sub(R, fb[j]);
                if (diff.is_inf) continue;
                int k = ht_lookup(diff.x);
                if (k >= 0) {
                    // Verificar sinal do y
                    bool neg_y = (diff.y != fb[k].y);
                    // Relacao: a*G = F[j] + (+/-)F[k]
                    u64 row[FB_MAX + 1];
                    memset(row, 0, sizeof(row));
                    row[j] = modn_add(row[j], 1);
                    row[k] = neg_y ? modn_sub(row[k], 1) : modn_add(row[k], 1);
                    row[fb_size] = a % N_ORDER;

                    if (rel_count < REL_MAX) {
                        memcpy(rel[rel_count], row, sizeof(row));
                        rel_count++;
                        if (rel_count % 25 == 0 || rel_count <= 3)
                            printf("   [Rel %3d] a=%5llu => F[%3d] %c F[%3d] | pts: %llu\n",
                                   rel_count, a, j, neg_y ? '-' : '+', k, total_pts);
                    }
                    break;
                }
            }
        }
    }
    double t3 = get_time_s();
    printf("\n   Relacoes: %d | Pontos OMP: %llu | Tempo: %.3f s\n", rel_count, total_pts, t3 - t2);
    printf("   Throughput: %.2f M checks/s\n", (total_pts * (u64)fb_size) / (t3 - t2) / 1e6);

    // Fase 4: Gauss-Jordan
    printf("\n[FASE 4] Eliminacao de Gauss-Jordan (%d x %d)...\n", rel_count, fb_size);
    double t4 = get_time_s();
    bool ok = gauss_solve();
    double t4e = get_time_s();
    printf("         Resolvido em %.4f s\n", t4e - t4);

    if (!ok) { printf("[-] Posto insuficiente.\n"); return 1; }

    // Verificar dlogs
    int verified = 0;
    for (int i = 0; i < fb_size; i++) {
        Point test = point_mul((u64)fb_dlogs[i], G);
        if (test.x == fb[i].x) verified++;
    }
    printf("         Dlogs verificados: %d / %d\n\n", verified, fb_size);

    // Fase 5: Ataque
    printf("[FASE 5] Atacando Chave Privada desconhecida...\n");
    u64 k_real = 73829;
    Point K = point_mul(k_real, G);
    printf("         K = (%llu, %llu)\n", K.x, K.y);

    double t5 = get_time_s();
    u64 k_cracked = 0;
    bool cracked = false;

    for (u64 off = 0; off < 200000 && !cracked; off++) {
        Point R = (off == 0) ? K : point_add(K, point_neg(point_mul(off, G)));
        for (int j = 0; j < fb_size && !cracked; j++) {
            Point diff = point_sub(R, fb[j]);
            if (diff.is_inf) continue;
            int ki = ht_lookup(diff.x);
            if (ki >= 0) {
                bool neg_y = (diff.y != fb[ki].y);
                u64 log_sum = neg_y
                    ? modn_sub(fb_dlogs[j], fb_dlogs[ki])
                    : modn_add(fb_dlogs[j], fb_dlogs[ki]);
                u64 candidate = modn_add(log_sum, off);
                Point test = point_mul(candidate, G);
                if (test.x == K.x && test.y == K.y) {
                    k_cracked = candidate; cracked = true;
                }
            }
        }
    }
    double t5e = get_time_s();

    printf("\n=================================================================\n");
    printf(" -> Chave Privada Real       : %llu\n", k_real);
    printf(" -> Chave Privada Recuperada : %llu\n", k_cracked);
    printf(" -> Tempo Total Pipeline     : %.3f s\n", t5e - t0);
    printf("    Fase 0 (Setup)           : %.3f s\n", t0e - t0);
    printf("    Fase 1 (Spoke Base)      : %.4f s\n", t1e - t1);
    printf("    Fase 2+3 (Trator+Semaev) : %.3f s\n", t3 - t2);
    printf("    Fase 4 (Gauss-Jordan)    : %.4f s\n", t4e - t4);
    printf("    Fase 5 (Key Extraction)  : %.4f s\n", t5e - t5);

    if (cracked) {
        printf("\n[+] HIBRIDO TRATOR-SEMAEV EXTRAIU A CHAVE COM SUCESSO!\n");
        printf("    O Motor OMP alimentou o Crivo Algebrico e o Triturador Gaussiano\n");
        printf("    converteu o ECDLP inteiro em aritmetica linear trivial.\n");
    } else {
        printf("\n[-] Chave nao extraida nesta configuracao.\n");
    }

    return 0;
}
