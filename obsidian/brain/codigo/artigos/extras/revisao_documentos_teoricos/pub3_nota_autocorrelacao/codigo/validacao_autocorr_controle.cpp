#include <iostream>
#include <vector>
#include <cmath>

using namespace std;
typedef unsigned long long u64;

int main() {
    printf("=== VALIDAÇÃO: Autocorrelação — Controle vs Primoriais ===\n\n");

    const u64 X_MAX = 50000000;
    printf("[1] Criando crivo ate %llu...\n", X_MAX);
    
    vector<bool> is_prime(X_MAX + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (u64 p = 2; p * p <= X_MAX; p++) {
        if (is_prime[p]) {
            for (u64 i = p * p; i <= X_MAX; i += p)
                is_prime[i] = false;
        }
    }

    vector<int> gaps;
    u64 last = 2;
    for (u64 p = 3; p <= X_MAX; p++) {
        if (is_prime[p]) {
            gaps.push_back(p - last);
            last = p;
        }
    }
    int N = gaps.size();
    printf("[2] %d gaps extraidos. Calculando media e variancia...\n", N);

    double mean = 0;
    for (int g : gaps) mean += g;
    mean /= N;

    double var = 0;
    for (int g : gaps) var += (g - mean) * (g - mean);
    var /= N;
    printf("    mean=%.4f var=%.4f ratio=%.6f\n\n", mean, var, var/(mean*mean));

    // Lags primoriais: phi(30)=8, phi(210)=48, phi(2310)=480, phi(30030)=5760
    // Lags de CONTROLE (arbitrários, não-primoriais): 7, 50, 500, 6000, 90000
    vector<int> lags =       {1, 2, 7,  8,   48,  50, 480,  500, 5760, 6000, 92160, 90000};
    vector<const char*> lab = {
        "lag-1 (local)",
        "lag-2 (local)",  
        "lag-7 (CONTROLE)",
        "lag-8 (phi P3#)",
        "lag-48 (phi P4#)",
        "lag-50 (CONTROLE)",
        "lag-480 (phi P5#)",
        "lag-500 (CONTROLE)",
        "lag-5760 (phi P6#)",
        "lag-6000 (CONTROLE)",
        "lag-92160 (phi P7#)",
        "lag-90000 (CONTROLE)"
    };

    printf("  %25s | Pearson (%%)\n", "Lag");
    printf("  -------------------------|-----------\n");

    for (size_t i = 0; i < lags.size(); i++) {
        int lag = lags[i];
        if (lag >= N) break;
        double cov = 0;
        int count = N - lag;
        for (int j = 0; j < count; j++)
            cov += (gaps[j] - mean) * (gaps[j + lag] - mean);
        cov /= count;
        double r = cov / var;
        printf("  %25s | %+.4f %%\n", lab[i], r * 100.0);
    }

    printf("\n[3] Se os CONTROLES mostram valores similares aos phi(P#), o efeito\n");
    printf("    NAO e especifico da roda e pode ser correlacao residual generica.\n");
    printf("    Se os phi(P#) sao sistematicamente mais altos, o eco primorial e real.\n");

    return 0;
}
