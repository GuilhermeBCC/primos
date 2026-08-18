// F7-CONTROLE: Decompor Curtose Mesoscala — Roda vs Crivo vs Genuíno
// Pesquisa de Guilherme Farias Lima
//
// A curtose em excesso (0.35-0.67) na mesoscala pode ser:
//   A) Efeito da roda mod 30 (sub-Poisson trivial)
//   B) Efeito do crivo (contribuição de primos pequenos)
//   C) Efeito genuíno (zeros da zeta?)
//
// Método:
//   1. Gerar primos reais → medir curtose
//   2. Gerar pseudo-primos na RODA (mesma φ(30)/30 por spoke, mas aleatório dentro) → medir curtose
//   3. Gerar pseudo-primos com crivo parcial (roda + densidade 1/ln(x)) → medir curtose
//   4. Comparar: se controles reproduzem curtose, é efeito da roda/crivo
//
// Compilar: g++ -O3 -march=native -o f7_controle.exe f7_controle_curtose.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <map>
#include <algorithm>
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

struct MesoStats {
    double mean, var, skew, kurt_exc;
    double var_over_mean;
    double chi2_per_df;
    double corr_lag1;
    int num_blocks;
};

MesoStats measure_mesoscale(const std::vector<bool>& bitmap, long long limit, int W) {
    MesoStats r = {};
    int num_blocks = (int)(limit / W);
    r.num_blocks = num_blocks;
    
    std::vector<int> counts(num_blocks);
    for (int b = 1; b < num_blocks; b++) {
        long long bstart = (long long)b * W;
        long long bend = bstart + W;
        for (long long i = bstart; i < bend && i <= limit; i++)
            if (bitmap[i]) counts[b]++;
    }
    
    int nb = num_blocks - 1;
    double s1 = 0, s2 = 0, s3 = 0, s4 = 0;
    for (int b = 1; b < num_blocks; b++) {
        double x = counts[b];
        s1 += x; s2 += x * x; s3 += x * x * x; s4 += x * x * x * x;
    }
    
    r.mean = s1 / nb;
    r.var = s2 / nb - r.mean * r.mean;
    double sd = sqrt(r.var);
    r.skew = (sd > 0) ? (s3 / nb - 3 * r.mean * r.var - r.mean * r.mean * r.mean) / (sd * sd * sd) : 0;
    r.kurt_exc = (r.var > 0) ? (s4 / nb - 4 * r.mean * s3 / nb + 6 * r.mean * r.mean * s2 / nb 
                  - 3 * r.mean * r.mean * r.mean * r.mean) / (r.var * r.var) - 3 : 0;
    r.var_over_mean = r.var / r.mean;
    
    // Correlação lag-1
    double bsx = 0, bsy = 0, bsxx = 0, bsyy = 0, bsxy = 0;
    for (int b = 1; b < num_blocks - 1; b++) {
        bsx += counts[b]; bsy += counts[b + 1];
        bsxx += (double)counts[b] * counts[b]; 
        bsyy += (double)counts[b + 1] * counts[b + 1];
        bsxy += (double)counts[b] * counts[b + 1];
    }
    int bnp = num_blocks - 2;
    double bmx = bsx / bnp, bmy = bsy / bnp;
    double bvx = bsxx / bnp - bmx * bmx, bvy = bsyy / bnp - bmy * bmy;
    r.corr_lag1 = (bvx > 0 && bvy > 0) ? (bsxy / bnp - bmx * bmy) / sqrt(bvx * bvy) : 0;
    
    // Chi2 vs Poisson
    std::map<int, int> hist;
    for (int b = 1; b < num_blocks; b++) hist[counts[b]]++;
    
    double chi2 = 0;
    int df = 0;
    for (auto& kv : hist) {
        int k = kv.first;
        int obs = kv.second;
        double log_pk = -r.mean + k * log(r.mean);
        for (int j = 2; j <= k; j++) log_pk -= log(j);
        double expected = exp(log_pk) * nb;
        if (expected > 5) {
            chi2 += (obs - expected) * (obs - expected) / expected;
            df++;
        }
    }
    r.chi2_per_df = (df > 0) ? chi2 / df : 0;
    
    return r;
}

void print_stats(const char* name, MesoStats& s, double poisson_skew, double poisson_kurt) {
    printf("  %-40s | %6.2f | %6.3f | %+6.3f (%+.3f) | %+6.3f (%+.3f) | %+7.3f | %7.1f\n",
           name, s.mean, s.var_over_mean, s.skew, s.skew - poisson_skew, 
           s.kurt_exc, s.kurt_exc - poisson_kurt, s.corr_lag1, s.chi2_per_df);
}

int main() {
    printf("==========================================================\n");
    printf("F7-CONTROLE: DECOMPOSIÇÃO DA CURTOSE MESOSCALA\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    long long LIMIT = 100000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    auto real_primes = sieve(LIMIT);
    printf("Primos: %d\n\n", (int)real_primes.size());
    
    std::vector<bool> real_bm(LIMIT + 1, false);
    for (int p : real_primes) real_bm[p] = true;
    
    // Coprime bitmap mod 30
    std::vector<bool> coprime30(LIMIT + 1, false);
    for (long long n = 1; n <= LIMIT; n++)
        if (n % 2 != 0 && n % 3 != 0 && n % 5 != 0) coprime30[n] = true;
    
    std::mt19937 rng(42);
    std::uniform_real_distribution<double> U(0.0, 1.0);
    
    // Testar em 3 escalas
    long long scales[] = {1000000, 10000000, 100000000};
    const char* snames[] = {"10^6", "10^7", "10^8"};
    
    for (int si = 0; si < 3; si++) {
        long long X = scales[si];
        if (X > LIMIT) break;
        
        int W = (int)(log((double)X) * log((double)X));
        
        printf("=== Escala %s, W=ln²(x)=%d ===\n\n", snames[si], W);
        printf("  %-40s | Mean   | V/M   | Skew (Δ)       | Kurt (Δ)       | CorrL1  | χ²/df\n", "População");
        printf("  %-40s-|--------|-------|----------------|----------------|---------|------\n", "----------------------------------------");
        
        // 1. PRIMOS REAIS
        auto s_real = measure_mesoscale(real_bm, X, W);
        double p_skew = 1.0 / sqrt(s_real.mean);
        double p_kurt = 1.0 / s_real.mean;
        print_stats("PRIMOS REAIS", s_real, p_skew, p_kurt);
        
        // 2. CONTROLE A: Poisson puro com λ = mean
        {
            rng.seed(42);
            std::vector<bool> bm(X + 1, false);
            double density = (double)s_real.mean * s_real.num_blocks / X;
            for (long long n = 2; n <= X; n++)
                if (U(rng) < density) bm[n] = true;
            auto s = measure_mesoscale(bm, X, W);
            print_stats("Ctrl A: Poisson puro", s, p_skew, p_kurt);
        }
        
        // 3. CONTROLE B: Aleatório nos spokes mod 30 (preserva roda)
        {
            rng.seed(123);
            std::vector<bool> bm(X + 1, false);
            // Ajustar densidade: #primos / #coprimos
            int total_coprime = 0;
            for (long long n = 7; n <= X; n++) if (coprime30[n]) total_coprime++;
            double adj_density = (double)s_real.mean * s_real.num_blocks / total_coprime;
            
            for (long long n = 7; n <= X; n++) {
                if (!coprime30[n]) continue;
                if (U(rng) < adj_density) bm[n] = true;
            }
            auto s = measure_mesoscale(bm, X, W);
            print_stats("Ctrl B: Aleatório nos spokes mod 30", s, p_skew, p_kurt);
        }
        
        // 4. CONTROLE C: Aleatório nos spokes com densidade 1/ln(x)
        {
            rng.seed(456);
            std::vector<bool> bm(X + 1, false);
            for (long long n = 7; n <= X; n++) {
                if (!coprime30[n]) continue;
                double local_d = (1.0 / log((double)n)) / (8.0 / 30.0);
                if (local_d > 1.0) local_d = 1.0;
                if (U(rng) < local_d) bm[n] = true;
            }
            auto s = measure_mesoscale(bm, X, W);
            print_stats("Ctrl C: Spokes + densidade 1/ln(x)", s, p_skew, p_kurt);
        }
        
        // 5. CONTROLE D: Crivo real até p=7 (elimina 2,3,5,7)
        {
            std::vector<bool> bm(X + 1, false);
            // Candidatos: coprimos a 210
            int count = 0;
            rng.seed(789);
            for (long long n = 11; n <= X; n++) {
                if (n % 2 == 0 || n % 3 == 0 || n % 5 == 0 || n % 7 == 0) continue;
                // Dentro dos coprimos a 210, amostrar com densidade correta
                double local_d = (1.0 / log((double)n)) / (48.0 / 210.0);
                if (local_d > 1.0) local_d = 1.0;
                if (U(rng) < local_d) { bm[n] = true; count++; }
            }
            auto s = measure_mesoscale(bm, X, W);
            print_stats("Ctrl D: Crivo até p=7 + aleatório", s, p_skew, p_kurt);
        }
        
        // 6. CONTROLE E: Crivo REAL até p=√X (primos reais!)
        //    mas embaralhados dentro de cada bloco
        {
            rng.seed(321);
            std::vector<bool> bm(X + 1, false);
            int num_b = (int)(X / W);
            
            for (int b = 1; b < num_b; b++) {
                long long bstart = (long long)b * W;
                long long bend = bstart + W;
                
                // Contar primos reais no bloco
                int np = 0;
                for (long long i = bstart; i < bend && i <= X; i++)
                    if (real_bm[i]) np++;
                
                // Posições coprimas a 30 no bloco
                std::vector<long long> positions;
                for (long long i = bstart; i < bend && i <= X; i++)
                    if (i > 1 && coprime30[i]) positions.push_back(i);
                
                // Embaralhar e colocar np
                std::shuffle(positions.begin(), positions.end(), rng);
                for (int i = 0; i < np && i < (int)positions.size(); i++)
                    bm[positions[i]] = true;
            }
            auto s = measure_mesoscale(bm, X, W);
            print_stats("Ctrl E: Embaralhados (mesma contagem/bloco)", s, p_skew, p_kurt);
        }
        
        printf("\n  Poisson teórico: V/M=1.000, Skew=%.3f, Kurt=%.3f\n\n", p_skew, p_kurt);
    }
    
    printf("\n==========================================================\n");
    printf("[VALIDACAO]\n");
    printf("hipotese: H4 — curtose mesoscala é genuína\n");
    printf("arquivo_teste: f7_controle_curtose.cpp\n");
    printf("nivel_rigor: R2 (controle experimental)\n");
    printf("criterio: Se Ctrl B/C/D reproduzem curtose → efeito da roda/crivo\n");
    printf("          Se só primos reais têm curtose → genuíno\n");
    
    return 0;
}
