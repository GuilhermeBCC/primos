// TESTE: var/mean² dos primos vem da RODA ou de correlações extras?
// ============================================================
// Compara 3 populações:
//   1. Primos REAIS (fita exata)
//   2. PSEUDO-ALEATÓRIOS na roda: mesma density, posições aleatórias nos spokes
//   3. Poisson PURO: pontos aleatórios em todo inteiro (sem roda)
//
// Se R_primos ≈ R_pseudo_roda → a sub-Poissonianidade vem da RODA
// Se R_primos ≠ R_pseudo_roda → há correlações ALÉM da roda
//
// g++ -O3 -march=native -std=c++17 teste_roda_vs_correlacao.cpp -o teste_roda_vs_correlacao.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
using namespace std;
using u8=uint8_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
const int SPOKE_GAP[8]={6,4,2,4,2,4,6,2}; // gap entre spokes consecutivos mod 30

struct GapStats {
    double mean, var, vm;
    int max_gap;
    u64 count;
};

GapStats measure_gaps(const vector<u64>& pts) {
    GapStats gs = {0,0,0,0,0};
    if (pts.size() < 2) return gs;
    double sum=0, sum2=0;
    int mg=0;
    for (size_t i = 1; i < pts.size(); i++) {
        int g = (int)(pts[i] - pts[i-1]);
        sum += g; sum2 += (double)g*g;
        if (g > mg) mg = g;
    }
    gs.count = pts.size() - 1;
    gs.mean = sum / gs.count;
    gs.var = sum2 / gs.count - gs.mean * gs.mean;
    gs.vm = gs.var / (gs.mean * gs.mean);
    gs.max_gap = mg;
    return gs;
}

int main() {
    printf("################################################################\n");
    printf("#  TESTE: var/mean² vem da RODA ou de correlações extras?      #\n");
    printf("################################################################\n\n");

    // Gerar primos até 10^8 (para ter amostra grande)
    const u64 LIMIT = 100000000ULL;
    vector<bool> is_p(LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p*p <= LIMIT; p++)
        if (is_p[p]) for (u64 m = p*p; m <= LIMIT; m+=p) is_p[m] = false;

    vector<u64> primes;
    for (u64 p = 7; p <= LIMIT; p++) if (is_p[p]) primes.push_back(p);
    u64 n_primes = primes.size();
    double density = (double)n_primes / LIMIT;

    printf("  Primos reais: %llu (7 a %llu)\n", (unsigned long long)n_primes, (unsigned long long)LIMIT);
    printf("  Density: %.8f (1/ln(N) = %.8f)\n\n", density, 1.0/log(LIMIT));

    // Medir var/mean² dos primos reais
    auto gs_real = measure_gaps(primes);

    // Gerar pseudo-aleatórios NA RODA: mesma density, mas posição aleatória em cada spoke
    mt19937_64 rng(42);
    // Para cada posição de spoke (byte*30 + RES[bit]), decidir se é "primo" com prob = density * 30/8
    // porque density = n_primes / LIMIT, e há LIMIT/30 bytes × 8 spokes = 8*LIMIT/30 posições de spoke
    // Então a probabilidade por spoke é: n_primes / (8*LIMIT/30) = n_primes * 30 / (8 * LIMIT)
    double spoke_prob = (double)n_primes * 30.0 / (8.0 * LIMIT);
    printf("  Probabilidade por spoke: %.8f\n\n", spoke_prob);

    // Fazer 10 trials e medir média
    int N_TRIALS = 10;
    double sum_vm_roda = 0;

    for (int trial = 0; trial < N_TRIALS; trial++) {
        vector<u64> pseudo;
        uniform_real_distribution<double> dist(0.0, 1.0);
        for (u64 byte = 0; byte <= LIMIT/30; byte++) {
            for (int bi = 0; bi < 8; bi++) {
                u64 num = byte * 30 + RES[bi];
                if (num < 7 || num > LIMIT) continue;
                if (dist(rng) < spoke_prob) pseudo.push_back(num);
            }
        }
        auto gs = measure_gaps(pseudo);
        sum_vm_roda += gs.vm;
    }
    double vm_roda = sum_vm_roda / N_TRIALS;

    // Gerar Poisson puro (todos os inteiros, não apenas spokes)
    double sum_vm_poisson = 0;
    for (int trial = 0; trial < N_TRIALS; trial++) {
        vector<u64> poisson;
        uniform_real_distribution<double> dist(0.0, 1.0);
        // Para ter ~n_primes pontos em [7, LIMIT], prob = n_primes / (LIMIT-7)
        double poisson_prob = (double)n_primes / (LIMIT - 7);
        for (u64 n = 7; n <= LIMIT; n++) {
            if (dist(rng) < poisson_prob) poisson.push_back(n);
        }
        auto gs = measure_gaps(poisson);
        sum_vm_poisson += gs.vm;
    }
    double vm_poisson = sum_vm_poisson / N_TRIALS;

    // Também medir a contribuição TEÓRICA da roda
    // A roda mod 30 impõe que gaps entre posições de spoke são {2,4,6}
    // com padrão 6,4,2,4,2,4,6,2 (soma=30)
    // var dos spoke gaps = ?
    double sg_sum = 0, sg_sum2 = 0;
    for (int i = 0; i < 8; i++) { sg_sum += SPOKE_GAP[i]; sg_sum2 += SPOKE_GAP[i]*SPOKE_GAP[i]; }
    double sg_mean = sg_sum / 8;
    double sg_var = sg_sum2/8 - sg_mean*sg_mean;
    printf("  Estrutura da roda mod 30:\n");
    printf("    Spoke gaps: 6,4,2,4,2,4,6,2\n");
    printf("    Gap medio entre spokes: %.2f\n", sg_mean);
    printf("    Var dos spoke gaps: %.4f\n", sg_var);
    printf("    var/mean² dos spoke gaps: %.6f\n\n", sg_var/(sg_mean*sg_mean));

    // RESULTADO PRINCIPAL
    printf("================================================================\n");
    printf("  RESULTADO: De onde vem o sub-Poissoniano?\n");
    printf("================================================================\n\n");

    printf("  %-30s %12s %12s\n", "Populacao", "var/mean²", "desvio de 1");
    printf("  %-30s %12s %12s\n",
           "──────────────────────────────", "────────────", "────────────");
    printf("  %-30s %12.6f %+12.6f\n", "Poisson PURO (sem roda)", vm_poisson, vm_poisson - 1.0);
    printf("  %-30s %12.6f %+12.6f\n", "Pseudo-aleatorio NA RODA", vm_roda, vm_roda - 1.0);
    printf("  %-30s %12.6f %+12.6f\n", "Primos REAIS", gs_real.vm, gs_real.vm - 1.0);

    printf("\n  Interpretação:\n");
    if (fabs(vm_roda - gs_real.vm) < 0.01) {
        printf("  ★ var/mean² dos primos ≈ pseudo-aleatorio na roda!\n");
        printf("    A sub-Poissonianidade vem da ESTRUTURA DA RODA,\n");
        printf("    não de correlações extras entre primos.\n");
        printf("    Os primos são pseudo-aleatórios DENTRO da roda.\n");
    } else {
        printf("  ★ var/mean² dos primos ≠ pseudo-aleatorio na roda!\n");
        printf("    Diferença: %.6f\n", gs_real.vm - vm_roda);
        printf("    Há correlações ALÉM da roda (ex: Lemke Oliver,\n");
        printf("    zeros da zeta, k-tuplas).\n");
    }

    // Decompor a contribuição
    double roda_effect = 1.0 - vm_roda;
    double extra_corr = vm_roda - gs_real.vm;
    double total_sub = 1.0 - gs_real.vm;

    printf("\n  Decomposição do sub-Poissoniano:\n");
    printf("    Efeito da roda:       %+.6f (%.1f%%)\n", roda_effect, roda_effect/total_sub*100);
    printf("    Correlações extras:   %+.6f (%.1f%%)\n", extra_corr, extra_corr/total_sub*100);
    printf("    Total (1 - R):        %+.6f (100%%)\n", total_sub);

    // Medir em diferentes escalas
    printf("\n================================================================\n");
    printf("  ESCALA: como muda com x?\n");
    printf("================================================================\n\n");

    printf("  %-12s %12s %12s %12s\n", "Range", "R_primos", "R_roda", "R_poisson");
    printf("  %-12s %12s %12s %12s\n",
           "────────────", "────────────", "────────────", "────────────");

    for (u64 range : {1000000ULL, 10000000ULL, 100000000ULL}) {
        // Primos reais nesse range
        auto it = upper_bound(primes.begin(), primes.end(), range);
        vector<u64> sub(primes.begin(), it);
        auto gs_sub = measure_gaps(sub);

        // Pseudo na roda
        double sub_density = (double)sub.size() / range;
        double sub_spoke_prob = sub_density * 30.0 / 8.0;

        double vm_r = 0;
        for (int t = 0; t < 5; t++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            for (u64 byte = 0; byte <= range/30; byte++) {
                for (int bi = 0; bi < 8; bi++) {
                    u64 num = byte*30+RES[bi];
                    if (num<7||num>range) continue;
                    if (dist(rng) < sub_spoke_prob) pseudo.push_back(num);
                }
            }
            vm_r += measure_gaps(pseudo).vm;
        }
        vm_r /= 5;

        printf("  %-12llu %12.6f %12.6f %12.6f\n",
               (unsigned long long)range, gs_sub.vm, vm_r, 1.0);
    }

    return 0;
}
