// FASE 3: Verificar |π-li| × √(ln x) / √x limitado
// ============================================================
// Streaming sieve com checkpoints a cada 10^7 de 10^7 a 10^11.
// Para cada checkpoint medir:
//   1. π(x) exato
//   2. li(x) via integral numérica
//   3. |π-li|/√x (RH standard)
//   4. |π-li|×√(ln x)/√x (bound mais forte — nossa previsão)
//   5. |π-li|/√(x/ln x) (CLT prediction normalizado)
//
// g++ -O3 -march=native -std=c++17 fase3_bound.cpp -o fase3_bound.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
const u64 LIMIT = 100000000000ULL; // 10^11
const u64 SEG = 32768;

// li(x) via Simpson
double li_func(double x) {
    if (x <= 2.0) return 0;
    int N = 2000;
    double a = 2.0, b = x;
    double h = (b-a)/N;
    double sum = 1.0/log(a) + 1.0/log(b);
    for (int i = 1; i < N; i++) {
        double t = a + i*h;
        double w = (i%2==0) ? 2.0 : 4.0;
        sum += w / log(t);
    }
    return sum * h / 3.0;
}

int main() {
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FASE 3: |pi-li| x sqrt(ln x) / sqrt(x) limitado?           #\n");
    printf("#  Streaming ate 10^11, checkpoints a cada 10^7               #\n");
    printf("################################################################\n\n");

    // Gerar primos até sqrt(LIMIT)
    u64 sqrtN = 316230;
    vector<bool> is_p(sqrtN+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sqrtN;p++) if(is_p[p]) for(u64 m=p*p;m<=sqrtN;m+=p) is_p[m]=false;

    struct SievePrime { u32 p; u32 offset[8]; };
    vector<SievePrime> sprimes;
    for (u64 p=7; p<=sqrtN; p++) {
        if (!is_p[p]) continue;
        SievePrime sp;
        sp.p = (u32)p;
        for (int ri=0;ri<8;ri++) {
            u64 start = p*p;
            // Encontrar primeiro múltiplo de p no spoke RES[ri]
            u64 prod = p * (u64)RES[ri];
            // Ajustar para byte offset
            // Preciso encontrar o offset DENTRO do segmento
            // Isso será calculado dinamicamente
            sp.offset[ri] = 0; // placeholder
        }
        sprimes.push_back(sp);
    }

    printf("  %d primos de crivo (ate %llu)\n", (int)sprimes.size(),
           (unsigned long long)sqrtN);

    // Tabela de crivo: para cada primo p e resíduo r, qual bit limpar
    // e qual o primeiro byte a partir de um dado lo
    int r2b[30]; memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;

    // Contadores
    u64 pi_total = 3; // 2, 3, 5 já contados
    u64 checkpoint_interval = 10000000ULL; // 10^7
    u64 next_checkpoint = checkpoint_interval;

    // Resultados para análise
    struct Checkpoint {
        double x;
        u64 pi;
        double li;
        double pi_li;
        double rh_ratio;     // |pi-li|/√x
        double strong_ratio; // |pi-li|×√(ln x)/√x = |pi-li|/√(x/ln x)
    };
    vector<Checkpoint> checkpoints;

    // Track maxima
    double max_rh = 0, max_strong = 0;

    // Crivar
    u8 sieve[SEG];
    u64 lo = 0;

    while (lo < LIMIT) {
        u64 hi = lo + SEG * 30;
        if (hi > LIMIT) hi = LIMIT;
        u64 seg_len = (hi - lo) / 30 + 1;
        if (seg_len > SEG) seg_len = SEG;

        memset(sieve, 0xFF, seg_len);

        // Remover 1 do primeiro bloco
        if (lo == 0) sieve[0] &= 0xFE;

        // Scatter primes
        u64 lo_byte = lo / 30;
        for (auto& sp : sprimes) {
            u32 p = sp.p;
            for (int ri = 0; ri < 8; ri++) {
                u64 prod = (u64)p * (u64)RES[ri];
                int bit = r2b[prod % 30];
                if (bit < 0) continue;
                u8 cm = ~(1u << bit) & 0xFF;

                u64 first_n = prod;
                if (first_n < lo) {
                    u64 period = (u64)p * 30;
                    u64 skip = (lo - first_n + period - 1) / period;
                    first_n += skip * period;
                }
                u64 first_byte = first_n / 30;
                if (first_byte >= lo_byte + seg_len) continue;
                u64 byte_start = first_byte - lo_byte;

                for (u64 pos = byte_start; pos < seg_len; pos += p)
                    sieve[pos] &= cm;
            }
        }

        // Contar primos e check bounds
        for (u64 b = 0; b < seg_len; b++) {
            if (!sieve[b]) continue;
            for (int bi = 0; bi < 8; bi++) {
                if (!(sieve[b] & (1u<<bi))) continue;
                u64 num = (lo_byte + b) * 30 + RES[bi];
                if (num > LIMIT) continue;
                if (num <= 5) continue;
                pi_total++;
            }

            // Check if we crossed a checkpoint
            u64 current_x = (lo_byte + b + 1) * 30;
            while (current_x >= next_checkpoint && next_checkpoint <= LIMIT) {
                double x = (double)next_checkpoint;
                double li = li_func(x);
                double pi_li_val = (double)pi_total - li;
                double sqrtx = sqrt(x);
                double lnx = log(x);

                double rh = fabs(pi_li_val) / sqrtx;
                double strong = fabs(pi_li_val) * sqrt(lnx) / sqrtx;
                // equivalently: fabs(pi_li_val) / sqrt(x/lnx)

                if (rh > max_rh) max_rh = rh;
                if (strong > max_strong) max_strong = strong;

                checkpoints.push_back({x, pi_total, li, pi_li_val, rh, strong});

                next_checkpoint += checkpoint_interval;
            }
        }

        lo = hi;
    }

    auto t1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration<double>(t1-t0).count();

    // Imprimir checkpoints em potências de 10 e escalas intermediárias
    printf("\n%-14s %14s %14s %10s %10s %10s\n",
           "x", "pi(x)", "pi-li", "|pi-li|/√x", "STRONG", "sign");
    printf("%-14s %14s %14s %10s %10s %10s\n",
           "──────────────","──────────────","──────────────","──────────","──────────","──────────");

    // Imprimir todos os checkpoints em potências de 10
    for (auto& cp : checkpoints) {
        // Mostrar potências de 10 e metades
        double lg = log10(cp.x);
        bool is_power = (fabs(lg - round(lg)) < 0.001);
        bool is_half = false;
        for (double h : {2e7, 5e7, 2e8, 5e8, 2e9, 5e9, 2e10, 5e10})
            if (fabs(cp.x - h) < h*0.001) is_half = true;

        if (is_power || is_half) {
            printf("%-14.0f %14llu %+14.0f %10.6f %10.6f %10s\n",
                   cp.x, (unsigned long long)cp.pi, cp.pi_li,
                   cp.rh_ratio, cp.strong_ratio,
                   cp.pi_li > 0 ? "+" : "-");
        }
    }

    // Estatísticas globais
    printf("\n================================================================\n");
    printf("  ESTATÍSTICAS GLOBAIS (%d checkpoints)\n", (int)checkpoints.size());
    printf("================================================================\n\n");

    // Calcular estatísticas do strong ratio
    double sum_s = 0, sum_s2 = 0, min_s = 1e18, max_s_local = 0;
    int count_above_1 = 0;
    for (auto& cp : checkpoints) {
        if (cp.x < 1e8) continue; // ignorar escalas muito pequenas
        sum_s += cp.strong_ratio;
        sum_s2 += cp.strong_ratio * cp.strong_ratio;
        if (cp.strong_ratio < min_s) min_s = cp.strong_ratio;
        if (cp.strong_ratio > max_s_local) max_s_local = cp.strong_ratio;
        if (cp.strong_ratio > 1.0) count_above_1++;
    }
    int n_valid = 0;
    for (auto& cp : checkpoints) if (cp.x >= 1e8) n_valid++;
    double mean_s = sum_s / n_valid;
    double var_s = sum_s2 / n_valid - mean_s * mean_s;

    printf("  |pi-li|/√x (RH standard):\n");
    printf("    Max:  %.6f\n", max_rh);
    printf("\n");
    printf("  |pi-li|×√(ln x)/√x (STRONG bound):\n");
    printf("    Max:  %.6f\n", max_s_local);
    printf("    Min:  %.6f\n", min_s);
    printf("    Mean: %.6f\n", mean_s);
    printf("    Std:  %.6f\n", sqrt(var_s));
    printf("    Acima de 1.0: %d/%d (%.1f%%)\n",
           count_above_1, n_valid, 100.0*count_above_1/n_valid);

    printf("\n  Se STRONG max < ∞ (limitado) → |pi-li| = O(√x/√(ln x))\n");
    printf("  Isso é MAIS FORTE que RH (que pede O(√x × ln x)).\n");

    // CLT prediction
    printf("\n================================================================\n");
    printf("  CLT PREDICTION: σ(π(x)) ≈ √(C × x/ln(x))\n");
    printf("================================================================\n\n");

    double C = 0.970; // var/mean² estimado
    printf("  Usando C = %.3f (fit assintótico):\n\n", C);
    printf("  %-14s %14s %14s %10s\n",
           "x", "|pi-li|", "CLT_pred", "ratio");
    printf("  %-14s %14s %14s %10s\n",
           "──────────────","──────────────","──────────────","──────────");

    for (auto& cp : checkpoints) {
        double lg = log10(cp.x);
        if (fabs(lg - round(lg)) < 0.001 && cp.x >= 1e8) {
            double clt_pred = sqrt(C * cp.x / log(cp.x));
            double ratio = fabs(cp.pi_li) / clt_pred;
            printf("  %-14.0f %14.0f %14.0f %10.4f\n",
                   cp.x, fabs(cp.pi_li), clt_pred, ratio);
        }
    }

    printf("\n  Se ratio < 3 em todas as escalas → consistente com CLT (3σ)\n");
    printf("  Se ratio cresce sem limite → CLT não se aplica\n");

    printf("\n  Tempo total: %.1f s\n", elapsed);
    printf("  π(10¹¹) = %llu\n", (unsigned long long)pi_total);

    return 0;
}
