// E-H PRIMORIAIS ESCALA 10¹¹: Confirmar convergência de P7# além de BV
//
// Hipótese: Erro relativo de P7# (q/√x=16.1 em 10⁹) continua diminuindo em 10¹¹.
// Predição: erro ~0.01 para P7# em 10¹¹ (vs 0.124 em 10⁹).
// Critério de sucesso: erro < 0.05 para P7# em 10¹¹.
// Critério de fracasso: erro NÃO diminui com x.
// Nível de rigor: R2 → R3 se confirmar.
//
// g++ -O3 -march=native -std=c++17 eh_escala.cpp -o eh_escala.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  E-H ESCALA: Confirmar convergência P7# ALÉM de BV\n");
    printf("  Escalas: 10⁹, 10¹⁰, 10¹¹\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const u64 X_MAX = 100000000000ULL; // 10¹¹
    u64 sq = (u64)sqrt((double)X_MAX) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);
    printf("  Primos de crivo: %d (até %llu)\n\n", (int)sp.size(), (unsigned long long)sq);

    // Primoriais a testar
    struct Mod { u64 q; u64 phi; int k; const char* name; };
    Mod mods[] = {
        {2310, 480, 5, "P5#"},
        {30030, 5760, 6, "P6#"},
        {510510, 92160, 7, "P7#"},
    };
    int N_MODS = 3;

    u64 scales[] = {1000000000ULL, 10000000000ULL, 100000000000ULL};
    const char* snames[] = {"10⁹", "10¹⁰", "10¹¹"};
    int N_SCALES = 3;

    printf("  %-6s %-6s %8s %10s %12s %12s %12s\n",
           "Prim.", "Escala", "q/√x", "φ", "ψ total", "Max rel err", "√(φ/π(x))");

    for (int mi = 0; mi < N_MODS; mi++) {
        auto& mod = mods[mi];
        for (int si = 0; si < N_SCALES; si++) {
            u64 X = scales[si];
            auto tStart = chrono::high_resolution_clock::now();

            // Contar ψ(x; q, a) para cada spoke
            vector<double> psi_spoke(mod.q, 0);
            double psi_total = 0;

            // Primos ≤ √X_MAX (já em sp) — contar com prime powers
            for (u32 p : sp) {
                if ((u64)p > X) break;
                double lnp = log((double)p);
                u32 r = p % mod.q;
                psi_spoke[r] += lnp;
                psi_total += lnp;
                u64 pk = (u64)p * p;
                while (pk <= X) {
                    r = pk % mod.q;
                    psi_spoke[r] += lnp;
                    psi_total += lnp;
                    if (pk > X / p) break;
                    pk *= p;
                }
            }

            // Primos > √X_MAX via crivo segmentado
            u64 sieve_from = (u64)sp.back() + 1;
            if (sieve_from <= X) {
                const u64 SEG = 1048576;
                for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                    u64 hi = min(lo + SEG - 1, X);
                    u64 seg_len = hi - lo + 1;
                    vector<bool> sieve(seg_len, true);
                    for (u32 p : sp) {
                        if ((u64)p * p > hi) break;
                        u64 start = ((lo + p - 1) / p) * p;
                        if (start == (u64)p) start += p;
                        for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
                    }
                    for (u64 i = 0; i < seg_len; i++) {
                        if (sieve[i]) {
                            u64 n = lo + i;
                            double lnp = log((double)n);
                            u32 r = n % mod.q;
                            psi_spoke[r] += lnp;
                            psi_total += lnp;
                        }
                    }
                }
            }

            double expected = psi_total / mod.phi;
            double max_err = 0;
            for (u64 a = 0; a < mod.q; a++) {
                if (__gcd(a, mod.q) != 1) continue;
                double err = fabs(psi_spoke[a] - expected);
                if (err > max_err) max_err = err;
            }
            double max_rel = max_err / expected;
            double ratio_bv = (double)mod.q / sqrt((double)X);

            // Theoretical: error ~ √(φ/π(x))
            // π(x) ≈ x/ln(x)
            double pi_x = (double)X / log((double)X);
            double theo = sqrt((double)mod.phi / pi_x);

            auto tEnd = chrono::high_resolution_clock::now();
            double dt = chrono::duration<double>(tEnd-tStart).count();

            printf("  %-6s %-6s %8.2f %10llu %12.0f %12.6f %12.6f  (%.0fs)\n",
                   mod.name, snames[si], ratio_bv,
                   (unsigned long long)mod.phi, psi_total,
                   max_rel, theo, dt);
        }
        printf("\n");
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("  Tempo total: %.0f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
