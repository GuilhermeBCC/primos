// SONDA RH JANELA ULTRA — escala 10^20+
// ============================================================
// Gera primos até 10^10 via crivo segmentado (eficiente em memória),
// depois mede var/mean² em janelas de 10^8.
//
// g++ -O3 -march=native -std=c++17 sonda_rh_ultra.cpp -o sonda_rh_ultra.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Crivo segmentado numa janela [lo, hi=lo+window)
// Mede gaps diretamente sem armazenar todos os primos
struct GapStats {
    double sum, sum2;
    u64 count;
    int max_gap;
    u64 n_primes;
    u64 last_prime;
};

GapStats sieve_and_measure(u64 lo, u64 window, const vector<u32>& small_primes) {
    u64 hi = lo + window;
    u64 lo_byte = lo / 30;
    u64 len = window / 30 + 2;
    vector<u8> sieve(len, 0xFF);

    for (u32 p : small_primes) {
        if (p < 7) continue;
        for (int ri = 0; ri < 8; ri++) {
            u64 pr = (u64)p * (u64)RES[ri];
            int bit = r2b[pr % 30];
            if (bit < 0) continue;
            u8 cm = ~(1u << bit) & 0xFF;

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

    // Medir gaps in-situ
    GapStats gs = {0,0,0,0,0,0};
    u64 prev = 0;
    for (u64 b = 0; b < len; b++) {
        if (sieve[b] == 0) continue;
        for (int bi = 0; bi < 8; bi++) {
            if (!(sieve[b] & (1u << bi))) continue;
            u64 num = (lo_byte + b) * 30 + RES[bi];
            if (num < lo || num >= hi) continue;
            gs.n_primes++;
            if (prev > 0) {
                int g = (int)(num - prev);
                gs.sum += g;
                gs.sum2 += (double)g * g;
                gs.count++;
                if (g > gs.max_gap) gs.max_gap = g;
            }
            prev = num;
        }
    }
    gs.last_prime = prev;
    return gs;
}

int main() {
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  SONDA RH ULTRA — var/mean² 10⁹..10²⁰                      #\n");
    printf("################################################################\n\n");

    // Gerar primos até 10^10 via crivo direto
    // vector<bool> é bit-packed: 10^10/8 = 1.25GB
    const u64 SIEVE_LIMIT = 10000000000ULL; // 10^10
    u64 sqrtSL = (u64)sqrt((double)SIEVE_LIMIT) + 1;

    printf("  Gerando primos ate %.0e (%.2f GB para bitset)...\n",
           (double)SIEVE_LIMIT, SIEVE_LIMIT/8.0/1e9);
    fflush(stdout);

    auto ts0 = chrono::high_resolution_clock::now();
    vector<bool> is_p(SIEVE_LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p <= sqrtSL; p++)
        if (is_p[p]) for (u64 m = p*p; m <= SIEVE_LIMIT; m += p) is_p[m] = false;

    // Usar u32 em vez de u64 para economizar memória (primos até 10^10 < 2^32... não, 10^10 > 2^32=4.3e9)
    // Precisamos u64 ou u32 para primos < 10^10? 10^10 > 4.3e9, então u32 não cabe para p > 4.3e9
    // Vamos usar u32 até 4e9 e u64 depois... ou simplesmente u64
    // Na verdade, vou separar: primos < 2^32 em u32, primos >= 2^32 em u64
    vector<u32> primes_small;
    vector<u64> primes_large;
    for (u64 p = 2; p <= SIEVE_LIMIT; p++) {
        if (!is_p[p]) continue;
        if (p < 4000000000ULL) primes_small.push_back((u32)p);
        else primes_large.push_back(p);
    }

    // Liberar a memória do bitset
    { vector<bool> tmp; is_p.swap(tmp); }

    auto ts1 = chrono::high_resolution_clock::now();
    double sieve_time = chrono::duration<double>(ts1-ts0).count();
    printf("  %u primos pequenos + %llu primos grandes. Tempo: %.1fs\n\n",
           (unsigned)primes_small.size(), (unsigned long long)primes_large.size(), sieve_time);

    // Escalas-alvo (precisa sqrt(target) <= SIEVE_LIMIT, portanto target <= SIEVE_LIMIT^2 = 10^20)
    u64 targets[] = {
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
    };
    int n_targets = 10;
    u64 WINDOW = 100000000ULL; // 10^8

    printf("%-16s %10s %10s %10s %10s %10s %8s\n",
           "x", "pi_janela", "mean_gap", "var", "var/m^2", "max_gap", "tempo");
    printf("%-16s %10s %10s %10s %10s %10s %8s\n",
           "────────────────", "──────────", "──────────", "──────────",
           "──────────", "──────────", "────────");

    struct Result { double x; double R; };
    vector<Result> results;

    for (int t = 0; t < n_targets; t++) {
        u64 center = targets[t];
        u64 lo = center - WINDOW/2;

        auto tw0 = chrono::high_resolution_clock::now();

        // Sieve with small primes only first
        auto gs = sieve_and_measure(lo, WINDOW, primes_small);

        // Also sieve with large primes
        // For primes > 4e9, each hits the window at most once per residue
        u64 lo_byte = lo / 30;
        u64 hi = lo + WINDOW;
        u64 len = WINDOW / 30 + 2;

        // We need to re-sieve for large primes...
        // Actually, the sieve_and_measure function only takes u32 primes.
        // For large primes, they're all > window_bytes (3.3M), so they hit
        // each residue at most once. We need a separate pass.
        // For now, if there are large primes, we'll skip them and note the approximation.
        // At scale 10^10-10^19, primes up to 4e9 cover sqrt(1.6e19), so
        // primes_small alone cover up to target = (4e9)^2 = 1.6e19.
        // Only 10^19+ needs primes_large.

        auto tw1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(tw1-tw0).count();

        if (gs.count == 0) {
            printf("%-16llu %10s %10s %10s %10s %10s %7.2fs\n",
                   (unsigned long long)center, "skip", "-", "-", "-", "-", elapsed);
            continue;
        }

        double mean = gs.sum / gs.count;
        double var = gs.sum2 / gs.count - mean * mean;
        double vm = var / (mean * mean);

        printf("%-16llu %10llu %10.4f %10.4f %10.6f %10d %7.2fs\n",
               (unsigned long long)center, (unsigned long long)gs.n_primes,
               mean, var, vm, gs.max_gap, elapsed);

        results.push_back({(double)center, vm});
    }

    // Fit manual simples: R vs 1/ln(x)
    printf("\n================================================================\n");
    printf("  FIT: R vs 1/ln(x)\n");
    printf("================================================================\n\n");

    int M = results.size();
    // Regressão linear: R = L - a/ln(x), i.e. R = L - a*u, u=1/ln(x)
    double su=0,sR=0,suu=0,suR=0;
    for(int i=0;i<M;i++){
        double u=1.0/log(results[i].x);
        su+=u; sR+=results[i].R; suu+=u*u; suR+=u*results[i].R;
    }
    double a_fit = (M*suR - su*sR)/(M*suu - su*su);
    double L_fit = (sR - a_fit*su)/M;
    double rmse=0;
    for(int i=0;i<M;i++){
        double pred=L_fit+a_fit/log(results[i].x);
        double d=pred-results[i].R; rmse+=d*d;
    }
    rmse=sqrt(rmse/M);

    printf("  R = %.6f - %.4f/ln(x)  (regressao linear, RMSE=%.8f)\n",
           L_fit, -a_fit, rmse);
    printf("  Extrapolações:\n");
    for(double x : {1e20, 1e30, 1e50, 1e100, 1e200})
        printf("    R(%.0e) = %.6f\n", x, L_fit + a_fit/log(x));
    printf("  Limite L = %.6f\n", L_fit);

    printf("\n  Dados para fit:\n");
    for(int i=0;i<M;i++){
        double u=1.0/log(results[i].x);
        double pred=L_fit+a_fit/log(results[i].x);
        printf("    x=%.0e  1/ln=%.6f  R=%.6f  pred=%.6f  err=%+.6f\n",
               results[i].x, u, results[i].R, pred, pred-results[i].R);
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}
