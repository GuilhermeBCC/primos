// FASE 1: Decomposição R_roda(x) vs R_crivo(x) em 10 escalas
// + Autocorrelação dos gaps (para argumento CLT na Fase 3)
// ============================================================
// Para cada escala x:
//   1. Crivo real → R_primos(x)
//   2. Pseudo-aleatório na roda (mesma density) → R_roda(x)
//   3. R_crivo(x) = R_primos(x) - R_roda(x)
//   4. Autocorrelação lag-1..lag-10 dos gaps reais
//
// g++ -O3 -march=native -std=c++17 fase1_decomposicao.cpp -o fase1_decomposicao.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];
void init_domain(){ memset(r2b,-1,sizeof(r2b)); for(int i=0;i<8;i++) r2b[RES[i]]=i; }

// Crivo numa janela, retorna vetor de primos
vector<u64> sieve_window(u64 lo, u64 window, const vector<u32>& sprimes) {
    u64 hi = lo + window;
    u64 lo_byte = lo / 30;
    u64 len = window / 30 + 2;
    vector<u8> sieve(len, 0xFF);

    for (u32 p : sprimes) {
        if (p < 7) continue;
        for (int ri = 0; ri < 8; ri++) {
            u64 pr = (u64)p * RES[ri];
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
            u64 bs = first_n / 30 - lo_byte;
            for (u64 pos = bs; pos < len; pos += p)
                sieve[pos] &= cm;
        }
    }

    vector<u64> result;
    for (u64 b = 0; b < len; b++) {
        if (!sieve[b]) continue;
        for (int bi = 0; bi < 8; bi++) {
            if (!(sieve[b] & (1u<<bi))) continue;
            u64 num = (lo_byte + b) * 30 + RES[bi];
            if (num >= lo && num < hi) result.push_back(num);
        }
    }
    return result;
}

struct Stats {
    double vm;       // var/mean²
    double mean;
    u64 count;
    int max_gap;
    double autocorr[10]; // lag 1..10
};

Stats measure(const vector<u64>& pts) {
    Stats s = {};
    if (pts.size() < 12) return s;
    
    vector<double> gaps;
    gaps.reserve(pts.size());
    double sum = 0, sum2 = 0;
    int mg = 0;
    for (size_t i = 1; i < pts.size(); i++) {
        double g = (double)(pts[i] - pts[i-1]);
        gaps.push_back(g);
        sum += g; sum2 += g*g;
        if ((int)g > mg) mg = (int)g;
    }
    
    s.count = gaps.size();
    s.mean = sum / s.count;
    double var = sum2 / s.count - s.mean * s.mean;
    s.vm = var / (s.mean * s.mean);
    s.max_gap = mg;
    
    // Autocorrelação
    for (int lag = 1; lag <= 10 && lag < (int)gaps.size(); lag++) {
        double cov = 0;
        int n = (int)gaps.size() - lag;
        for (int i = 0; i < n; i++)
            cov += (gaps[i] - s.mean) * (gaps[i+lag] - s.mean);
        cov /= n;
        s.autocorr[lag-1] = cov / var; // normalizar por variância
    }
    return s;
}

int main() {
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FASE 1: R_roda(x) vs R_crivo(x) + Autocorrelação           #\n");
    printf("################################################################\n\n");

    // Gerar primos de crivo até 10^9 (para escalas até ~10^18)
    const u64 SL = 1000000000ULL;
    printf("  Gerando primos ate %.0e...\n", (double)SL);
    vector<bool> is_p(SL+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2; p*p<=SL; p++) if(is_p[p]) for(u64 m=p*p;m<=SL;m+=p) is_p[m]=false;
    vector<u32> sprimes;
    for (u64 p=2; p<=SL; p++) if(is_p[p]) sprimes.push_back((u32)p);
    { vector<bool> tmp; is_p.swap(tmp); }
    printf("  %u primos de crivo.\n\n", (unsigned)sprimes.size());

    u64 targets[] = {
        1000000000ULL,        // 10^9
        10000000000ULL,       // 10^10
        100000000000ULL,      // 10^11
        1000000000000ULL,     // 10^12
        10000000000000ULL,    // 10^13
        100000000000000ULL,   // 10^14
        1000000000000000ULL,  // 10^15
        10000000000000000ULL, // 10^16
        100000000000000000ULL,// 10^17
        1000000000000000000ULL,// 10^18
    };
    int NT = 10;
    u64 WINDOW = 100000000ULL;

    // ============== TABELA PRINCIPAL ==============
    printf("%-10s %10s %10s %10s %10s %8s\n",
           "escala", "R_primos", "R_roda", "R_crivo", "%%_roda", "tempo");
    printf("%-10s %10s %10s %10s %10s %8s\n",
           "──────────","──────────","──────────","──────────","──────────","────────");

    struct Row { double x, Rp, Rr, Rc; Stats sp; };
    vector<Row> rows;

    mt19937_64 rng(123);

    for (int t = 0; t < NT; t++) {
        u64 center = targets[t];
        u64 lo = center - WINDOW/2;
        
        auto tw0 = chrono::high_resolution_clock::now();

        // 1. Primos reais
        auto primes = sieve_window(lo, WINDOW, sprimes);
        auto sp = measure(primes);
        
        if (sp.count == 0) {
            printf("%-10.0e %10s\n", (double)center, "skip");
            continue;
        }

        // 2. Pseudo-aleatório na roda (5 trials, mesma density)
        double density = (double)primes.size() / WINDOW;
        double spoke_prob = density * 30.0 / 8.0;
        
        double vm_roda_sum = 0;
        int N_TRIALS = 5;
        for (int trial = 0; trial < N_TRIALS; trial++) {
            vector<u64> pseudo;
            uniform_real_distribution<double> dist(0.0, 1.0);
            u64 lo_byte = lo / 30;
            u64 n_bytes = WINDOW / 30 + 2;
            for (u64 b = 0; b < n_bytes; b++) {
                for (int bi = 0; bi < 8; bi++) {
                    u64 num = (lo_byte + b) * 30 + RES[bi];
                    if (num < lo || num >= lo + WINDOW) continue;
                    if (dist(rng) < spoke_prob) pseudo.push_back(num);
                }
            }
            auto sr = measure(pseudo);
            vm_roda_sum += sr.vm;
        }
        double Rr = vm_roda_sum / N_TRIALS;
        double Rc = sp.vm - Rr;
        double pct_roda = (1.0 - Rr) / (1.0 - sp.vm) * 100.0;

        auto tw1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(tw1-tw0).count();

        printf("%-10.0e %10.6f %10.6f %10.6f %9.1f%% %7.1fs\n",
               (double)center, sp.vm, Rr, Rc, pct_roda, elapsed);

        rows.push_back({(double)center, sp.vm, Rr, Rc, sp});
    }

    // ============== AUTOCORRELAÇÃO ==============
    printf("\n================================================================\n");
    printf("  AUTOCORRELACAO dos gaps (lag 1..5)\n");
    printf("================================================================\n\n");
    printf("%-10s %10s %10s %10s %10s %10s\n",
           "escala", "lag-1", "lag-2", "lag-3", "lag-4", "lag-5");
    printf("%-10s %10s %10s %10s %10s %10s\n",
           "──────────","──────────","──────────","──────────","──────────","──────────");
    for (auto& r : rows) {
        printf("%-10.0e", r.x);
        for (int l = 0; l < 5; l++)
            printf(" %10.6f", r.sp.autocorr[l]);
        printf("\n");
    }

    printf("\n  Se autocorrelação → 0 rapidamente: gaps quasi-independentes → CLT aplicável\n");
    printf("  Se autocorrelação persiste: correlações de longo alcance → CLT pode falhar\n");

    // ============== FIT de R_crivo ==============
    printf("\n================================================================\n");
    printf("  FIT: R_crivo(x) vs 1/ln(x)\n");
    printf("================================================================\n\n");

    int M = rows.size();
    double su=0,sR=0,suu=0,suR=0;
    for(int i=0;i<M;i++){
        double u=1.0/log(rows[i].x);
        su+=u; sR+=rows[i].Rc; suu+=u*u; suR+=u*rows[i].Rc;
    }
    double a = (M*suR - su*sR)/(M*suu - su*su);
    double L = (sR - a*su)/M;
    double rmse=0;
    for(int i=0;i<M;i++){
        double pred=L+a/log(rows[i].x);
        double d=pred-rows[i].Rc; rmse+=d*d;
    }
    rmse=sqrt(rmse/M);
    printf("  R_crivo = %.6f + %.4f/ln(x)  RMSE=%.8f\n", L, a, rmse);
    printf("  Limite (x→∞): R_crivo → %.6f\n", L);
    printf("\n  Se R_crivo → 0: primos convergem para pseudo-aleatorio puro\n");
    printf("  Se R_crivo → C>0: assinatura de crivo irredutivel\n");

    // ============== TESTE FASE 3 (preview) ==============
    printf("\n================================================================\n");
    printf("  PREVIEW FASE 3: |pi-li| / (sqrt(x)/sqrt(ln x)) limitado?\n");
    printf("================================================================\n\n");
    printf("%-10s %14s %14s\n", "escala", "|pi-li|/√x", "|pi-li|√ln(x)/√x");
    printf("%-10s %14s %14s\n", "──────────", "──────────────", "──────────────");
    // Usar dados do sonda_rh_ultra (inseridos manualmente)
    struct PiLi { double x; double norm; };
    PiLi pili[] = {
        {1e10, 0.102237},
        {2e10, 0.026644},
        {5e10, 0.109319},
        {1e11, 0.122935},
    };
    for (auto& p : pili) {
        double stronger = p.norm * sqrt(log(p.x));
        printf("%-10.0e %14.6f %14.6f\n", p.x, p.norm, stronger);
    }
    printf("\n  Se |pi-li|*sqrt(ln x)/sqrt(x) e limitado → bound mais forte que RH\n");

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());
    return 0;
}
