// SPF NOS GAPS: Sequência de menores fatores primos dentro dos gaps
//
// Hipótese: A sequência SPF dentro de um gap tem padrão que prediz
//   o tamanho do gap (o gap termina quando SPF(n) = n, i.e., primo).
// Predição: SPF médio dentro do gap correlaciona com tamanho do gap.
// Critério de sucesso: correlação SPF_pattern × gap_size > 0.3.
// Critério de fracasso: correlação < 0.1.
// Nível de rigor: R1
//
// g++ -O3 -march=native -std=c++17 spf_gaps.cpp -o spf_gaps.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
#include <map>
using namespace std;
using u64=uint64_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  SPF NOS GAPS: Menor Fator Primo como Variável Oculta\n");
    printf("  Perspectiva 5 do diagnóstico\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int LIMIT = 10000000; // 10⁷
    
    // Crivo + SPF
    vector<int> spf(LIMIT+1, 0); // spf[n] = menor fator primo de n
    for (int i = 2; i <= LIMIT; i++) {
        if (spf[i] == 0) { // i é primo
            spf[i] = i;
            if ((long long)i*i <= LIMIT)
                for (int j = i*i; j <= LIMIT; j += i)
                    if (spf[j] == 0) spf[j] = i;
        }
    }
    // Preencher compostos que faltaram
    for (int i = 2; i <= LIMIT; i++)
        if (spf[i] == 0) spf[i] = i; // primo

    // Primos
    vector<int> primes;
    for (int i = 2; i <= LIMIT; i++)
        if (spf[i] == i) primes.push_back(i);
    printf("  Primos até %d: %d\n", LIMIT, (int)primes.size());

    // ═══════════════════════════════════════
    // PARTE 1: SPF sequência dentro dos gaps
    // ═══════════════════════════════════════
    printf("\n── PARTE 1: Exemplos de sequências SPF nos gaps ──\n\n");

    printf("  %-6s %-10s %s\n", "Gap", "Primos", "Sequência SPF");
    int examples = 0;
    for (int i = 0; i < (int)primes.size()-1 && examples < 15; i++) {
        int g = primes[i+1] - primes[i];
        if (g >= 6) {
            printf("  g=%-4d [%d,%d] ", g, primes[i], primes[i+1]);
            for (int n = primes[i]+1; n < primes[i+1]; n++)
                printf("%d ", spf[n]);
            printf("\n");
            examples++;
        }
    }

    // ═══════════════════════════════════════
    // PARTE 2: Estatísticas SPF por tamanho de gap
    // ═══════════════════════════════════════
    printf("\n── PARTE 2: SPF médio e max por tamanho de gap ──\n\n");

    struct GapStats {
        int count;
        double sum_spf_mean, sum_spf_max, sum_spf_min;
        double sum_spf2_frac; // fração de compostos com spf=2
        double sum_spf_entropy;
    };
    map<int, GapStats> gap_stats;

    for (int i = 0; i < (int)primes.size()-1; i++) {
        int g = primes[i+1] - primes[i];
        if (g <= 1) continue;

        int n_composites = g - 1;
        if (n_composites == 0) continue;

        double sum_spf = 0, max_spf = 0, min_spf = 1e9;
        int count_spf2 = 0;
        map<int, int> spf_freq;

        for (int n = primes[i]+1; n < primes[i+1]; n++) {
            int s = spf[n];
            sum_spf += s;
            if (s > max_spf) max_spf = s;
            if (s < min_spf) min_spf = s;
            if (s == 2) count_spf2++;
            spf_freq[s]++;
        }

        double mean_spf = sum_spf / n_composites;
        double frac_spf2 = (double)count_spf2 / n_composites;

        // Entropia da distribuição SPF dentro do gap
        double entropy = 0;
        for (auto& [k, v] : spf_freq) {
            double p = (double)v / n_composites;
            if (p > 0) entropy -= p * log2(p);
        }

        auto& gs = gap_stats[g];
        gs.count++;
        gs.sum_spf_mean += mean_spf;
        gs.sum_spf_max += max_spf;
        gs.sum_spf_min += min_spf;
        gs.sum_spf2_frac += frac_spf2;
        gs.sum_spf_entropy += entropy;
    }

    printf("  %-6s %8s %10s %10s %10s %10s %10s\n",
           "Gap", "Count", "SPF_mean", "SPF_max", "SPF_min", "Frac(2)", "Entropy");

    for (auto& [g, gs] : gap_stats) {
        if (gs.count < 5 || g > 100) continue;
        printf("  %-6d %8d %10.2f %10.2f %10.2f %10.4f %10.3f\n",
               g, gs.count,
               gs.sum_spf_mean / gs.count,
               gs.sum_spf_max / gs.count,
               gs.sum_spf_min / gs.count,
               gs.sum_spf2_frac / gs.count,
               gs.sum_spf_entropy / gs.count);
    }

    // ═══════════════════════════════════════
    // PARTE 3: Correlação SPF features × gap size
    // ═══════════════════════════════════════
    printf("\n── PARTE 3: Correlação SPF features × tamanho do gap ──\n\n");

    // Para cada gap, calcular features e correlacionar com g
    vector<double> v_gap, v_spf_mean, v_spf_max, v_spf_entropy, v_frac2;

    for (int i = 0; i < (int)primes.size()-1; i++) {
        int g = primes[i+1] - primes[i];
        if (g <= 1) continue;

        int n_comp = g - 1;
        double sum_spf = 0, max_s = 0;
        int count2 = 0;
        map<int, int> freq;

        for (int n = primes[i]+1; n < primes[i+1]; n++) {
            int s = spf[n];
            sum_spf += s;
            if (s > max_s) max_s = s;
            if (s == 2) count2++;
            freq[s]++;
        }

        double ent = 0;
        for (auto& [k, v] : freq) {
            double p = (double)v / n_comp;
            if (p > 0) ent -= p * log2(p);
        }

        v_gap.push_back(g);
        v_spf_mean.push_back(sum_spf / n_comp);
        v_spf_max.push_back(max_s);
        v_spf_entropy.push_back(ent);
        v_frac2.push_back((double)count2 / n_comp);
    }

    // Pearson correlation
    auto pearson = [](const vector<double>& x, const vector<double>& y) -> double {
        int n = x.size();
        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int i=0;i<n;i++){sx+=x[i];sy+=y[i];sxx+=x[i]*x[i];syy+=y[i]*y[i];sxy+=x[i]*y[i];}
        double num = n*sxy - sx*sy;
        double den = sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));
        return den > 0 ? num/den : 0;
    };

    printf("  Feature           | Corr(feature, gap) | Interpretação\n");
    printf("  ──────────────────|───────────────────|──────────────\n");

    double r1 = pearson(v_gap, v_spf_mean);
    double r2 = pearson(v_gap, v_spf_max);
    double r3 = pearson(v_gap, v_spf_entropy);
    double r4 = pearson(v_gap, v_frac2);

    printf("  SPF_mean          | %+.4f             | %s\n", r1,
           fabs(r1) > 0.3 ? "FORTE" : fabs(r1) > 0.1 ? "Fraca" : "Nula");
    printf("  SPF_max           | %+.4f             | %s\n", r2,
           fabs(r2) > 0.3 ? "FORTE" : fabs(r2) > 0.1 ? "Fraca" : "Nula");
    printf("  SPF_entropy       | %+.4f             | %s\n", r3,
           fabs(r3) > 0.3 ? "FORTE" : fabs(r3) > 0.1 ? "Fraca" : "Nula");
    printf("  Frac(SPF=2)       | %+.4f             | %s\n", r4,
           fabs(r4) > 0.3 ? "FORTE" : fabs(r4) > 0.1 ? "Fraca" : "Nula");

    // ═══════════════════════════════════════
    // PARTE 4: O último SPF antes do primo
    // ═══════════════════════════════════════
    printf("\n── PARTE 4: Último SPF antes de cada primo ──\n\n");
    printf("  Se primos preferem certos SPF vizinhos, há sinal\n\n");

    map<int, int> last_spf_count;
    for (int i = 1; i < (int)primes.size(); i++) {
        int p = primes[i];
        if (p > 2) {
            int s = spf[p-1]; // composto imediatamente antes do primo
            last_spf_count[s]++;
        }
    }

    printf("  SPF(p-1) | Count | Fração | Esperado(1/ln)\n");
    int total = (int)primes.size() - 1;
    for (auto& [s, c] : last_spf_count) {
        if (c > total/100) // > 1%
            printf("  %-8d | %6d | %.4f | —\n", s, c, (double)c/total);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
