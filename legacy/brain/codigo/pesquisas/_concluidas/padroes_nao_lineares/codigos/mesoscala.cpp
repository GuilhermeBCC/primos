// MESOSCALA: Distribuição completa de π(x, x+W), W = ln²(x)
//
// Hipótese: A distribuição mesoscópica tem estrutura além da variância
//   (skewness, curtose, forma) que a pesquisa nunca mediu.
// Predição: Distribuição mais concentrada que Poisson (sub-Poisson).
// Critério de sucesso: Forma não-Gaussiana com caudas assimétricas.
// Critério de fracasso: Gaussiana perfeita (nada novo).
// Nível de rigor: R1
//
// g++ -O3 -march=native -std=c++17 mesoscala.cpp -o mesoscala.exe

#define _USE_MATH_DEFINES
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
    printf("  MESOSCALA: Distribuição de π(x, x+W) para W = ln²(x)\n");
    printf("  Perspectiva 6 do diagnóstico — escala de Cramér\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const u64 X_MAX = 1000000000ULL; // 10⁹
    u64 sq = (u64)sqrt((double)X_MAX) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // Escalas a testar
    struct Scale {
        u64 center; int W; const char* name;
    };
    Scale scales[] = {
        {100000000ULL, (int)(log(1e8)*log(1e8)), "10⁸"},
        {500000000ULL, (int)(log(5e8)*log(5e8)), "5×10⁸"},
        {1000000000ULL, (int)(log(1e9)*log(1e9)), "10⁹"},
    };
    int N_SCALES = 3;

    for (int si = 0; si < N_SCALES; si++) {
        auto& sc = scales[si];
        u64 X0 = sc.center;
        int W = sc.W;
        int N_WINDOWS = 100000; // 100K janelas

        printf("══ Escala %s: W = ln²(x) = %d, N_janelas = %d ══\n\n", sc.name, W, N_WINDOWS);

        // Crivo na região [X0, X0 + N_WINDOWS*W]
        u64 range_end = X0 + (u64)N_WINDOWS * W;
        if (range_end > X_MAX) {
            N_WINDOWS = (int)((X_MAX - X0) / W);
            range_end = X0 + (u64)N_WINDOWS * W;
        }

        // Contar primos por janela via crivo segmentado
        vector<int> counts(N_WINDOWS, 0);
        const u64 SEG = 1048576;

        for (u64 lo = X0; lo < range_end; lo += SEG) {
            u64 hi = min(lo + SEG - 1, range_end - 1);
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
                    int win_idx = (int)((n - X0) / W);
                    if (win_idx >= 0 && win_idx < N_WINDOWS) counts[win_idx]++;
                }
            }
        }

        // Estatísticas
        double sum = 0, sum2 = 0, sum3 = 0, sum4 = 0;
        int min_c = 999999, max_c = 0;
        for (int i = 0; i < N_WINDOWS; i++) {
            double c = counts[i];
            sum += c;
            sum2 += c * c;
            sum3 += c * c * c;
            sum4 += c * c * c * c;
            if (counts[i] < min_c) min_c = counts[i];
            if (counts[i] > max_c) max_c = counts[i];
        }

        double mean = sum / N_WINDOWS;
        double var = sum2 / N_WINDOWS - mean * mean;
        double std = sqrt(var);
        double skew = (sum3/N_WINDOWS - 3*mean*var - mean*mean*mean) / (std*std*std);
        double kurt = (sum4/N_WINDOWS - 4*mean*sum3/N_WINDOWS + 6*mean*mean*sum2/N_WINDOWS
                       - 3*mean*mean*mean*mean) / (var*var) - 3.0; // excess kurtosis

        double expected_mean = (double)W / log((double)X0);
        double poisson_var = expected_mean;

        printf("  Estatísticas básicas:\n");
        printf("    Média:     %.2f (esperado ~%.2f = W/ln(x))\n", mean, expected_mean);
        printf("    Variância: %.2f (Poisson: %.2f)\n", var, poisson_var);
        printf("    var/mean:  %.4f (Poisson: 1.000)\n", var / mean);
        printf("    σ/μ:       %.4f\n", std / mean);
        printf("    Skewness:  %+.4f (Gaussiana: 0)\n", skew);
        printf("    Curtose:   %+.4f (Gaussiana: 0, Poisson: 1/μ=%.4f)\n",
               kurt, 1.0/mean);
        printf("    Range:     [%d, %d]\n\n", min_c, max_c);

        // Histograma
        int NBINS = 30;
        int lo_bin = max(0, (int)(mean - 4*std));
        int hi_bin = (int)(mean + 4*std);
        double bin_w = (double)(hi_bin - lo_bin) / NBINS;

        vector<int> hist(NBINS, 0);
        for (int i = 0; i < N_WINDOWS; i++) {
            int b = (int)((counts[i] - lo_bin) / bin_w);
            if (b >= 0 && b < NBINS) hist[b]++;
        }

        printf("  Distribuição (histograma):\n");
        printf("  %-8s %10s %10s %10s\n", "n_primos", "Empírico", "Gaussiana", "Poisson");

        double chi2_gauss = 0, chi2_poi = 0;
        for (int b = 0; b < NBINS; b++) {
            double n = lo_bin + (b + 0.5) * bin_w;
            double p_emp = (double)hist[b] / (N_WINDOWS * bin_w);

            // Gaussiana
            double z = (n - mean) / std;
            double p_gauss = exp(-z*z/2) / (std * sqrt(2*M_PI));

            // Poisson (approximação contínua)
            double p_poi = exp(-(n-mean)*(n-mean)/(2*mean)) / (sqrt(2*M_PI*mean));

            if (b % 3 == 0)
                printf("  %-8.0f %10.4f %10.4f %10.4f\n", n, p_emp, p_gauss, p_poi);

            if (p_gauss > 0.0001) chi2_gauss += (p_emp-p_gauss)*(p_emp-p_gauss)/p_gauss;
            if (p_poi > 0.0001) chi2_poi += (p_emp-p_poi)*(p_emp-p_poi)/p_poi;
        }

        printf("\n  χ²: Gaussiana=%.4f, Poisson=%.4f → %s\n",
               chi2_gauss, chi2_poi,
               chi2_gauss < chi2_poi ? "Mais Gaussiana" : "Mais Poisson");

        // var/mean ratio comparado com GUE
        // Goldston-Montgomery: var ~ (2/π²) μ ln μ para primos (sob RH)
        double gue_var = (2.0/(M_PI*M_PI)) * mean * log(mean);
        printf("  var/var_GUE: %.4f (GUE var = %.2f)\n\n", var / gue_var, gue_var);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
