// DE BRUIJN-NEWMAN: Estimar Λ via espaçamentos dos zeros
//
// Hipótese: RH ⟺ Λ = 0. Os espaçamentos entre zeros consecutivos
//   devem seguir GUE (Gaussian Unitary Ensemble), não Poisson.
//   Λ > 0 ↔ zeros repelem-se (GUE). Λ < 0 ↔ zeros independentes.
//   Se Λ = 0 exato: espaçamentos seguem GUE perfeito.
//
// Método:
//   1. Normalizar espaçamentos δ_n = (γ_{n+1} - γ_n) · ln(γ_n)/(2π)
//   2. Medir distribuição: P(s) ≈ (32/π²)s² exp(-4s²/π) se GUE
//   3. Number variance: Σ²(L) = (2/π²)(ln(2πL) + γ + 1 - π/8) se GUE
//   4. Pair correlation: R₂(r) = 1 - (sin πr / πr)² se GUE (Montgomery)
//   5. Nearest neighbor spacing ratio: <r> = 0.5307... se GUE
//
// Critério de sucesso: GUE metrics dentro de 1% do teórico.
// Critério de fracasso: espaçamentos Poisson (P(s) = e^{-s}).
// Nível de rigor: R2
//
// g++ -O3 -march=native -std=c++17 debruijn_newman.cpp -o debruijn_newman.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <sstream>
#include <string>
#include <algorithm>
#include <numeric>
#include <chrono>
using namespace std;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  DE BRUIJN-NEWMAN: Estatísticas de Espaçamentos dos Zeros\n");
    printf("  RH ⟺ Λ = 0 ⟺ GUE statistics\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Carregar zeros de Odlyzko
    vector<double> gammas;
    {
        ifstream f("zeros_odlyzko.txt");
        if (!f) { printf("ERRO: zeros_odlyzko.txt não encontrado\n"); return 1; }
        string line;
        while (getline(f, line)) {
            if (line.empty() || line[0]=='#') continue;
            double g;
            if (sscanf(line.c_str(), "%lf", &g) == 1)
                gammas.push_back(g);
        }
    }
    printf("  Zeros carregados: %d\n", (int)gammas.size());
    sort(gammas.begin(), gammas.end());

    int N = gammas.size();

    // ═══════════════════════════════════════
    // PARTE 1: Espaçamentos normalizados
    // ═══════════════════════════════════════
    printf("\n── PARTE 1: Espaçamentos Normalizados ──\n\n");

    // Densidade local dos zeros: d(T) = (1/(2π)) ln(T/(2π))
    // Espaçamento médio local: δ_médio ≈ 2π/ln(T/(2π))
    // Normalizar: s_n = (γ_{n+1} - γ_n) · (ln(γ_n/(2π)))/(2π)
    vector<double> spacings;
    for (int i = 0; i < N-1; i++) {
        double T = gammas[i];
        if (T < 10) continue; // evitar T muito pequeno
        double density = log(T / (2*M_PI)) / (2*M_PI);
        double delta = gammas[i+1] - gammas[i];
        double s = delta * density;
        spacings.push_back(s);
    }

    int NS = spacings.size();
    double mean_s = accumulate(spacings.begin(), spacings.end(), 0.0) / NS;
    printf("  Espaçamentos: %d\n", NS);
    printf("  <s> = %.6f (deveria ser ~1.0 se normalização correta)\n", mean_s);

    // Renormalizar para média exata 1
    for (auto& s : spacings) s /= mean_s;

    // ═══════════════════════════════════════
    // PARTE 2: Distribuição P(s) — GUE vs Poisson
    // ═══════════════════════════════════════
    printf("\n── PARTE 2: Distribuição P(s) ──\n\n");

    // Histograma
    int NBINS = 20;
    double bin_width = 3.0 / NBINS;
    vector<int> hist(NBINS, 0);
    for (double s : spacings) {
        int bin = (int)(s / bin_width);
        if (bin >= 0 && bin < NBINS) hist[bin]++;
    }

    printf("  %-8s %10s %10s %10s %10s\n",
           "s", "Empirical", "GUE", "Poisson", "Wigner");

    double chi2_gue = 0, chi2_poi = 0;
    for (int b = 0; b < NBINS; b++) {
        double s = (b + 0.5) * bin_width;
        double p_emp = (double)hist[b] / (NS * bin_width);

        // GUE (Wigner surmise): p(s) = (32/π²)s² exp(-4s²/π)
        double p_gue = (32.0/(M_PI*M_PI)) * s*s * exp(-4*s*s/M_PI);

        // Poisson: p(s) = exp(-s)
        double p_poi = exp(-s);

        // Wigner (GOE): p(s) = (π/2)s exp(-πs²/4)
        double p_wig = (M_PI/2.0) * s * exp(-M_PI*s*s/4.0);

        printf("  %-8.2f %10.4f %10.4f %10.4f %10.4f\n",
               s, p_emp, p_gue, p_poi, p_wig);

        if (p_gue > 0.001) chi2_gue += (p_emp - p_gue)*(p_emp - p_gue)/p_gue;
        if (p_poi > 0.001) chi2_poi += (p_emp - p_poi)*(p_emp - p_poi)/p_poi;
    }

    printf("\n  χ² distância:\n");
    printf("    GUE:     %.4f\n", chi2_gue);
    printf("    Poisson: %.4f\n", chi2_poi);
    printf("    Vencedor: %s\n", chi2_gue < chi2_poi ? "GUE ✅" : "Poisson ❌");

    // ═══════════════════════════════════════
    // PARTE 3: Pair correlation R₂(r)
    // ═══════════════════════════════════════
    printf("\n── PARTE 3: Pair Correlation R₂(r) — Montgomery ──\n\n");
    printf("  R₂(r) = 1 - (sin πr / πr)²  (GUE / Montgomery)\n\n");

    // Computar R₂ empírico via histograma de diferenças normalizadas
    int RBINS = 15;
    double r_max = 3.0;
    double r_bin = r_max / RBINS;
    vector<double> R2_hist(RBINS, 0);
    int R2_count = 0;

    // Para eficiência, usar janela de ±10 vizinhos
    int WINDOW = 20;
    for (int i = 0; i < NS; i++) {
        double T = gammas[i];
        if (T < 100) continue;
        double density = log(T / (2*M_PI)) / (2*M_PI);

        for (int j = 1; j <= WINDOW && i+j < N; j++) {
            double delta = (gammas[i+j] - gammas[i]) * density;
            int bin = (int)(delta / r_bin);
            if (bin >= 0 && bin < RBINS) {
                R2_hist[bin]++;
            }
        }
        R2_count++;
    }

    // Normalizar: cada bin deveria ter R2_count * r_bin * R₂(r) pares
    printf("  %-8s %10s %10s %10s\n", "r", "Empirical", "GUE", "Delta");
    for (int b = 0; b < RBINS; b++) {
        double r = (b + 0.5) * r_bin;
        // Normalizar pelo número esperado de pares em [r, r+dr]
        // sob distribuição uniforme
        double expected = (double)R2_count * r_bin;
        double R2_emp = R2_hist[b] / expected;

        // GUE: R₂(r) = 1 - (sin πr / πr)²
        double sinc = (r < 0.001) ? 1.0 : sin(M_PI*r) / (M_PI*r);
        double R2_gue = 1.0 - sinc*sinc;

        printf("  %-8.2f %10.4f %10.4f %+10.4f\n",
               r, R2_emp, R2_gue, R2_emp - R2_gue);
    }

    // ═══════════════════════════════════════
    // PARTE 4: Nearest-neighbor spacing ratio
    // ═══════════════════════════════════════
    printf("\n── PARTE 4: Nearest-neighbor spacing ratio ──\n\n");
    printf("  <r> = <min(s_n, s_{n+1})/max(s_n, s_{n+1})>\n");
    printf("  GUE: <r> ≈ 0.5307\n");
    printf("  Poisson: <r> ≈ 0.3863 (= 2 ln 2 - 1)\n\n");

    double sum_r = 0;
    int n_ratios = 0;
    for (int i = 0; i < (int)spacings.size()-1; i++) {
        double r = min(spacings[i], spacings[i+1]) / max(spacings[i], spacings[i+1]);
        sum_r += r;
        n_ratios++;
    }
    double mean_r = sum_r / n_ratios;
    printf("  <r> medido = %.4f\n", mean_r);
    printf("  GUE:         0.5307  (distância: %.4f)\n", fabs(mean_r - 0.5307));
    printf("  Poisson:     0.3863  (distância: %.4f)\n", fabs(mean_r - 0.3863));
    printf("  Resultado:   %s\n\n",
           fabs(mean_r - 0.5307) < fabs(mean_r - 0.3863) ? "GUE ✅" : "Poisson ❌");

    // ═══════════════════════════════════════
    // PARTE 5: Number variance Σ²(L)
    // ═══════════════════════════════════════
    printf("── PARTE 5: Number Variance Σ²(L) ──\n\n");
    printf("  GUE: Σ²(L) = (2/π²)(ln(2πL) + γ_E + 1 - π/8)\n");
    printf("  Poisson: Σ²(L) = L\n\n");

    double euler_gamma = 0.5772156649;

    printf("  %-8s %10s %10s %10s\n", "L", "Empirical", "GUE", "Poisson");
    double L_vals[] = {0.5, 1.0, 2.0, 3.0, 5.0, 8.0, 10.0};
    for (double L : L_vals) {
        // Contar nº de espaçamentos normalizados em janelas de tamanho L
        // movendo janela ao longo da sequência
        int window_size = (int)(L * 10); // 10 pontos por unidade
        if (window_size < 1) window_size = 1;

        double sum_n2 = 0, sum_n = 0;
        int n_windows = 0;

        for (int i = 0; i + 1 < (int)spacings.size(); i++) {
            // Contar quantos espaçamentos cabem em [i, i+L]
            double cumul = 0;
            int count = 0;
            for (int j = i; j < (int)spacings.size(); j++) {
                cumul += spacings[j];
                if (cumul > L) break;
                count++;
            }
            sum_n += count;
            sum_n2 += count * count;
            n_windows++;
            if (n_windows > 50000) break; // limitar para velocidade
        }

        double mean_n = sum_n / n_windows;
        double var_n = sum_n2 / n_windows - mean_n * mean_n;

        // GUE: Σ²(L) = (2/π²)(ln(2πL) + γ + 1 - π/8)
        double sigma2_gue = (2.0/(M_PI*M_PI)) * (log(2*M_PI*L) + euler_gamma + 1.0 - M_PI/8.0);
        if (sigma2_gue < 0) sigma2_gue = 0.01;

        printf("  %-8.1f %10.4f %10.4f %10.4f\n", L, var_n, sigma2_gue, L);
    }

    // ═══════════════════════════════════════
    // RESUMO
    // ═══════════════════════════════════════
    printf("\n══ RESUMO: Consistência com Λ = 0 ══\n\n");
    printf("  | Métrica | Resultado | Consistente c/ GUE? |\n");
    printf("  |---------|-----------|--------------------|\n");
    printf("  | P(s) χ² | GUE=%.3f Poi=%.3f | %s |\n",
           chi2_gue, chi2_poi, chi2_gue < chi2_poi ? "SIM" : "NÃO");
    printf("  | <r> ratio | %.4f | %s |\n",
           mean_r, fabs(mean_r - 0.5307) < fabs(mean_r - 0.3863) ? "SIM" : "NÃO");
    printf("  | Λ status | Rodgers-Tao: Λ≥0 | — |\n");
    printf("  | RH ⟺ Λ=0 | Dados compat. | %s |\n",
           chi2_gue < chi2_poi ? "COMPATÍVEL" : "INCONCLUSIVO");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
