// F1 + F2: Histograma 2D de Gaps + I.M. Condicional por Spoke
// Pesquisa de Guilherme Farias Lima
//
// Objetivo: Decompor a I.M. de 0.334 bits entre gaps consecutivos para
// separar o efeito Lemke-Oliver (roda mod 30) do padrão genuíno.
//
// Se I.M. TOTAL = 0.334 bits, de onde vêm?
//   - Componente RODA: primos consecutivos evitam mesmo spoke → gaps pares dominam
//   - Componente FINO: dependência DENTRO do mesmo spoke → padrão genuíno
//
// Compilar: g++ -O3 -march=native -fopenmp -o f1_histograma2d.exe f1_histograma2d_gaps.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>

// Spokes mod 30 coprimos a {2,3,5}
static const int SPOKES_30[] = {1, 7, 11, 13, 17, 19, 23, 29};
static const int NUM_SPOKES = 8;

int spoke_index(int p) {
    int r = p % 30;
    for (int i = 0; i < NUM_SPOKES; i++)
        if (SPOKES_30[i] == r) return i;
    return -1; // não é spoke (primo 2, 3 ou 5)
}

// Crivo simples para gerar primos
std::vector<int> sieve(long long limit) {
    std::vector<bool> is_prime(limit + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (long long i = 2; i * i <= limit; i++)
        if (is_prime[i])
            for (long long j = i * i; j <= limit; j += i)
                is_prime[j] = false;
    std::vector<int> primes;
    for (long long i = 2; i <= limit; i++)
        if (is_prime[i]) primes.push_back((int)i);
    return primes;
}

double entropy(const std::map<int, int>& h, int total) {
    double H = 0;
    for (auto& kv : h) {
        if (kv.second > 0) {
            double p = (double)kv.second / total;
            H -= p * log2(p);
        }
    }
    return H;
}

double entropy_2d(const std::map<long long, int>& h, int total) {
    double H = 0;
    for (auto& kv : h) {
        if (kv.second > 0) {
            double p = (double)kv.second / total;
            H -= p * log2(p);
        }
    }
    return H;
}

struct MIResult {
    double Hx, Hy, Hxy, MI, MI_norm;
    double corr, corr2;
    int n_pairs;
};

MIResult compute_MI(const std::vector<int>& gaps, int bin_size) {
    MIResult r = {};
    int n = gaps.size();
    if (n < 2) return r;
    
    r.n_pairs = n - 1;
    
    // Correlação linear
    double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (int i = 0; i < n - 1; i++) {
        double x = gaps[i], y = gaps[i + 1];
        sx += x; sy += y;
        sxx += x * x; syy += y * y;
        sxy += x * y;
    }
    double mx = sx / r.n_pairs, my = sy / r.n_pairs;
    double vx = sxx / r.n_pairs - mx * mx;
    double vy = syy / r.n_pairs - my * my;
    if (vx > 0 && vy > 0) {
        r.corr = (sxy / r.n_pairs - mx * my) / sqrt(vx * vy);
        r.corr2 = r.corr * r.corr;
    }
    
    // I.M. via histograma 2D
    std::map<int, int> hx, hy;
    std::map<long long, int> hxy;
    
    for (int i = 0; i < n - 1; i++) {
        int bx = gaps[i] / bin_size;
        int by = gaps[i + 1] / bin_size;
        hx[bx]++;
        hy[by]++;
        hxy[(long long)bx * 100000 + by]++;
    }
    
    r.Hx = entropy(hx, r.n_pairs);
    r.Hy = entropy(hy, r.n_pairs);
    r.Hxy = entropy_2d(hxy, r.n_pairs);
    r.MI = r.Hx + r.Hy - r.Hxy;
    r.MI_norm = r.MI / std::min(r.Hx, r.Hy);
    
    return r;
}

int main() {
    printf("==========================================================\n");
    printf("F1+F2: HISTOGRAMA 2D + I.M. CONDICIONAL POR SPOKE\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    // Escala 10^8 para resultados mais robustos
    long long LIMIT = 100000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    
    auto primes = sieve(LIMIT);
    printf("Total de primos: %d\n\n", (int)primes.size());
    
    // Calcular gaps e spokes
    int n = primes.size();
    std::vector<int> gaps(n - 1);
    std::vector<int> spoke_of(n);
    
    for (int i = 0; i < n - 1; i++)
        gaps[i] = primes[i + 1] - primes[i];
    for (int i = 0; i < n; i++)
        spoke_of[i] = spoke_index(primes[i]);
    
    // Pular primos < 31 (antes da roda mod 30 estabilizar)
    int start = 0;
    while (start < n && primes[start] < 31) start++;
    
    // ===== PARTE 1: I.M. GLOBAL =====
    printf("===== PARTE 1: I.M. GLOBAL =====\n\n");
    
    std::vector<int> all_gaps(gaps.begin() + start, gaps.end());
    auto mi_global = compute_MI(all_gaps, 2);
    
    printf("Pares analisados: %d\n", mi_global.n_pairs);
    printf("Correlação lag-1: %.6f\n", mi_global.corr);
    printf("Correlação²:      %.8f\n", mi_global.corr2);
    printf("H(g_n):           %.4f bits\n", mi_global.Hx);
    printf("H(g_{n+1}):       %.4f bits\n", mi_global.Hy);
    printf("H(g_n, g_{n+1}):  %.4f bits\n", mi_global.Hxy);
    printf("I.M.:             %.6f bits\n", mi_global.MI);
    printf("I.M. / corr²:     %.1f×\n", mi_global.MI / mi_global.corr2);
    printf("I.M. / H(gap):    %.2f%%\n\n", 100.0 * mi_global.MI / mi_global.Hx);
    
    // ===== PARTE 2: I.M. POR PAR DE SPOKES (s_n, s_{n+1}) =====
    printf("===== PARTE 2: I.M. POR TRANSIÇÃO DE SPOKE =====\n");
    printf("(Separar efeito Lemke-Oliver do padrão genuíno)\n\n");
    
    // Separar gaps por par de spokes (spoke do primo atual, spoke do próximo)
    std::map<int, std::vector<int>> gaps_by_transition;
    
    for (int i = start; i < n - 2; i++) {
        int s1 = spoke_of[i];
        int s2 = spoke_of[i + 1];
        if (s1 < 0 || s2 < 0) continue;
        int key = s1 * 8 + s2;
        gaps_by_transition[key].push_back(gaps[i]);
    }
    
    printf("Spoke→Spoke | Count   | Corr     | I.M.     | I.M./corr² | Status\n");
    printf("------------|---------|----------|----------|------------|-------\n");
    
    double total_MI_conditional = 0;
    int total_conditional_pairs = 0;
    int transitions_with_signal = 0;
    
    for (auto& kv : gaps_by_transition) {
        int s1 = kv.first / 8, s2 = kv.first % 8;
        auto& g = kv.second;
        if (g.size() < 100) continue;
        
        auto mi = compute_MI(g, 2);
        double ratio = (mi.corr2 > 1e-10) ? mi.MI / mi.corr2 : 0;
        
        const char* status = "";
        if (mi.MI > 0.05 && ratio > 10) {
            status = "🔴 SINAL";
            transitions_with_signal++;
        } else if (mi.MI > 0.02) {
            status = "🟡 fraco";
        } else {
            status = "⚪ nulo";
        }
        
        printf("  %d→%d (%2d→%2d) | %7d | %+.5f | %.6f | %10.1f | %s\n",
               s1, s2, SPOKES_30[s1], SPOKES_30[s2],
               mi.n_pairs, mi.corr, mi.MI, ratio, status);
        
        total_MI_conditional += mi.MI * mi.n_pairs;
        total_conditional_pairs += mi.n_pairs;
    }
    
    double avg_MI_conditional = total_MI_conditional / total_conditional_pairs;
    
    printf("\n--- Resumo ---\n");
    printf("I.M. global:                    %.6f bits\n", mi_global.MI);
    printf("I.M. média condicional (spoke): %.6f bits\n", avg_MI_conditional);
    printf("Diferença (efeito roda):        %.6f bits (%.1f%% da I.M. global)\n",
           mi_global.MI - avg_MI_conditional,
           100.0 * (mi_global.MI - avg_MI_conditional) / mi_global.MI);
    printf("Transições com sinal:           %d / %d\n\n", 
           transitions_with_signal, (int)gaps_by_transition.size());
    
    if (avg_MI_conditional > 0.05) {
        printf(">>> RESULTADO: I.M. condicional = %.4f bits SOBREVIVE dentro de cada spoke.\n", avg_MI_conditional);
        printf(">>> O padrão NÃO é apenas Lemke-Oliver. Existe dependência genuína.\n");
    } else if (avg_MI_conditional > 0.01) {
        printf(">>> RESULTADO: I.M. condicional = %.4f bits — sinal fraco mas presente.\n", avg_MI_conditional);
        printf(">>> Parte da I.M. é Lemke-Oliver, parte pode ser genuína.\n");
    } else {
        printf(">>> RESULTADO: I.M. condicional ≈ 0. A I.M. global era INTEIRAMENTE Lemke-Oliver.\n");
        printf(">>> Sem padrão genuíno novo — hipótese H1 enfraquecida.\n");
    }
    
    // ===== PARTE 3: HISTOGRAMA 2D — TOP ANOMALIAS =====
    printf("\n\n===== PARTE 3: HISTOGRAMA 2D — ANOMALIAS =====\n\n");
    
    // Construir histograma 2D com bins de tamanho 2
    std::map<long long, int> hist2d;
    std::map<int, int> marg_x, marg_y;
    int total_pairs = 0;
    
    for (int i = start; i < n - 2; i++) {
        int gx = gaps[i] / 2;
        int gy = gaps[i + 1] / 2;
        hist2d[(long long)gx * 100000 + gy]++;
        marg_x[gx]++;
        marg_y[gy]++;
        total_pairs++;
    }
    
    // Calcular desvio observado/esperado para cada célula
    struct Anomaly {
        int gap_x, gap_y;
        int observed;
        double expected;
        double ratio; // observed/expected
        double zscore;
    };
    
    std::vector<Anomaly> anomalies;
    for (auto& kv : hist2d) {
        int gx = (int)(kv.first / 100000);
        int gy = (int)(kv.first % 100000);
        int obs = kv.second;
        
        double px = (double)marg_x[gx] / total_pairs;
        double py = (double)marg_y[gy] / total_pairs;
        double expected = px * py * total_pairs;
        
        if (expected > 10) { // só considerar células com estatística suficiente
            double ratio = obs / expected;
            double zscore = (obs - expected) / sqrt(expected);
            anomalies.push_back({gx * 2, gy * 2, obs, expected, ratio, zscore});
        }
    }
    
    // Ordenar por |z-score|
    std::sort(anomalies.begin(), anomalies.end(),
              [](auto& a, auto& b) { return fabs(a.zscore) > fabs(b.zscore); });
    
    printf("Top 20 anomalias (maior desvio observado/esperado):\n\n");
    printf("  g_n | g_{n+1} | Observado | Esperado | Ratio O/E |  Z-score | Tipo\n");
    printf("  ----|---------|-----------|----------|-----------|----------|-----\n");
    
    for (int i = 0; i < 20 && i < (int)anomalies.size(); i++) {
        auto& a = anomalies[i];
        const char* tipo = (a.ratio > 1) ? "EXCESSO" : "DEFICIT";
        printf("  %3d | %7d | %9d | %8.1f | %9.3f | %+8.1f | %s\n",
               a.gap_x, a.gap_y, a.observed, a.expected, a.ratio, a.zscore, tipo);
    }
    
    // Contar quantas anomalias significativas existem
    int sig5 = 0, sig10 = 0;
    for (auto& a : anomalies) {
        if (fabs(a.zscore) > 5) sig5++;
        if (fabs(a.zscore) > 10) sig10++;
    }
    printf("\nCélulas com |z| > 5:  %d\n", sig5);
    printf("Células com |z| > 10: %d\n", sig10);
    
    // ===== PARTE 4: MESMA ANÁLISE DENTRO DE UM SPOKE =====
    printf("\n\n===== PARTE 4: ANOMALIAS DENTRO DO SPOKE 1 (mod 30 ≡ 1) =====\n");
    printf("(Se anomalias aparecem DENTRO de um spoke, é padrão genuíno)\n\n");
    
    // Gaps entre primos consecutivos que AMBOS estão no spoke 1
    std::vector<int> gaps_spoke1;
    int last_spoke1 = -1;
    for (int i = start; i < n; i++) {
        if (spoke_of[i] == 0) { // spoke 1
            if (last_spoke1 >= 0) {
                gaps_spoke1.push_back(primes[i] - primes[last_spoke1]);
            }
            last_spoke1 = i;
        }
    }
    
    printf("Primos no spoke 1: ~%d, pares de gaps: %d\n\n", (int)gaps_spoke1.size(), (int)gaps_spoke1.size() - 1);
    
    if (gaps_spoke1.size() > 100) {
        auto mi_s1 = compute_MI(gaps_spoke1, 30); // bins maiores (gaps entre mesmos spokes são maiores)
        printf("Dentro do spoke 1:\n");
        printf("  Correlação lag-1: %.6f\n", mi_s1.corr);
        printf("  I.M.:             %.6f bits\n", mi_s1.MI);
        printf("  I.M. / corr²:     %.1f×\n", (mi_s1.corr2 > 1e-10) ? mi_s1.MI / mi_s1.corr2 : 0);
        printf("  H(gap):           %.4f bits\n\n", mi_s1.Hx);
        
        if (mi_s1.MI > 0.05) {
            printf("  >>> PADRÃO GENUÍNO DENTRO DO SPOKE 1!\n");
            printf("  >>> NÃO é Lemke-Oliver (que é entre spokes).\n");
        } else {
            printf("  >>> Sem sinal dentro do spoke 1.\n");
        }
    }
    
    // ===== VALIDAÇÃO =====
    printf("\n\n==========================================================\n");
    printf("VALIDAÇÃO\n");
    printf("==========================================================\n");
    printf("hipotese: h1_dependencia_nao_linear_gaps.md\n");
    printf("arquivo_teste: f1_histograma2d_gaps.cpp\n");
    printf("entrada: primos até %lld\n", LIMIT);
    printf("nivel_rigor: R1 → candidato R2\n");
    printf("resultado: ver seções acima\n");
    printf("status: analisar decomposição I.M. global vs condicional\n");
    
    return 0;
}
