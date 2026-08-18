// PONTO CRÍTICO s=2: Medir SNR_s(X) para s fraccional
//
// Teoria (rh_ponto_critico_formal.md):
//   Φ(s, X) = SNR_s(X) / X^{s/2}
//   s_c = sup{s : liminf Φ(s,X) > 0}
//   RH ⟺ s_c = 2
//
// SNR_s(X) = (X^s - X) / |ψ(X^s) - X^s - ψ(X) + X|
//          ≈ X^s / |noise(X^s) - noise(X)|
//
// Mais simples: para cada s, medir |ψ(X^s) - X^s| / X^{sθ}
//   Se θ=0.5: |ψ(X^s)-X^s|/X^{s/2} = O(log²) → Φ(s) > 0
//   Se θ>0.5: |ψ(X^s)-X^s|/X^{s/2} pode divergir para s > 1/θ
//
// g++ -O3 -march=native -std=c++17 ponto_critico_s.cpp -o ponto_critico_s.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

// Compute ψ(limit) via segmented sieve
double psi_exact(u64 limit, const vector<u32>& sp) {
    if (limit < 2) return 0;
    double psi = 0;

    // Prime powers from sieving primes
    for (u32 p : sp) {
        if ((u64)p > limit) break;
        double lnp = log((double)p);
        u64 pk = p;
        while (pk <= limit) {
            psi += lnp;
            if (pk > limit / p) break;
            pk *= p;
        }
    }

    // Primes > max(sp) via segmented sieve
    u64 sieve_from = sp.empty() ? 2 : (u64)sp.back() + 1;
    if (sieve_from <= limit) {
        const u64 SEG = 1048576;
        for (u64 lo = sieve_from; lo <= limit; lo += SEG) {
            u64 hi = min(lo + SEG - 1, limit);
            u64 seg_len = hi - lo + 1;
            vector<bool> sieve(seg_len, true);
            for (u32 p : sp) {
                if ((u64)p * p > hi) break;
                u64 start = ((lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
                for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
            }
            for (u64 i = 0; i < seg_len; i++)
                if (sieve[i]) psi += log((double)(lo + i));
        }
    }
    return psi;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  PONTO CRÍTICO s=2: Φ(s,X) para s fraccional\n");
    printf("  Teoria: rh_ponto_critico_formal.md (Teoremas 1-4)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos de crivo (até √(10^10) ≈ 316K)
    const u64 SQ = 320000;
    vector<bool> is_p(SQ+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=SQ;p++) if(is_p[p]) for(u64 m=p*p;m<=SQ;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=SQ;p++) if(is_p[p]) sp.push_back((u32)p);

    // ═══════════════════════════════════════════
    // PARTE 1: Φ(s, X) para s ∈ {1.0, 1.5, 2.0, 2.5, 3.0}
    //          e X ∈ {100, 300, 1000, 3000, 10000, 30000}
    // ═══════════════════════════════════════════
    printf("── PARTE 1: Φ(s, X) = |ψ(X^s)-X^s|/(X^{s/2}·ln²X) ──\n\n");

    double s_vals[] = {1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5, 3.0};
    int N_S = 8;
    int X_vals[] = {100, 300, 1000, 3000, 10000, 30000};
    int N_X = 6;

    printf("  %-8s", "X\\s");
    for (int si = 0; si < N_S; si++) printf(" s=%-6.2f", s_vals[si]);
    printf("\n  %-8s", "────────");
    for (int si = 0; si < N_S; si++) printf(" ────────");
    printf("\n");

    for (int xi = 0; xi < N_X; xi++) {
        int X = X_vals[xi];
        printf("  %-8d", X);

        for (int si = 0; si < N_S; si++) {
            double s = s_vals[si];
            u64 Xs = (u64)pow((double)X, s);
            if (Xs > 10000000000ULL) {
                printf(" %8s", "—");
                continue;
            }
            double psi = psi_exact(Xs, sp);
            double noise = fabs(psi - (double)Xs);
            double lnX = log((double)X);
            double Phi = noise / (pow((double)X, s/2.0) * lnX * lnX);

            printf(" %8.3f", Phi);
        }
        printf("\n");
    }

    // ═══════════════════════════════════════════
    // PARTE 2: Trend de Φ(s, X) com X para cada s
    // ═══════════════════════════════════════════
    printf("\n── PARTE 2: Φ cresce, estabiliza, ou colapsa? ──\n\n");
    printf("  Se Φ(s) estabiliza: s ≤ s_c (ponto crítico)\n");
    printf("  Se Φ(s) colapsa: s > s_c\n\n");

    // Amostragem mais fina em X
    int X_fine[] = {50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000};
    int N_FINE = 11;

    for (int si = 0; si < N_S; si++) {
        double s = s_vals[si];
        printf("  s = %.2f: Φ =", s);
        for (int xi = 0; xi < N_FINE; xi++) {
            int X = X_fine[xi];
            u64 Xs = (u64)pow((double)X, s);
            if (Xs > 5000000000ULL) { printf(" —"); continue; }
            double psi = psi_exact(Xs, sp);
            double noise = fabs(psi - (double)Xs);
            double lnX = log((double)X);
            double Phi = noise / (pow((double)X, s/2.0) * lnX * lnX);
            printf(" %.2f", Phi);
        }
        printf("\n");
    }

    // ═══════════════════════════════════════════
    // PARTE 3: M₂ por s — qual s dá M₂ estável?
    // ═══════════════════════════════════════════
    printf("\n── PARTE 3: M₂ por s com θ=0.5 fixo ──\n\n");
    printf("  M₂(s) = (1/N) Σ |ψ(X^s) - X^s|² / X^s\n");
    printf("  Se s ≤ s_c: M₂ estável. Se s > s_c: M₂ diverge.\n\n");

    // Duas janelas
    int win1_lo = 100, win1_hi = 1000;
    int win2_lo = 1000, win2_hi = 10000;

    printf("  %-8s %12s %12s %12s\n", "s", "M₂[100,1K]", "M₂[1K,10K]", "Ratio");
    for (int si = 0; si < N_S; si++) {
        double s = s_vals[si];
        double m2_1 = 0, m2_2 = 0;
        int c1 = 0, c2 = 0;

        for (int X = win1_lo; X <= win1_hi; X += 10) {
            u64 Xs = (u64)pow((double)X, s);
            if (Xs > 5000000000ULL) continue;
            double psi = psi_exact(Xs, sp);
            double noise = psi - (double)Xs;
            m2_1 += noise * noise / pow((double)Xs, 1.0); // θ=0.5: 2θ=1
            c1++;
        }
        for (int X = win2_lo; X <= win2_hi; X += 100) {
            u64 Xs = (u64)pow((double)X, s);
            if (Xs > 5000000000ULL) continue;
            double psi = psi_exact(Xs, sp);
            double noise = psi - (double)Xs;
            m2_2 += noise * noise / pow((double)Xs, 1.0);
            c2++;
        }

        if (c1 > 0) m2_1 /= c1;
        if (c2 > 0) m2_2 /= c2;
        double ratio = (c2 > 0 && m2_1 > 0) ? m2_2 / m2_1 : -1;

        printf("  s=%-6.2f %12.4f %12.4f %12.3f %s\n",
               s, m2_1, m2_2, ratio,
               ratio > 0 ? (fabs(ratio-1.0) < 0.3 ? "ESTÁVEL" :
                           (ratio > 1.3 ? "DIVERGE" : "COLAPSA")) : "—");
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
