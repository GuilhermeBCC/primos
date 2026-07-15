// TESTE DEFINITIVO: Number Variance Σ²(L) + Transição Fina + Escala 10⁹
// Pesquisa de Guilherme Farias Lima
//
// A Number Variance Σ²(L) é O diagnóstico padrão de RMT:
//   Σ²(L) = var(contagem de primos em janelas de tamanho L·<gap>)
//
// Previsões:
//   Poisson: Σ²(L) = L  (linear)
//   GUE:     Σ²(L) = (2/π²)[ln(2πL) + γ + 1 - π²/8]  (logarítmico)
//   GOE:     Σ²(L) = (2/π²)[ln(2πL) + γ + 1]  (logarítmico, ligeiramente maior)
//
// Se os primos seguem GUE/GOE, Σ²(L) deve crescer LOGARITMICAMENTE, não linearmente.
// Isso seria a evidência mais forte possível de que primos = autovalores.
//
// Compilar: g++ -O3 -march=native -o teste_sigma2.exe teste_number_variance.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>

const double PI = 3.14159265358979323846;
const double EULER_GAMMA = 0.5772156649015329;

std::vector<int> sieve(long long limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (long long i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (long long j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    primes.reserve(limit / 10);
    for (long long i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back((int)i);
    return primes;
}

// GUE number variance teórica
double sigma2_gue(double L) {
    if (L < 0.01) return L; // para L muito pequeno, = Poisson
    return (2.0 / (PI * PI)) * (log(2 * PI * L) + EULER_GAMMA + 1.0 - PI * PI / 8.0);
}

// GOE number variance teórica
double sigma2_goe(double L) {
    if (L < 0.01) return L;
    return (2.0 / (PI * PI)) * (log(2 * PI * L) + EULER_GAMMA + 1.0);
}

int main() {
    printf("==========================================================\n");
    printf("TESTE DEFINITIVO: NUMBER VARIANCE Σ²(L)\n");
    printf("Pesquisa de Guilherme Farias Lima\n");
    printf("==========================================================\n\n");
    
    // Escala 5×10⁸
    long long LIMIT = 500000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    auto primes = sieve(LIMIT);
    int n = primes.size();
    printf("Total: %d primos\n\n", n);
    
    // ===== PARTE 1: NUMBER VARIANCE Σ²(L) =====
    printf("==========================================================\n");
    printf("PARTE 1: NUMBER VARIANCE Σ²(L)\n");
    printf("==========================================================\n\n");
    
    // Medir Σ²(L) para vários L usando primos no range [X, X+R]
    // onde R é grande o suficiente para estatística
    // X escolhido longe de 0 para que a densidade seja estável
    
    // Usar primos entre 10⁸ e 5×10⁸
    long long X_start = 100000000LL;
    int idx_start = std::lower_bound(primes.begin(), primes.end(), (int)X_start) - primes.begin();
    int idx_end = n - 1;
    int n_usable = idx_end - idx_start;
    printf("Primos usáveis [10⁸, 5×10⁸]: %d\n", n_usable);
    
    // Gap médio local nessa região
    double mean_gap = (double)(primes[idx_end] - primes[idx_start]) / n_usable;
    printf("Gap médio: %.2f (ln(3×10⁸) = %.2f)\n\n", mean_gap, log(3e8));
    
    // L varia de 0.1 a 100 (em unidades de gap médio)
    double L_values[] = {0.1, 0.2, 0.3, 0.5, 0.7, 1.0, 1.5, 2.0, 3.0, 4.0, 5.0,
                         7.0, 10.0, 15.0, 20.0, 30.0, 50.0, 70.0, 100.0, 150.0, 200.0};
    int num_L = sizeof(L_values) / sizeof(L_values[0]);
    
    printf("  L       | W (inteiros) | Σ²_obs  | Σ²_Poisson | Σ²_GOE  | Σ²_GUE  | Σ²/Σ²_GUE | Regime\n");
    printf("  --------|-------------|---------|------------|---------|---------|-----------|-------\n");
    
    for (int li = 0; li < num_L; li++) {
        double L = L_values[li];
        int W = (int)(L * mean_gap + 0.5); // janela em inteiros
        if (W < 2) W = 2;
        
        // Contar primos em janelas de tamanho W, deslizando a cada W
        int num_windows = 0;
        double sum = 0, sum2 = 0;
        
        // Usar stepping de W/2 para mais estatística (janelas sobrepostas 50%)
        int step = std::max(W / 2, 1);
        
        int pidx = idx_start;
        for (long long x = X_start; x + W < LIMIT; x += step) {
            // Contar primos em [x, x+W)
            // Avançar pidx até x
            while (pidx < idx_end && primes[pidx] < x) pidx++;
            int count = 0;
            int j = pidx;
            while (j < idx_end && primes[j] < x + W) { count++; j++; }
            
            sum += count;
            sum2 += (double)count * count;
            num_windows++;
        }
        
        double mean = sum / num_windows;
        double var = sum2 / num_windows - mean * mean;
        
        // O L efetivo é mean (número médio de primos por janela)
        double L_eff = mean;
        
        double s2_poisson = L_eff;
        double s2_goe = sigma2_goe(L_eff);
        double s2_gue = sigma2_gue(L_eff);
        
        double ratio_gue = var / s2_gue;
        
        const char* regime;
        if (ratio_gue > 0.85 && ratio_gue < 1.15) regime = "GUE <<<";
        else if (var / L_eff > 0.9) regime = "POISSON";
        else if (var / L_eff < 0.5) regime = "SUB-GUE";
        else regime = "TRANSIÇÃO";
        
        printf("  %7.1f | %11d | %7.3f | %10.3f | %7.3f | %7.3f | %9.3f | %s\n",
               L, W, var, s2_poisson, s2_goe, s2_gue, ratio_gue, regime);
    }
    
    // ===== PARTE 2: TRANSIÇÃO FINA =====
    printf("\n\n==========================================================\n");
    printf("PARTE 2: TRANSIÇÃO FINA (W de 10 a 5000)\n");
    printf("==========================================================\n\n");
    
    printf("  W      | <n>    | var     | var/mean  | var/Σ²_GUE | Skew    | Kurt    | Regime\n");
    printf("  -------|--------|---------|-----------|------------|---------|---------|-------\n");
    
    int fine_W[] = {10, 15, 20, 30, 40, 50, 70, 100, 140, 200, 280, 400, 
                    560, 800, 1000, 1400, 2000, 2800, 4000, 5000};
    int num_fine = sizeof(fine_W) / sizeof(fine_W[0]);
    
    for (int wi = 0; wi < num_fine; wi++) {
        int W = fine_W[wi];
        int step = std::max(W, 1);
        
        double s1 = 0, s2 = 0, s3 = 0, s4 = 0;
        int nw = 0;
        
        int pidx = idx_start;
        for (long long x = X_start; x + W < LIMIT; x += step) {
            while (pidx < idx_end && primes[pidx] < x) pidx++;
            int count = 0;
            int j = pidx;
            while (j < idx_end && primes[j] < x + W) { count++; j++; }
            
            double c = count;
            s1 += c; s2 += c*c; s3 += c*c*c; s4 += c*c*c*c;
            nw++;
        }
        
        double mu = s1 / nw;
        double var = s2 / nw - mu * mu;
        double sd = sqrt(var);
        double skew = (sd > 0) ? (s3/nw - 3*mu*var - mu*mu*mu) / (sd*sd*sd) : 0;
        double kurt = (var > 0) ? (s4/nw - 4*mu*s3/nw + 6*mu*mu*s2/nw - 3*mu*mu*mu*mu) / (var*var) - 3 : 0;
        
        double s2_gue = sigma2_gue(mu);
        double ratio_gue = var / s2_gue;
        
        const char* regime;
        if (ratio_gue > 0.90 && ratio_gue < 1.10) regime = "GUE <<<";
        else if (var / mu > 0.95) regime = "POISSON";
        else if (ratio_gue > 1.10) regime = "ACIMA GUE";
        else regime = "TRANSIÇÃO";
        
        printf("  %6d | %6.1f | %7.2f | %9.4f | %10.3f | %+7.3f | %+7.3f | %s\n",
               W, mu, var, var/mu, ratio_gue, skew, kurt, regime);
    }
    
    // ===== PARTE 3: DIAGNÓSTICO Δ₃ (Dyson-Mehta) =====
    printf("\n\n==========================================================\n");
    printf("PARTE 3: Δ₃ DE DYSON-MEHTA\n");
    printf("==========================================================\n\n");
    
    // Δ₃(L) = min_{A,B} (1/L) ∫₀ᴸ [N(x) - Ax - B]² dx
    // Mede quão bem a contagem pode ser aproximada por uma reta
    // 
    // Poisson: Δ₃(L) = L/15
    // GUE: Δ₃(L) = (1/π²)[ln(2πL) + γ - 5/4 - π²/8]
    
    printf("  L_eff  | Δ₃_obs  | Δ₃_Poisson | Δ₃_GUE  | Δ₃/Δ₃_GUE | Regime\n");
    printf("  -------|---------|------------|---------|-----------|-------\n");
    
    double delta3_L_vals[] = {5, 10, 20, 50, 100};
    
    for (double L_target : delta3_L_vals) {
        int W = (int)(L_target * mean_gap + 0.5);
        int num_samples = std::min(50000, (int)((LIMIT - X_start - W) / W));
        
        double sum_delta3 = 0;
        int count_d3 = 0;
        
        for (int s = 0; s < num_samples; s++) {
            long long x = X_start + (long long)s * W;
            if (x + W >= LIMIT) break;
            
            // Encontrar primos na janela
            int lo = std::lower_bound(primes.begin() + idx_start, primes.begin() + idx_end, (int)x) - primes.begin();
            int hi = std::lower_bound(primes.begin() + lo, primes.begin() + idx_end, (int)(x + W)) - primes.begin();
            int L_actual = hi - lo;
            if (L_actual < 2) continue;
            
            // Normalizar posições a [0, L_actual]
            // x_i = (primes[lo+i] - primes[lo]) / mean_gap (em unidades de gap médio)
            
            // Calcular <x>, <x²>, <N>, <Nx>
            // N(x) = staircase function = i para x entre pos[i-1] e pos[i]
            // Δ₃ = (1/L) [<N²> - (<N>)² - (<Nx> - <N><x>)² / (<x²> - <x>²) × algo]
            
            // Versão simplificada: Δ₃ ≈ var(N) - [cov(N,x)]² / var(x)
            // onde N(x_i) = i e x_i = posição normalizada
            
            double sx = 0, sx2 = 0, sn = 0, sn2 = 0, snx = 0;
            for (int i = 0; i < L_actual; i++) {
                double xi = (double)(primes[lo + i] - primes[lo]) / mean_gap;
                double ni = i + 1;
                sx += xi; sx2 += xi * xi;
                sn += ni; sn2 += ni * ni;
                snx += ni * xi;
            }
            double mx = sx / L_actual, mn = sn / L_actual;
            double vx = sx2 / L_actual - mx * mx;
            double vn = sn2 / L_actual - mn * mn;
            double cov = snx / L_actual - mn * mx;
            
            double delta3 = (vx > 0) ? vn - cov * cov / vx : vn;
            delta3 /= L_actual; // normalizar
            
            sum_delta3 += delta3;
            count_d3++;
        }
        
        if (count_d3 == 0) continue;
        
        double d3_obs = sum_delta3 / count_d3;
        double d3_poisson = L_target / 15.0;
        double d3_gue = (1.0 / (PI * PI)) * (log(2 * PI * L_target) + EULER_GAMMA - 5.0/4.0 - PI*PI/8.0);
        if (d3_gue < 0) d3_gue = 0.01; // evitar negativo para L pequeno
        
        double ratio_gue_d3 = d3_obs / d3_gue;
        
        const char* regime;
        if (ratio_gue_d3 > 0.7 && ratio_gue_d3 < 1.3) regime = "GUE <<<";
        else if (d3_obs / d3_poisson > 0.8) regime = "POISSON";
        else regime = "TRANSIÇÃO";
        
        printf("  %6.0f | %7.3f | %10.3f | %7.3f | %9.3f | %s\n",
               L_target, d3_obs, d3_poisson, d3_gue, ratio_gue_d3, regime);
    }
    
    // ===== PARTE 4: REPULSÃO DE NÍVEL — DETALHADO =====
    printf("\n\n==========================================================\n");
    printf("PARTE 4: DISTRIBUIÇÃO DE GAPS — P(s) DETALHADO\n");
    printf("==========================================================\n\n");
    
    // Usar gaps normalizados pelo gap médio LOCAL (janela de 500 primos)
    int K = 500;
    
    // Histograma fino
    int nbins = 100;
    double smax = 5.0;
    double bw = smax / nbins;
    std::vector<long long> hist(nbins, 0);
    long long total_gaps = 0;
    
    for (int i = idx_start + K; i < idx_end - K; i++) {
        // Gap médio local
        double mean_local = 0;
        for (int j = i - K/2; j < i + K/2 && j < idx_end; j++)
            mean_local += (primes[j+1] - primes[j]);
        mean_local /= K;
        
        double s = (primes[i+1] - primes[i]) / mean_local;
        int b = (int)(s / bw);
        if (b >= 0 && b < nbins) hist[b]++;
        total_gaps++;
    }
    
    // Level spacing ratio (LSR) — mais robusto que Wigner
    // r_n = min(g_n, g_{n+1}) / max(g_n, g_{n+1})
    // Poisson: <r> = 2ln(2) - 1 ≈ 0.386
    // GOE: <r> ≈ 0.536
    // GUE: <r> ≈ 0.603
    
    double sum_r = 0;
    int n_r = 0;
    for (int i = idx_start + 1; i < idx_end - 1; i++) {
        int g1 = primes[i] - primes[i-1];
        int g2 = primes[i+1] - primes[i];
        if (g1 > 0 && g2 > 0) {
            double r = (double)std::min(g1, g2) / std::max(g1, g2);
            sum_r += r;
            n_r++;
        }
    }
    double mean_r = sum_r / n_r;
    
    printf("Level Spacing Ratio <r>:\n");
    printf("  Observado: %.6f\n", mean_r);
    printf("  Poisson:   %.6f (2ln2 - 1)\n", 2*log(2) - 1);
    printf("  GOE:       ≈ 0.536\n");
    printf("  GUE:       ≈ 0.603\n\n");
    
    if (mean_r > 0.53) printf("  >>> REGIME: GOE/GUE\n");
    else if (mean_r > 0.45) printf("  >>> REGIME: ENTRE Poisson e GOE\n");
    else printf("  >>> REGIME: POISSON\n");
    
    // P(s) para s pequeno
    printf("\n  P(s) para s pequeno (repulsão de nível):\n");
    printf("  s       | P_obs    | P_Poisson | P_GOE   | P_GUE\n");
    printf("  --------|----------|-----------|---------|-------\n");
    for (int b = 0; b < 15; b++) {
        double s = (b + 0.5) * bw;
        double p_obs = (double)hist[b] / (total_gaps * bw);
        double p_poi = exp(-s);
        double p_goe = (PI/2) * s * exp(-PI*s*s/4);
        double p_gue = (32/(PI*PI)) * s*s * exp(-4*s*s/PI);
        printf("  %.3f   | %.5f  | %.5f   | %.5f | %.5f\n", s, p_obs, p_poi, p_goe, p_gue);
    }
    
    // ===== VALIDAÇÃO =====
    printf("\n\n==========================================================\n");
    printf("[VALIDACAO]\n");
    printf("hipotese: O padrao fino dos primos segue estatistica GUE/GOE\n");
    printf("arquivo_teste: teste_number_variance.cpp\n");
    printf("escala: 5×10^8 (%d primos)\n", n);
    printf("diagnosticos: Σ²(L), Δ₃(L), P(s), <r> (LSR)\n");
    printf("nivel_rigor: R2-R3\n");
    
    return 0;
}
