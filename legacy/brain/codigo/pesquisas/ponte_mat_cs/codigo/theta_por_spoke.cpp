// THETA POR SPOKE: Medir θ_eff por classe de resíduo mod 30
//
// Hipótese: Se θ=0.5 é uniforme em TODOS os spokes, a equidistribuição
//   é robusta. Se θ varia por spoke, existe estrutura não detectada.
// Predição: θ_eff ≈ 0.5 para todos os 8 spokes de mod 30.
// Critério de sucesso: θ_eff ∈ [0.45, 0.55] para todos os spokes.
// Critério de fracasso: algum spoke com θ_eff significativamente ≠ 0.5.
// Nível de rigor: R2
//
// Método: Para cada spoke a ∈ {1,7,11,13,17,19,23,29} mod 30,
//   computar ψ_a(X) = Σ_{p≤X, p≡a(30)} ln(p)
//   e medir M₂(θ, spoke a) = (1/N) Σ |ψ_a(X_k) - X_k/φ(30)|² / (X_k/φ(30))^{2θ}
//
// g++ -O3 -march=native -std=c++17 theta_por_spoke.cpp -o theta_por_spoke.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  THETA POR SPOKE: M₂(θ) por classe de resíduo mod 30\n");
    printf("  Integra: Termômetro Espectral × Elliott-Halberstam\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const u64 X_MAX = 1000000000ULL; // 10⁹
    u64 sq = (u64)sqrt((double)X_MAX) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    const int SPOKES[] = {1, 7, 11, 13, 17, 19, 23, 29};
    const int N_SPOKES = 8;
    const int Q = 30;

    // Amostrar ψ_a(X) para cada spoke em 300 pontos log-espaçados
    int N_POINTS = 300;
    double min_exp = 6.0, max_exp = 9.0;

    struct Sample { double X; double psi_spoke[8]; double psi_total; };
    vector<Sample> samples;

    printf("── Fase 1: Amostragem de ψ_a(X) por spoke ──\n\n");

    for (int si = 0; si < N_POINTS; si++) {
        double exponent = min_exp + (max_exp - min_exp) * si / (N_POINTS - 1);
        u64 X = (u64)pow(10.0, exponent);
        if (X < 1000) X = 1000;
        if (X > X_MAX) X = X_MAX;

        Sample s;
        s.X = (double)X;
        s.psi_total = 0;
        for (int a = 0; a < N_SPOKES; a++) s.psi_spoke[a] = 0;

        // Primos de crivo (com prime powers)
        for (u32 p : sp) {
            if ((u64)p > X) break;
            double lnp = log((double)p);
            int r = p % Q;
            for (int a = 0; a < N_SPOKES; a++)
                if (r == SPOKES[a]) { s.psi_spoke[a] += lnp; break; }
            s.psi_total += lnp;

            u64 pk = (u64)p * p;
            while (pk <= X) {
                lnp = log((double)p);
                r = pk % Q;
                for (int a = 0; a < N_SPOKES; a++)
                    if (r == SPOKES[a]) { s.psi_spoke[a] += lnp; break; }
                s.psi_total += lnp;
                if (pk > X / p) break;
                pk *= p;
            }
        }

        // Primos > √X via crivo
        u64 sieve_from = (u64)sp.back() + 1;
        if (sieve_from <= X) {
            const u64 SEG = 1048576;
            for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                u64 hi = min(lo + SEG - 1, X);
                u64 seg_len = hi - lo + 1;
                vector<bool> sieve(seg_len, true);
                for (u32 p : sp) {
                    if ((u64)p * p > hi) break;
                    u64 start = ((lo + p - 1) / p) * p;
                    if (start == (u64)p) start += p;
                    for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
                }
                for (u64 i = 0; i < seg_len; i++) {
                    if (sieve[i]) {
                        u64 n = lo + i;
                        double lnp = log((double)n);
                        int r = n % Q;
                        for (int a = 0; a < N_SPOKES; a++)
                            if (r == SPOKES[a]) { s.psi_spoke[a] += lnp; break; }
                        s.psi_total += lnp;
                    }
                }
            }
        }

        samples.push_back(s);

        if (si % 60 == 0)
            printf("  [%d/%d] X=%.2e total=%.0f spoke[1]=%.0f spoke[7]=%.0f\n",
                   si, N_POINTS, (double)X, s.psi_total, s.psi_spoke[0], s.psi_spoke[1]);
    }
    printf("  Amostras: %d\n\n", (int)samples.size());

    // ═══════════════════════════════════════
    // PARTE 2: M₂(θ) por spoke — janelado
    // ═══════════════════════════════════════
    printf("── Fase 2: M₂(θ) por spoke ──\n\n");

    double thetas[] = {0.40, 0.45, 0.50, 0.55, 0.60};
    int N_THETA = 5;

    // Para cada spoke: noise_a(X) = ψ_a(X) - X/φ(30)
    // M₂_a(θ) = (1/N) Σ |noise_a|² / (X/φ)^{2θ}
    // Normalizar: esperado = X/8 (φ(30) = 8)

    printf("  %-10s", "Spoke\\θ");
    for (int ti = 0; ti < N_THETA; ti++) printf("   θ=%.2f  ", thetas[ti]);
    printf("\n");

    double theta_eff[N_SPOKES];
    for (int a = 0; a < N_SPOKES; a++) {
        printf("  a=%-8d", SPOKES[a]);

        // Janela [10⁷, 10⁸] e [10⁸, 10⁹]
        double m2_win1[5] = {}, m2_win2[5] = {};
        int c1 = 0, c2 = 0;

        for (auto& s : samples) {
            double expected = s.X / 8.0;
            double noise = s.psi_spoke[a] - expected;
            double N2 = noise * noise;

            for (int ti = 0; ti < N_THETA; ti++) {
                double denom = pow(expected, 2.0 * thetas[ti]);
                if (s.X >= 1e7 && s.X <= 1e8) { m2_win1[ti] += N2 / denom; }
                if (s.X >= 1e8 && s.X <= 1e9) { m2_win2[ti] += N2 / denom; }
            }
            if (s.X >= 1e7 && s.X <= 1e8) c1++;
            if (s.X >= 1e8 && s.X <= 1e9) c2++;
        }

        for (int ti = 0; ti < N_THETA; ti++) {
            if (c1 > 0) m2_win1[ti] /= c1;
            if (c2 > 0) m2_win2[ti] /= c2;
        }

        // Imprimir M₂ janela [10⁸, 10⁹]
        for (int ti = 0; ti < N_THETA; ti++)
            printf(" %9.4f", m2_win2[ti]);

        // Encontrar θ_eff: ratio M₂_win2/M₂_win1 ≈ 1
        double best_theta = 0, best_ratio = 1e30;
        for (int ti = 0; ti < 200; ti++) {
            double theta = 0.3 + 0.4 * ti / 199.0;
            double m1 = 0, m2 = 0;
            for (auto& s : samples) {
                double expected = s.X / 8.0;
                double noise = s.psi_spoke[a] - expected;
                double N2 = noise * noise;
                double denom = pow(expected, 2.0 * theta);
                if (s.X >= 1e7 && s.X <= 1e8) m1 += N2 / denom;
                if (s.X >= 1e8 && s.X <= 1e9) m2 += N2 / denom;
            }
            if (c1 > 0) m1 /= c1;
            if (c2 > 0) m2 /= c2;
            double r = fabs(m2 / m1 - 1.0);
            if (r < best_ratio) { best_ratio = r; best_theta = theta; }
        }

        theta_eff[a] = best_theta;
        printf("  → θ_eff=%.3f\n", best_theta);
    }

    // ═══════════════════════════════════════
    // PARTE 3: Resumo e comparação
    // ═══════════════════════════════════════
    printf("\n── Fase 3: θ_eff por spoke — Resumo ──\n\n");
    printf("  %-10s %10s %10s\n", "Spoke", "θ_eff", "Δ(RH)");

    double sum_theta = 0, sum_theta2 = 0;
    for (int a = 0; a < N_SPOKES; a++) {
        double delta = theta_eff[a] - 0.5;
        printf("  a=%-8d %10.3f %+10.3f %s\n",
               SPOKES[a], theta_eff[a], delta,
               fabs(delta) < 0.02 ? "✅" : fabs(delta) < 0.05 ? "⚠️" : "❌");
        sum_theta += theta_eff[a];
        sum_theta2 += theta_eff[a] * theta_eff[a];
    }

    double mean_theta = sum_theta / N_SPOKES;
    double std_theta = sqrt(sum_theta2 / N_SPOKES - mean_theta * mean_theta);

    printf("\n  Média: θ̄ = %.4f ± %.4f\n", mean_theta, std_theta);
    printf("  RH global: θ = 0.493 ± 0.012 (termômetro M₂ geral)\n");
    printf("  Uniformidade: %s\n",
           std_theta < 0.02 ? "✅ θ uniforme por spoke" :
           std_theta < 0.05 ? "⚠️ Variação marginal" : "❌ θ NÃO uniforme");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
