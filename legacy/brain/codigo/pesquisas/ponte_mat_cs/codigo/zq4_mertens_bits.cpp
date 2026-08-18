// ZQ4: Verificação da 3ª Identidade de Mertens via Popcount
// ============================================================
// Constrói fitas binárias para cada nível primorial P₃..P₈
// e mede φ(P#)/P# diretamente via popcount, sem aritmética.
//
// Compara com o valor teórico: e^(-γ) / ln(P_k) × (1 + O(1/ln P_k))
//
// g++ -O3 -march=native -std=c++17 zq4_mertens_bits.cpp -o zq4_mertens_bits.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <numeric>
#include <algorithm>
using namespace std;
using u8 = uint8_t; using u64 = uint64_t;

const int RES[8] = {1,7,11,13,17,19,23,29};
int r2b[30];
void init_domain() { memset(r2b,-1,sizeof(r2b)); for(int i=0;i<8;i++) r2b[RES[i]]=i; }

// Mask de primo p: p bytes, 8 bits limpos
vector<u8> make_mask(u64 p) {
    vector<u8> m(p, 0xFF);
    for (int i = 0; i < 8; i++) {
        u64 prod = p * (u64)RES[i];
        u64 byte_off = (prod / 30) % p;
        int bit = r2b[prod % 30];
        m[byte_off] &= ~(1u << bit);
    }
    return m;
}

// Popcount de um array de bytes
u64 popcount_array(const u8* data, u64 len) {
    u64 count = 0;
    const u64* words = (const u64*)data;
    u64 nwords = len / 8;
    for (u64 i = 0; i < nwords; i++)
        count += __builtin_popcountll(words[i]);
    for (u64 i = nwords * 8; i < len; i++)
        count += __builtin_popcount(data[i]);
    return count;
}

// Constante de Euler-Mascheroni
const double EULER_GAMMA = 0.5772156649015328606;

int main() {
    init_domain();
    printf("==========================================================\n");
    printf("  ZQ4: Identidade de Mertens via Popcount sobre Fitas\n");
    printf("==========================================================\n\n");
    printf("A 3a identidade de Mertens afirma:\n");
    printf("  prod(1-1/p) = e^(-gamma) / ln(P) * (1 + O(1/ln P))\n");
    printf("  gamma = %.16f\n\n", EULER_GAMMA);

    // Primos a incorporar: 7, 11, 13, 17, 19, 23, 29, 31
    // (2, 3, 5 já estão na roda mod 30)
    int primes[] = {7, 11, 13, 17, 19, 23, 29, 31};
    int n_primes = sizeof(primes) / sizeof(primes[0]);

    printf("%-6s %-8s %14s %14s %16s %16s %10s %10s\n",
           "Nivel", "P_k", "LCM (bytes)", "Bits 1 (phi)", 
           "phi/P# (medido)", "e^-g/ln(P) teo", "Ratio", "Erro%");
    printf("------+--------+--------------+--------------+");
    printf("----------------+----------------+----------+----------\n");

    // A fita base (mod 30, sem primos além de 2,3,5) é toda 0xFF
    // P₃ = {2,3,5}: phi(30)/30 = 8/30, fita = 1 byte = 0xFF
    // Mas na roda mod 30, 1 byte = 30 números, 8 bits = 8 candidatos
    // Fração = 8/30 = 0.2667

    // Computar o produto teórico acumulado
    // filtro_acum = prod(1-1/p) para p em {2,3,5,...,P_k}
    double filtro_acum = (1.0 - 1.0/2.0) * (1.0 - 1.0/3.0) * (1.0 - 1.0/5.0);
    // = 0.5 * 0.6667 * 0.8 = 0.2667

    // Nível base: fita de 1 byte (todos 0xFF)
    vector<u8> fita = {0xFF};
    u64 period = 1;

    // P máximo da base atual
    double P_max = 5.0;

    // Mostrar nível base
    {
        u64 bits1 = popcount_array(fita.data(), fita.size());
        u64 total_numbers = fita.size() * 30; // cada byte = 30 números
        double frac_medido = (double)bits1 / total_numbers;
        double mertens_teo = exp(-EULER_GAMMA) / log(P_max);
        double ratio = frac_medido / mertens_teo;
        double erro = fabs(ratio - 1.0) * 100.0;
        printf("P%-5d %-8d %14llu %14llu %16.12f %16.12f %10.6f %9.4f%%\n",
               3, 5, (unsigned long long)period,
               (unsigned long long)bits1,
               frac_medido, mertens_teo, ratio, erro);
    }

    // Escalar: para cada primo, clonar fita p vezes e aplicar mask
    for (int pi = 0; pi < n_primes; pi++) {
        int p = primes[pi];
        u64 new_period = period * p;

        // Verificar se cabe na memória (limite 2GB)
        if (new_period > 2ULL * 1024 * 1024 * 1024) {
            printf("P%-5d %-8d %14s %14s %16s %16s %10s %10s\n",
                   pi + 4, p, "EXCEDE 2GB", "", "", "", "", "");
            break;
        }

        auto t0 = chrono::high_resolution_clock::now();

        // Clonar fita p vezes
        vector<u8> nova(new_period);
        for (u64 c = 0; c < (u64)p; c++)
            memcpy(nova.data() + c * period, fita.data(), period);

        // Aplicar mask do primo p
        auto mask = make_mask(p);
        for (u64 i = 0; i < new_period; i++)
            nova[i] &= mask[i % p];

        auto t1 = chrono::high_resolution_clock::now();
        double build_s = chrono::duration<double>(t1 - t0).count();

        // Medir: popcount / total_numbers
        // Cada byte cobre 30 números; popcount conta os sobreviventes
        u64 bits1 = popcount_array(nova.data(), nova.size());
        u64 total_numbers = nova.size() * 30;
        double frac_medido = (double)bits1 / total_numbers;

        // Atualizar filtro teórico
        filtro_acum *= (1.0 - 1.0 / p);
        P_max = p;
        double mertens_teo = exp(-EULER_GAMMA) / log(P_max);
        double ratio = frac_medido / mertens_teo;
        double erro = fabs(ratio - 1.0) * 100.0;

        printf("P%-5d %-8d %14llu %14llu %16.12f %16.12f %10.6f %9.4f%%\n",
               pi + 4, p,
               (unsigned long long)new_period,
               (unsigned long long)bits1,
               frac_medido, mertens_teo, ratio, erro);

        // Verificação cruzada: frac_medido deve ser EXATAMENTE filtro_acum
        if (fabs(frac_medido - filtro_acum) > 1e-15) {
            printf("  >> CHECK: popcount/total = %.15f, prod(1-1/p) = %.15f",
                   frac_medido, filtro_acum);
            if (fabs(frac_medido - filtro_acum) < 1e-10)
                printf(" [OK: diff=%.2e]\n", fabs(frac_medido - filtro_acum));
            else
                printf(" [DIVERGE!]\n");
        }

        // Medir gaps entre sobreviventes
        vector<int> gaps;
        int last_1 = -1;
        u64 max_scan = min(new_period, (u64)100000); // amostra
        for (u64 b = 0; b < max_scan; b++) {
            for (int bi = 0; bi < 8; bi++) {
                if (nova[b] & (1u << bi)) {
                    int pos = b * 8 + bi;
                    if (last_1 >= 0) gaps.push_back(pos - last_1);
                    last_1 = pos;
                }
            }
        }
        if (!gaps.empty()) {
            double mean = 0, var = 0;
            for (int g : gaps) mean += g;
            mean /= gaps.size();
            for (int g : gaps) var += (g - mean) * (g - mean);
            var /= gaps.size();
            int max_gap = *max_element(gaps.begin(), gaps.end());
            int min_gap = *min_element(gaps.begin(), gaps.end());
            printf("  >> Gaps: mean=%.2f var=%.2f min=%d max=%d (amostra %zu)\n",
                   mean, var, min_gap, max_gap, gaps.size());
        }

        printf("  >> Build: %.3fs | Size: %.1f KB\n", build_s, new_period / 1024.0);

        // Promover fita
        fita = move(nova);
        period = new_period;
    }

    // Resumo final
    printf("\n==========================================================\n");
    printf("  RESUMO: Convergência para Mertens\n");
    printf("==========================================================\n\n");
    printf("A razao popcount/(e^-g/ln P) deve convergir para 1.\n");
    printf("O erro residual O(1/ln P) diminui a cada nivel.\n");
    printf("Se a convergencia for verificada, temos uma medicao FISICA\n");
    printf("da constante de Mertens usando apenas popcount.\n\n");
    printf("e^(-gamma) = %.16f\n", exp(-EULER_GAMMA));
    printf("gamma       = %.16f\n", EULER_GAMMA);

    return 0;
}
