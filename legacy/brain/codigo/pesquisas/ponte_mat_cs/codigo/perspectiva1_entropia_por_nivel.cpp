// Perspectiva 1: Decomposição da Entropia por Nível da Cascata
// Pesquisa de Guilherme Farias Lima
//
// Hipótese: A entropia dos primos por volta primorial DECRESCE a cada nível,
// e a taxa de decaimento revela ONDE a informação se concentra.
//
// Pergunta central: os 3.7 bits/volta na roda 210 -- de onde vêm?
// Quanto cada primo da cascata contribui para a imprevisibilidade?
//
// Compilar: g++ -O3 -march=native -o perspectiva1.exe perspectiva1_entropia_por_nivel.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>

// Primos pequenos para construção das rodas
static const int BASE_PRIMES[] = {2, 3, 5, 7, 11, 13, 17, 19, 23};
static const int NUM_BASES = 9;

// Gerar primos até limit via crivo simples
std::vector<int> sieve_primes(int limit) {
    std::vector<bool> is_prime(limit + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (int i = 2; i * i <= limit; i++)
        if (is_prime[i])
            for (int j = i * i; j <= limit; j += i)
                is_prime[j] = false;
    std::vector<int> primes;
    for (int i = 2; i <= limit; i++)
        if (is_prime[i]) primes.push_back(i);
    return primes;
}

// Calcular primorial P_k#
long long primorial(int k) {
    long long p = 1;
    for (int i = 0; i < k && i < NUM_BASES; i++)
        p *= BASE_PRIMES[i];
    return p;
}

// Verificar se n é coprimo com primorial até nível k
bool is_coprime_to_base(long long n, int level) {
    for (int i = 0; i < level && i < NUM_BASES; i++)
        if (n % BASE_PRIMES[i] == 0) return false;
    return true;
}

// Entropia de Shannon de uma distribuição
double shannon_entropy(const std::map<int, int>& counts, int total) {
    double H = 0.0;
    for (auto& kv : counts) {
        if (kv.second > 0) {
            double p = (double)kv.second / total;
            H -= p * log2(p);
        }
    }
    return H;
}

// Contar primos por volta (revolução) do primorial
// Uma volta = P_k# posições consecutivas
// Dentro de cada volta, contar quantos candidatos coprimos são primos
void analyze_level(int level, long long scan_limit) {
    long long pk = primorial(level);
    
    if (pk > scan_limit) {
        printf("  Nível %d: primorial %lld > scan_limit %lld, pulando\n", level, pk, scan_limit);
        return;
    }
    
    // Contar spokes (coprimos do primorial)
    int num_spokes = 0;
    for (long long i = 1; i <= pk; i++)
        if (is_coprime_to_base(i, level)) num_spokes++;
    
    // Gerar primos até scan_limit
    std::vector<int> primes = sieve_primes((int)scan_limit);
    
    // Para cada volta, contar quantos primos caem nela
    int num_revolutions = (int)(scan_limit / pk);
    if (num_revolutions < 10) {
        printf("  Nível %d: primorial %lld, apenas %d voltas, pulando\n", level, pk, num_revolutions);
        return;
    }
    
    // Histograma de (primos por volta)
    std::map<int, int> hist;
    int prime_idx = 0;
    
    // Pular primos que fazem parte da base
    while (prime_idx < (int)primes.size() && primes[prime_idx] <= BASE_PRIMES[level - 1])
        prime_idx++;
    
    double sum = 0, sum2 = 0;
    int count = 0;
    int min_primes = 999999, max_primes = 0;
    
    for (int rev = 0; rev < num_revolutions; rev++) {
        long long start = (long long)rev * pk + 1;
        long long end = start + pk - 1;
        if (end > scan_limit) break;
        
        int primes_in_rev = 0;
        while (prime_idx < (int)primes.size() && primes[prime_idx] <= end) {
            if (primes[prime_idx] >= start)
                primes_in_rev++;
            prime_idx++;
        }
        
        hist[primes_in_rev]++;
        sum += primes_in_rev;
        sum2 += (double)primes_in_rev * primes_in_rev;
        count++;
        if (primes_in_rev < min_primes) min_primes = primes_in_rev;
        if (primes_in_rev > max_primes) max_primes = primes_in_rev;
    }
    
    double mean = sum / count;
    double var = sum2 / count - mean * mean;
    double H = shannon_entropy(hist, count);
    double cv = sqrt(var) / mean;
    
    printf("\n");
    printf("  === Nível %d (primo %d, primorial %lld) ===\n", level, BASE_PRIMES[level - 1], pk);
    printf("  Spokes: %d | Voltas analisadas: %d\n", num_spokes, count);
    printf("  Primos/volta: média=%.2f, var=%.2f, min=%d, max=%d\n", mean, var, min_primes, max_primes);
    printf("  CV = %.4f | var/mean² = %.6f\n", cv, var / (mean * mean));
    printf("  ENTROPIA H = %.4f bits\n", H);
    printf("  Entropia máxima (uniforme em [%d,%d]) = %.4f bits\n", 
           min_primes, max_primes, log2(max_primes - min_primes + 1.0));
    printf("  Eficiência entrópica = %.2f%%\n", 100.0 * H / log2(max_primes - min_primes + 1.0));
    
    // Top 5 valores mais frequentes
    printf("  Distribuição (top 5):\n");
    std::vector<std::pair<int, int>> sorted_hist(hist.begin(), hist.end());
    std::sort(sorted_hist.begin(), sorted_hist.end(), 
              [](auto& a, auto& b) { return a.second > b.second; });
    for (int i = 0; i < 5 && i < (int)sorted_hist.size(); i++) {
        printf("    %d primos: %d voltas (%.1f%%)\n", 
               sorted_hist[i].first, sorted_hist[i].second,
               100.0 * sorted_hist[i].second / count);
    }
}

// ===== Perspectiva 2: Informação Mútua entre Gaps =====

void analyze_mutual_information(long long limit) {
    printf("\n\n========================================\n");
    printf("PERSPECTIVA 2: INFORMAÇÃO MÚTUA DOS GAPS\n");
    printf("========================================\n\n");
    
    std::vector<int> primes = sieve_primes((int)limit);
    
    // Calcular gaps
    int n = primes.size();
    std::vector<int> gaps(n - 1);
    for (int i = 0; i < n - 1; i++)
        gaps[i] = primes[i + 1] - primes[i];
    
    // Pular gaps iniciais (primos muito pequenos)
    int start = 100; // começar do 100º primo
    int ng = n - 1 - start;
    
    // === Correlação linear (Pearson) ===
    double sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (int i = start; i < n - 2; i++) {
        double x = gaps[i], y = gaps[i + 1];
        sx += x; sy += y;
        sxx += x * x; syy += y * y;
        sxy += x * y;
    }
    int npairs = n - 2 - start;
    double mx = sx / npairs, my = sy / npairs;
    double vx = sxx / npairs - mx * mx;
    double vy = syy / npairs - my * my;
    double cov = sxy / npairs - mx * my;
    double corr = cov / sqrt(vx * vy);
    
    printf("Gaps analisados: %d (primos de %d a %d)\n", npairs, primes[start], primes[n-1]);
    printf("Gap médio: %.2f\n", mx);
    printf("Correlação linear (Pearson) lag-1: %.6f\n", corr);
    printf("Correlação² (informação linear): %.8f\n", corr * corr);
    
    // === Informação Mútua via histograma 2D ===
    // Quantizar gaps em bins
    int max_gap = 0;
    for (int i = start; i < n - 1; i++)
        if (gaps[i] > max_gap) max_gap = gaps[i];
    
    // Bins de tamanho 2 (gaps são sempre pares exceto gap=1 entre 2,3)
    int bin_size = 2;
    int num_bins = max_gap / bin_size + 1;
    if (num_bins > 200) {
        bin_size = max_gap / 100 + 1;
        num_bins = max_gap / bin_size + 1;
    }
    
    // Histograma conjunto P(g_n, g_{n+1})
    std::vector<std::vector<int>> joint(num_bins, std::vector<int>(num_bins, 0));
    std::vector<int> margx(num_bins, 0), margy(num_bins, 0);
    
    for (int i = start; i < n - 2; i++) {
        int bx = gaps[i] / bin_size;
        int by = gaps[i + 1] / bin_size;
        if (bx >= num_bins) bx = num_bins - 1;
        if (by >= num_bins) by = num_bins - 1;
        joint[bx][by]++;
        margx[bx]++;
        margy[by]++;
    }
    
    // H(X), H(Y), H(X,Y)
    double Hx = 0, Hy = 0, Hxy = 0;
    for (int i = 0; i < num_bins; i++) {
        if (margx[i] > 0) { double p = (double)margx[i] / npairs; Hx -= p * log2(p); }
        if (margy[i] > 0) { double p = (double)margy[i] / npairs; Hy -= p * log2(p); }
    }
    for (int i = 0; i < num_bins; i++)
        for (int j = 0; j < num_bins; j++)
            if (joint[i][j] > 0) {
                double p = (double)joint[i][j] / npairs;
                Hxy -= p * log2(p);
            }
    
    double MI = Hx + Hy - Hxy; // Informação Mútua
    double MI_norm = MI / std::min(Hx, Hy); // Normalizada
    
    printf("\n--- Informação Mútua (bin_size=%d, %d bins) ---\n", bin_size, num_bins);
    printf("H(gap_n)     = %.4f bits\n", Hx);
    printf("H(gap_{n+1}) = %.4f bits\n", Hy);
    printf("H(gap_n, gap_{n+1}) = %.4f bits\n", Hxy);
    printf("I(gap_n ; gap_{n+1}) = %.6f bits\n", MI);
    printf("I normalizada = %.6f\n", MI_norm);
    printf("Correlação²  = %.8f\n", corr * corr);
    printf("\n");
    
    if (MI > corr * corr * 5) {
        printf(">>> SINAL: I.M. = %.1fx maior que correlação²!\n", MI / (corr * corr));
        printf(">>> Existe dependência NÃO-LINEAR entre gaps consecutivos.\n");
    } else {
        printf(">>> I.M. ≈ correlação². Dependência é essencialmente linear.\n");
    }
    
    // === Informação Mútua de ORDEM SUPERIOR: I(g_n; g_{n+1}, g_{n+2}) ===
    printf("\n--- Informação Mútua de Ordem Superior ---\n");
    
    // I(g_n; g_{n+1}, g_{n+2}) = H(g_n) + H(g_{n+1}, g_{n+2}) - H(g_n, g_{n+1}, g_{n+2})
    // Usar bins maiores para evitar esparsidade
    int bin3 = bin_size * 2; // bins maiores para 3D
    int nb3 = max_gap / bin3 + 1;
    if (nb3 > 50) { bin3 = max_gap / 25 + 1; nb3 = max_gap / bin3 + 1; }
    
    // H(g_{n+1}, g_{n+2})
    std::vector<std::vector<int>> joint2(nb3, std::vector<int>(nb3, 0));
    int ntriplets = n - 3 - start;
    for (int i = start; i < n - 3; i++) {
        int b1 = gaps[i + 1] / bin3; if (b1 >= nb3) b1 = nb3 - 1;
        int b2 = gaps[i + 2] / bin3; if (b2 >= nb3) b2 = nb3 - 1;
        joint2[b1][b2]++;
    }
    double H_yz = 0;
    for (int i = 0; i < nb3; i++)
        for (int j = 0; j < nb3; j++)
            if (joint2[i][j] > 0) {
                double p = (double)joint2[i][j] / ntriplets;
                H_yz -= p * log2(p);
            }
    
    // H(g_n, g_{n+1}, g_{n+2}) -- usar mapa para 3D esparso
    std::map<long long, int> triple_hist;
    for (int i = start; i < n - 3; i++) {
        int b0 = gaps[i] / bin3; if (b0 >= nb3) b0 = nb3 - 1;
        int b1 = gaps[i + 1] / bin3; if (b1 >= nb3) b1 = nb3 - 1;
        int b2 = gaps[i + 2] / bin3; if (b2 >= nb3) b2 = nb3 - 1;
        long long key = (long long)b0 * nb3 * nb3 + (long long)b1 * nb3 + b2;
        triple_hist[key]++;
    }
    double H_xyz = 0;
    for (auto& kv : triple_hist) {
        double p = (double)kv.second / ntriplets;
        H_xyz -= p * log2(p);
    }
    
    // H(g_n) com bins maiores
    std::vector<int> margx3(nb3, 0);
    for (int i = start; i < n - 3; i++) {
        int b = gaps[i] / bin3; if (b >= nb3) b = nb3 - 1;
        margx3[b]++;
    }
    double Hx3 = 0;
    for (int i = 0; i < nb3; i++)
        if (margx3[i] > 0) { double p = (double)margx3[i] / ntriplets; Hx3 -= p * log2(p); }
    
    double MI3 = Hx3 + H_yz - H_xyz;
    
    printf("bin_size=%d, %d bins, %d triplets\n", bin3, nb3, ntriplets);
    printf("H(g_n)              = %.4f bits\n", Hx3);
    printf("H(g_{n+1}, g_{n+2}) = %.4f bits\n", H_yz);
    printf("H(g_n, g_{n+1}, g_{n+2}) = %.4f bits\n", H_xyz);
    printf("I(g_n ; g_{n+1}, g_{n+2}) = %.6f bits\n", MI3);
    printf("I pairwise (mesmos bins)  = %.6f bits\n", MI * (bin3 * 1.0 / bin_size)); // rough
    printf("\n");
    
    if (MI3 > MI * 1.5) {
        printf(">>> SINAL: I.M. de ordem 3 é %.1fx maior que pairwise!\n", MI3 / MI);
        printf(">>> Existe informação NÃO capturada por correlação de pares.\n");
    } else {
        printf(">>> I.M. de ordem 3 ≈ pairwise. Sem sinal de ordem superior forte.\n");
    }
    
    // === Perspectiva 5 parcial: SPF dentro dos gaps ===
    printf("\n\n========================================\n");
    printf("PERSPECTIVA 5 (parcial): SPF DENTRO DOS GAPS\n");
    printf("========================================\n\n");
    
    // Para gaps de tamanho fixo, qual é o padrão de SPF?
    // Exemplo: para todos os gaps = 6, ver a sequência de SPFs
    
    // Primeiro, computar SPF para compostos no range
    int spf_limit = (int)std::min(limit, (long long)10000000);
    std::vector<int> spf(spf_limit + 1, 0);
    for (int i = 2; i <= spf_limit; i++) {
        if (spf[i] == 0) { // primo
            spf[i] = i;
            for (long long j = (long long)i * i; j <= spf_limit; j += i)
                if (spf[j] == 0) spf[j] = i;
        }
    }
    
    // Para cada gap, registrar a sequência de SPFs dos compostos internos
    // e medir se o SPF médio prediz o tamanho do gap
    printf("Análise SPF dentro dos gaps (primos até %d):\n\n", spf_limit);
    
    // Agrupar por tamanho de gap
    std::map<int, std::vector<double>> spf_mean_by_gap;
    std::map<int, int> gap_count;
    
    for (int i = 0; i < n - 1; i++) {
        if (primes[i + 1] > spf_limit) break;
        int g = gaps[i];
        if (g <= 1) continue;
        
        // SPFs dos compostos dentro do gap
        double spf_sum = 0;
        int spf_count = 0;
        int max_spf_in_gap = 0;
        for (int c = primes[i] + 1; c < primes[i + 1]; c++) {
            if (c <= spf_limit && spf[c] > 0) {
                spf_sum += spf[c];
                spf_count++;
                if (spf[c] > max_spf_in_gap) max_spf_in_gap = spf[c];
            }
        }
        if (spf_count > 0) {
            double mean_spf = spf_sum / spf_count;
            spf_mean_by_gap[g].push_back(mean_spf);
            gap_count[g]++;
        }
    }
    
    printf("  Gap | Count | SPF médio (média) | SPF médio (std)  | Ratio SPF/gap\n");
    printf("  ----|-------|-------------------|-----------------|-------------\n");
    
    for (auto& kv : spf_mean_by_gap) {
        int g = kv.first;
        auto& vals = kv.second;
        if (vals.size() < 10) continue;
        
        double s = 0, s2 = 0;
        for (double v : vals) { s += v; s2 += v * v; }
        double m = s / vals.size();
        double std_dev = sqrt(s2 / vals.size() - m * m);
        
        if (g <= 30 || g % 10 == 0) {
            printf("  %3d | %5d | %17.2f | %15.2f | %.4f\n", 
                   g, (int)vals.size(), m, std_dev, m / g);
        }
    }
    
    // Correlação entre gap_size e mean_spf
    double gs = 0, ss = 0, gss = 0, g2 = 0, s2c = 0;
    int total_gaps = 0;
    for (auto& kv : spf_mean_by_gap) {
        for (double v : kv.second) {
            gs += kv.first;
            ss += v;
            gss += kv.first * v;
            g2 += (double)kv.first * kv.first;
            s2c += v * v;
            total_gaps++;
        }
    }
    double mg = gs / total_gaps, ms = ss / total_gaps;
    double corr_spf = (gss / total_gaps - mg * ms) / 
                       (sqrt(g2 / total_gaps - mg * mg) * sqrt(s2c / total_gaps - ms * ms));
    
    printf("\n  Correlação (gap_size, SPF_médio) = %.6f\n", corr_spf);
    if (fabs(corr_spf) > 0.3)
        printf("  >>> SINAL: correlação significativa entre tamanho do gap e SPF médio!\n");
    else
        printf("  >>> Correlação fraca. SPF médio sozinho não prediz tamanho do gap.\n");
}

int main() {
    printf("============================================\n");
    printf("PERSPECTIVA 1: ENTROPIA POR NÍVEL DA CASCATA\n");
    printf("============================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    long long scan_limit = 10000000; // 10M — ajustar conforme necessário
    
    printf("Limite de varredura: %lld\n", scan_limit);
    
    // Nível 2: primorial 6 (2×3)
    // Nível 3: primorial 30 (2×3×5)
    // Nível 4: primorial 210 (2×3×5×7)
    // Nível 5: primorial 2310 (2×3×5×7×11)
    // Nível 6: primorial 30030 (2×3×5×7×11×13)
    
    for (int level = 2; level <= 7; level++) {
        analyze_level(level, scan_limit);
    }
    
    printf("\n\n============================================\n");
    printf("TABELA RESUMO: ENTROPIA vs NÍVEL\n");
    printf("============================================\n");
    printf("(Comparar H entre níveis para encontrar taxa de decaimento)\n");
    printf("Se H decresce como A/ln(P#), a imprevisibilidade tem lei.\n");
    printf("Se H decresce de forma irregular, os 'saltos' mostram\n");
    printf("onde a informação se concentra.\n");
    
    // Informação mútua
    analyze_mutual_information(scan_limit);
    
    printf("\n\n============================================\n");
    printf("VALIDAÇÃO\n");
    printf("============================================\n");
    printf("hipotese: A entropia por volta decresce a cada nivel e a\n");
    printf("          informacao mutua entre gaps revela dependencia\n");
    printf("          nao-linear nao capturada pela correlacao.\n");
    printf("arquivo_teorico: diagnostico_circulos.md\n");
    printf("arquivo_teste: perspectiva1_entropia_por_nivel.cpp\n");
    printf("nivel_rigor: R1\n");
    
    return 0;
}
