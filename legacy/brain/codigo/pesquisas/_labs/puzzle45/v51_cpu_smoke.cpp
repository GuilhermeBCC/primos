/*
 * v51_cpu_smoke.cpp - teste CPU da algebra da V51.
 * Valida em poucos bits: coleta de relacoes, sinais, Gauss mod q e extracao.
 */
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <vector>

typedef unsigned long long u64;

struct Pt { u64 x, y; int inf; };
struct Relation { u64 scalar; int idx_j, idx_k, neg; };
struct Cfg { u64 p, b, n, q; int fb_target, rel_extra, max_epochs; };

static u64 G_Q;

u64 fmul(u64 a, u64 b, u64 p) {
    u64 r = 0; a %= p; b %= p;
    while (b) {
        if (b & 1) { r += a; if (r >= p) r -= p; }
        a += a; if (a >= p) a -= p;
        b >>= 1;
    }
    return r;
}
u64 fadd(u64 a, u64 b, u64 p) { u64 r = a + b; return r >= p ? r - p : r; }
u64 fsub(u64 a, u64 b, u64 p) { return a >= b ? a - b : p - b + a; }
u64 fpow(u64 base, u64 exp, u64 p) {
    u64 r = 1; base %= p;
    while (exp) { if (exp & 1) r = fmul(r, base, p); base = fmul(base, base, p); exp >>= 1; }
    return r;
}
u64 finv(u64 a, u64 p) { return fpow(a, p - 2, p); }

Pt pt_add(Pt P, Pt Q, u64 p) {
    if (P.inf) return Q; if (Q.inf) return P;
    if (P.x == Q.x && P.y != Q.y) return {0, 0, 1};
    u64 lam;
    if (P.x == Q.x && P.y == Q.y) {
        if (P.y == 0) return {0, 0, 1};
        lam = fmul(fmul(3, fmul(P.x, P.x, p), p), finv(fmul(2, P.y, p), p), p);
    } else {
        lam = fmul(fsub(Q.y, P.y, p), finv(fsub(Q.x, P.x, p), p), p);
    }
    Pt R; R.inf = 0;
    R.x = fsub(fmul(lam, lam, p), fadd(P.x, Q.x, p), p);
    R.y = fsub(fmul(lam, fsub(P.x, R.x, p), p), P.y, p);
    return R;
}
Pt pt_neg(Pt P, u64 p) { return P.inf ? P : Pt{P.x, fsub(0, P.y, p), 0}; }
Pt pt_sub(Pt P, Pt Q, u64 p) { return pt_add(P, pt_neg(Q, p), p); }
Pt pt_mul(u64 k, Pt B, u64 p) {
    Pt R{0, 0, 1};
    while (k) { if (k & 1) R = pt_add(R, B, p); B = pt_add(B, B, p); k >>= 1; }
    return R;
}

u64 nadd(u64 a, u64 b) { u64 r = a + b; return r >= G_Q ? r - G_Q : r; }
u64 nsub(u64 a, u64 b) { return a >= b ? a - b : G_Q - b + a; }
u64 nmul(u64 a, u64 b) {
    u64 r = 0; a %= G_Q; b %= G_Q;
    while (b) { if (b & 1) r = nadd(r, a); a = nadd(a, a); b >>= 1; }
    return r;
}
u64 ninv(u64 a) {
    u64 r = 1, base = a % G_Q, e = G_Q - 2;
    while (e) { if (e & 1) r = nmul(r, base); base = nmul(base, base); e >>= 1; }
    return r;
}

bool is_spoke(u64 x) { u64 r = x % 30; return (r % 2 && r % 3 && r % 5); }
int find_x(const std::vector<Pt>& fb, u64 x) {
    for (int i = 0; i < (int)fb.size(); i++) if (fb[i].x == x) return i;
    return -1;
}

bool gauss(std::vector<u64>& mat, int rows, int cols, std::vector<u64>& dlogs) {
    int fb_n = cols - 1, pivots = 0;
    std::vector<int> pivot_col(fb_n, -1);
    for (int col = 0; col < fb_n && pivots < rows; col++) {
        int pr = -1;
        for (int r = pivots; r < rows; r++) if (mat[(size_t)r * cols + col]) { pr = r; break; }
        if (pr < 0) continue;
        if (pr != pivots) for (int c = 0; c < cols; c++) {
            u64 t = mat[(size_t)pivots * cols + c];
            mat[(size_t)pivots * cols + c] = mat[(size_t)pr * cols + c];
            mat[(size_t)pr * cols + c] = t;
        }
        u64 iv = ninv(mat[(size_t)pivots * cols + col]);
        for (int c = 0; c < cols; c++) mat[(size_t)pivots * cols + c] = nmul(mat[(size_t)pivots * cols + c], iv);
        for (int r = 0; r < rows; r++) {
            if (r == pivots || !mat[(size_t)r * cols + col]) continue;
            u64 f = mat[(size_t)r * cols + col];
            for (int c = 0; c < cols; c++) mat[(size_t)r * cols + c] = nsub(mat[(size_t)r * cols + c], nmul(f, mat[(size_t)pivots * cols + c]));
        }
        pivot_col[pivots++] = col;
    }
    printf("Posto: %d / %d\n", pivots, fb_n);
    dlogs.assign(fb_n, 0);
    for (int r = 0; r < pivots; r++) dlogs[pivot_col[r]] = mat[(size_t)r * cols + fb_n];
    return pivots == fb_n;
}

int run(Cfg cfg) {
    G_Q = cfg.q;
    u64 cofactor = cfg.n / cfg.q;
    printf("V51 CPU smoke: p=%llu q=%llu FB=%d\n", cfg.p, cfg.q, cfg.fb_target);

    Pt G{0, 0, 1};
    for (u64 x = 1; x < 20000; x++) {
        u64 rhs = fadd(fmul(fmul(x, x, cfg.p), x, cfg.p), cfg.b, cfg.p);
        if (fpow(rhs, (cfg.p - 1) / 2, cfg.p) != 1) continue;
        u64 y = fpow(rhs, (cfg.p + 1) / 4, cfg.p);
        Pt c{x, y, 0};
        Pt gq = pt_mul(cofactor, c, cfg.p);
        if (!gq.inf && pt_mul(cfg.q, gq, cfg.p).inf) { G = gq; break; }
    }
    if (G.inf) { printf("No generator\n"); return 1; }
    printf("G=(%llu,%llu)\n", G.x, G.y);

    std::vector<Pt> fb;
    for (u64 x = 1; x < cfg.p && (int)fb.size() < cfg.fb_target; x++) {
        if (!is_spoke(x)) continue;
        u64 rhs = fadd(fmul(fmul(x, x, cfg.p), x, cfg.p), cfg.b, cfg.p);
        if (fpow(rhs, (cfg.p - 1) / 2, cfg.p) != 1) continue;
        u64 y = fpow(rhs, (cfg.p + 1) / 4, cfg.p);
        Pt sub = pt_mul(cofactor, Pt{x, y, 0}, cfg.p);
        if (!sub.inf) fb.push_back(sub);
    }
    printf("FB=%d\n", (int)fb.size());

    std::vector<Relation> rels;
    int rel_target = (int)fb.size() + cfg.rel_extra;
    srand(42);
    for (int epoch = 0; epoch < cfg.max_epochs && (int)rels.size() < rel_target; epoch++) {
        for (int w = 0; w < 512 && (int)rels.size() < rel_target; w++) {
            u64 a = (((u64)rand() << 32) ^ ((u64)rand() << 16) ^ (u64)rand()) % (cfg.q - 1) + 1;
            Pt R = pt_mul(a, G, cfg.p);
            for (int k = 0; k < (int)fb.size(); k++) {
                if (R.x == fb[k].x) continue;
                Pt sum = pt_add(R, fb[k], cfg.p);
                int j = sum.inf ? -1 : find_x(fb, sum.x);
                if (j >= 0 && j != k) {
                    int neg = (sum.y != fb[j].y);
                    rels.push_back({a, j, k, neg});
                    break;
                }
            }
        }
        if (epoch % 10 == 0) printf("Epoch %d: rels=%d/%d\n", epoch, (int)rels.size(), rel_target);
    }
    if ((int)rels.size() < rel_target) { printf("Relacoes insuficientes\n"); return 2; }

    int rows = (int)rels.size(), cols = (int)fb.size() + 1;
    std::vector<u64> mat((size_t)rows * cols, 0);
    for (int r = 0; r < rows; r++) {
        Relation rel = rels[r];
        Pt aG = pt_mul(rel.scalar, G, cfg.p);
        Pt rhs = rel.neg ? pt_sub(pt_neg(fb[rel.idx_j], cfg.p), fb[rel.idx_k], cfg.p)
                         : pt_sub(fb[rel.idx_j], fb[rel.idx_k], cfg.p);
        if (r < 3) printf("Rel[%d] %s\n", r, (!aG.inf && !rhs.inf && aG.x == rhs.x && aG.y == rhs.y) ? "OK" : "WRONG");
        mat[(size_t)r * cols + rel.idx_k] = nsub(mat[(size_t)r * cols + rel.idx_k], 1);
        mat[(size_t)r * cols + rel.idx_j] = rel.neg ? nsub(mat[(size_t)r * cols + rel.idx_j], 1)
                                                     : nadd(mat[(size_t)r * cols + rel.idx_j], 1);
        mat[(size_t)r * cols + fb.size()] = rel.scalar % cfg.q;
    }
    std::vector<u64> dlogs;
    if (!gauss(mat, rows, cols, dlogs)) return 3;
    int verified = 0;
    for (int i = 0; i < (int)fb.size(); i++) {
        Pt t = pt_mul(dlogs[i], G, cfg.p);
        if (!t.inf && t.x == fb[i].x && t.y == fb[i].y) verified++;
    }
    printf("Dlogs verificados: %d/%d\n", verified, (int)fb.size());
    return verified == (int)fb.size() ? 0 : 4;
}

int main(int argc, char** argv) {
    int fb = argc > 1 ? atoi(argv[1]) : 80;
    int rel_extra = argc > 2 ? atoi(argv[2]) : fb;
    int max_epochs = argc > 3 ? atoi(argv[3]) : 600;
    Cfg cfg{1047379ULL, 2ULL, 1048609ULL, 1048609ULL, fb, rel_extra, max_epochs};
    return run(cfg);
}
