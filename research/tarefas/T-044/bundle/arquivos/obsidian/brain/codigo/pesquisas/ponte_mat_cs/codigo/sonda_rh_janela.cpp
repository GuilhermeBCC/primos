// SONDA RH POR JANELA: medir var/mean² em janelas locais
// ============================================================
// Em vez de crivar 0..10^12 inteiro (40 min), crivo apenas uma
// janela de 10^8 números perto de cada escala-alvo.
// Isso dá R_local(x) = var/mean² LOCAL, que converge para o
// mesmo valor assintótico.
//
// g++ -O3 -march=native -std=c++17 sonda_rh_janela.cpp -o sonda_rh_janela.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Crivo segmentado numa janela [lo, lo+window)
// Retorna lista de primos na janela
vector<u64> sieve_window(u64 lo, u64 window, const vector<u64>& small_primes) {
    u64 hi = lo + window;
    u64 len = window / 30 + 2;
    vector<u8> sieve(len, 0xFF);

    // Mask byte 0 se lo == 0 (remover 1)
    if (lo == 0) sieve[0] &= ~1; // remover "1"

    for (u64 p : small_primes) {
        if (p < 7) continue;
        // Se p é grande demais para acertar a janela mais de uma vez por spoke,
        // otimizamos o loop interno
        for (int ri = 0; ri < 8; ri++) {
            u64 pr = p * (u64)RES[ri];
            int bit = r2b[pr % 30];
            if (bit < 0) continue;
            u8 cm = ~(1u << bit) & 0xFF;

            u64 lo_byte = lo / 30;
            u64 first_n = pr;
            if (first_n < lo) {
                u64 period = (u64)p * 30;
                u64 skip = (lo - first_n + period - 1) / period;
                first_n += skip * period;
            }
            if (first_n >= hi) continue;
            u64 byte_start = first_n / 30 - lo_byte;

            for (u64 pos = byte_start; pos < len; pos += p)
                sieve[pos] &= cm;
        }
    }

    // Extrair primos
    vector<u64> result;
    u64 lo_byte = lo / 30;
    for (u64 b = 0; b < len; b++) {
        if (sieve[b] == 0) continue;
        for (int bi = 0; bi < 8; bi++) {
            if (!(sieve[b] & (1u << bi))) continue;
            u64 num = (lo_byte + b) * 30 + RES[bi];
            if (num < lo || num >= hi) continue;
            if (num <= 5) continue;
            result.push_back(num);
        }
    }
    sort(result.begin(), result.end());
    return result;
}

int main() {
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  SONDA RH POR JANELA — var/mean² local 10⁹..10²⁰            #\n");
    printf("################################################################\n\n");

    // Escalas-alvo
    u64 targets[] = {
        1000000000ULL,            // 10^9
        10000000000ULL,           // 10^10
        100000000000ULL,          // 10^11
        1000000000000ULL,         // 10^12
        10000000000000ULL,        // 10^13
        100000000000000ULL,       // 10^14
        1000000000000000ULL,      // 10^15
        10000000000000000ULL,     // 10^16
        100000000000000000ULL,    // 10^17
        1000000000000000000ULL,   // 10^18
        10000000000000000000ULL,  // 10^19
        // 10^20 precisa de primos até 10^10 = ~5GB RAM
    };
    int n_targets = 11;
    u64 WINDOW = 100000000ULL; // 10^8 números por janela

    // Gerar primos para crivo: precisamos até sqrt(max_target + window)
    u64 max_target = targets[n_targets-1] + WINDOW;
    u64 sqrtMax = (u64)sqrt((double)max_target) + 100;

    printf("  Gerando primos ate sqrt(%.0e) = %llu...\n",
           (double)max_target, (unsigned long long)sqrtMax);

    vector<bool> is_p(sqrtMax+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p*p <= sqrtMax; p++)
        if (is_p[p]) for (u64 m = p*p; m <= sqrtMax; m += p) is_p[m] = false;

    vector<u64> small_primes;
    for (u64 p = 2; p <= sqrtMax; p++) if (is_p[p]) small_primes.push_back(p);
    printf("  %d primos de crivo gerados.\n\n", (int)small_primes.size());

    printf("%-14s %10s %10s %10s %10s %10s %8s\n",
           "x", "pi_janela", "mean_gap", "var", "var/m^2", "max_gap", "tempo");
    printf("%-14s %10s %10s %10s %10s %10s %8s\n",
           "──────────────", "──────────", "──────────", "──────────",
           "──────────", "──────────", "────────");

    // Resultados para fit
    struct Result { double x; double R; };
    vector<Result> results;

    for (int t = 0; t < n_targets; t++) {
        u64 center = targets[t];
        u64 lo = (center > WINDOW/2) ? (center - WINDOW/2) : 7;
        u64 actual_window = WINDOW;
        if (lo + actual_window < center) actual_window = center - lo + WINDOW/2;

        auto tw0 = chrono::high_resolution_clock::now();
        auto primes = sieve_window(lo, actual_window, small_primes);
        auto tw1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(tw1-tw0).count();

        // Medir gaps
        double sum = 0, sum2 = 0;
        int count = 0, max_gap = 0;
        for (int i = 1; i < (int)primes.size(); i++) {
            int g = (int)(primes[i] - primes[i-1]);
            sum += g; sum2 += (double)g*g; count++;
            if (g > max_gap) max_gap = g;
        }

        double mean = count > 0 ? sum/count : 0;
        double var = count > 0 ? sum2/count - mean*mean : 0;
        double vm = mean > 0 ? var/(mean*mean) : 0;

        printf("%-14llu %10d %10.4f %10.4f %10.6f %10d %7.2fs\n",
               (unsigned long long)center, (int)primes.size(),
               mean, var, vm, max_gap, elapsed);

        results.push_back({(double)center, vm});
    }

    // Fit dos modelos
    printf("\n================================================================\n");
    printf("  FIT ASSINTOTICO com dados de janela\n");
    printf("================================================================\n\n");

    int M = results.size();
    double obs[20];
    for (int i = 0; i < M; i++) obs[i] = results[i].R;

    // Modelo 1: R = L - a/ln(x)
    {
        double best_L, best_a, best_rmse = 1e18;
        for (double L = 0.7; L <= 1.5; L += 0.001) {
            for (double a = 0.0; a <= 15.0; a += 0.01) {
                double se = 0;
                for (int i = 0; i < M; i++) {
                    double pred = L - a / log(results[i].x);
                    double d = pred - obs[i]; se += d*d;
                }
                if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 1: R = %.6f - %.4f/ln(x)  RMSE=%.8f\n",
               best_L, best_a, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a/log(x));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    // Modelo 3: R = L - a * x^(-alpha)
    {
        double best_L, best_a, best_alpha, best_rmse = 1e18;
        for (double L = 0.7; L <= 1.3; L += 0.002) {
            for (double a = 0.01; a <= 5.0; a += 0.02) {
                for (double alpha = 0.001; alpha <= 0.2; alpha += 0.001) {
                    double se = 0;
                    for (int i = 0; i < M; i++) {
                        double pred = L - a * pow(results[i].x, -alpha);
                        double d = pred - obs[i]; se += d*d;
                    }
                    if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; best_alpha = alpha; }
                }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 3: R = %.6f - %.4f * x^(-%.6f)  RMSE=%.8f\n",
               best_L, best_a, best_alpha, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a*pow(x,-best_alpha));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    // Modelo 4: R = L - a / lnln(x)
    {
        double best_L, best_a, best_rmse = 1e18;
        for (double L = 0.7; L <= 2.0; L += 0.002) {
            for (double a = 0.0; a <= 5.0; a += 0.01) {
                double se = 0;
                for (int i = 0; i < M; i++) {
                    double pred = L - a / log(log(results[i].x));
                    double d = pred - obs[i]; se += d*d;
                }
                if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 4: R = %.6f - %.4f/lnln(x)  RMSE=%.8f\n",
               best_L, best_a, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a/log(log(x)));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}
