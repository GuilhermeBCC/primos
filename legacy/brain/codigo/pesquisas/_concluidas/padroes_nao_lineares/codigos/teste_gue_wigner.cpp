// TESTE DECISIVO: Wigner Surmise + Momentos GUE + Transição de Escala
// Pesquisa de Guilherme Farias Lima
//
// Os primos são autovalores? Se sim, os gaps normalizados seguem GUE,
// não Poisson. Este teste mede:
//   A) Distribuição dos gaps normalizados vs Wigner/GUE/Poisson
//   B) Momentos M₂, M₃, M₄ na mesoscala vs previsões GUE
//   C) Transição de escala: em que W a variância passa de Poisson a GUE?
//
// Compilar: g++ -O3 -march=native -o teste_gue.exe teste_gue_wigner.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>

std::vector<int> sieve(long long limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (long long i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (long long j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    for (long long i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back((int)i);
    return primes;
}

const double PI = 3.14159265358979323846;

// Distribuições teóricas de gap normalizado
double poisson_pdf(double s) { return exp(-s); }
double wigner_goe_pdf(double s) { return (PI / 2.0) * s * exp(-PI * s * s / 4.0); }
double wigner_gue_pdf(double s) { return (32.0 / (PI * PI)) * s * s * exp(-4.0 * s * s / PI); }

int main() {
    printf("==========================================================\n");
    printf("TESTE DECISIVO: WIGNER SURMISE + MOMENTOS GUE\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    long long LIMIT = 100000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    auto primes = sieve(LIMIT);
    int n = primes.size();
    printf("Total: %d primos\n\n", n);
    
    // ===== PARTE A: DISTRIBUIÇÃO DE GAPS NORMALIZADOS =====
    printf("==========================================================\n");
    printf("PARTE A: GAPS NORMALIZADOS vs WIGNER/POISSON\n");
    printf("==========================================================\n\n");
    
    // Calcular gaps normalizados s_n = g_n / <g>_local
    // Usar janela de K primos vizinhos para estimar gap médio local
    int K = 100; // janela de suavização
    int start = K + 10;
    int end_idx = n - K - 10;
    
    std::vector<double> s_norm;
    
    for (int i = start; i < end_idx; i++) {
        // Gap médio local (média dos K gaps vizinhos)
        double sum = 0;
        for (int j = i - K/2; j < i + K/2 && j < n - 1; j++)
            sum += (primes[j + 1] - primes[j]);
        double mean_gap = sum / K;
        
        double gap = primes[i + 1] - primes[i];
        double s = gap / mean_gap;
        s_norm.push_back(s);
    }
    
    printf("Gaps normalizados calculados: %d\n", (int)s_norm.size());
    printf("Média de s: %.4f (deve ser ≈ 1.0)\n\n", 
           std::accumulate(s_norm.begin(), s_norm.end(), 0.0) / s_norm.size());
    
    // Histograma
    int num_bins = 50;
    double s_max = 4.0;
    double bin_w = s_max / num_bins;
    std::vector<int> hist(num_bins, 0);
    
    for (double s : s_norm) {
        int b = (int)(s / bin_w);
        if (b >= 0 && b < num_bins) hist[b]++;
    }
    
    // Chi2 contra cada distribuição teórica
    double chi2_poisson = 0, chi2_goe = 0, chi2_gue = 0;
    int df = 0;
    
    printf("  s       | Obs     | Poisson  | GOE      | GUE      \n");
    printf("  --------|---------|----------|----------|----------\n");
    
    for (int b = 0; b < num_bins; b++) {
        double s = (b + 0.5) * bin_w;
        double obs = (double)hist[b] / (s_norm.size() * bin_w); // density
        
        double exp_poisson = poisson_pdf(s);
        double exp_goe = wigner_goe_pdf(s);
        double exp_gue = wigner_gue_pdf(s);
        
        // Chi2 usando contagens
        double expected_count_p = exp_poisson * s_norm.size() * bin_w;
        double expected_count_goe = exp_goe * s_norm.size() * bin_w;
        double expected_count_gue = exp_gue * s_norm.size() * bin_w;
        
        if (expected_count_p > 5 && expected_count_goe > 5 && expected_count_gue > 5) {
            chi2_poisson += (hist[b] - expected_count_p) * (hist[b] - expected_count_p) / expected_count_p;
            chi2_goe += (hist[b] - expected_count_goe) * (hist[b] - expected_count_goe) / expected_count_goe;
            chi2_gue += (hist[b] - expected_count_gue) * (hist[b] - expected_count_gue) / expected_count_gue;
            df++;
        }
        
        if (b % 2 == 0) { // imprimir a cada 2 bins
            printf("  %.2f    | %.4f  | %.4f   | %.4f   | %.4f\n", s, obs, exp_poisson, exp_goe, exp_gue);
        }
    }
    
    printf("\n--- Teste χ² (df=%d) ---\n", df);
    printf("  vs Poisson: χ² = %.1f, χ²/df = %.1f\n", chi2_poisson, chi2_poisson / df);
    printf("  vs GOE:     χ² = %.1f, χ²/df = %.1f\n", chi2_goe, chi2_goe / df);
    printf("  vs GUE:     χ² = %.1f, χ²/df = %.1f\n\n", chi2_gue, chi2_gue / df);
    
    if (chi2_goe < chi2_poisson && chi2_goe < chi2_gue) {
        printf(">>> MELHOR FIT: GOE (χ²/df = %.1f)\n", chi2_goe / df);
    } else if (chi2_gue < chi2_poisson) {
        printf(">>> MELHOR FIT: GUE (χ²/df = %.1f)\n", chi2_gue / df);
    } else {
        printf(">>> MELHOR FIT: POISSON (χ²/df = %.1f)\n", chi2_poisson / df);
    }
    
    // Momentos da distribuição de gaps normalizados
    printf("\n--- Momentos dos gaps normalizados ---\n");
    double m1 = 0, m2 = 0, m3 = 0, m4 = 0;
    for (double s : s_norm) { m1 += s; m2 += s * s; m3 += s * s * s; m4 += s * s * s * s; }
    int ns = s_norm.size();
    m1 /= ns; m2 /= ns; m3 /= ns; m4 /= ns;
    
    // Momentos teóricos
    // Poisson: <s> = 1, <s²> = 2, <s³> = 6, <s⁴> = 24
    // GOE Wigner: <s> = 1, <s²> = 4/π, <s³> = ..., <s⁴> = ...
    // GUE: <s²> = 3π/16 ≈ 0.589
    
    printf("  <s>  = %.6f (Poisson: 1.000, GOE: 1.000, GUE: 0.938)\n", m1);
    printf("  <s²> = %.6f (Poisson: 2.000, GOE: %.3f, GUE: %.3f)\n", m2, 4.0/PI, 3.0*PI/16.0);
    printf("  <s³> = %.6f (Poisson: 6.000)\n", m3);
    printf("  <s⁴> = %.6f (Poisson: 24.000)\n", m4);
    printf("  var(s) = %.6f (Poisson: 1.000, GOE: %.3f)\n", m2 - m1*m1, 4.0/PI - 1);
    
    // Level spacing specific: P(0) 
    int gaps_zero = 0;
    for (double s : s_norm) if (s < 0.1) gaps_zero++;
    double p0 = (double)gaps_zero / s_norm.size() / 0.1;
    printf("\n  P(s→0) ≈ %.4f (Poisson: 1.000, GOE→0, GUE→0)\n", p0);
    printf("  Level repulsion: %s\n", p0 < 0.5 ? "SIM (como GOE/GUE)" : "NÃO (como Poisson)");
    
    // ===== PARTE B: MOMENTOS GUE NA MESOSCALA =====
    printf("\n\n==========================================================\n");
    printf("PARTE B: MOMENTOS NA MESOSCALA (ln²(x))\n");
    printf("==========================================================\n\n");
    
    // Bitmap
    std::vector<bool> is_prime(LIMIT + 1, false);
    for (int p : primes) is_prime[p] = true;
    
    long long scales[] = {10000000, 100000000};
    const char* snames[] = {"10^7", "10^8"};
    
    for (int si = 0; si < 2; si++) {
        long long X = scales[si];
        int W = (int)(log((double)X) * log((double)X));
        int num_blocks = (int)(X / W) - 1;
        
        printf("--- Escala %s, W=%d, blocos=%d ---\n\n", snames[si], W, num_blocks);
        
        std::vector<double> counts(num_blocks);
        for (int b = 1; b <= num_blocks; b++) {
            long long bstart = (long long)b * W;
            long long bend = bstart + W;
            int c = 0;
            for (long long i = bstart; i < bend && i <= X; i++)
                if (is_prime[i]) c++;
            counts[b - 1] = c;
        }
        
        // Momentos centrais
        double s1 = 0;
        for (double c : counts) s1 += c;
        double mu = s1 / num_blocks;
        
        double cm2 = 0, cm3 = 0, cm4 = 0;
        for (double c : counts) {
            double d = c - mu;
            cm2 += d * d;
            cm3 += d * d * d;
            cm4 += d * d * d * d;
        }
        cm2 /= num_blocks;
        cm3 /= num_blocks;
        cm4 /= num_blocks;
        
        double sigma = sqrt(cm2);
        double skew = cm3 / (sigma * sigma * sigma);
        double kurt = cm4 / (cm2 * cm2) - 3; // excesso
        
        // Previsões teóricas
        double var_poisson = mu;
        double var_gue = (2.0 / (PI * PI)) * mu * log(mu);
        
        // Para Gaussiana: skew = 0, kurt = 0
        // Para Poisson: skew = 1/√μ, kurt = 1/μ
        double skew_poisson = 1.0 / sqrt(mu);
        double kurt_poisson = 1.0 / mu;
        
        printf("  μ (média):          %.2f\n", mu);
        printf("  σ² (variância):     %.2f\n", cm2);
        printf("  var/mean:           %.4f (Poisson: 1.000)\n", cm2 / mu);
        printf("  var/var_GUE:        %.4f (GUE: 1.000)\n", cm2 / var_gue);
        printf("  Skewness:           %+.4f (Gaussiana: 0, Poisson: %+.4f)\n", skew, skew_poisson);
        printf("  Curtose excesso:    %+.4f (Gaussiana: 0, Poisson: %+.4f)\n", kurt, kurt_poisson);
        printf("\n");
        
        // M₃ e M₄ como previsão
        // Se GUE-Gaussiana: M₃ = 0, M₄ = 3·σ⁴
        double m4_gaussian = 3.0 * cm2 * cm2;
        printf("  M₄ observado:       %.1f\n", cm4);
        printf("  M₄ Gaussiano:       %.1f (3·σ⁴)\n", m4_gaussian);
        printf("  Ratio M₄/M₄_Gauss: %.4f (Gaussiana: 1.000)\n", cm4 / m4_gaussian);
        printf("\n");
    }
    
    // ===== PARTE C: TRANSIÇÃO DE ESCALA =====
    printf("\n==========================================================\n");
    printf("PARTE C: TRANSIÇÃO DE ESCALA (var/var_Poisson vs W)\n");
    printf("==========================================================\n\n");
    
    long long X = LIMIT;
    
    printf("  W      | var/mean   | var/var_GUE | Skew    | Kurt    | Regime\n");
    printf("  -------|------------|------------|---------|---------|-------\n");
    
    int test_windows[] = {6, 10, 20, 30, 50, 100, 200, 339, 500, 1000, 2000, 5000, 10000};
    
    for (int W : test_windows) {
        int nb = (int)(X / W) - 1;
        if (nb < 100) continue;
        // Limitar para performance
        if (nb > 500000) nb = 500000;
        
        double s1 = 0, s2 = 0, s3 = 0, s4 = 0;
        for (int b = 1; b <= nb; b++) {
            long long bstart = (long long)b * W;
            long long bend = bstart + W;
            if (bend > X) break;
            int c = 0;
            for (long long i = bstart; i < bend; i++)
                if (is_prime[i]) c++;
            double x = c;
            s1 += x; s2 += x * x; s3 += x * x * x; s4 += x * x * x * x;
        }
        
        double mu = s1 / nb;
        double var = s2 / nb - mu * mu;
        double sd = sqrt(var);
        double skew = (sd > 0) ? (s3 / nb - 3 * mu * var - mu * mu * mu) / (sd * sd * sd) : 0;
        double kurt = (var > 0) ? (s4 / nb - 4 * mu * s3 / nb + 6 * mu * mu * s2 / nb 
                       - 3 * mu * mu * mu * mu) / (var * var) - 3 : 0;
        
        double var_gue = (2.0 / (PI * PI)) * mu * log(mu);
        double vm = var / mu;
        double vg = var / var_gue;
        
        const char* regime;
        if (vm > 0.9) regime = "POISSON";
        else if (vg > 0.85 && vg < 1.15) regime = "GUE <<<";
        else if (vm < 0.5) regime = "SUB-GUE";
        else regime = "TRANSIÇÃO";
        
        printf("  %6d | %10.4f | %10.4f | %+7.3f | %+7.3f | %s\n", 
               W, vm, vg, skew, kurt, regime);
    }
    
    // ===== VALIDAÇÃO =====
    printf("\n\n==========================================================\n");
    printf("[VALIDACAO]\n");
    printf("hipotese: O padrao fino dos primos e GUE\n");
    printf("arquivo_teste: teste_gue_wigner.cpp\n");
    printf("entrada: primos ate %lld\n", LIMIT);
    printf("nivel_rigor: R2\n");
    printf("testes: Wigner surmise (gaps), momentos GUE (mesoscala),\n");
    printf("        transicao de escala (var vs W)\n");
    
    return 0;
}
