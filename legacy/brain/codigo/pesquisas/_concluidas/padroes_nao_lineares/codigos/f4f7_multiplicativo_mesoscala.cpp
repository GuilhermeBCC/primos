// F4 + F7: Coordenadas Multiplicativas + Distribuição na Mesoscala
// Pesquisa de Guilherme Farias Lima
//
// PERSPECTIVA 3 (F4): Ratios p_{n+1}/p_n e espaço logarítmico
//   Hipótese H3: Os ratios entre primos consecutivos têm estrutura
//   não-linear invisível a gaps aditivos.
//
// PERSPECTIVA 6 (F7): Distribuição completa na mesoscala
//   Hipótese H4: A distribuição de primos em janelas de tamanho ~ln²(x)
//   tem forma (skewness, curtose, caudas) que contém informação
//   além da variância.
//
// Compilar: g++ -O3 -march=native -o f4f7_mult_meso.exe f4f7_multiplicativo_mesoscala.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>
#include <random>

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

// ============================================================
// PARTE 1: COORDENADAS MULTIPLICATIVAS
// ============================================================

void analyze_multiplicative(const std::vector<int>& primes) {
    printf("==========================================================\n");
    printf("F4: COORDENADAS MULTIPLICATIVAS\n");
    printf("==========================================================\n\n");
    
    int n = primes.size();
    int start = 100; // pular primos muito pequenos
    
    // Ratios r_n = p_{n+1} / p_n
    std::vector<double> ratios(n - 1);
    std::vector<double> log_gaps(n - 1); // ln(p_{n+1}) - ln(p_n)
    std::vector<int> gaps(n - 1);
    
    for (int i = 0; i < n - 1; i++) {
        ratios[i] = (double)primes[i + 1] / primes[i];
        log_gaps[i] = log(primes[i + 1]) - log(primes[i]);
        gaps[i] = primes[i + 1] - primes[i];
    }
    
    // === 1A: Estatísticas dos ratios ===
    printf("--- 1A: Estatísticas dos ratios p_{n+1}/p_n ---\n\n");
    
    double sr = 0, sr2 = 0, sr3 = 0, sr4 = 0;
    int nr = n - 1 - start;
    for (int i = start; i < n - 1; i++) {
        double r = ratios[i];
        sr += r; sr2 += r * r; sr3 += r * r * r; sr4 += r * r * r * r;
    }
    double mr = sr / nr;
    double vr = sr2 / nr - mr * mr;
    double sdr = sqrt(vr);
    double skew_r = (sr3 / nr - 3 * mr * vr - mr * mr * mr) / (sdr * sdr * sdr);
    double kurt_r = (sr4 / nr - 4 * mr * sr3 / nr + 6 * mr * mr * sr2 / nr - 3 * mr * mr * mr * mr) / (vr * vr) - 3;
    
    printf("  Média:    %.8f (PNT prevê: 1 + 1/ln(p) ≈ 1 + %.6f)\n", mr, 1.0 / log(primes[n/2]));
    printf("  Std:      %.8f\n", sdr);
    printf("  Skewness: %+.4f (>0 = cauda direita pesada)\n", skew_r);
    printf("  Curtose:  %+.4f (>0 = caudas mais pesadas que Gaussiana)\n", kurt_r);
    printf("  Min:      %.8f (entre %d e %d)\n", *std::min_element(ratios.begin() + start, ratios.end()), 0, 0);
    printf("  Max:      %.8f\n\n", *std::max_element(ratios.begin() + start, ratios.end()));
    
    // === 1B: I.M. entre ratios consecutivos ===
    printf("--- 1B: Dependência entre ratios consecutivos ---\n\n");
    
    // Correlação linear entre r_n e r_{n+1}
    double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (int i = start; i < n - 2; i++) {
        double x = ratios[i], y = ratios[i + 1];
        sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
    }
    int np = n - 2 - start;
    double mx = sx / np, my = sy / np;
    double vx = sxx / np - mx * mx, vy = syy / np - my * my;
    double corr_ratio = (vx > 0 && vy > 0) ? (sxy / np - mx * my) / sqrt(vx * vy) : 0;
    
    // Comparar com correlação dos GAPS
    sx = sy = sxx = syy = sxy = 0;
    for (int i = start; i < n - 2; i++) {
        double x = gaps[i], y = gaps[i + 1];
        sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
    }
    mx = sx / np; my = sy / np;
    vx = sxx / np - mx * mx; vy = syy / np - my * my;
    double corr_gap = (vx > 0 && vy > 0) ? (sxy / np - mx * my) / sqrt(vx * vy) : 0;
    
    // Correlação dos LOG-GAPS
    sx = sy = sxx = syy = sxy = 0;
    for (int i = start; i < n - 2; i++) {
        double x = log_gaps[i], y = log_gaps[i + 1];
        sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
    }
    mx = sx / np; my = sy / np;
    vx = sxx / np - mx * mx; vy = syy / np - my * my;
    double corr_loggap = (vx > 0 && vy > 0) ? (sxy / np - mx * my) / sqrt(vx * vy) : 0;
    
    printf("  Correlação lag-1 (gaps aditivos):         %+.6f\n", corr_gap);
    printf("  Correlação lag-1 (ratios multiplicativos): %+.6f\n", corr_ratio);
    printf("  Correlação lag-1 (log-gaps):               %+.6f\n", corr_loggap);
    
    if (fabs(corr_ratio) > fabs(corr_gap) * 1.5) {
        printf("  >>> SINAL: Ratios têm correlação %.1f× maior que gaps!\n\n",
               fabs(corr_ratio) / fabs(corr_gap));
    } else if (fabs(corr_loggap) > fabs(corr_gap) * 1.5) {
        printf("  >>> SINAL: Log-gaps têm correlação %.1f× maior que gaps!\n\n",
               fabs(corr_loggap) / fabs(corr_gap));
    } else {
        printf("  >>> As 3 coordenadas dão correlações similares.\n\n");
    }
    
    // === 1C: I.M. entre ratios (mesma metodologia de F1) ===
    printf("--- 1C: I.M. entre ratios consecutivos ---\n\n");
    
    // Quantizar ratios em bins
    int ratio_bins = 100;
    double r_min = 1.0, r_max = 1.0;
    for (int i = start; i < n - 1; i++) {
        if (ratios[i] < r_min) r_min = ratios[i];
        if (ratios[i] > r_max) r_max = ratios[i];
    }
    double r_range = r_max - r_min;
    double bin_width = r_range / ratio_bins;
    
    std::map<int, int> hx, hy;
    std::map<long long, int> hxy;
    int total = 0;
    
    for (int i = start; i < n - 2; i++) {
        int bx = std::min((int)((ratios[i] - r_min) / bin_width), ratio_bins - 1);
        int by = std::min((int)((ratios[i + 1] - r_min) / bin_width), ratio_bins - 1);
        hx[bx]++; hy[by]++;
        hxy[(long long)bx * 10000 + by]++;
        total++;
    }
    
    double Hx = 0, Hy = 0, Hxy = 0;
    for (auto& kv : hx) if (kv.second > 0) { double p = (double)kv.second / total; Hx -= p * log2(p); }
    for (auto& kv : hy) if (kv.second > 0) { double p = (double)kv.second / total; Hy -= p * log2(p); }
    for (auto& kv : hxy) if (kv.second > 0) { double p = (double)kv.second / total; Hxy -= p * log2(p); }
    
    double MI_ratio = Hx + Hy - Hxy;
    
    printf("  H(ratio_n):              %.4f bits\n", Hx);
    printf("  H(ratio_n, ratio_{n+1}): %.4f bits\n", Hxy);
    printf("  I.M.(ratio):             %.6f bits\n", MI_ratio);
    printf("  I.M./corr²:              %.1f×\n", MI_ratio / (corr_ratio * corr_ratio));
    printf("  I.M./H(ratio):           %.2f%%\n\n", 100.0 * MI_ratio / Hx);
    
    // === 1D: Condicionar ratios por spoke (como fizemos com gaps) ===
    printf("--- 1D: I.M. de ratios CONDICIONAL por spoke ---\n\n");
    
    int spokes[] = {1, 7, 11, 13, 17, 19, 23, 29};
    std::map<int, std::vector<double>> ratios_by_trans;
    
    for (int i = start; i < n - 2; i++) {
        int s1 = primes[i] % 30;
        int s2 = primes[i + 1] % 30;
        int key = s1 * 100 + s2;
        ratios_by_trans[key].push_back(ratios[i]);
    }
    
    double total_MI_cond = 0;
    int total_cond_pairs = 0;
    
    for (auto& kv : ratios_by_trans) {
        auto& v = kv.second;
        if (v.size() < 200) continue;
        
        // I.M. dentro dessa transição
        int nv = v.size() - 1;
        std::map<int, int> lhx, lhy;
        std::map<long long, int> lhxy;
        
        for (int i = 0; i < nv; i++) {
            int bx = std::min((int)((v[i] - r_min) / bin_width), ratio_bins - 1);
            int by = std::min((int)((v[i + 1] - r_min) / bin_width), ratio_bins - 1);
            lhx[bx]++; lhy[by]++;
            lhxy[(long long)bx * 10000 + by]++;
        }
        
        double lHx = 0, lHy = 0, lHxy = 0;
        for (auto& k2 : lhx) if (k2.second > 0) { double p = (double)k2.second / nv; lHx -= p * log2(p); }
        for (auto& k2 : lhy) if (k2.second > 0) { double p = (double)k2.second / nv; lHy -= p * log2(p); }
        for (auto& k2 : lhxy) if (k2.second > 0) { double p = (double)k2.second / nv; lHxy -= p * log2(p); }
        
        double lMI = lHx + lHy - lHxy;
        total_MI_cond += lMI * nv;
        total_cond_pairs += nv;
    }
    
    double avg_MI_cond = total_MI_cond / total_cond_pairs;
    printf("  I.M. global (ratios):         %.6f bits\n", MI_ratio);
    printf("  I.M. condicional (por spoke):  %.6f bits\n", avg_MI_cond);
    printf("  Diferença (efeito roda):       %.6f bits (%.1f%%)\n",
           MI_ratio - avg_MI_cond, 100.0 * (MI_ratio - avg_MI_cond) / MI_ratio);
    
    if (avg_MI_cond > 0.01) {
        printf("  >>> SINAL: I.M. residual SOBREVIVE nas coordenadas multiplicativas!\n");
    } else {
        printf("  >>> Sem sinal residual. Também é Lemke-Oliver nos ratios.\n");
    }
}

// ============================================================
// PARTE 2: MESOSCALA
// ============================================================

void analyze_mesoscale(const std::vector<int>& primes, long long limit) {
    printf("\n\n==========================================================\n");
    printf("F7: DISTRIBUIÇÃO NA MESOSCALA\n");
    printf("==========================================================\n\n");
    
    // Bitmap
    std::vector<bool> is_p(limit + 1, false);
    for (int p : primes) is_p[p] = true;
    
    // Testar várias escalas
    long long scales[] = {1000000, 10000000, 100000000};
    const char* scale_names[] = {"10^6", "10^7", "10^8"};
    
    for (int si = 0; si < 3; si++) {
        long long X = scales[si];
        if (X > limit) break;
        
        int W = (int)(log((double)X) * log((double)X)); // ln²(x)
        int num_blocks = (int)(X / W);
        if (num_blocks < 100) continue;
        
        printf("--- Escala %s: W = ln²(x) = %d, %d blocos ---\n\n", scale_names[si], W, num_blocks);
        
        // Contar primos em cada bloco
        std::vector<int> counts(num_blocks);
        int pidx = 0;
        while (pidx < (int)primes.size() && primes[pidx] < W) pidx++; // pular primeiro bloco
        
        for (int b = 1; b < num_blocks; b++) {
            long long bstart = (long long)b * W;
            long long bend = bstart + W;
            counts[b] = 0;
            while (pidx < (int)primes.size() && primes[pidx] < bend) {
                if (primes[pidx] >= bstart) counts[b]++;
                pidx++;
            }
        }
        
        // Estatísticas
        double s1 = 0, s2 = 0, s3 = 0, s4 = 0;
        int nb = num_blocks - 1; // excluir primeiro bloco
        for (int b = 1; b < num_blocks; b++) {
            double x = counts[b];
            s1 += x; s2 += x * x; s3 += x * x * x; s4 += x * x * x * x;
        }
        
        double mean = s1 / nb;
        double var = s2 / nb - mean * mean;
        double sd = sqrt(var);
        double skew = (s3 / nb - 3 * mean * var - mean * mean * mean) / (sd * sd * sd);
        double kurt = (s4 / nb - 4 * mean * s3 / nb + 6 * mean * mean * s2 / nb - 3 * mean * mean * mean * mean) / (var * var) - 3;
        
        printf("  Média:       %.2f primos/bloco\n", mean);
        printf("  Std:         %.2f\n", sd);
        printf("  var/mean:    %.4f (Poisson: 1.0)\n", var / mean);
        printf("  var/mean²:   %.6f\n", var / (mean * mean));
        printf("  Skewness:    %+.4f (Poisson: 1/√λ = %.4f)\n", skew, 1.0 / sqrt(mean));
        printf("  Curtose exc: %+.4f (Poisson: 1/λ = %.4f)\n", kurt, 1.0 / mean);
        
        // Comparar com Poisson teórica
        double poisson_var = mean; // Poisson: var = mean
        double poisson_skew = 1.0 / sqrt(mean);
        double poisson_kurt = 1.0 / mean;
        
        printf("\n  Desvio da Poisson:\n");
        printf("    var/mean:  %.4f vs 1.0000 (diff = %+.4f, %.1f%%)\n",
               var / mean, var / mean - 1.0, 100.0 * (var / mean - 1.0));
        printf("    Skewness:  %+.4f vs %+.4f (diff = %+.4f)\n", skew, poisson_skew, skew - poisson_skew);
        printf("    Curtose:   %+.4f vs %+.4f (diff = %+.4f)\n\n", kurt, poisson_kurt, kurt - poisson_kurt);
        
        // Histograma da distribuição
        int minc = *std::min_element(counts.begin() + 1, counts.end());
        int maxc = *std::max_element(counts.begin() + 1, counts.end());
        
        printf("  Min primos/bloco: %d | Max: %d | Range: %d\n\n", minc, maxc, maxc - minc);
        
        // I.M. entre blocos consecutivos (mesoscala tem dependência?)
        double bsx = 0, bsy = 0, bsxx = 0, bsyy = 0, bsxy = 0;
        for (int b = 1; b < num_blocks - 1; b++) {
            double x = counts[b], y = counts[b + 1];
            bsx += x; bsy += y; bsxx += x * x; bsyy += y * y; bsxy += x * y;
        }
        int bnp = num_blocks - 2;
        double bmx = bsx / bnp, bmy = bsy / bnp;
        double bvx = bsxx / bnp - bmx * bmx, bvy = bsyy / bnp - bmy * bmy;
        double bcorr = (bvx > 0 && bvy > 0) ? (bsxy / bnp - bmx * bmy) / sqrt(bvx * bvy) : 0;
        
        // I.M. entre blocos consecutivos
        std::map<int, int> bhx, bhy;
        std::map<long long, int> bhxy;
        for (int b = 1; b < num_blocks - 1; b++) {
            bhx[counts[b]]++;
            bhy[counts[b + 1]]++;
            bhxy[(long long)counts[b] * 100000 + counts[b + 1]]++;
        }
        double bHx = 0, bHy = 0, bHxy = 0;
        for (auto& kv : bhx) if (kv.second > 0) { double p = (double)kv.second / bnp; bHx -= p * log2(p); }
        for (auto& kv : bhy) if (kv.second > 0) { double p = (double)kv.second / bnp; bHy -= p * log2(p); }
        for (auto& kv : bhxy) if (kv.second > 0) { double p = (double)kv.second / bnp; bHxy -= p * log2(p); }
        double bMI = bHx + bHy - bHxy;
        
        printf("  Correlação entre blocos consecutivos: %+.6f\n", bcorr);
        printf("  I.M. entre blocos consecutivos:       %.6f bits\n", bMI);
        printf("  I.M. / H(bloco):                      %.2f%%\n", 100.0 * bMI / bHx);
        
        if (bMI > 0.05) {
            printf("  >>> SINAL: Blocos consecutivos são DEPENDENTES na mesoscala!\n");
        } else {
            printf("  >>> Blocos mesoscala essencialmente independentes.\n");
        }
        
        // Teste de Gaussianidade via Shapiro-Wilk simplificado
        // Usar teste do qui-quadrado contra Poisson
        printf("\n  Teste χ² contra Poisson(λ=%.2f):\n", mean);
        double chi2 = 0;
        int df = 0;
        for (auto& kv : bhx) {
            int k = kv.first;
            int obs = kv.second;
            // Poisson: P(k) = e^{-λ} λ^k / k!
            double log_pk = -mean + k * log(mean);
            for (int j = 2; j <= k; j++) log_pk -= log(j);
            double expected = exp(log_pk) * nb;
            if (expected > 5) {
                chi2 += (obs - expected) * (obs - expected) / expected;
                df++;
            }
        }
        printf("    χ² = %.1f, df = %d, χ²/df = %.2f\n", chi2, df, chi2 / df);
        if (chi2 / df > 3) {
            printf("    >>> DESVIO SIGNIFICATIVO da Poisson!\n");
        } else if (chi2 / df > 1.5) {
            printf("    >>> Desvio moderado da Poisson.\n");
        } else {
            printf("    >>> Compatível com Poisson.\n");
        }
        
        printf("\n");
    }
}

int main() {
    long long LIMIT = 100000000LL; // 10^8
    printf("Gerando primos até %lld...\n", LIMIT);
    auto primes = sieve(LIMIT);
    printf("Total: %d primos\n\n", (int)primes.size());
    
    analyze_multiplicative(primes);
    analyze_mesoscale(primes, LIMIT);
    
    printf("\n==========================================================\n");
    printf("[VALIDACAO]\n");
    printf("hipotese: H3 (coord multiplicativas) + H4 (mesoscala)\n");
    printf("arquivo_teste: f4f7_multiplicativo_mesoscala.cpp\n");
    printf("entrada: primos ate %lld\n", LIMIT);
    printf("nivel_rigor: R1\n");
    
    return 0;
}
