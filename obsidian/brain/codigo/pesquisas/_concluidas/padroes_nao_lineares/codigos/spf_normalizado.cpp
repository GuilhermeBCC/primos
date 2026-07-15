// SPF_ENTROPY NORMALIZADO: Remove efeito trivial de tamanho
//
// Red Team do exp. anterior mostrou que SPF_entropy ∝ ln(g) trivialmente
// (mais compostos → mais SPFs distintos). Precisamos normalizar.
//
// Hipótese: O RESÍDUO da entropia (H_obs - H_expected(g)) prediz o gap SEGUINTE.
// Predição: corr(resíduo_n, g_{n+1}) > 0.1 se existe padrão fino.
// Critério de sucesso: Correlação resíduo × gap_seguinte > 0.1.
// Critério de morte: Correlação < 0.05 (nenhuma informação preditiva).
// Nível de rigor: R2
//
// g++ -O3 -march=native -std=c++17 spf_normalizado.cpp -o spf_normalizado.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <map>
#include <chrono>
using namespace std;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  SPF NORMALIZADO: Resíduo entrópico prediz gap seguinte?\n");
    printf("  Critério de morte: corr < 0.05\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int LIMIT = 100000000; // 10⁸ (escala maior)

    // SPF via crivo
    vector<int> spf(LIMIT+1, 0);
    for (int i = 2; i <= LIMIT; i++) {
        if (spf[i] == 0) {
            spf[i] = i;
            if ((long long)i*i <= LIMIT)
                for (long long j = (long long)i*i; j <= LIMIT; j += i)
                    if (spf[j] == 0) spf[j] = i;
        }
    }
    for (int i = 2; i <= LIMIT; i++) if (spf[i] == 0) spf[i] = i;

    // Primos
    vector<int> primes;
    for (int i = 2; i <= LIMIT; i++) if (spf[i] == i) primes.push_back(i);
    printf("  Primos: %d até %d\n\n", (int)primes.size(), LIMIT);

    // ═══════════════════════════════════════
    // PARTE 1: Ajustar H(g) esperada por gap size
    // ═══════════════════════════════════════
    printf("── PARTE 1: Modelo H_esperada(g) ──\n\n");

    // Calcular H para cada gap
    struct GapData {
        int gap;
        double entropy;
        double spf_max;
        int prime_idx;
    };
    vector<GapData> data;

    for (int i = 0; i < (int)primes.size()-1; i++) {
        int g = primes[i+1] - primes[i];
        if (g <= 2) continue;

        int n_comp = g - 1;
        map<int, int> freq;
        double max_s = 0;
        for (int n = primes[i]+1; n < primes[i+1]; n++) {
            int s = spf[n];
            freq[s]++;
            if (s > max_s) max_s = s;
        }

        double ent = 0;
        for (auto& [k, v] : freq) {
            double p = (double)v / n_comp;
            if (p > 0) ent -= p * log2(p);
        }

        data.push_back({g, ent, max_s, i});
    }
    printf("  Gaps analisados: %d\n", (int)data.size());

    // Fit linear: H = a + b·ln(g) via least squares
    double sx = 0, sy = 0, sxx = 0, sxy = 0;
    int N = data.size();
    for (auto& d : data) {
        double x = log((double)d.gap);
        double y = d.entropy;
        sx += x; sy += y; sxx += x*x; sxy += x*y;
    }
    double b = (N*sxy - sx*sy) / (N*sxx - sx*sx);
    double a = (sy - b*sx) / N;
    printf("  Fit: H(g) = %.4f + %.4f · ln(g)\n", a, b);
    printf("  (SPF_entropy cresce como %.2f bits por e-fold de g)\n\n", b);

    // Calcular resíduos
    vector<double> residuals(N);
    double sum_r = 0, sum_r2 = 0;
    for (int i = 0; i < N; i++) {
        double expected = a + b * log((double)data[i].gap);
        residuals[i] = data[i].entropy - expected;
        sum_r += residuals[i];
        sum_r2 += residuals[i] * residuals[i];
    }
    double mean_r = sum_r / N;
    double std_r = sqrt(sum_r2/N - mean_r*mean_r);
    printf("  Resíduo: média=%.6f, σ=%.4f bits\n\n", mean_r, std_r);

    // ═══════════════════════════════════════
    // PARTE 2: Correlação resíduo_n × gap_{n+1}
    // ═══════════════════════════════════════
    printf("── PARTE 2: Poder preditivo do resíduo ──\n\n");

    auto pearson = [](const vector<double>& x, const vector<double>& y) -> double {
        int n = min(x.size(), y.size());
        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int i=0;i<n;i++){sx+=x[i];sy+=y[i];sxx+=x[i]*x[i];syy+=y[i]*y[i];sxy+=x[i]*y[i];}
        double num = n*sxy - sx*sy;
        double den = sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));
        return den > 0 ? num/den : 0;
    };

    // residual_n → gap_{n+1}
    vector<double> v_res, v_gap_next, v_gap_cur;
    for (int i = 0; i < N-1; i++) {
        v_res.push_back(residuals[i]);
        v_gap_next.push_back(data[i+1].gap);
        v_gap_cur.push_back(data[i].gap);
    }

    double r_pred = pearson(v_res, v_gap_next);
    double r_self = pearson(v_res, v_gap_cur);

    printf("  corr(resíduo_n, gap_n)   = %+.6f (autocorrelação trivial)\n", r_self);
    printf("  corr(resíduo_n, gap_{n+1}) = %+.6f (PODER PREDITIVO)\n\n", r_pred);

    if (fabs(r_pred) < 0.05)
        printf("  ❌ CRITÉRIO DE MORTE ATINGIDO: |corr| < 0.05\n");
    else if (fabs(r_pred) < 0.1)
        printf("  ⚠️ Sinal fraco: |corr| < 0.1\n");
    else
        printf("  ✅ Sinal detectado: |corr| > 0.1\n");

    // ═══════════════════════════════════════
    // PARTE 3: Informação Mútua do resíduo
    // ═══════════════════════════════════════
    printf("\n── PARTE 3: I.M. do resíduo vs gap seguinte ──\n\n");

    // Discretizar resíduo em bins
    int NBINS = 20;
    double r_min = *min_element(residuals.begin(), residuals.end());
    double r_max = *max_element(residuals.begin(), residuals.end());
    double r_bw = (r_max - r_min) / NBINS;

    // Discretizar gap em bins
    int g_max_val = 0;
    for (auto& d : data) if (d.gap > g_max_val) g_max_val = d.gap;
    int G_BINS = 20;
    double g_bw = (double)g_max_val / G_BINS;

    // Histograma conjunto
    vector<vector<int>> joint(NBINS, vector<int>(G_BINS, 0));
    vector<int> margin_r(NBINS, 0), margin_g(G_BINS, 0);
    int total = 0;

    for (int i = 0; i < N-1; i++) {
        int rb = min(NBINS-1, max(0, (int)((residuals[i] - r_min) / r_bw)));
        int gb = min(G_BINS-1, max(0, (int)((double)data[i+1].gap / g_bw)));
        joint[rb][gb]++;
        margin_r[rb]++;
        margin_g[gb]++;
        total++;
    }

    double H_r = 0, H_g = 0, H_rg = 0;
    for (int i = 0; i < NBINS; i++) {
        double p = (double)margin_r[i] / total;
        if (p > 0) H_r -= p * log2(p);
    }
    for (int j = 0; j < G_BINS; j++) {
        double p = (double)margin_g[j] / total;
        if (p > 0) H_g -= p * log2(p);
    }
    for (int i = 0; i < NBINS; i++)
        for (int j = 0; j < G_BINS; j++) {
            double p = (double)joint[i][j] / total;
            if (p > 0) H_rg -= p * log2(p);
        }

    double MI = H_r + H_g - H_rg;
    double MI_norm = MI / min(H_r, H_g); // normalizada [0,1]

    printf("  H(resíduo)  = %.4f bits\n", H_r);
    printf("  H(gap_{n+1}) = %.4f bits\n", H_g);
    printf("  H(conjunta) = %.4f bits\n", H_rg);
    printf("  I.M.        = %.6f bits\n", MI);
    printf("  I.M./min(H) = %.6f (normalizada)\n\n", MI_norm);

    if (MI < 0.01)
        printf("  ❌ Informação mútua negligível\n");
    else if (MI < 0.05)
        printf("  ⚠️ I.M. baixa\n");
    else
        printf("  ✅ I.M. detectável\n");

    // ═══════════════════════════════════════
    // PARTE 4: Resíduo condicionado ao spoke
    // ═══════════════════════════════════════
    printf("\n── PARTE 4: Resíduo por spoke (a mod 30) ──\n\n");

    int SPOKES[] = {1, 7, 11, 13, 17, 19, 23, 29};
    printf("  %-8s %10s %10s %10s\n", "Spoke", "N_gaps", "σ(resíduo)", "corr→next");

    for (int spoke : SPOKES) {
        vector<double> spoke_res, spoke_next;
        for (int i = 0; i < N-1; i++) {
            int p = primes[data[i].prime_idx];
            if (p % 30 == spoke) {
                spoke_res.push_back(residuals[i]);
                spoke_next.push_back(data[i+1].gap);
            }
        }
        double r = pearson(spoke_res, spoke_next);
        double s = 0, s2 = 0;
        for (auto v : spoke_res) { s += v; s2 += v*v; }
        int n = spoke_res.size();
        double sigma = n > 0 ? sqrt(s2/n - (s/n)*(s/n)) : 0;

        printf("  a=%-6d %10d %10.4f %+10.6f\n", spoke, n, sigma, r);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
