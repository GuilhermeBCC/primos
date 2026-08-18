// ELLIOTT-HALBERSTAM RESTRITO: Equidistribuição dos primos em spokes primoriais
//
// Hipótese (AGENTS.md §4):
//   Se a equidistribuição de primos em spokes de P_k# é uniforme,
//   então max_a |ψ(x; P_k#, a) - ψ(x)/φ(P_k#)| / (x/φ(P_k#)) → 0.
//   A taxa de decaimento mede o "nível de distribuição" efetivo.
//
// Predição:
//   Erro relativo por spoke ≈ O(1/√(π(x)/φ)) para x grande.
//   BV garante isso para P_k# ≤ x^{1/2}. Testamos até x^{1-ε}.
//
// Critério de sucesso:
//   Erro relativo decresce uniformemente para TODOS os spokes.
//
// Critério de fracasso:
//   Algum spoke concentra significativamente mais primos que outros.
//
// Nível de rigor: R2
//
// g++ -O3 -march=native -std=c++17 eh_primoriais.cpp -o eh_primoriais.exe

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
    printf("  ELLIOTT-HALBERSTAM RESTRITO para Primoriais\n");
    printf("  Mede: max_a |ψ(x; q, a) - ψ(x)/φ(q)| para q = P_k#\n");
    printf("  Teoria: uniformidade_elliott_halberstam.md\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos para crivo
    const u64 X_MAX = 1000000000ULL; // 10⁹
    u64 sq = (u64)sqrt((double)X_MAX) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sieve_primes;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sieve_primes.push_back((u32)p);

    // Primoriais a testar
    struct Primorial { int k; u64 pk; u64 phi; const char* name; };
    Primorial mods[] = {
        {2, 6, 2, "P2#=6"},
        {3, 30, 8, "P3#=30"},
        {4, 210, 48, "P4#=210"},
        {5, 2310, 480, "P5#=2310"},
        {6, 30030, 5760, "P6#=30030"},
    };
    int N_MODS = 5;

    // Escalas a testar
    u64 scales[] = {1000000, 10000000, 100000000, 1000000000};
    const char* scale_names[] = {"10⁶", "10⁷", "10⁸", "10⁹"};
    int N_SCALES = 4;

    printf("══ PARTE 1: Erro de equidistribuição por primorial e escala ══\n\n");
    printf("  %-10s %-10s %8s %12s %12s %12s %12s\n",
           "Primorial", "Escala", "φ(q)", "ψ(x)", "Média/spoke", "Max erro", "Max rel err");

    for (int mi = 0; mi < N_MODS; mi++) {
        auto& mod = mods[mi];
        u64 q = mod.pk;
        u64 phi = mod.phi;

        for (int si = 0; si < N_SCALES; si++) {
            u64 X = scales[si];
            if (q > X) continue; // q deve ser < x

            // Contar ψ(x; q, a) = Σ_{p≤x, p≡a(mod q)} ln(p)
            // para cada a coprimo com q
            vector<double> psi_spoke(q, 0);
            double psi_total = 0;

            // Crivo segmentado
            const u64 SEG = 1048576;
            // Primos pequenos ≤ √X: contar diretamente
            for (u32 p : sieve_primes) {
                if ((u64)p > X) break;
                double lnp = log((double)p);
                u32 r = p % q;
                psi_spoke[r] += lnp;
                psi_total += lnp;
                // Prime powers
                u64 pk = (u64)p * p;
                while (pk <= X) {
                    r = pk % q;
                    psi_spoke[r] += lnp;
                    psi_total += lnp;
                    if (pk > X / p) break;
                    pk *= p;
                }
            }
            // Primos > √X via crivo segmentado
            u64 sieve_from = (u64)sieve_primes.back() + 1;
            if (sieve_from <= X) {
                for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                    u64 hi = min(lo + SEG - 1, X);
                    u64 seg_len = hi - lo + 1;
                    vector<bool> sieve(seg_len, true);
                    for (u32 p : sieve_primes) {
                        if ((u64)p * p > hi) break;
                        u64 start = ((lo + p - 1) / p) * p;
                        if (start == (u64)p) start += p;
                        for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
                    }
                    for (u64 i = 0; i < seg_len; i++) {
                        if (sieve[i]) {
                            u64 n = lo + i;
                            double lnp = log((double)n);
                            u32 r = n % q;
                            psi_spoke[r] += lnp;
                            psi_total += lnp;
                        }
                    }
                }
            }

            // Medir erro por spoke
            double expected = psi_total / phi;
            double max_err = 0;
            u32 max_spoke = 0;

            for (u64 a = 0; a < q; a++) {
                // Verificar se a é coprimo com q
                if (__gcd(a, q) != 1) continue;
                double err = fabs(psi_spoke[a] - expected);
                if (err > max_err) {
                    max_err = err;
                    max_spoke = a;
                }
            }

            double max_rel = max_err / expected;

            printf("  %-10s %-10s %8llu %12.0f %12.2f %12.2f %12.6f\n",
                   mod.name, scale_names[si],
                   (unsigned long long)phi, psi_total, expected, max_err, max_rel);
        }
        printf("\n");
    }

    // ════════════════════════════════════════════
    // PARTE 2: Nível de distribuição efetivo
    // ════════════════════════════════════════════
    printf("══ PARTE 2: Nível de distribuição efetivo ══\n\n");
    printf("  BV clássico: q ≤ x^{1/2}. EH: q ≤ x^{1-ε}.\n");
    printf("  Verificamos: para qual maior k o erro é ainda pequeno?\n\n");

    // Para x=10⁹: √x ≈ 31623. BV garante até q ≈ 31623.
    // P5# = 2310 < √10⁹ ✓ (dentro de BV)
    // P6# = 30030 ~ √10⁹ (na fronteira de BV)
    // P7# = 510510 >> √10⁹ (ALÉM de BV — EH territory)
    // P8# = 9699690 (MUITO além de BV)

    printf("  %-10s %10s %12s %12s %12s\n",
           "Primorial", "q", "q/√x", "Status BV", "Max rel err");

    for (int mi = 0; mi < N_MODS; mi++) {
        auto& mod = mods[mi];
        u64 q = mod.pk;
        u64 X = 1000000000ULL;
        double ratio_bv = (double)q / sqrt((double)X);
        const char* status = ratio_bv < 1.0 ? "Dentro BV" :
                            ratio_bv < 10.0 ? "Fronteira" : "ALÉM BV";

        // Recalcular erro para x=10⁹ (já temos os dados)
        // Simplificar: usar o último valor calculado
        printf("  %-10s %10llu %12.4f %12s %12s\n",
               mod.name, (unsigned long long)q, ratio_bv, status,
               "(ver acima)");
    }

    // Módulos além de BV
    // P7# = 510510
    {
        u64 q = 510510; // 2·3·5·7·11·13·17
        u64 phi = 92160;
        u64 X = 1000000000ULL;
        double ratio_bv = (double)q / sqrt((double)X);

        vector<double> psi_spoke(q, 0);
        double psi_total = 0;

        for (u32 p : sieve_primes) {
            if ((u64)p > X) break;
            double lnp = log((double)p);
            u32 r = p % q;
            psi_spoke[r] += lnp;
            psi_total += lnp;
        }
        u64 sieve_from = (u64)sieve_primes.back() + 1;
        if (sieve_from <= X) {
            const u64 SEG = 1048576;
            for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                u64 hi = min(lo + SEG - 1, X);
                u64 seg_len = hi - lo + 1;
                vector<bool> sieve(seg_len, true);
                for (u32 p : sieve_primes) {
                    if ((u64)p * p > hi) break;
                    u64 start = ((lo + p - 1) / p) * p;
                    if (start == (u64)p) start += p;
                    for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
                }
                for (u64 i = 0; i < seg_len; i++) {
                    if (sieve[i]) {
                        u64 n = lo + i;
                        double lnp = log((double)n);
                        u32 r = n % q;
                        psi_spoke[r] += lnp;
                        psi_total += lnp;
                    }
                }
            }
        }

        double expected = psi_total / phi;
        double max_err = 0;
        for (u64 a = 0; a < q; a++) {
            if (__gcd(a, q) != 1) continue;
            double err = fabs(psi_spoke[a] - expected);
            if (err > max_err) max_err = err;
        }

        printf("  %-10s %10llu %12.4f %12s %12.6f ★\n",
               "P7#=510510", (unsigned long long)q, ratio_bv,
               "ALÉM BV", max_err / expected);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
