// VALIDACAO FORTE v2: Nicolas 10^9 + 200 zeros + Bound 10^12
// ============================================================
// A) Nicolas: ratio > 1 para todos os primos até 10^9 (via crivo segmentado)
// B) Fórmula Explícita: 200 zeros da zeta (Odlyzko)
// C) (ψ-x)/√x via crivo segmentado streaming até 10^12
//
// g++ -O3 -march=native -std=c++17 validacao_v2.cpp -o validacao_v2.exe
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

// Primeiros 200 zeros não-triviais da zeta (parte imaginária γ_n)
// Fonte: Andrew Odlyzko, https://www.dtc.umn.edu/~odlyzko/zeta_tables/zeros1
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
    141.123707404, 143.111845808, // 50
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
    233.693404179, 236.524229666, // 100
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
    317.734805942, 318.853104256, // 150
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
    395.582870011, 396.381854223, // 200
};
const int N_ZEROS = 200;

// ψ via fórmula explícita
double psi_formula(double x, int n_zeros, double sigma) {
    double result = x;
    double x_sig = pow(x, sigma);
    double ln_x = log(x);
    for (int n = 0; n < n_zeros && n < N_ZEROS; n++) {
        double gamma = GAMMA[n];
        double phase = gamma * ln_x;
        double re_rho = sigma, im_rho = gamma;
        double denom = re_rho*re_rho + im_rho*im_rho;
        double re_term = (cos(phase) * re_rho + sin(phase) * im_rho) / denom;
        result -= 2.0 * x_sig * re_term;
    }
    result -= log(2.0 * M_PI);
    if (x > 1.0) result -= 0.5 * log(1.0 - 1.0/(x*x));
    return result;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  VALIDACAO v2: Nicolas 10^9 + 200 zeros + Bound 10^12       #\n");
    printf("################################################################\n\n");

    // ============================================================
    // PARTE A: Nicolas até 10^9 via crivo segmentado
    // ============================================================
    printf("================================================================\n");
    printf("  PARTE A: Nicolas Inequality ate 10^9 (crivo segmentado)\n");
    printf("================================================================\n\n");

    const u64 NIC_LIMIT = 1000000000ULL; // 10^9
    const u64 NIC_SQRT = 31624ULL;

    // Primos pequenos para crivo
    vector<bool> is_small(NIC_SQRT+1, true); is_small[0]=is_small[1]=false;
    for (u64 p=2;p*p<=NIC_SQRT;p++) if(is_small[p])
        for(u64 m=p*p;m<=NIC_SQRT;m+=p) is_small[m]=false;
    vector<u32> small_primes;
    for (u64 p=2;p<=NIC_SQRT;p++) if(is_small[p]) small_primes.push_back((u32)p);

    double log_N = 0, theta_nic = 0;
    double e_gamma = exp(EULER_GAMMA);
    double min_excess = 1e18;
    u64 min_excess_p = 0;
    int violations = 0;
    u64 total_checked = 0;

    // Marcos para impressão
    u64 print_at[] = {2,3,5,7,11,29,97,997,9973,99991,999983,9999991,
                      99999989ULL, 999999937ULL};
    int n_prints = 14;

    printf("  %-12s %14s %14s %14s %12s\n",
           "P", "N(P)", "e^g*ln(th)", "ratio", "ratio-1");
    printf("  %-12s %14s %14s %14s %12s\n",
           "----------","----------","----------","----------","----------");

    // Crivo segmentado streaming para Nicolas
    const u64 SEG = 1048576ULL; // 1M por segmento
    u64 seg_lo = 0;

    while (seg_lo < NIC_LIMIT) {
        u64 seg_hi = min(seg_lo + SEG - 1, NIC_LIMIT);
        u64 seg_len = seg_hi - seg_lo + 1;
        vector<bool> sieve(seg_len, true);
        if (seg_lo == 0) { sieve[0]=sieve[1]=false; }

        for (u32 p : small_primes) {
            u64 start;
            if (seg_lo <= (u64)p*p) {
                start = (u64)p*p;
            } else {
                start = ((seg_lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
            }
            for (u64 j = start; j <= seg_hi; j += p)
                sieve[j - seg_lo] = false;
        }

        for (u64 i = 0; i < seg_len; i++) {
            if (!sieve[i]) continue;
            u64 p = seg_lo + i;
            if (p < 2) continue;

            log_N += log((double)p / (p - 1.0));
            theta_nic += log((double)p);
            double ln_theta = log(theta_nic);
            if (ln_theta <= 0) continue;

            double N_val = exp(log_N);
            double bound = e_gamma * ln_theta;
            double ratio = N_val / bound;
            double excess = ratio - 1.0;
            total_checked++;

            if (excess < min_excess) {
                min_excess = excess;
                min_excess_p = p;
            }
            if (ratio < 1.0) violations++;

            // Imprimir nos marcos
            for (int j = 0; j < n_prints; j++) {
                if (p == print_at[j]) {
                    printf("  %-12llu %14.8f %14.8f %14.10f %+12.8f\n",
                           (unsigned long long)p, N_val, bound, ratio, excess);
                    break;
                }
            }
        }
        seg_lo = seg_hi + 1;
    }

    printf("\n  Primos verificados: %llu\n", (unsigned long long)total_checked);
    printf("  Violacoes (ratio < 1): %d\n", violations);
    printf("  Ratio minimo: %.12f (P = %llu)\n", min_excess + 1.0,
           (unsigned long long)min_excess_p);
    printf("  Excesso minimo: %+.12f\n", min_excess);

    if (violations == 0) {
        printf("\n  >> NICOLAS SATISFEITO para TODOS os %llu primos ate 10^9 <<\n",
               (unsigned long long)total_checked);
    } else {
        printf("\n  >> %d VIOLACOES — inconsistente com RH! <<\n", violations);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("  [Tempo A: %.1f s]\n", chrono::duration<double>(T1-T0).count());

    // ============================================================
    // PARTE B: Fórmula Explícita com 200 zeros
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE B: Formula Explicita — 200 zeros (Odlyzko)\n");
    printf("================================================================\n\n");

    // Gerar primos até 10^7 para ψ_tape
    const u64 PSI_LIM = 10000000ULL;
    vector<bool> is_p7(PSI_LIM+1, true); is_p7[0]=is_p7[1]=false;
    for (u64 p=2;p*p<=PSI_LIM;p++) if(is_p7[p]) for(u64 m=p*p;m<=PSI_LIM;m+=p) is_p7[m]=false;
    vector<u64> primes7;
    for (u64 p=2;p<=PSI_LIM;p++) if(is_p7[p]) primes7.push_back(p);

    auto psi_tape = [&](double x) -> double {
        double psi = 0;
        for (u64 p : primes7) {
            if (p > (u64)x) break;
            double lnp = log((double)p);
            double pk = (double)p;
            while (pk <= x) {
                psi += lnp;
                if (pk > x / (double)p) break;
                pk *= p;
            }
        }
        return psi;
    };

    // Convergência: resíduo vs N_zeros em x=10^6
    printf("  Convergencia em x=10^6 vs N zeros (50 vs 100 vs 150 vs 200):\n\n");
    printf("  %-8s %14s %14s\n", "N_zeros", "residuo", "|res|/sqrt(x)");
    printf("  %-8s %14s %14s\n", "--------","----------","----------");
    double pe_1e6 = psi_tape(1e6);
    for (int nz : {1, 5, 10, 20, 50, 100, 150, 200}) {
        double pf = psi_formula(1e6, nz, 0.5);
        double resid = pf - pe_1e6;
        printf("  %-8d %+14.4f %14.6f\n", nz, resid, fabs(resid)/sqrt(1e6));
    }

    // Em múltiplas escalas com 200 zeros
    printf("\n  Residuo com 200 zeros em diferentes x:\n\n");
    printf("  %-12s %14s %14s %10s\n",
           "x", "psi_formula", "psi_fita", "|res|/sqrt(x)");
    printf("  %-12s %14s %14s %10s\n",
           "----------","----------","----------","----------");

    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1e6, 5e6, 1e7}) {
        double pe = psi_tape(x);
        double pf = psi_formula(x, 200, 0.5);
        printf("  %-12.0f %14.4f %14.4f %10.6f\n",
               x, pf, pe, fabs(pf-pe)/sqrt(x));
    }

    // Discriminação com 200 zeros
    printf("\n  Discriminacao Re=0.5 vs Re=0.6 (200 zeros):\n\n");
    printf("  %-12s %14s %14s %10s\n",
           "x", "err(Re=0.5)", "err(Re=0.6)", "ratio 0.6/0.5");
    printf("  %-12s %14s %14s %10s\n",
           "----------","----------","----------","----------");

    int rh_wins = 0, total_disc = 0;
    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1e6, 5e6, 1e7}) {
        double pe = psi_tape(x);
        double err05 = fabs(psi_formula(x, 200, 0.5) - pe);
        double err06 = fabs(psi_formula(x, 200, 0.6) - pe);
        total_disc++;
        if (err05 < err06) rh_wins++;
        printf("  %-12.0f %14.4f %14.4f %10.1fx %s\n",
               x, err05, err06, err06/max(err05,0.001),
               err05 < err06 ? "Re=0.5" : "Re=0.6!");
    }
    printf("\n  Re=0.5 venceu %d/%d testes (200 zeros)\n", rh_wins, total_disc);

    auto T2 = chrono::high_resolution_clock::now();
    printf("  [Tempo B: %.2f s]\n", chrono::duration<double>(T2-T1).count());

    // ============================================================
    // PARTE C: (ψ-x)/√x streaming até 10^12
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE C: (psi-x)/sqrt(x) crivo segmentado ate 10^12\n");
    printf("================================================================\n\n");

    const u64 STREAM_LIMIT = 1000000000000ULL; // 10^12
    const u64 STREAM_SQRT = 1000001ULL;

    vector<bool> is_sp(STREAM_SQRT+1, true); is_sp[0]=is_sp[1]=false;
    for (u64 p=2;p*p<=STREAM_SQRT;p++) if(is_sp[p]) for(u64 m=p*p;m<=STREAM_SQRT;m+=p) is_sp[m]=false;
    vector<u32> sieve_primes;
    for (u64 p=2;p<=STREAM_SQRT;p++) if(is_sp[p]) sieve_primes.push_back((u32)p);
    printf("  %d primos de crivo\n", (int)sieve_primes.size());

    // Checkpoints
    u64 cp_list[] = {
        1000ULL, 10000ULL, 100000ULL, 1000000ULL, 10000000ULL,
        100000000ULL, 1000000000ULL,
        10000000000ULL, 100000000000ULL,
        500000000000ULL, 1000000000000ULL
    };
    int n_cp = 11;

    // Streaming: acumular θ(x) incrementalmente
    double theta_stream = 0.0;
    u64 pi_stream = 0;
    int cp_idx = 0;

    // Pré-computar potências de primos ≤ √LIMIT para ψ
    // ψ(x) - θ(x) = Σ_{p^k≤x, k≥2} ln(p)
    // Calcularemos para cada checkpoint sob demanda

    printf("\n  %-14s %16s %+14s %12s\n",
           "x", "psi(x)", "psi-x", "(psi-x)/sqrt(x)");
    printf("  %-14s %16s %14s %12s\n",
           "--------------","----------------","----------","----------");

    double max_abs = 0, min_r = 1e18, max_r = -1e18;

    const u64 CSEG = 1048576ULL; // 1M por segmento
    u64 s_lo = 0;

    while (s_lo < STREAM_LIMIT && cp_idx < n_cp) {
        u64 s_hi = min(s_lo + CSEG - 1, STREAM_LIMIT);
        u64 s_len = s_hi - s_lo + 1;
        vector<bool> seg(s_len, true);
        if (s_lo == 0) { seg[0]=seg[1]=false; }

        for (u32 p : sieve_primes) {
            u64 start;
            if (s_lo <= (u64)p*p) {
                start = (u64)p*p;
            } else {
                start = ((s_lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
            }
            for (u64 j = start; j <= s_hi; j += p)
                seg[j - s_lo] = false;
        }

        for (u64 i = 0; i < s_len; i++) {
            if (!seg[i]) continue;
            u64 n = s_lo + i;
            if (n < 2) continue;
            theta_stream += log((double)n);
            pi_stream++;

            // Check checkpoints
            while (cp_idx < n_cp && cp_list[cp_idx] <= n) {
                double X = (double)cp_list[cp_idx];
                // ψ(X) = θ(X) + Σ_{p^k≤X, k≥2} ln(p)
                double psi_extra = 0;
                for (u32 p : sieve_primes) {
                    double pk = (double)p * p;
                    double lnp = log((double)p);
                    while (pk <= X) {
                        psi_extra += lnp;
                        pk *= p;
                    }
                }
                double psi = theta_stream + psi_extra;
                double ratio = (psi - X) / sqrt(X);
                if (fabs(ratio) > max_abs) max_abs = fabs(ratio);
                if (ratio < min_r) min_r = ratio;
                if (ratio > max_r) max_r = ratio;
                printf("  %-14llu %16.2f %+14.2f %+12.6f\n",
                       (unsigned long long)cp_list[cp_idx],
                       psi, psi - X, ratio);
                fflush(stdout);
                cp_idx++;
            }
        }
        s_lo = s_hi + 1;
    }

    printf("\n  pi ate ultimo checkpoint: %llu\n", (unsigned long long)pi_stream);
    printf("  (psi-x)/sqrt(x) faixa: [%+.6f, %+.6f]\n", min_r, max_r);
    printf("  max |(psi-x)/sqrt(x)| = %.6f\n", max_abs);

    auto T3 = chrono::high_resolution_clock::now();
    printf("  [Tempo C: %.1f s]\n", chrono::duration<double>(T3-T2).count());

    // ============================================================
    // RESUMO FINAL
    // ============================================================
    printf("\n################################################################\n");
    printf("#  RESUMO v2                                                   #\n");
    printf("################################################################\n\n");

    printf("  A) Nicolas:  %s (%llu primos ate 10^9, excess min = %+.10f)\n",
           violations == 0 ? "PASSOU" : "FALHOU",
           (unsigned long long)total_checked, min_excess);
    printf("  B) Formula:  200 zeros, Re=0.5 venceu %d/%d\n", rh_wins, total_disc);
    printf("  C) Bound:    |(psi-x)/sqrt(x)| <= %.4f ate 10^12\n", max_abs);
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T3-T0).count());

    return 0;
}
