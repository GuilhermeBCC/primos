// E1: R_crivo DECOMPOSTO POR HIPERPLANO Q
// 
// Para cada corte Q ∈ {7, 11, 13, 17, 19, 23, 29, 31, ...}:
//   R_pseudo(Q) = var/mean² dos pseudo-aleatórios que sobrevivem hiperplanos até Q
//   R_crivo(Q) = R_primos - R_pseudo(Q)
//
// Mostra quanto cada primo q contribui para a regularidade dos gaps.
//
// Une: Ponte (R_crivo) + Contadores (curva Q do C11)
//
// g++ -O3 -march=native -std=c++17 e1_rcrivo_hiperplano.cpp -o e1_rcrivo_hiperplano.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════\n");
    printf("  E1: R_crivo Decomposto por Hiperplano Q\n");
    printf("  Quanto cada primo contribui para regularidade dos gaps?\n");
    printf("════════════════════════════════════════════════════════════\n\n");

    // Janela em torno de 10⁹
    const u64 CENTER = 1000000000ULL;
    const u64 WINDOW = 10000000ULL;  // 10⁷
    u64 lo = CENTER - WINDOW/2;
    u64 hi = lo + WINDOW;

    // Primos de crivo
    u64 sq = (u64)sqrt((double)hi) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> small_primes;
    for (u64 p=2;p<=sq;p++) if(is_p[p]) small_primes.push_back((u32)p);

    // Crivo da janela
    u64 seg_len = hi - lo;
    vector<bool> sieve(seg_len, true);
    for (u32 p : small_primes) {
        u64 start = ((lo+p-1)/p)*p;
        if (start==(u64)p) start+=p;
        for (u64 j=start;j<hi;j+=p) sieve[j-lo]=false;
    }
    vector<u64> primes;
    for (u64 i=0;i<seg_len;i++) if(sieve[i]) primes.push_back(lo+i);
    printf("  Primos na janela: %llu\n\n", (unsigned long long)primes.size());

    // R_primos (constante)
    double gsum=0, gsum2=0;
    u64 ng = primes.size()-1;
    for (u64 i=1;i<primes.size();i++) {
        double g = (double)(primes[i]-primes[i-1]);
        gsum+=g; gsum2+=g*g;
    }
    double gmean = gsum/ng;
    double gvar = gsum2/ng - gmean*gmean;
    double R_primos = gvar/(gmean*gmean);
    printf("  R_primos = %.6f  (gap médio = %.2f)\n\n", R_primos, gmean);

    // Spokes mod 30
    const int W = 30;
    const int RES[8] = {1,7,11,13,17,19,23,29};

    // Cortes Q: cada primo do crivo que atua sobre a roda mod 30
    // (primos > 5, pois 2,3,5 já estão na roda)
    vector<int> Q_primes;
    for (u32 p : small_primes) {
        if (p <= 5) continue;
        if ((u64)p*p > hi) break;  // só primos cujo quadrado está na janela
        Q_primes.push_back(p);
    }
    printf("  Primos intrusos (q > 5, q² ≤ hi): %d\n\n", (int)Q_primes.size());

    // Para cada corte Q: gerar pseudo-aleatórios nos spokes mod 30,
    // mas REMOVER os que cairiam em hiperplanos h(q,r) para q ≤ Q
    printf("  %-8s %8s %12s %12s %12s %10s\n",
           "Q", "#q", "R_pseudo(Q)", "R_crivo(Q)", "ΔR(Q→Q-1)", "Δ/ln(Q)");
    printf("  %-8s %8s %12s %12s %12s %10s\n",
           "────────", "────────", "────────────", "────────────", "────────────", "──────────");

    double density = (double)primes.size() / WINDOW;
    double spoke_prob_base = density * W / 8.0;

    mt19937_64 rng(12345);
    uniform_real_distribution<double> dist(0.0, 1.0);

    double prev_R_pseudo = -1;
    int TRIALS = 20;

    // Cortes progressivos
    vector<int> cutoffs;
    cutoffs.push_back(0);  // nenhum filtro (puro mod 30)
    for (int q : Q_primes) {
        if (q <= 100 || q == Q_primes.back()) {
            cutoffs.push_back(q);
        } else if (q <= 500 && q % 10 < 3) {
            cutoffs.push_back(q);
        } else if (q % 100 < 3) {
            cutoffs.push_back(q);
        }
    }
    // Garantir último
    if (cutoffs.back() != Q_primes.back())
        cutoffs.push_back(Q_primes.back());

    for (int Q : cutoffs) {
        // Para cada trial: gerar pontos aleatórios nos spokes mod 30
        // Para cada ponto, verificar se sobrevive hiperplanos h(q,r) para q ≤ Q
        double vm_sum = 0;

        for (int t = 0; t < TRIALS; t++) {
            vector<u64> pseudo;

            u64 n_blocks = WINDOW / W + 2;
            u64 lo_block = lo / W;

            for (u64 b = 0; b < n_blocks; b++) {
                for (int ri = 0; ri < 8; ri++) {
                    u64 num = (lo_block + b) * W + RES[ri];
                    if (num < lo || num >= hi) continue;

                    // Decidir se "nasce" (Poisson nos spokes)
                    if (dist(rng) >= spoke_prob_base) continue;

                    // Verificar hiperplanos: para cada q ≤ Q,
                    // num ≡ 0 mod q? Se sim, é "morto" pelo hiperplano
                    bool killed = false;
                    for (int q : Q_primes) {
                        if (q > Q) break;
                        if (num % q == 0) { killed = true; break; }
                    }
                    if (killed) continue;

                    pseudo.push_back(num);
                }
            }

            sort(pseudo.begin(), pseudo.end());

            // Medir var/mean² dos gaps do pseudo
            if (pseudo.size() < 10) continue;
            double s=0, s2=0;
            u64 n = pseudo.size()-1;
            for (u64 i=1;i<pseudo.size();i++) {
                double g = (double)(pseudo[i]-pseudo[i-1]);
                s+=g; s2+=g*g;
            }
            double m = s/n;
            double v = s2/n - m*m;
            vm_sum += v/(m*m);
        }

        double R_pseudo_Q = vm_sum / TRIALS;
        double R_crivo_Q = R_primos - R_pseudo_Q;
        double delta = prev_R_pseudo >= 0 ? R_pseudo_Q - prev_R_pseudo : 0;
        double delta_ln = Q > 1 ? delta / log((double)Q) : 0;

        printf("  %-8d %8d %12.6f %+12.6f %+12.6f %10.6f\n",
               Q, Q == 0 ? 0 : (int)(lower_bound(Q_primes.begin(), Q_primes.end(), Q+1) - Q_primes.begin()),
               R_pseudo_Q, R_crivo_Q, delta, delta_ln);

        prev_R_pseudo = R_pseudo_Q;
    }

    // Resumo
    printf("\n  ═══════════════════════════════════════════\n");
    printf("  INTERPRETAÇÃO:\n");
    printf("  ═══════════════════════════════════════════\n\n");
    printf("  R_pseudo(Q=0) = pseudo aleatório em spokes mod 30\n");
    printf("  R_pseudo(Q=max) ≈ R_primos (filtro completo)\n");
    printf("  Cada ΔR(Q) mostra quanto o primo Q contribui\n");
    printf("  Se ΔR ~ 1/Q → confirmação do decaimento harmônico\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
