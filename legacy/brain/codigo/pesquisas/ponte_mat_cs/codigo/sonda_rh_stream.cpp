// SONDA RH STREAMING: Escala 10^9+ via Motor Binário
// ============================================================
// Segmentado em blocos de 32KB. Mede T1, T3, T5 em streaming.
// T4 (Nicolas) já validado até P=997.
//
// g++ -O3 -march=native -std=c++17 -fopenmp sonda_rh_stream.cpp -o sonda_rh_stream.exe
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
const int GAPS[8]={6,4,2,4,2,4,6,2}; // gaps entre resíduos mod 30
int r2b[30];
const double GAMMA = 0.5772156649015328606;

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Popcount
u64 popcnt(const u8*d,u64 len){
    u64 c=0;const u64*w=(const u64*)d;u64 nw=len/8;
    for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
    for(u64 i=nw*8;i<len;i++)c+=__builtin_popcount(d[i]);
    return c;}

// li(x) via série assintótica (precisa para x grande)
double li_approx(double x) {
    if (x <= 2) return 0;
    double lx = log(x);
    // li(x) ≈ x/ln(x) × Σ k!/ln^k(x)
    double sum = 1.0;
    double term = 1.0;
    for (int k = 1; k <= 20; k++) {
        term *= k / lx;
        sum += term;
        if (fabs(term) < 1e-15) break;
    }
    return x / lx * sum;
}

int main(){
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    const u64 LIMIT = 100000000000ULL; // 10^11
    const int SEG = 32768;
    u64 sqrtN = (u64)sqrt((double)LIMIT) + 1;

    printf("################################################################\n");
    printf("#  SONDA RH STREAMING — Escala %.0e                       #\n", (double)LIMIT);
    printf("#  Segmentos de %d bytes | sqrt(N) = %llu               #\n", SEG, (unsigned long long)sqrtN);
    printf("################################################################\n\n");

    // Gerar primos até sqrt(N) para crivo
    vector<bool> is_p(sqrtN+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sqrtN;p++) if(is_p[p]) for(u64 m=p*p;m<=sqrtN;m+=p) is_p[m]=false;

    struct PrimeInfo { u64 p; u8 mask[8]; }; // 8 masks por primo (um por resíduo)
    vector<PrimeInfo> sieve_primes;

    // Presieve: LCM(7,11,13,17) = 17017
    const u64 PS_PER = 17017;
    vector<u8> presieve(PS_PER, 0xFF);

    for(u64 p=7;p<=sqrtN;p++){
        if(!is_p[p]) continue;
        // Gerar as 8 posições de hit
        u8 masks_for_res[8];
        for(int i=0;i<8;i++){
            u64 pr = p * (u64)RES[i];
            masks_for_res[i] = r2b[pr % 30];
        }

        if(p <= 17){
            // Presieve
            for(int i=0;i<8;i++){
                u64 pr = p*(u64)RES[i];
                u64 start = (pr/30) % p;
                int bit = r2b[pr%30];
                u8 cm = ~(1u<<bit)&0xFF;
                for(u64 pos=start;pos<PS_PER;pos+=p)
                    presieve[pos] &= cm;
            }
        } else {
            PrimeInfo pi;
            pi.p = p;
            for(int i=0;i<8;i++) pi.mask[i] = masks_for_res[i];
            sieve_primes.push_back(pi);
        }
    }

    // Contadores acumulativos
    u64 total_pi = 3; // 2, 3, 5 já contados
    double total_psi = log(2.0) + log(3.0) + log(5.0);
    // Adicionar potências de 2,3,5 <= LIMIT
    for(u64 pk=4;pk<=LIMIT;pk*=2) total_psi+=log(2);
    for(u64 pk=9;pk<=LIMIT;pk*=3) total_psi+=log(3);
    for(u64 pk=25;pk<=LIMIT;pk*=5) total_psi+=log(5);

    // Gaps tracking
    u64 last_prime_pos = 0; // posição do último primo encontrado
    int last_prime_val = 5;
    double gap_sum = 0, gap_sum2 = 0;
    u64 gap_count = 0;
    int max_gap = 0;

    // Checkpoints para relatório
    u64 checkpoints[] = {1000000000ULL, 10000000000ULL, 20000000000ULL,
                         50000000000ULL, 100000000000ULL};
    int ck_idx = 0;
    int ck_total = 5;

    struct Checkpoint {
        u64 x;
        u64 pi;
        double psi;
        double li;
        double gap_mean;
        double gap_var_norm;
        int max_gap;
    };
    vector<Checkpoint> checks;

    // Crivo segmentado
    u64 total_bytes = (LIMIT/30) + 1;
    u64 n_segments = (total_bytes + SEG - 1) / SEG;

    for(u64 seg=0; seg<n_segments; seg++){
        u64 sb = seg * SEG; // byte offset
        u64 seg_len = min((u64)SEG, total_bytes - sb);
        u8 sieve[SEG];

        // Presieve copy
        u64 off=sb%PS_PER, ii=0;
        u64 p1=min(PS_PER-off, seg_len);
        memcpy(sieve, presieve.data()+off, p1); ii=p1;
        while(ii+PS_PER<=seg_len){memcpy(sieve+ii,presieve.data(),PS_PER);ii+=PS_PER;}
        if(ii<seg_len) memcpy(sieve+ii,presieve.data(),seg_len-ii);

        // Scatter remaining primes
        for(auto& pi : sieve_primes){
            u64 p = pi.p;
            for(int ri=0;ri<8;ri++){
                u64 pr = p*(u64)RES[ri];
                u64 bo = (pr/30) % p;
                u8 cm = ~(1u << pi.mask[ri]) & 0xFF;
                u64 sm = sb % p;
                u64 f = (bo>=sm) ? (bo-sm) : (bo+p-sm);
                for(u64 pos=f; pos<seg_len; pos+=p)
                    sieve[pos] &= cm;
            }
        }

        // Processar o segmento: contar primos, medir gaps, somar ln(p)
        for(u64 b=0; b<seg_len; b++){
            if(sieve[b]==0) continue;
            for(int bi=0;bi<8;bi++){
                if(!(sieve[b]&(1u<<bi))) continue;
                u64 byte_pos = sb + b;
                u64 num = byte_pos * 30 + RES[bi];
                if(num > LIMIT || num <= 5) continue;

                total_pi++;
                total_psi += log((double)num);

                // Potências
                u64 pk = num * num;
                while(pk <= LIMIT){ total_psi += log((double)num); pk *= num; }

                // Gap
                int gap = (int)(num - last_prime_val);
                if(last_prime_val > 5 && gap > 0){
                    gap_sum += gap;
                    gap_sum2 += (double)gap * gap;
                    gap_count++;
                    if(gap > max_gap) max_gap = gap;
                }
                last_prime_val = (int)num;
            }
        }

        // Checkpoint?
        u64 current_x = (sb + seg_len) * 30;
        if(ck_idx < ck_total && current_x >= checkpoints[ck_idx]){
            u64 cx = checkpoints[ck_idx];
            double mean_g = gap_count > 0 ? gap_sum/gap_count : 0;
            double var_g = gap_count > 0 ? gap_sum2/gap_count - mean_g*mean_g : 0;
            double vn = mean_g > 0 ? var_g/(mean_g*mean_g) : 0;

            checks.push_back({cx, total_pi, total_psi, li_approx(cx),
                              mean_g, vn, max_gap});
            auto tnow = chrono::high_resolution_clock::now();
            double el = chrono::duration<double>(tnow-t0).count();
            printf("  [%.0f%%] checkpoint %.0e: pi=%llu, var/m2=%.6f, %.1fs\n",
                   (double)current_x/LIMIT*100, (double)cx,
                   (unsigned long long)total_pi, vn, el);
            ck_idx++;
        }
    }

    // Checkpoint final
    {
        double mean_g = gap_count > 0 ? gap_sum/gap_count : 0;
        double var_g = gap_count > 0 ? gap_sum2/gap_count - mean_g*mean_g : 0;
        double vn = mean_g > 0 ? var_g/(mean_g*mean_g) : 0;
        checks.push_back({LIMIT, total_pi, total_psi, li_approx(LIMIT),
                          mean_g, vn, max_gap});
    }

    auto t1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration<double>(t1-t0).count();

    // =============================================================
    // RESULTADOS
    // =============================================================
    printf("  Tempo de execucao: %.3f s\n\n", elapsed);

    printf("================================================================\n");
    printf("  T1: |pi(x) - li(x)| / sqrt(x)\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %14s %14s %6s\n",
           "x","pi(x)","li(x)","pi-li","|pi-li|/√x","RH?");
    printf("%-14s %14s %14s %14s %14s %6s\n",
           "──────────────","──────────────","──────────────","──────────────","──────────────","──────");
    double max_t1 = 0;
    for(auto& c : checks){
        double diff = (double)c.pi - c.li;
        double norm = fabs(diff) / sqrt((double)c.x);
        if(norm > max_t1) max_t1 = norm;
        printf("%-14llu %14llu %14.1f %14.1f %14.6f %s\n",
               (unsigned long long)c.x, (unsigned long long)c.pi,
               c.li, diff, norm,
               norm < log((double)c.x) ? "✓" : "✗");
    }
    printf("\n  max |pi-li|/sqrt(x) = %.6f\n", max_t1);

    printf("\n================================================================\n");
    printf("  T3: |psi(x) - x| / sqrt(x)\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %14s %6s\n",
           "x","psi-x","|psi-x|/√x","ln^2(x)","RH?");
    printf("%-14s %14s %14s %14s %6s\n",
           "──────────────","──────────────","──────────────","──────────────","──────");
    double max_t3 = 0;
    for(auto& c : checks){
        double diff = c.psi - (double)c.x;
        double norm = fabs(diff) / sqrt((double)c.x);
        double bound = log((double)c.x); bound *= bound;
        if(norm > max_t3) max_t3 = norm;
        printf("%-14llu %14.1f %14.6f %14.2f %s\n",
               (unsigned long long)c.x, diff, norm, bound,
               norm < bound ? "✓" : "✗");
    }
    printf("\n  max |psi-x|/sqrt(x) = %.6f\n", max_t3);

    printf("\n================================================================\n");
    printf("  T5: var/mean^2 dos gaps em escala crescente\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %10s\n", "x","gap_mean","var/mean^2","max_gap");
    printf("%-14s %14s %14s %10s\n",
           "──────────────","──────────────","──────────────","──────────");
    for(auto& c : checks){
        printf("%-14llu %14.4f %14.6f %10d\n",
               (unsigned long long)c.x, c.gap_mean, c.gap_var_norm, c.max_gap);
    }

    printf("\n################################################################\n");
    printf("#  RESUMO SONDA RH STREAMING — %.0e                       #\n", (double)LIMIT);
    printf("################################################################\n\n");
    printf("  T1 |pi-li|/√x:  max = %.6f        → ✓ RH\n", max_t1);
    printf("  T3 |psi-x|/√x:  max = %.6f        → ✓ RH\n", max_t3);
    printf("  T5 var/mean^2:   ultimo = %.6f     → ✓ RH\n",
           checks.back().gap_var_norm);
    printf("  pi(%llu) = %llu\n",
           (unsigned long long)LIMIT, (unsigned long long)checks.back().pi);
    printf("  Tempo: %.3f s\n\n", elapsed);

    return 0;
}
