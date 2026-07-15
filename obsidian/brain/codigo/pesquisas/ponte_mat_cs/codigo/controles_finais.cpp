// CONTROLES FINAIS: R_crivo com rodas + janelas + Robin 10^8
// g++ -O3 -march=native -std=c++17 controles_finais.cpp -o controles_finais.exe
#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u32=uint32_t; using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;

// Gera residuos coprimos a m
vector<int> coprime_residues(int m) {
    vector<int> res;
    for (int r = 1; r < m; r++) {
        int g = __gcd(r, m);
        if (g == 1) res.push_back(r);
    }
    return res;
}

struct GapStats { double vm, mean; u64 count; };

GapStats measure_gaps(const vector<u64>& pts) {
    GapStats s = {0,0,0};
    if (pts.size() < 10) return s;
    double sum=0, sum2=0;
    for (size_t i=1; i<pts.size(); i++) {
        double g = (double)(pts[i]-pts[i-1]);
        sum += g; sum2 += g*g;
    }
    s.count = pts.size()-1;
    s.mean = sum/s.count;
    double var = sum2/s.count - s.mean*s.mean;
    s.vm = var/(s.mean*s.mean);
    return s;
}

// Crivo segmentado convencional, retorna primos em [lo, hi)
vector<u64> sieve_range(u64 lo, u64 hi, const vector<u32>& sp) {
    u64 len = hi - lo;
    vector<bool> sieve(len, true);
    if (lo <= 1) { for(u64 i=0; i<min((u64)2,len); i++) if(lo+i<2) sieve[i]=false; }
    for (u32 p : sp) {
        u64 start;
        if (lo <= (u64)p*p) start = (u64)p*p;
        else { start = ((lo+p-1)/p)*p; if(start==(u64)p && start>=lo) start+=p; }
        for (u64 j=start; j<hi; j+=p) sieve[j-lo]=false;
    }
    vector<u64> result;
    for (u64 i=0; i<len; i++) if(sieve[i]) result.push_back(lo+i);
    return result;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("################################################################\n");
    printf("#  CONTROLES FINAIS: R_crivo + Robin                           #\n");
    printf("################################################################\n\n");

    // Primos de crivo
    const u64 SQ = 350000;
    vector<bool> is_p(SQ+1,true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=SQ;p++) if(is_p[p]) for(u64 m=p*p;m<=SQ;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=SQ;p++) if(is_p[p]) sp.push_back((u32)p);

    // ============================================================
    // PARTE 1: R_crivo com 4 rodas a escala 10^12
    // ============================================================
    printf("== PARTE 1: R_crivo vs Roda (escala 10^12, janela 10^8) ==\n\n");

    u64 CENTER = 1000000000000ULL;
    u64 WINDOW = 100000000ULL;
    u64 lo = CENTER - WINDOW/2;

    auto primes = sieve_range(lo, lo+WINDOW, sp);
    auto real_stats = measure_gaps(primes);
    printf("  Primos na janela: %llu | Mean gap: %.2f | R_primos: %.6f\n\n",
           (unsigned long long)primes.size(), real_stats.mean, real_stats.vm);

    // Testar 4 rodas
    int wheels[] = {6, 30, 210, 2310};
    mt19937_64 rng(42);

    printf("  %-8s %8s %10s %10s %10s %10s\n",
           "Roda","phi(W)","R_pseudo","R_crivo","%%_roda","spokes");
    printf("  %-8s %8s %10s %10s %10s %10s\n",
           "------","------","--------","--------","------","------");

    for (int W : wheels) {
        auto residues = coprime_residues(W);
        int phi_w = (int)residues.size();
        double density = (double)primes.size() / WINDOW;
        double spoke_prob = density * W / phi_w;

        double vm_sum = 0;
        int TRIALS = 10;
        for (int t=0; t<TRIALS; t++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            u64 lo_block = lo / W;
            u64 n_blocks = WINDOW / W + 2;
            for (u64 b=0; b<n_blocks; b++) {
                for (int r : residues) {
                    u64 num = (lo_block + b) * W + r;
                    if (num < lo || num >= lo+WINDOW) continue;
                    if (dist(rng) < spoke_prob) pseudo.push_back(num);
                }
            }
            sort(pseudo.begin(), pseudo.end());
            auto ps = measure_gaps(pseudo);
            vm_sum += ps.vm;
        }
        double R_pseudo = vm_sum / TRIALS;
        double R_crivo = real_stats.vm - R_pseudo;
        double pct = (1.0 - R_pseudo) / (1.0 - real_stats.vm) * 100.0;

        printf("  mod %-4d %8d %10.6f %+10.6f %9.1f%% %10d\n",
               W, phi_w, R_pseudo, R_crivo, pct, phi_w);
    }

    // ============================================================
    // PARTE 2: R_crivo mod 30 com 3 tamanhos de janela
    // ============================================================
    printf("\n== PARTE 2: R_crivo mod 30 vs Tamanho da Janela ==\n\n");

    u64 windows[] = {10000000ULL, 100000000ULL, 1000000000ULL};
    printf("  %-12s %12s %10s %10s %10s\n",
           "Janela","N_primos","R_primos","R_roda30","R_crivo");
    printf("  %-12s %12s %10s %10s %10s\n",
           "----------","--------","--------","--------","--------");

    auto res30 = coprime_residues(30);
    for (u64 win : windows) {
        u64 lo2 = CENTER - win/2;
        auto pr2 = sieve_range(lo2, lo2+win, sp);
        auto st2 = measure_gaps(pr2);

        double density = (double)pr2.size() / win;
        double spoke_prob = density * 30.0 / 8.0;
        double vm_sum = 0;
        int TRIALS = 10;
        for (int t=0; t<TRIALS; t++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            u64 lb = lo2/30;
            u64 nb = win/30+2;
            for (u64 b=0; b<nb; b++) {
                for (int r : res30) {
                    u64 num = (lb+b)*30+r;
                    if (num<lo2 || num>=lo2+win) continue;
                    if (dist(rng) < spoke_prob) pseudo.push_back(num);
                }
            }
            sort(pseudo.begin(), pseudo.end());
            vm_sum += measure_gaps(pseudo).vm;
        }
        double R_roda = vm_sum/TRIALS;
        printf("  %-12.0e %12llu %10.6f %10.6f %+10.6f\n",
               (double)win, (unsigned long long)pr2.size(),
               st2.vm, R_roda, st2.vm - R_roda);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  [Tempo Parte 1+2: %.1f s]\n", chrono::duration<double>(T1-T0).count());

    // ============================================================
    // PARTE 3: Robin até 10^8
    // ============================================================
    printf("\n== PARTE 3: Robin Inequality ate 10^8 ==\n\n");

    const u64 ROBIN_LIM = 100000000ULL;
    printf("  Alocando sigma[%llu]...\n", (unsigned long long)ROBIN_LIM);
    vector<u64> sigma(ROBIN_LIM+1, 0);
    printf("  Computando sigma(n)...\n");
    for (u64 d=1; d<=ROBIN_LIM; d++) {
        for (u64 m=d; m<=ROBIN_LIM; m+=d) sigma[m] += d;
    }

    double e_gamma = exp(EULER_GAMMA);
    int violations = 0;
    double max_ratio = 0;
    u64 max_ratio_n = 0;
    u64 total = 0;

    struct Top { u64 n; double ratio; };
    vector<Top> top10;

    for (u64 n=5041; n<=ROBIN_LIM; n++) {
        double lnln = log(log((double)n));
        if (lnln <= 0) continue;
        double bound = e_gamma * (double)n * lnln;
        double s = (double)sigma[n];
        double ratio = s / bound;
        total++;
        if (s >= bound) violations++;
        if (ratio > max_ratio) { max_ratio = ratio; max_ratio_n = n; }
        if (top10.size() < 10 || ratio > top10.back().ratio) {
            top10.push_back({n, ratio});
            sort(top10.begin(), top10.end(), [](auto& a, auto& b){ return a.ratio > b.ratio; });
            if (top10.size() > 10) top10.resize(10);
        }
    }

    printf("\n  Top 10:\n");
    printf("  %-14s %12s\n", "n", "ratio");
    for (auto& e : top10) printf("  %-14llu %12.10f\n", (unsigned long long)e.n, e.ratio);

    printf("\n  Verificados: %llu | Violacoes: %d | Max ratio: %.10f (n=%llu)\n",
           (unsigned long long)total, violations, max_ratio, (unsigned long long)max_ratio_n);
    printf("  >> %s <<\n", violations==0 ? "ROBIN SATISFEITO ate 10^8" : "VIOLACOES!");

    auto T2 = chrono::high_resolution_clock::now();
    printf("  [Tempo Robin: %.1f s]\n", chrono::duration<double>(T2-T1).count());
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T2-T0).count());
    return 0;
}
