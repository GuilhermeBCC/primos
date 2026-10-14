// m2_ec_psiE.cpp — M₂ Correto: ψ_E(X) = Σ a_p·log(p)
//
// CORREÇÃO FUNDAMENTAL: o programa anterior usava S2 = Σ a_p/√p,
// que NÃO é o análogo correto de ψ(x)-x para L-functions.
// O análogo correto é ψ_E(X) = Σ_{p≤X} a_p·log(p).
//
// Sob GRH para L(E,s): |ψ_E(X)| = O(X^{1/2+ε})
// Portanto θ = 0.5 é o expoente esperado.
//
// Usa Motor V9: Cornacchia O(log p) + scalar multiplication O(log² p)
// para primos split. Primos inertes (p≡2 mod 3): a_p = 0.
//
// g++ -O3 -march=native -std=c++17 -o m2psi m2_ec_psiE.cpp -lm

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64 = long long;

// OP-152: `compute_ap_fast` sinalizava falha devolvendo 0, e 0 tambem e o a_p correto dos
// primos inertes (p ≡ 2 mod 3) — as duas coisas eram indistinguiveis no output. Este contador
// separa: so incrementa nos tres `return 0` que sao FALHA de calculo (nenhuma representacao de
// Cornacchia/Eisenstein, nenhum ponto com x<200, nenhum c[i] anulando N·P), nunca no `return 0`
// legitimo do primo inerte (linha do guard inicial, que nao toca este contador).
static i64 g_ap_fail_count = 0;

i64 mulmod(i64 a, i64 b, i64 m) { return (__int128)a * b % m; }
i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulmod(r, b, m); b = mulmod(b, b, m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

// Cornacchia: find s,t with p = s² + st + t²
bool cornacchia(i64 p, int &s_out, int &t_out) {
    if (p == 3) { s_out = 1; t_out = 1; return true; }
    if (p == 7) { s_out = 1; t_out = 2; return true; }
    if (p % 3 != 1) return false;
    i64 g = 2; while (powmod(g, (p - 1) / 2, p) != p - 1) g++;
    i64 w = powmod(g, (p - 1) / 3, p);
    i64 r = (2 * w + 1) % p; if (r < 0) r += p;
    if (mulmod(r, r, p) != ((p - 3) % p + p) % p) r = p - r;
    i64 a = p, b = r;
    i64 lim = (i64)(sqrt((double)p) * 1.16) + 1;
    while (b > lim) { i64 t = a % b; a = b; b = t; }
    for (int sign = 0; sign < 2; sign++) {
        i64 bb = sign ? a : b;
        for (int k = 0; k < 4; k++) {
            i64 u = bb; if (k >= 2) u = 2 * p - bb; if (k % 2 == 1) u = p - bb;
            if (u < 0 || u > 2 * p) continue;
            i64 rem = 4 * p - u * u;
            if (rem < 0 || rem % 3 != 0) continue;
            i64 v2 = rem / 3;
            i64 v = (i64)round(sqrt((double)v2));
            if (v * v != v2) continue;
            if ((u - v) % 2 == 0 && (u - v) >= 0) {
                s_out = (int)((u - v) / 2); t_out = (int)v;
                if ((i64)s_out * s_out + (i64)s_out * t_out + (i64)t_out * t_out == p) return true;
            }
            if ((u + v) % 2 == 0 && (u + v) >= 0) {
                s_out = (int)((u + v) / 2); t_out = (int)v;
                if ((i64)s_out * s_out + (i64)s_out * t_out + (i64)t_out * t_out == p) return true;
            }
            if ((u - v) % 2 == 0) {
                int ss = (int)abs((u - v) / 2), tt = (int)v;
                if ((i64)ss * ss + (i64)ss * tt + (i64)tt * tt == p) {
                    s_out = min(ss, tt); t_out = max(ss, tt); return true;
                }
            }
        }
    }
    return false;
}

bool eisenstein_bf(i64 p, int &s, int &t) {
    for (int ss = 0; (i64)ss * ss <= p; ss++) {
        i64 disc = 4 * p - 3 * (i64)ss * ss; if (disc < 0) break;
        int sd = (int)round(sqrt((double)disc));
        if ((i64)sd * sd == disc && (-ss + sd) % 2 == 0) {
            t = (-ss + sd) / 2;
            if (t >= ss && (i64)ss * ss + (i64)ss * t + (i64)t * t == p) { s = ss; return true; }
        }
    }
    return false;
}

struct Pt { i64 x, y; bool inf; };
Pt INF_P = {0, 0, true};
Pt padd(Pt P, Pt Q, i64 p) {
    if (P.inf) return Q; if (Q.inf) return P; i64 n, d;
    if (P.x == Q.x) { if (P.y == Q.y) { if (!P.y) return INF_P; n = mulmod(3, mulmod(P.x, P.x, p), p); d = mulmod(2, P.y, p); }
    else return INF_P; } else { n = ((Q.y - P.y) % p + p) % p; d = ((Q.x - P.x) % p + p) % p; }
    i64 l = mulmod(n, modinv(d, p), p);
    i64 rx = ((mulmod(l, l, p) - P.x - Q.x) % p + p) % p;
    return {rx, ((mulmod(l, (P.x - rx + p) % p, p) - P.y) % p + p) % p, false};
}
Pt smul(i64 k, Pt P, i64 p) {
    if (!k || P.inf) return INF_P; if (k < 0) { P.y = (p - P.y) % p; k = -k; }
    Pt r = INF_P, t = P; while (k > 0) { if (k & 1) r = padd(r, t, p); t = padd(t, t, p); k >>= 1; }
    return r;
}

const i64 D = 7;
int compute_ap_fast(i64 p) {
    if (p < 5 || p % 3 == 2 || (27 * D * D) % p == 0) return 0;
    int s, t;
    if (!cornacchia(p, s, t) && !eisenstein_bf(p, s, t)) { g_ap_fail_count++; return 0; }
    int c[6] = {2*s+t, -(2*s+t), s+2*t, -(s+2*t), t-s, -(t-s)};
    Pt P = INF_P;
    for (i64 x = 1; x < 200; x++) {
        i64 rhs = ((mulmod(mulmod(x, x, p), x, p) + D) % p + p) % p;
        if (!rhs) continue;
        if (powmod(rhs, (p - 1) / 2, p) == 1) {
            i64 y; if (p % 4 == 3) y = powmod(rhs, (p + 1) / 4, p);
            else {
                i64 q = p - 1; int ss2 = 0; while (!(q & 1)) { q >>= 1; ss2++; }
                i64 z = 2; while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
                i64 M = ss2, cc = powmod(z, q, p), tt = powmod(rhs, q, p), R = powmod(rhs, (q + 1) / 2, p);
                while (tt != 1) { i64 i = 1; i64 tmp = mulmod(tt, tt, p); while (tmp != 1) { tmp = mulmod(tmp, tmp, p); i++; }
                i64 b = cc; for (i64 j = 0; j < M - i - 1; j++) b = mulmod(b, b, p); M = i; cc = mulmod(b, b, p); tt = mulmod(tt, cc, p); R = mulmod(R, b, p); }
                y = R;
            }
            if (mulmod(y, y, p) == rhs) { P = {x, y, false}; break; }
        }
    }
    if (P.inf) { g_ap_fail_count++; return 0; }
    for (int i = 0; i < 6; i++) {
        if (i > 0 && (c[i] == c[0] || c[i] == -c[0])) continue;
        i64 N = p + 1 - c[i];
        if (smul(N, P, p).inf) return c[i];
    }
    g_ap_fail_count++;
    return 0;
}

int main(int argc, char** argv) {
    i64 MAX_P = 100000000LL; // 10⁸ default
    if (argc > 1) MAX_P = atoll(argv[1]);

    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════\n");
    printf("  M₂ CORRETO: ψ_E(X) = Σ a_p·log(p)  [y² = x³ + 7]\n");
    printf("  Limite: %.0e | Motor V9 Cornacchia+ScalarMul\n", (double)MAX_P);
    printf("════════════════════════════════════════════════════════════\n\n");

    // Sieve
    i64 sqr = (i64)sqrt((double)MAX_P) + 2;
    vector<bool> small_sieve(sqr + 1, true); small_sieve[0] = small_sieve[1] = false;
    for (i64 i = 2; i * i <= sqr; i++) if (small_sieve[i]) for (i64 j = i*i; j <= sqr; j += i) small_sieve[j] = false;
    vector<int> small_primes;
    for (i64 i = 2; i <= sqr; i++) if (small_sieve[i]) small_primes.push_back((int)i);

    // ═══ ACCUMULATORS ═══
    double psiE = 0;     // Σ a_p·log(p)  ← THE CORRECT SUM
    double S1 = 0;       // Σ a_p         ← raw sum for comparison
    double S_sqrt = 0;   // Σ a_p/√p      ← what m2_ec_fast.cpp used (WRONG)
    i64 total = 0, split = 0;

    // Snapshot targets (log-spaced)
    struct Snap { double X; i64 pi; double psiE, S1, S_sqrt; };
    vector<Snap> snaps;
    double next = 1000;

    auto report_snap = [&](i64 p) {
        if ((double)p >= next) {
            snaps.push_back({(double)p, total, psiE, S1, S_sqrt});
            if (next < 1e4) next *= 2;
            else if (next < 1e5) next += 1e4;
            else if (next < 1e6) next += 1e5;
            else if (next < 1e7) next += 1e6;
            else next += 1e7;
        }
    };

    // Process small primes
    for (int p : small_primes) {
        if (p < 5) continue;
        int ap = compute_ap_fast(p);
        double logp = log((double)p);
        psiE += ap * logp;
        S1 += ap;
        S_sqrt += ap / sqrt((double)p);
        total++;
        if (p % 3 == 1) split++;
        report_snap(p);
    }

    // Segmented sieve
    const i64 SEG = 1 << 20;
    vector<bool> seg(SEG);
    i64 seg_count = 0;

    for (i64 lo = sqr + 1; lo <= MAX_P; lo += SEG) {
        i64 hi = min(lo + SEG - 1, MAX_P);
        i64 len = hi - lo + 1;
        fill(seg.begin(), seg.begin() + len, true);
        for (int sp : small_primes) {
            i64 start = ((lo + sp - 1) / sp) * sp;
            if (start == (i64)sp) start += sp;
            for (i64 j = start; j <= hi; j += sp) seg[j - lo] = false;
        }
        for (i64 i = 0; i < len; i++) {
            if (!seg[i]) continue;
            i64 p = lo + i;
            int ap = compute_ap_fast(p);
            double logp = log((double)p);
            psiE += ap * logp;
            S1 += ap;
            S_sqrt += ap / sqrt((double)p);
            total++;
            if (p % 3 == 1) split++;
            report_snap(p);
        }
        seg_count++;
        if (seg_count % 20 == 0) {
            double el = chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count();
            double pct = 100.0 * hi / MAX_P;
            fprintf(stderr, "\r  %.1f%% | %lld primos | p=%lld | %.0f/s | ψ_E=%.0f   ",
                    pct, total, hi, total / el, psiE);
        }
    }

    double elapsed = chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count();
    fprintf(stderr, "\n");
    printf("  COMPLETO: %lld primos (%lld split) em %.1fs (%.0f/s)\n",
           total, split, elapsed, total / elapsed);
    // OP-152: torna visivel a diferenca entre "a_p=0 legitimo (primo inerte)" e "falha de
    // calculo devolvendo 0 no mesmo codominio". Sem isto uma corrida degradada era
    // indistinguivel de uma corrida limpa a partir do output publicado.
    printf("  SENTINELA: %lld falha(s) de calculo devolveram a_p=0 (nao inertes; Cornacchia/\n"
           "             Eisenstein sem representacao, ponto nao achado, ou nenhum c[i] anulou N*P)\n\n",
           g_ap_fail_count);

    // ═══ TABELA ═══
    printf("═══ TABELA: ψ_E(X) = Σ a_p·log(p) ═══\n\n");
    printf("  %-12s %-9s %-16s %-13s %-13s %-13s %-16s\n",
           "X", "π(X)", "ψ_E", "|ψ_E|/X^0.45", "|ψ_E|/X^0.50", "|ψ_E|/X^0.55", "S_sqrt(ERRADO)");
    printf("  "); for (int i = 0; i < 95; i++) printf("-"); printf("\n");

    for (auto& s : snaps) {
        double a = fabs(s.psiE);
        printf("  %-12.2e %-9lld %-16.0f %-13.4f %-13.4f %-13.4f %-16.2f\n",
               s.X, s.pi, s.psiE,
               a / pow(s.X, 0.45), a / pow(s.X, 0.50), a / pow(s.X, 0.55),
               s.S_sqrt);
    }

    // ═══ REGRESSÃO θ ═══
    printf("\n═══ REGRESSÃO LOG-LOG ═══\n\n");

    auto regress = [](vector<pair<double,double>>& pts) -> pair<double,double> {
        int n = pts.size(); if (n < 3) return {-1, 0};
        double sx = 0, sy = 0, sxx = 0, sxy = 0;
        for (auto& [x, y] : pts) { sx += x; sy += y; sxx += x*x; sxy += x*y; }
        double theta = (n * sxy - sx * sy) / (n * sxx - sx * sx);
        double b = (sy - theta * sx) / n;
        double my = sy / n, ss_tot = 0, ss_res = 0;
        for (auto& [x, y] : pts) { ss_tot += (y - my) * (y - my); ss_res += (y - theta*x - b) * (y - theta*x - b); }
        return {theta, 1.0 - ss_res / ss_tot};
    };

    vector<pair<double,double>> pts_psi, pts_s1, pts_sqrt;
    for (auto& s : snaps) {
        if (s.X < 5000) continue;
        if (fabs(s.psiE) > 1) pts_psi.push_back({log(s.X), log(fabs(s.psiE))});
        if (fabs(s.S1) > 1) pts_s1.push_back({log(s.X), log(fabs(s.S1))});
        if (fabs(s.S_sqrt) > 0.01) pts_sqrt.push_back({log(s.X), log(fabs(s.S_sqrt))});
    }

    auto [th_psi, r2_psi] = regress(pts_psi);
    auto [th_s1, r2_s1] = regress(pts_s1);
    auto [th_sqrt, r2_sqrt] = regress(pts_sqrt);

    printf("  θ (ψ_E = Σ a_p·log p) = %.4f  R² = %.4f  ← CORRETO\n", th_psi, r2_psi);
    printf("  θ (S1  = Σ a_p)       = %.4f  R² = %.4f\n", th_s1, r2_s1);
    printf("  θ (Σ a_p/√p)          = %.4f  R² = %.4f  ← m2_ec_fast usava isso\n", th_sqrt, r2_sqrt);
    printf("  GRH prevê:              0.5000\n");
    printf("  Pontos usados: %zu\n\n", pts_psi.size());

    // Rolling θ
    printf("═══ θ LOCAL POR DÉCADA ═══\n\n");
    for (size_t i = 1; i < snaps.size(); i++) {
        double a0 = fabs(snaps[i-1].psiE), a1 = fabs(snaps[i].psiE);
        if (a0 < 1 || a1 < 1) continue;
        double slope = (log(a1) - log(a0)) / (log(snaps[i].X) - log(snaps[i-1].X));
        const char* icon = slope < 0.55 ? "✓" : slope < 0.7 ? "~" : slope < 1.0 ? "!" : "✗";
        printf("  [%.1e→%.1e] θ = %.3f %s\n", snaps[i-1].X, snaps[i].X, slope, icon);
    }

    // ═══ DIAGNÓSTICO ═══
    printf("\n════════════════════════════════════════════════════════════\n");
    printf("  DIAGNÓSTICO FINAL\n");
    printf("════════════════════════════════════════════════════════════\n\n");

    printf("  θ_Riemann (ψ-x, ζ(s)):      0.503 ± 0.019 (10⁶–10¹¹)\n");
    printf("  θ_EC (ψ_E, CORRETO):        %.3f (10³–%.0e)\n", th_psi, (double)MAX_P);
    printf("  θ_EC (Σa_p/√p, ANTIGO):     0.894 (era soma ERRADA!)\n\n");

    if (th_psi < 0.55)
        printf("  ✅ θ ≈ 0.5 — CONSISTENTE COM GRH para L(E,s)\n");
    else if (th_psi < 0.65)
        printf("  ⚠️  θ ≈ 0.5-0.65 — Próximo de GRH, mais décadas necessárias\n");
    else
        printf("  ⚠️  θ = %.3f — Convergência lenta ou escala insuficiente\n", th_psi);

    printf("\n  Tempo total: %.1fs\n", elapsed);
    return 0;
}
