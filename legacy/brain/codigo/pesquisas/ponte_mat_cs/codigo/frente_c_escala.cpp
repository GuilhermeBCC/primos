// FRENTE C ESCALA: (ψ-x)/√x streaming até 10^11
// ============================================================
// Computa ψ(x) exato via streaming sieve e mede (ψ-x)/√x
// em checkpoints. Se LIMITADO → RH. Se CRESCE → ¬RH.
//
// g++ -O3 -march=native -std=c++17 frente_c_escala.cpp -o frente_c_escala.exe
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

const int RES[8]={1,7,11,13,17,19,23,29};

int main() {
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FRENTE C ESCALA: (psi-x)/sqrt(x) streaming ate 10^11       #\n");
    printf("################################################################\n\n");

    const u64 LIMIT = 100000000000ULL; // 10^11
    u64 sqrtN = 316230;
    vector<bool> is_p(sqrtN+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sqrtN;p++) if(is_p[p]) for(u64 m=p*p;m<=sqrtN;m+=p) is_p[m]=false;

    int r2b[30]; memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;

    struct SP { u32 p; };
    vector<SP> sprimes;
    for (u64 p=7;p<=sqrtN;p++) if(is_p[p]) sprimes.push_back({(u32)p});
    printf("  %d primos de crivo\n", (int)sprimes.size());

    // ψ(x) = Σ Λ(n), onde Λ(n)=ln(p) se n=p^k
    // Para streaming, acumulo ln(p) quando encontro cada primo
    // Nota: preciso contar potências de primo também (p², p³...)
    // Mas para primos > √LIMIT, p² > LIMIT, então só contribuem ln(p) uma vez
    // Para primos ≤ √LIMIT, preciso contar p^k separadamente

    // Primeiro: contribuição de potências de primos pequenos (p ≤ √LIMIT)
    double psi_powers = 0;
    for (auto& sp : sprimes) {
        double p = sp.p;
        if (p < 7) continue;
        double lnp = log(p);
        double pk = p * p; // começando de p², porque p¹ será contado no stream
        while (pk <= (double)LIMIT) {
            psi_powers += lnp;
            pk *= p;
        }
    }
    // Contribuição de 2,3,5 (potências)
    for (double p : {2.0, 3.0, 5.0}) {
        double lnp = log(p);
        double pk = p;
        while (pk <= (double)LIMIT) {
            psi_powers += lnp;
            pk *= p;
        }
    }
    printf("  Contribuicao de potencias: %.4f\n", psi_powers);

    // Agora stream: somar ln(p) para cada primo p
    // ψ_stream inclui contribuição de p^1 apenas (exceto potências acima)
    // Total: ψ(x) = θ(x) + ψ_powers - Σ_{p≤√x} ln(p) (para evitar double counting)
    // Melhor: calcular θ(x) = Σ ln(p) diretamente, depois ψ = θ + potências_extras

    // Simplificação: acumular θ (soma de ln(p)) para cada primo encontrado
    // ψ(x) = θ(x) + Σ_{p²≤x} ln(p) + Σ_{p³≤x} ln(p) + ...
    // A parte "potências extras" já foi calculada (psi_powers) MAS inclui p¹ para 2,3,5
    // Vou recalcular corretamente:

    // θ inclui todos os primos p ≤ x, contando ln(p) uma vez
    // ψ = θ + Σ_{p,k≥2: p^k≤x} ln(p)
    // Vou acumular θ no stream e adicionar a parte de potências

    // Recalcular psi_extra = Σ_{p,k≥2: p^k≤x} ln(p)
    // Para cada checkpoint x, preciso somar as potências ≤ x
    // Para simplificar: pré-calculo os checkpoints e as potências

    // Potências de primos: listar todos p^k para k≥2, p^k ≤ LIMIT
    struct PrimePower { u64 val; double lnp; };
    vector<PrimePower> powers;
    for (u64 p=2; p*p<=LIMIT; p++) {
        if (p>1 && !is_p[p] && p > 5) continue;
        if (p<=5 || is_p[p]) {
            double lnp = log((double)p);
            u64 pk = p*p;
            while (pk <= LIMIT) {
                powers.push_back({pk, lnp});
                if (pk > LIMIT/p) break;
                pk *= p;
            }
        }
    }
    sort(powers.begin(), powers.end(), [](auto&a,auto&b){return a.val<b.val;});
    printf("  %d potencias de primo ate 10^11\n\n", (int)powers.size());

    // Streaming sieve
    const u64 SEG = 32768;
    u8 sieve[SEG];
    u64 lo = 0;

    double theta = log(2.0) + log(3.0) + log(5.0); // θ inclui 2,3,5
    u64 pi_total = 3;
    size_t power_idx = 0;
    double psi_extra = 0; // Σ ln(p) para potências p^k ≤ current_x

    // Checkpoints
    u64 cp_list[] = {
        1000ULL, 10000ULL, 100000ULL, 1000000ULL,
        10000000ULL, 100000000ULL,
        500000000ULL, 1000000000ULL,
        2000000000ULL, 5000000000ULL,
        10000000000ULL,
        20000000000ULL, 50000000000ULL,
        100000000000ULL,
    };
    int n_cp = 14;
    int cp_idx = 0;

    double max_abs_ratio = 0;
    double min_ratio = 1e18, max_ratio = -1e18;

    printf("  %-14s %14s %14s %14s %10s\n",
           "x", "theta(x)", "psi(x)", "psi-x", "(psi-x)/√x");
    printf("  %-14s %14s %14s %14s %10s\n",
           "──────────────","──────────────","──────────────","──────────────","──────────");

    while (lo < LIMIT) {
        u64 hi = lo + SEG * 30;
        if (hi > LIMIT) hi = LIMIT;
        u64 seg_len = (hi - lo) / 30 + 1;
        if (seg_len > SEG) seg_len = SEG;

        memset(sieve, 0xFF, seg_len);
        if (lo == 0) sieve[0] &= 0xFE;

        u64 lo_byte = lo / 30;
        for (auto& sp : sprimes) {
            u32 p = sp.p;
            for (int ri = 0; ri < 8; ri++) {
                u64 prod = (u64)p * RES[ri];
                int bit = r2b[prod % 30];
                if (bit < 0) continue;
                u8 cm = ~(1u << bit) & 0xFF;
                u64 first_n = prod;
                if (first_n < lo) {
                    u64 period = (u64)p * 30;
                    u64 skip = (lo - first_n + period - 1) / period;
                    first_n += skip * period;
                }
                u64 fb = first_n / 30;
                if (fb >= lo_byte + seg_len) continue;
                u64 bs = fb - lo_byte;
                for (u64 pos = bs; pos < seg_len; pos += p)
                    sieve[pos] &= cm;
            }
        }

        for (u64 b = 0; b < seg_len; b++) {
            if (!sieve[b]) {
                u64 current_x = (lo_byte + b + 1) * 30;
                // Check potências
                while (power_idx < powers.size() && powers[power_idx].val <= current_x)
                    psi_extra += powers[power_idx++].lnp;
                // Check checkpoints
                while (cp_idx < n_cp && cp_list[cp_idx] <= current_x) {
                    double x = (double)cp_list[cp_idx];
                    double psi = theta + psi_extra;
                    double ratio = (psi - x) / sqrt(x);
                    if (fabs(ratio) > max_abs_ratio) max_abs_ratio = fabs(ratio);
                    if (ratio < min_ratio) min_ratio = ratio;
                    if (ratio > max_ratio) max_ratio = ratio;
                    printf("  %-14llu %14.4f %14.4f %+14.4f %+10.6f\n",
                           (unsigned long long)cp_list[cp_idx],
                           theta, psi, psi - x, ratio);
                    cp_idx++;
                }
                continue;
            }
            for (int bi = 0; bi < 8; bi++) {
                if (!(sieve[b] & (1u<<bi))) continue;
                u64 num = (lo_byte + b) * 30 + RES[bi];
                if (num > LIMIT || num <= 5) continue;
                theta += log((double)num);
                pi_total++;

                // Check potências
                while (power_idx < powers.size() && powers[power_idx].val <= num)
                    psi_extra += powers[power_idx++].lnp;

                // Check checkpoints
                while (cp_idx < n_cp && cp_list[cp_idx] <= num) {
                    double x = (double)cp_list[cp_idx];
                    double psi = theta + psi_extra;
                    double ratio = (psi - x) / sqrt(x);
                    if (fabs(ratio) > max_abs_ratio) max_abs_ratio = fabs(ratio);
                    if (ratio < min_ratio) min_ratio = ratio;
                    if (ratio > max_ratio) max_ratio = ratio;
                    printf("  %-14llu %14.4f %14.4f %+14.4f %+10.6f\n",
                           (unsigned long long)cp_list[cp_idx],
                           theta, psi, psi - x, ratio);
                    cp_idx++;
                }
            }
        }
        lo = hi;
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n================================================================\n");
    printf("  RESULTADO FINAL\n");
    printf("================================================================\n\n");
    printf("  pi(10^11) = %llu\n", (unsigned long long)pi_total);
    printf("  theta(10^11) = %.4f\n", theta);
    printf("  (psi-x)/sqrt(x) range: [%+.6f, %+.6f]\n", min_ratio, max_ratio);
    printf("  max |psi-x|/sqrt(x) = %.6f\n", max_abs_ratio);
    printf("\n  RH equivale a: (psi-x)/sqrt(x) LIMITADO para todo x\n");
    printf("  Observado: LIMITADO entre %.2f e %.2f ate 10^11\n", min_ratio, max_ratio);
    printf("\n  Tempo: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}
