// REVALIDAÇÃO: Fita mod 2 vs mod 6 vs mod 30 vs Nenhuma
// Compara estatísticas de gaps, R_crivo, memória e performance
// para isolar o que cada nível de roda contribui.
//
// g++ -O3 -march=native -std=c++17 fita_comparacao.cpp -o fita_comparacao.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
#include <numeric>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

// ════════════════════════════════════════════════════
// Estrutura de roda genérica
// ════════════════════════════════════════════════════
struct Wheel {
    int modulus;                  // 1, 2, 6, 30
    vector<int> residues;        // resíduos coprimos
    int n_spokes;                // = residues.size()
    const char* name;

    // Gaps entre spokes consecutivos (para a fita)
    vector<int> spoke_gaps;

    void init() {
        n_spokes = (int)residues.size();
        spoke_gaps.clear();
        for (int i = 0; i < n_spokes; i++) {
            int next = (i + 1) % n_spokes;
            int gap = residues[next] - residues[i];
            if (gap <= 0) gap += modulus;
            spoke_gaps.push_back(gap);
        }
    }

    // Verificar se n está em um spoke
    bool is_candidate(u64 n) const {
        int r = (int)(n % modulus);
        for (int s : residues) if (r == s) return true;
        return false;
    }
};

struct GapStats {
    double var_mean2;  // var/mean²
    double mean_gap;
    u64 n_gaps;
    double autocorr_lag1;
};

GapStats compute_stats(const vector<u64>& pts) {
    GapStats s = {0,0,0,0};
    if (pts.size() < 100) return s;

    vector<double> gaps;
    for (size_t i = 1; i < pts.size(); i++)
        gaps.push_back((double)(pts[i] - pts[i-1]));

    s.n_gaps = gaps.size();
    double sum = 0, sum2 = 0;
    for (double g : gaps) { sum += g; sum2 += g*g; }
    s.mean_gap = sum / s.n_gaps;
    double var = sum2 / s.n_gaps - s.mean_gap * s.mean_gap;
    s.var_mean2 = var / (s.mean_gap * s.mean_gap);

    // Autocorrelação lag-1
    double ac_num = 0, ac_den = 0;
    double mg = s.mean_gap;
    for (size_t i = 0; i < gaps.size()-1; i++) {
        ac_num += (gaps[i]-mg)*(gaps[i+1]-mg);
        ac_den += (gaps[i]-mg)*(gaps[i]-mg);
    }
    s.autocorr_lag1 = ac_num / max(ac_den, 1e-30);
    return s;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════\n");
    printf("  COMPARAÇÃO: Fita sem roda vs mod 2 vs mod 6 vs mod 30\n");
    printf("════════════════════════════════════════════════════════════\n\n");

    // Definir as 4 rodas
    Wheel wheels[4];

    // Roda "nenhuma" (mod 1): todo inteiro é candidato
    wheels[0] = {1, {0}, 0, "NENHUMA (mod 1)"};
    wheels[0].init();

    // Roda mod 2: apenas ímpares
    wheels[1] = {2, {1}, 0, "mod 2 (1 spoke)"};
    wheels[1].init();

    // Roda mod 6: resíduos 1, 5
    wheels[2] = {6, {1, 5}, 0, "mod 6 (2 spokes)"};
    wheels[2].init();

    // Roda mod 30: resíduos 1,7,11,13,17,19,23,29
    wheels[3] = {30, {1,7,11,13,17,19,23,29}, 0, "mod 30 (8 spokes)"};
    wheels[3].init();

    // ════════════════════════════════════════════════════
    // PARTE 0: Anatomia das rodas
    // ════════════════════════════════════════════════════
    printf("── PARTE 0: Anatomia das Rodas ──\n\n");
    printf("  %-22s %6s %8s %10s %12s %12s\n",
           "Roda","Spokes","Modulus","φ/mod","Bits/inteiro","Gaps padrão");

    for (int w = 0; w < 4; w++) {
        auto& W = wheels[w];
        double ratio = (double)W.n_spokes / W.modulus;
        printf("  %-22s %6d %8d %10.4f %12.4f    ",
               W.name, W.n_spokes, W.modulus, ratio, ratio);
        for (int i = 0; i < min((int)W.spoke_gaps.size(), 10); i++)
            printf("%d ", W.spoke_gaps[i]);
        printf("\n");
    }

    // Compressão
    printf("\n  Compressão (menos bits = menos memória):\n");
    for (int w = 0; w < 4; w++) {
        double bpi = (double)wheels[w].n_spokes / wheels[w].modulus;
        printf("    %-22s %.4f bits/inteiro  (%.1f%% do tamanho sem roda)\n",
               wheels[w].name, bpi, bpi * 100);
    }

    // ════════════════════════════════════════════════════
    // PARTE 1: Crivo até 10⁹ e medição
    // ════════════════════════════════════════════════════
    printf("\n── PARTE 1: Crivo até 10⁹ — Medição Completa ──\n\n");

    const u64 LIMIT = 1000000000ULL;  // 10⁹
    u64 sq = (u64)sqrt((double)LIMIT) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for (u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // Janela centralizada em 10⁹
    const u64 CENTER = LIMIT;
    const u64 WINDOW = 10000000ULL;  // 10⁷ janela
    u64 lo = CENTER - WINDOW/2;
    u64 hi = lo + WINDOW;

    // Encontrar primos na janela
    u64 seg_len = hi - lo;
    vector<bool> sieve(seg_len, true);
    for (u32 p : sp) {
        u64 start = ((lo+p-1)/p)*p;
        if (start == (u64)p) start += p;
        for (u64 j = start; j < hi; j += p) sieve[j-lo] = false;
    }
    vector<u64> primes;
    for (u64 i = 0; i < seg_len; i++) if(sieve[i]) primes.push_back(lo+i);
    printf("  Primos na janela [%.0e ± 5M]: %llu\n\n",
           (double)CENTER, (unsigned long long)primes.size());

    // Para cada roda: medir R_primos na roda e R_pseudo na roda
    printf("  %-22s %10s %10s %10s %10s %10s\n",
           "Roda","R_primos","R_pseudo","R_crivo","Autocorr","MeanGap");
    printf("  %-22s %10s %10s %10s %10s %10s\n",
           "─────────────────────","─────────","─────────","─────────","─────────","─────────");

    mt19937_64 rng(42);

    for (int w = 0; w < 4; w++) {
        auto& W = wheels[w];

        // Gaps REAIS dos primos (na escala natural, não na escala da roda)
        auto real_stats = compute_stats(primes);

        // Agora medir gaps dos primos VISTOS PELA RODA
        // Na roda, os gaps são medidos entre posições de candidatos, não inteiros
        // Mas para R_crivo, comparamos gaps reais vs pseudo na mesma roda

        // Pseudo-aleatório na roda: mesma densidade, posições aleatórias nos spokes
        double density = (double)primes.size() / WINDOW;
        double spoke_prob = density * W.modulus / W.n_spokes;

        double vm_sum = 0, ac_sum = 0;
        int TRIALS = 10;
        for (int t = 0; t < TRIALS; t++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            u64 lo_block = lo / W.modulus;
            u64 n_blocks = WINDOW / W.modulus + 2;
            for (u64 b = 0; b < n_blocks; b++) {
                for (int r : W.residues) {
                    u64 num = (lo_block + b) * W.modulus + r;
                    if (num < lo || num >= hi) continue;
                    if (dist(rng) < spoke_prob) pseudo.push_back(num);
                }
            }
            sort(pseudo.begin(), pseudo.end());
            auto ps = compute_stats(pseudo);
            vm_sum += ps.var_mean2;
            ac_sum += ps.autocorr_lag1;
        }
        double R_pseudo = vm_sum / TRIALS;
        double ac_pseudo = ac_sum / TRIALS;
        double R_crivo = real_stats.var_mean2 - R_pseudo;

        printf("  %-22s %10.6f %10.6f %+10.6f %+10.6f %10.2f\n",
               W.name,
               real_stats.var_mean2, R_pseudo, R_crivo,
               real_stats.autocorr_lag1,
               real_stats.mean_gap);
    }

    // ════════════════════════════════════════════════════
    // PARTE 2: Distribuição dos gaps vista por cada roda
    // ════════════════════════════════════════════════════
    printf("\n── PARTE 2: Como Cada Roda Vê os Gaps ──\n\n");
    printf("  Primos consecutivos: p=999999937, q=999999967, gap=30\n");
    printf("  Como cada roda 'vê' esse gap:\n\n");

    u64 p_ex = 999999937, q_ex = 999999967;
    for (int w = 0; w < 4; w++) {
        auto& W = wheels[w];
        // Contar candidatos entre p e q na roda
        int candidates = 0;
        for (u64 n = p_ex + 1; n < q_ex; n++) {
            if (W.is_candidate(n)) candidates++;
        }
        // Posição de p e q na roda
        int p_spoke = -1, q_spoke = -1;
        int p_res = (int)(p_ex % W.modulus);
        int q_res = (int)(q_ex % W.modulus);
        for (int i = 0; i < W.n_spokes; i++) {
            if (W.residues[i] == p_res) p_spoke = i;
            if (W.residues[i] == q_res) q_spoke = i;
        }
        printf("  %-22s: candidatos entre = %2d | p%%mod=%2d (spoke %d) | q%%mod=%2d (spoke %d)\n",
               W.name, candidates, p_res, p_spoke, q_res, q_spoke);
    }

    // ════════════════════════════════════════════════════
    // PARTE 3: Decomposição do R_primos por camada
    // ════════════════════════════════════════════════════
    printf("\n── PARTE 3: Decomposição — O Que Cada Primo Contribui ──\n\n");

    // Calcular R_primos para diferentes rodas
    // R_primos é sempre o mesmo (depende dos primos reais)
    // R_pseudo depende da roda
    // A diferença mostra quanto cada camada de primo contribui

    auto real = compute_stats(primes);
    printf("  R_primos (constante) = %.6f\n\n", real.var_mean2);

    // Var/mean² de gaps na roda pura (sem crivo)
    printf("  %-22s %10s %10s %14s\n",
           "Roda","R_pseudo","R_crivo","Quem explica?");
    printf("  %-22s %10s %10s %14s\n",
           "─────────────────────","─────────","─────────","──────────────");

    struct Layer {
        const char* name;
        double R_pseudo;
    };
    Layer layers[4];

    for (int w = 0; w < 4; w++) {
        auto& W = wheels[w];
        double density = (double)primes.size() / WINDOW;
        double spoke_prob = density * W.modulus / W.n_spokes;
        double vm_sum = 0;
        for (int t = 0; t < 10; t++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            u64 lo_block = lo / W.modulus;
            for (u64 b = 0; b < WINDOW/W.modulus+2; b++)
                for (int r : W.residues) {
                    u64 num = (lo_block+b)*W.modulus+r;
                    if (num<lo||num>=hi) continue;
                    if (dist(rng)<spoke_prob) pseudo.push_back(num);
                }
            sort(pseudo.begin(), pseudo.end());
            vm_sum += compute_stats(pseudo).var_mean2;
        }
        layers[w] = {W.name, vm_sum / 10.0};
        double R_crivo = real.var_mean2 - layers[w].R_pseudo;
        printf("  %-22s %10.6f %+10.6f %14s\n",
               W.name, layers[w].R_pseudo, R_crivo,
               w==0?"~tudo":"");
    }

    // Decomposição incremental
    printf("\n  Decomposição incremental (quem remove quanto):\n\n");
    printf("  %-30s %+12s\n", "Transição", "ΔR_pseudo");
    printf("  %-30s %+12s\n", "──────────────────────────────", "────────────");
    printf("  %-30s %+12.6f  (primos filtram tudo)\n",
           "Poisson → primos reais", real.var_mean2 - 1.0);
    printf("  %-30s %+12.6f  (primo 2 = paridade)\n",
           "sem roda → mod 2", layers[1].R_pseudo - layers[0].R_pseudo);
    printf("  %-30s %+12.6f  (primo 3)\n",
           "mod 2 → mod 6", layers[2].R_pseudo - layers[1].R_pseudo);
    printf("  %-30s %+12.6f  (primo 5)\n",
           "mod 6 → mod 30", layers[3].R_pseudo - layers[2].R_pseudo);
    printf("  %-30s %+12.6f  (crivo: primos > 5)\n",
           "mod 30 → primos reais", real.var_mean2 - layers[3].R_pseudo);

    printf("\n  Total: Poisson(1.0) → R_primos(%.6f) = Δ = %+.6f\n",
           real.var_mean2, real.var_mean2 - 1.0);

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
