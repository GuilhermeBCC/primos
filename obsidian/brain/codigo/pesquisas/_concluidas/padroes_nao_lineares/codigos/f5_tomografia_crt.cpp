// F5: Tomografia Inversa — Fases CRT da Fita Real
// Pesquisa de Guilherme Farias Lima
//
// Hipótese H2: As fases efetivas (φ_p) dos primos que bombardeiam uma janela
// NÃO são independentes. Existe informação mútua I(φ_p; φ_q) entre fases de
// primos diferentes, e essa correlação inter-fases é a assinatura fina dos primos.
//
// Abordagem: Para cada janela [X, X+W]:
//   1. Para cada primo p ≤ √(X+W), calcular φ_p = X mod p (a "fase" de p na janela)
//   2. Medir se as fases {φ_p} têm correlação entre si
//   3. Comparar fases de janelas com muitos primos vs poucos primos
//
// Compilar: g++ -O3 -march=native -o f5_tomografia.exe f5_tomografia_crt.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>

std::vector<int> sieve(int limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (int i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (int j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    for (int i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back(i);
    return primes;
}

int main() {
    printf("==========================================================\n");
    printf("F5: TOMOGRAFIA INVERSA — FASES CRT DA FITA REAL\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    // Gerar primos
    int LIMIT = 10000000; // 10M
    auto all_primes = sieve(LIMIT);
    printf("Primos até %d: %d\n\n", LIMIT, (int)all_primes.size());
    
    // Primos "bombardeadores" — usados como fases CRT
    // Usar primos de 7 a 97 (25 primos, excluindo 2,3,5 que são a roda)
    std::vector<int> phase_primes;
    for (int p : all_primes)
        if (p >= 7 && p <= 97) phase_primes.push_back(p);
    
    int num_phases = phase_primes.size();
    printf("Primos de fase: %d (de %d a %d)\n", num_phases, phase_primes.front(), phase_primes.back());
    
    // Tamanho da janela
    int W = 210; // Uma revolução da roda mod 210
    int num_windows = (LIMIT - W) / W;
    printf("Janela W=%d, %d janelas\n\n", W, num_windows);
    
    // Para cada janela, calcular:
    //   - Número de primos na janela
    //   - Vetor de fases φ_p = X mod p para cada primo de fase
    //   - "Alinhamento" = fração dos spokes mod p que estão na posição 0 (exata divisibilidade)
    
    // Marcar primos
    std::vector<bool> is_prime(LIMIT + 1, false);
    for (int p : all_primes) is_prime[p] = true;
    
    // Dados por janela
    struct WindowData {
        int x_start;
        int num_primes;
        std::vector<int> phases; // φ_p para cada primo de fase
        double phase_alignment;  // métrica de "alinhamento de fases"
    };
    
    std::vector<WindowData> windows;
    
    for (int w = 0; w < num_windows; w++) {
        int x = 1000 + w * W; // começar de 1000 para estabilizar
        if (x + W > LIMIT) break;
        
        WindowData wd;
        wd.x_start = x;
        wd.num_primes = 0;
        
        // Contar primos na janela
        for (int i = x; i < x + W; i++)
            if (i > 1 && is_prime[i]) wd.num_primes++;
        
        // Calcular fases
        wd.phases.resize(num_phases);
        double alignment_sum = 0;
        for (int j = 0; j < num_phases; j++) {
            int p = phase_primes[j];
            wd.phases[j] = x % p;
            // Alinhamento: quão perto a fase está de 0 ou p-1
            // (fase 0 = p divide x, máximo bombardeio no início da janela)
            double normalized = (double)wd.phases[j] / p;
            // Distância circular ao zero
            double dist = std::min(normalized, 1.0 - normalized);
            alignment_sum += dist;
        }
        wd.phase_alignment = alignment_sum / num_phases;
        
        windows.push_back(wd);
    }
    
    printf("Janelas processadas: %d\n\n", (int)windows.size());
    
    // ===== ANÁLISE 1: Correlação entre fases e número de primos =====
    printf("===== ANÁLISE 1: FASES vs NÚMERO DE PRIMOS =====\n\n");
    
    // Para cada primo de fase, correlação entre φ_p e num_primes
    printf("  Primo | Corr(φ_p, #primos) | Corr(φ_p/p, #primos) | I.M.\n");
    printf("  ------|--------------------|-----------------------|-----\n");
    
    for (int j = 0; j < num_phases; j++) {
        int p = phase_primes[j];
        int n = windows.size();
        
        // Correlação
        double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
        for (auto& w : windows) {
            double x = (double)w.phases[j] / p; // normalizado [0,1)
            double y = w.num_primes;
            sx += x; sy += y;
            sxx += x * x; syy += y * y;
            sxy += x * y;
        }
        double mx = sx / n, my = sy / n;
        double vx = sxx / n - mx * mx;
        double vy = syy / n - my * my;
        double corr = (vx > 0 && vy > 0) ? (sxy / n - mx * my) / sqrt(vx * vy) : 0;
        
        // I.M. entre fase binned e #primos binned
        int phase_bins = p; // cada resíduo é um bin
        // Simplificar: binarizar (fase < p/2 vs >= p/2)
        int count[2][2] = {}; // [fase_bin][primos_bin]
        double median_primes = 0;
        std::vector<int> np_sorted;
        for (auto& w : windows) np_sorted.push_back(w.num_primes);
        std::sort(np_sorted.begin(), np_sorted.end());
        median_primes = np_sorted[np_sorted.size() / 2];
        
        for (auto& w : windows) {
            int fb = (w.phases[j] < p / 2) ? 0 : 1;
            int pb = (w.num_primes < median_primes) ? 0 : 1;
            count[fb][pb]++;
        }
        
        // I.M. 2x2
        double MI = 0;
        for (int a = 0; a < 2; a++) {
            int row_total = count[a][0] + count[a][1];
            for (int b = 0; b < 2; b++) {
                int col_total = count[0][b] + count[1][b];
                if (count[a][b] > 0 && row_total > 0 && col_total > 0) {
                    double pxy = (double)count[a][b] / n;
                    double px = (double)row_total / n;
                    double py = (double)col_total / n;
                    MI += pxy * log2(pxy / (px * py));
                }
            }
        }
        
        printf("  %5d | %+18.6f | %+21.6f | %.6f\n", p, corr * p, corr, MI);
    }
    
    // ===== ANÁLISE 2: Correlação ENTRE fases de diferentes primos =====
    printf("\n\n===== ANÁLISE 2: CORRELAÇÃO ENTRE FASES DE PRIMOS DIFERENTES =====\n");
    printf("(Se φ_p e φ_q são correlacionados, existe estrutura inter-primos)\n\n");
    
    // Medir I.M. entre pares de fases
    printf("  p₁ |  p₂ | Corr(φ_p1, φ_p2) | I.M.(φ_p1, φ_p2)\n");
    printf("  ---|-----|------------------|------------------\n");
    
    int significant_pairs = 0;
    double max_MI_pair = 0;
    int max_p1 = 0, max_p2 = 0;
    
    for (int j1 = 0; j1 < std::min(num_phases, 10); j1++) {
        for (int j2 = j1 + 1; j2 < std::min(num_phases, 10); j2++) {
            int p1 = phase_primes[j1], p2 = phase_primes[j2];
            int n = windows.size();
            
            // Correlação entre φ_p1/p1 e φ_p2/p2
            double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
            for (auto& w : windows) {
                double x = (double)w.phases[j1] / p1;
                double y = (double)w.phases[j2] / p2;
                sx += x; sy += y;
                sxx += x * x; syy += y * y;
                sxy += x * y;
            }
            double mx = sx / n, my = sy / n;
            double vx = sxx / n - mx * mx, vy = syy / n - my * my;
            double corr = (vx > 0 && vy > 0) ? (sxy / n - mx * my) / sqrt(vx * vy) : 0;
            
            // I.M. binarizada
            int count[2][2] = {};
            for (auto& w : windows) {
                int b1 = (w.phases[j1] < p1 / 2) ? 0 : 1;
                int b2 = (w.phases[j2] < p2 / 2) ? 0 : 1;
                count[b1][b2]++;
            }
            double MI = 0;
            for (int a = 0; a < 2; a++) {
                int rt = count[a][0] + count[a][1];
                for (int b = 0; b < 2; b++) {
                    int ct = count[0][b] + count[1][b];
                    if (count[a][b] > 0 && rt > 0 && ct > 0) {
                        double pxy = (double)count[a][b] / n;
                        double px = (double)rt / n;
                        double py = (double)ct / n;
                        MI += pxy * log2(pxy / (px * py));
                    }
                }
            }
            
            if (MI > max_MI_pair) { max_MI_pair = MI; max_p1 = p1; max_p2 = p2; }
            if (MI > 0.001) significant_pairs++;
            
            printf("  %3d | %3d | %+16.6f | %16.6f\n", p1, p2, corr, MI);
        }
    }
    
    printf("\n  Pares com I.M. > 0.001: %d\n", significant_pairs);
    printf("  Máxima I.M.: %.6f entre p=%d e p=%d\n", max_MI_pair, max_p1, max_p2);
    
    // ===== ANÁLISE 3: Comparar janelas ricas vs pobres em primos =====
    printf("\n\n===== ANÁLISE 3: JANELAS RICAS vs POBRES EM PRIMOS =====\n");
    printf("(As fases se comportam diferente quando há muitos vs poucos primos?)\n\n");
    
    // Separar top 10% e bottom 10%
    std::vector<WindowData*> sorted_windows;
    for (auto& w : windows) sorted_windows.push_back(&w);
    std::sort(sorted_windows.begin(), sorted_windows.end(),
              [](auto* a, auto* b) { return a->num_primes < b->num_primes; });
    
    int n10 = sorted_windows.size() / 10;
    
    printf("  Janelas pobres (bottom 10%%): %d windows, primos ≤ %d\n", n10, sorted_windows[n10-1]->num_primes);
    printf("  Janelas ricas  (top 10%%):    %d windows, primos ≥ %d\n\n", n10, sorted_windows[sorted_windows.size()-n10]->num_primes);
    
    printf("  Primo | Fase média (pobres) | Fase média (ricas) | Diferença | Significância\n");
    printf("  ------|---------------------|--------------------|-----------|---------------\n");
    
    for (int j = 0; j < std::min(num_phases, 15); j++) {
        int p = phase_primes[j];
        
        // Média das fases nas janelas pobres
        double sum_poor = 0, sum_rich = 0;
        double sum2_poor = 0, sum2_rich = 0;
        for (int i = 0; i < n10; i++) {
            double x = (double)sorted_windows[i]->phases[j] / p;
            sum_poor += x;
            sum2_poor += x * x;
        }
        for (int i = sorted_windows.size() - n10; i < (int)sorted_windows.size(); i++) {
            double x = (double)sorted_windows[i]->phases[j] / p;
            sum_rich += x;
            sum2_rich += x * x;
        }
        
        double mean_poor = sum_poor / n10;
        double mean_rich = sum_rich / n10;
        double var_poor = sum2_poor / n10 - mean_poor * mean_poor;
        double var_rich = sum2_rich / n10 - mean_rich * mean_rich;
        
        double diff = mean_rich - mean_poor;
        double se = sqrt(var_poor / n10 + var_rich / n10);
        double t_stat = (se > 0) ? diff / se : 0;
        
        const char* sig = (fabs(t_stat) > 3) ? "***" : (fabs(t_stat) > 2) ? "**" : (fabs(t_stat) > 1) ? "*" : "";
        
        printf("  %5d | %19.4f | %18.4f | %+9.4f | t=%+.1f %s\n",
               p, mean_poor, mean_rich, diff, t_stat, sig);
    }
    
    // ===== ANÁLISE 4: Alinhamento total vs primos =====
    printf("\n\n===== ANÁLISE 4: ALINHAMENTO TOTAL DE FASES vs PRIMOS =====\n\n");
    
    // Correlação entre phase_alignment e num_primes
    double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    int n = windows.size();
    for (auto& w : windows) {
        sx += w.phase_alignment; sy += w.num_primes;
        sxx += w.phase_alignment * w.phase_alignment;
        syy += (double)w.num_primes * w.num_primes;
        sxy += w.phase_alignment * w.num_primes;
    }
    double mx = sx / n, my = sy / n;
    double vx = sxx / n - mx * mx, vy = syy / n - my * my;
    double corr_align = (vx > 0 && vy > 0) ? (sxy / n - mx * my) / sqrt(vx * vy) : 0;
    
    printf("Correlação(alinhamento_médio, #primos) = %+.6f\n", corr_align);
    if (fabs(corr_align) > 0.1) {
        printf(">>> SINAL: O alinhamento de fases prediz o número de primos!\n");
    } else {
        printf(">>> Correlação fraca. Alinhamento médio não prediz #primos.\n");
    }
    
    // ===== VALIDAÇÃO =====
    printf("\n\n==========================================================\n");
    printf("VALIDAÇÃO\n");
    printf("==========================================================\n");
    printf("hipotese: H2 — correlação inter-fases CRT\n");
    printf("arquivo_teste: f5_tomografia_crt.cpp\n");
    printf("entrada: primos até %d, janelas de %d\n", LIMIT, W);
    printf("nivel_rigor: R1\n");
    printf("observacoes: fase φ_p = X mod p para janelas [X, X+W]\n");
    
    return 0;
}
