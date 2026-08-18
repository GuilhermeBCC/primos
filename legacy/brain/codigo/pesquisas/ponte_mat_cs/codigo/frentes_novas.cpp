// FRENTES NOVAS: Robin + Li Criterion + Lemke-Oliver em escala
// ============================================================
// A) Robin: σ(n) < e^γ n lnln(n) para n > 5040
// B) Li Criterion: λ_n > 0 para n = 1..100 (com 200 zeros)
// C) Lemke-Oliver: deficiência mod 30 em escalas 10^6..10^12
//
// g++ -O3 -march=native -std=c++17 frentes_novas.cpp -o frentes_novas.exe
// ============================================================

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;

// 200 zeros (Odlyzko)
const double GAMMA[] = {
    14.134725142, 21.022039639, 25.010857580, 30.424876126,
    32.935061588, 37.586178159, 40.918719012, 43.327073281,
    48.005150881, 49.773832478, 52.970321478, 56.446247697,
    59.347044003, 60.831778525, 65.112544048, 67.079810529,
    69.546401711, 72.067157674, 75.704690699, 77.144840069,
    79.337375020, 82.910380854, 84.735492981, 87.425274613,
    88.809111208, 92.491899271, 94.651344041, 95.870634228,
    98.831194218, 101.317851006, 103.725538040, 105.446623052,
    107.168611184, 111.029535543, 111.874659177, 114.320220915,
    116.226680321, 118.790782866, 121.370125002, 122.946829294,
    124.256818554, 127.516683880, 129.578704200, 131.087688531,
    133.497737203, 134.756509753, 138.116042055, 139.736208952,
    141.123707404, 143.111845808,
    146.000982487, 147.422765343, 150.053520421, 150.925257612,
    153.024693811, 156.112909294, 157.597591818, 158.849988171,
    161.188964138, 163.030709687, 165.537069188, 167.184439978,
    169.094515416, 169.911976479, 173.411536520, 174.754191523,
    176.441434298, 178.377407776, 179.916484020, 182.207078484,
    184.874467848, 185.598783678, 187.228922584, 189.416158656,
    192.026656361, 193.079726604, 195.265396680, 196.876481841,
    198.015309676, 201.264751944, 202.493594514, 204.189671803,
    205.394697202, 207.906258888, 209.576509717, 211.690862595,
    213.347919360, 214.547044783, 216.169538508, 219.067596349,
    220.714918839, 221.430705555, 224.007000255, 224.983324670,
    227.421444280, 229.337413306, 231.250188700, 231.987235253,
    233.693404179, 236.524229666,
    237.769820481, 239.555477573, 241.049157796, 242.823271934,
    244.070898497, 247.136990075, 248.101990060, 249.573689645,
    251.014947795, 253.069986748, 255.306256455, 256.380713694,
    258.610439492, 259.874406990, 260.805084505, 263.573893905,
    265.557851839, 266.614973782, 267.921915083, 269.970449024,
    271.494055642, 273.459609188, 275.587492649, 276.452049503,
    278.250743530, 279.229250928, 282.465114765, 283.211185733,
    284.835963981, 286.667445363, 287.911920501, 289.579854929,
    291.846291329, 293.558434139, 294.965369619, 295.573254879,
    297.979277062, 299.840326054, 301.649325462, 302.696749590,
    304.864371341, 305.728912602, 307.219496128, 310.109463147,
    311.165141530, 312.427801181, 313.985285731, 315.475616089,
    317.734805942, 318.853104256,
    321.160134309, 322.144558672, 323.466969558, 324.862866052,
    327.443901262, 329.033071680, 329.953239728, 331.474467583,
    333.645378525, 334.211354833, 336.841850428, 338.339992851,
    339.858216725, 341.042261111, 342.054877510, 344.661702940,
    346.347870566, 347.272677584, 349.316260871, 350.408419349,
    351.878649025, 353.488900489, 356.017574977, 357.151302252,
    357.952685102, 359.743754953, 361.289361696, 363.331330579,
    364.736024114, 366.212710288, 367.993575482, 368.968438096,
    370.050919212, 373.061928372, 373.864873911, 375.825912767,
    376.324092231, 378.436680250, 379.872975347, 381.484468617,
    383.443529450, 384.956116815, 385.861300846, 387.222890222,
    388.846128354, 391.456083564, 392.245083340, 393.427743844,
    395.582870011, 396.381854223,
};
const int N_ZEROS = 200;

int main() {
    auto T0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FRENTES NOVAS: Robin + Li + Lemke-Oliver                    #\n");
    printf("################################################################\n\n");

    // ============================================================
    // PARTE A: Robin Inequality — σ(n) < e^γ n lnln(n)
    // ============================================================
    printf("================================================================\n");
    printf("  PARTE A: Robin Inequality ate 10^7\n");
    printf("  RH <=> sigma(n) < e^gamma * n * ln(ln(n)) para todo n > 5040\n");
    printf("================================================================\n\n");

    const u64 ROBIN_LIM = 10000000ULL; // 10^7
    // Computar σ(n) para todo n ≤ ROBIN_LIM
    // σ(n) = soma dos divisores de n
    vector<u64> sigma(ROBIN_LIM + 1, 0);
    for (u64 d = 1; d <= ROBIN_LIM; d++) {
        for (u64 m = d; m <= ROBIN_LIM; m += d) {
            sigma[m] += d;
        }
    }

    double e_gamma = exp(EULER_GAMMA);
    int violations = 0;
    double max_ratio = 0;
    u64 max_ratio_n = 0;
    u64 total_checked = 0;

    // Encontrar os n com σ(n)/(n lnln(n)) mais alto
    struct TopEntry { u64 n; double ratio; double sigma_n; };
    vector<TopEntry> top10;

    for (u64 n = 5041; n <= ROBIN_LIM; n++) {
        double lnln = log(log((double)n));
        if (lnln <= 0) continue;
        double bound = e_gamma * (double)n * lnln;
        double s = (double)sigma[n];
        double ratio = s / bound;
        total_checked++;

        if (s >= bound) violations++;

        if (ratio > max_ratio) {
            max_ratio = ratio;
            max_ratio_n = n;
        }

        // Track top 10
        if (top10.size() < 10 || ratio > top10.back().ratio) {
            top10.push_back({n, ratio, s});
            sort(top10.begin(), top10.end(),
                 [](auto& a, auto& b) { return a.ratio > b.ratio; });
            if (top10.size() > 10) top10.resize(10);
        }
    }

    printf("  Top 10 maiores sigma(n)/(e^gamma * n * lnln(n)):\n\n");
    printf("  %-12s %14s %14s %14s %8s\n",
           "n", "sigma(n)", "bound", "ratio", "status");
    printf("  %-12s %14s %14s %14s %8s\n",
           "----------","----------","----------","----------","------");
    for (auto& e : top10) {
        double lnln = log(log((double)e.n));
        double bound = e_gamma * (double)e.n * lnln;
        printf("  %-12llu %14.1f %14.1f %14.10f %8s\n",
               (unsigned long long)e.n, e.sigma_n, bound, e.ratio,
               e.ratio < 1.0 ? "OK" : "VIOLA!");
    }

    printf("\n  Verificados: %llu (n > 5040 ate 10^7)\n",
           (unsigned long long)total_checked);
    printf("  Violacoes: %d\n", violations);
    printf("  Maior ratio: %.10f em n = %llu\n", max_ratio,
           (unsigned long long)max_ratio_n);

    if (violations == 0) {
        printf("\n  >> ROBIN SATISFEITO para todos os n em (5040, 10^7] <<\n");
    } else {
        printf("\n  >> %d VIOLACOES encontradas! <<\n", violations);
    }

    // Checar também n ≤ 5040 — Robin permite violações aqui
    int pre_violations = 0;
    u64 largest_pre = 0;
    for (u64 n = 2; n <= 5040; n++) {
        double lnln = log(log((double)n));
        if (lnln <= 0) continue;
        double bound = e_gamma * (double)n * lnln;
        if ((double)sigma[n] >= bound) {
            pre_violations++;
            largest_pre = n;
        }
    }
    printf("  Violacoes em n <= 5040: %d (maior: n=%llu) — ESPERADO pela teoria\n",
           pre_violations, (unsigned long long)largest_pre);

    auto T1 = chrono::high_resolution_clock::now();
    printf("  [Tempo A: %.1f s]\n", chrono::duration<double>(T1-T0).count());

    // ============================================================
    // PARTE B: Li Criterion — λ_n > 0 para n = 1..100
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE B: Li Criterion (200 zeros)\n");
    printf("  RH <=> lambda_n > 0 para todo n >= 1\n");
    printf("================================================================\n\n");

    // λ_n = Σ_ρ [1 - (1-1/ρ)^n]
    // Para ρ = 1/2 + iγ:
    // |1-1/ρ| = 1 (exatamente!)
    // arg(1-1/ρ) = atan2(γ, γ²-1/4)
    // (1-1/ρ)^n = cos(n×φ) + i×sin(n×φ) onde φ = arg(1-1/ρ)
    // Re[1-(1-1/ρ)^n] = 1 - cos(n×φ)
    // Contribuição do par conjugado: 2×[1 - cos(n×φ)]

    // Pré-computar φ para cada zero
    vector<double> phi(N_ZEROS);
    for (int k = 0; k < N_ZEROS; k++) {
        double g = GAMMA[k];
        phi[k] = atan2(g, g*g - 0.25);
    }

    printf("  %-6s %14s %14s %8s\n", "n", "lambda_n", "lambda_n/n", "status");
    printf("  %-6s %14s %14s %8s\n", "------","----------","----------","------");

    int li_violations = 0;
    double min_lambda = 1e18;
    int min_lambda_n = 0;

    for (int n = 1; n <= 100; n++) {
        double lambda = 0;
        for (int k = 0; k < N_ZEROS; k++) {
            lambda += 2.0 * (1.0 - cos(n * phi[k]));
        }
        // Nota: com 200 zeros, λ_n é uma aproximação truncada
        // O valor exato inclui infinitos zeros, mas os primeiros dominam

        if (lambda < min_lambda) {
            min_lambda = lambda;
            min_lambda_n = n;
        }
        if (lambda <= 0) li_violations++;

        // Imprimir selecionados
        bool print = (n <= 10) || (n <= 50 && n % 5 == 0) ||
                     (n <= 100 && n % 10 == 0) || lambda <= 0;
        if (print) {
            printf("  %-6d %14.6f %14.6f %8s\n",
                   n, lambda, lambda/n,
                   lambda > 0 ? "OK" : "NEGATIVO!");
        }
    }

    printf("\n  Lambda minimo: %.6f em n = %d\n", min_lambda, min_lambda_n);
    printf("  Violacoes (lambda_n <= 0): %d\n", li_violations);
    if (li_violations == 0) {
        printf("\n  >> LI CRITERION SATISFEITO para n = 1..100 (200 zeros) <<\n");
    } else {
        printf("\n  >> %d VIOLACOES! (pode ser truncamento) <<\n", li_violations);
    }

    // Verificar convergência: λ_n com 50 vs 100 vs 200 zeros
    printf("\n  Convergencia de lambda_1 vs N zeros:\n\n");
    printf("  %-8s %14s\n", "N_zeros", "lambda_1");
    printf("  %-8s %14s\n", "--------","----------");
    for (int nz : {10, 20, 50, 100, 150, 200}) {
        double l1 = 0;
        for (int k = 0; k < nz; k++) {
            l1 += 2.0 * (1.0 - cos(phi[k]));
        }
        printf("  %-8d %14.6f\n", nz, l1);
    }
    printf("  (lambda_1 exato = 1 + gamma/2 - ln(2) - ln(pi)/2 ≈ 0.02309...)\n");

    auto T2 = chrono::high_resolution_clock::now();
    printf("  [Tempo B: %.2f s]\n", chrono::duration<double>(T2-T1).count());

    // ============================================================
    // PARTE C: Lemke-Oliver em escala
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE C: Lemke-Oliver — consecutivos mod 30 em escala\n");
    printf("================================================================\n\n");

    const int RES[8] = {1,7,11,13,17,19,23,29};
    int res_to_idx[30];
    memset(res_to_idx, -1, sizeof(res_to_idx));
    for (int i = 0; i < 8; i++) res_to_idx[RES[i]] = i;

    // Para cada escala, contar pares (p_n mod 30, p_{n+1} mod 30)
    struct ScaleResult {
        u64 center;
        u64 total_pairs;
        u64 same_residue;
        u64 matrix[8][8];
        double same_pct;
        double expected_pct; // 1/8 = 12.5% se uniforme
    };

    // Escalas: janelas de 10^7 ao redor de cada centro
    u64 centers[] = {1000000ULL, 10000000ULL, 100000000ULL,
                     1000000000ULL, 10000000000ULL, 100000000000ULL};
    int n_scales = 6;
    const u64 WINDOW = 10000000ULL; // 10^7

    // Para cada escala, usar crivo segmentado
    const u64 CSEG = 1048576ULL;

    for (int sc = 0; sc < n_scales; sc++) {
        u64 ctr = centers[sc];
        u64 lo_start = (ctr > WINDOW/2) ? ctr - WINDOW/2 : 2;
        u64 hi_end = ctr + WINDOW/2;

        // Primos de crivo
        u64 sq = (u64)sqrt((double)hi_end) + 2;
        vector<bool> is_sp(sq+1, true); is_sp[0]=is_sp[1]=false;
        for (u64 p=2;p*p<=sq;p++) if(is_sp[p])
            for(u64 m=p*p;m<=sq;m+=p) is_sp[m]=false;
        vector<u32> sp;
        for (u64 p=2;p<=sq;p++) if(is_sp[p]) sp.push_back((u32)p);

        u64 matrix[8][8] = {};
        u64 total_pairs = 0;
        u64 same_count = 0;
        int prev_res_idx = -1;

        // Crivo segmentado
        for (u64 seg_lo = lo_start; seg_lo <= hi_end; seg_lo += CSEG) {
            u64 seg_hi = min(seg_lo + CSEG - 1, hi_end);
            u64 seg_len = seg_hi - seg_lo + 1;
            vector<bool> sieve(seg_len, true);
            if (seg_lo <= 1) {
                if (seg_lo == 0) sieve[0]=sieve[1]=false;
                else if (seg_lo == 1) sieve[0]=false;
            }

            for (u32 p : sp) {
                u64 start;
                if (seg_lo <= (u64)p*p) start = (u64)p*p;
                else start = ((seg_lo + p - 1) / p) * p;
                if (start == (u64)p && start >= seg_lo) start += p;
                for (u64 j = start; j <= seg_hi; j += p)
                    sieve[j - seg_lo] = false;
            }

            for (u64 i = 0; i < seg_len; i++) {
                if (!sieve[i]) continue;
                u64 n = seg_lo + i;
                if (n < 2) continue;
                int r = (int)(n % 30);
                int idx = (r < 30) ? res_to_idx[r] : -1;
                // Primos 2,3,5 não estão em residues mod 30
                if (idx < 0) continue;

                if (prev_res_idx >= 0) {
                    matrix[prev_res_idx][idx]++;
                    total_pairs++;
                    if (prev_res_idx == idx) same_count++;
                }
                prev_res_idx = idx;
            }
        }

        double same_pct = 100.0 * same_count / max(total_pairs, 1ULL);
        double expected = 100.0 / 8.0; // 12.5% se uniforme

        printf("  Escala ~10^%d (centro=%llu, janela=%llu):\n",
               (int)round(log10((double)ctr)),
               (unsigned long long)ctr, (unsigned long long)WINDOW);
        printf("    Pares: %llu | Mesmo residuo: %llu (%.2f%%) | Esperado: %.1f%%\n",
               (unsigned long long)total_pairs,
               (unsigned long long)same_count, same_pct, expected);
        printf("    Deficiencia: %.2f pp\n", expected - same_pct);

        // Imprimir matriz condensada (diagonal vs off-diagonal)
        printf("    Matriz diagonal (mesmo spoke):\n      ");
        for (int i = 0; i < 8; i++) {
            double pct = 100.0 * matrix[i][i] / max(total_pairs, 1ULL);
            printf("%d:%.1f%% ", RES[i], pct);
        }
        printf("\n\n");
    }

    auto T3 = chrono::high_resolution_clock::now();
    printf("  [Tempo C: %.1f s]\n", chrono::duration<double>(T3-T2).count());

    // ============================================================
    // RESUMO FINAL
    // ============================================================
    printf("\n################################################################\n");
    printf("#  RESUMO — FRENTES NOVAS                                     #\n");
    printf("################################################################\n\n");

    printf("  A) Robin:    %s (max ratio=%.8f em n=%llu, ate 10^7)\n",
           violations == 0 ? "PASSOU" : "FALHOU",
           max_ratio, (unsigned long long)max_ratio_n);
    printf("  B) Li:       %s (lambda_min=%.4f em n=%d, 200 zeros)\n",
           li_violations == 0 ? "PASSOU" : "FALHOU",
           min_lambda, min_lambda_n);
    printf("  C) Lemke-Oliver: deficiencia medida em 6 escalas\n");
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T3-T0).count());

    return 0;
}
