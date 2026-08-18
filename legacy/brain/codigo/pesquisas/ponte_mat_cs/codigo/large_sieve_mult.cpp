// LARGE SIEVE MULTIPLICATIVO: Character sums corretas via CRT
//
// Hipótese: C_k (Max/Média de |S(χ)|²) cresce como O(k) para primoriais
//   e como O(φ) para primos genéricos.
// Predição: C_k / k → constante para primoriais.
// Critério de sucesso: C_k/k estável para k=2..5.
// Critério de fracasso: C_k/k diverge.
// Nível de rigor: R2
//
// Método: Para q = P_k# = Π p_i, os caracteres multiplicativos são
//   χ(n) = Π χ_i(n mod p_i) onde χ_i são caracteres mod p_i.
//   Via CRT, enumeramos todos os φ(q) = Π(p_i-1) caracteres.
//
// g++ -O3 -march=native -std=c++17 large_sieve_mult.cpp -o large_sieve_mult.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <complex>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t;
using cx = complex<double>;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  LARGE SIEVE MULTIPLICATIVO: Character sums via CRT\n");
    printf("  C_k = Max|S(χ)|² / Média|S(χ)|²\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int N = 100000; // N=10⁵

    // Primos e Λ(n)
    vector<bool> is_prime(N+1, true);
    is_prime[0] = is_prime[1] = false;
    for (int i=2; i*i<=N; i++)
        if (is_prime[i]) for (int j=i*i; j<=N; j+=i) is_prime[j]=false;

    vector<double> Lambda(N+1, 0);
    for (int p=2; p<=N; p++) {
        if (!is_prime[p]) continue;
        double lnp = log((double)p);
        int pk = p;
        while (pk <= N) { Lambda[pk] = lnp; if (pk > N/p) break; pk *= p; }
    }

    // ═══════════════════════════════════════
    // Para cada primorial: enumerar todos os
    // caracteres multiplicativos via CRT
    // ═══════════════════════════════════════

    int primorial_primes[][7] = {
        {2, 3, 0, 0, 0, 0, 0},       // P2# = 6
        {2, 3, 5, 0, 0, 0, 0},       // P3# = 30
        {2, 3, 5, 7, 0, 0, 0},       // P4# = 210
        {2, 3, 5, 7, 11, 0, 0},      // P5# = 2310
        {2, 3, 5, 7, 11, 13, 0},     // P6# = 30030
    };
    int k_vals[] = {2, 3, 4, 5, 6};
    u64 q_vals[] = {6, 30, 210, 2310, 30030};
    int phi_vals[] = {2, 8, 48, 480, 5760};
    int N_MODS = 5;

    // Pré-computar tabela de caracteres para cada primo p:
    // Para p primo, os caracteres mod p são: χ_j(n) = ω^{j·ind_g(n)}
    // onde ω = e^{2πi/(p-1)}, g é gerador, ind_g(n) é o log discreto

    // Encontrar gerador de (Z/pZ)*
    auto find_gen = [](int p) -> int {
        for (int g = 2; g < p; g++) {
            bool ok = true;
            int x = 1;
            for (int i = 1; i < p-1; i++) {
                x = (x * g) % p;
                if (x == 1) { ok = false; break; }
            }
            if (ok) return g;
        }
        return -1;
    };

    // Tabela de log discreto mod p
    auto make_dlog = [](int p, int g) -> vector<int> {
        vector<int> dlog(p, -1);
        int x = 1;
        for (int i = 0; i < p-1; i++) {
            dlog[x] = i;
            x = (x * g) % p;
        }
        return dlog;
    };

    printf("  %-8s %6s %6s %14s %14s %10s %10s\n",
           "Módulo", "k", "φ(q)", "L=Σ|S(χ)|²", "Max|S(χ)|²", "C_k", "C_k/k");

    for (int mi = 0; mi < N_MODS; mi++) {
        u64 q = q_vals[mi];
        int phi = phi_vals[mi];
        int k = k_vals[mi];

        // Configurar caracteres de cada fator primo
        struct FactorInfo {
            int p, gen;
            vector<int> dlog;
        };
        vector<FactorInfo> factors;
        for (int fi = 0; fi < 7; fi++) {
            int p = primorial_primes[mi][fi];
            if (p == 0) break;
            int g = find_gen(p);
            auto dl = make_dlog(p, g);
            factors.push_back({p, g, dl});
        }

        // Número de caracteres não-triviais = φ(q) - 1
        // Um caracter é identificado por (j₁, j₂, ..., j_k)
        // onde 0 ≤ j_i < p_i-1, e (0,0,...,0) é o trivial.
        // χ(n) = Π_i ω_i^{j_i · dlog_i(n mod p_i)}

        // Para φ ≤ 5760, enumerar todos os caracteres
        if (phi > 6000) {
            printf("  %-8llu %6d %6d  (demasiados caracteres)\n",
                   (unsigned long long)q, k, phi);
            continue;
        }

        // S(χ) = Σ_{n≤N} Λ(n) · χ(n)
        // Para cada n com gcd(n,q)=1, computar χ(n) para todos os caracteres

        // Representar caracteres como vetores de índices
        // Total: Π(p_i - 1) = φ(q)
        vector<vector<int>> char_indices; // cada elemento é {j₁, j₂, ..., j_k}

        // Gerar todas as combinações
        {
            vector<int> sizes;
            for (auto& f : factors) sizes.push_back(f.p - 1);

            int total = 1;
            for (int s : sizes) total *= s;

            char_indices.resize(total);
            for (int ci = 0; ci < total; ci++) {
                char_indices[ci].resize(factors.size());
                int val = ci;
                for (int fi = (int)factors.size()-1; fi >= 0; fi--) {
                    char_indices[ci][fi] = val % sizes[fi];
                    val /= sizes[fi];
                }
            }
        }

        // Computar S(χ) para cada caracter
        vector<cx> S(phi, cx(0, 0));

        // Pré-computar ω_i^j para cada fator
        vector<vector<cx>> omega_pow; // omega_pow[fi][j] = e^{2πi·j/(p_i-1)}
        for (auto& f : factors) {
            int m = f.p - 1;
            vector<cx> ow(m);
            for (int j = 0; j < m; j++)
                ow[j] = cx(cos(2*M_PI*j/m), sin(2*M_PI*j/m));
            omega_pow.push_back(ow);
        }

        for (int n = 1; n <= N; n++) {
            if (Lambda[n] == 0) continue;
            // Check gcd(n, q) = 1
            bool coprime = true;
            vector<int> dlogs(factors.size());
            for (int fi = 0; fi < (int)factors.size(); fi++) {
                int r = n % factors[fi].p;
                if (r == 0) { coprime = false; break; }
                dlogs[fi] = factors[fi].dlog[r];
            }
            if (!coprime) continue;

            double Ln = Lambda[n];

            // Para cada caracter, calcular χ(n) e adicionar a S(χ)
            for (int ci = 0; ci < phi; ci++) {
                cx chi(1, 0);
                for (int fi = 0; fi < (int)factors.size(); fi++) {
                    int j = char_indices[ci][fi];
                    int idx = (j * dlogs[fi]) % (factors[fi].p - 1);
                    chi *= omega_pow[fi][idx];
                }
                S[ci] += Ln * chi;
            }
        }

        // Calcular |S(χ)|² para χ ≠ χ₀
        double L = 0, max_S2 = 0;
        int n_nontriv = 0;
        for (int ci = 1; ci < phi; ci++) { // ci=0 é trivial
            double S2 = norm(S[ci]); // |S|²
            L += S2;
            if (S2 > max_S2) max_S2 = S2;
            n_nontriv++;
        }

        double avg = L / n_nontriv;
        double Ck = max_S2 / avg;

        printf("  %-8llu %6d %6d %14.0f %14.0f %10.2f %10.4f\n",
               (unsigned long long)q, k, phi, L, max_S2, Ck, Ck/k);
    }

    // ═══════════════════════════════════════
    // PRIMOS GENÉRICOS para comparação
    // ═══════════════════════════════════════
    printf("\n  Comparação com primos genéricos:\n\n");
    printf("  %-8s %6s %6s %14s %14s %10s %10s\n",
           "Módulo", "tipo", "φ(q)", "L", "Max|S|²", "C", "C/φ");

    int test_primes[] = {7, 31, 211, 2311};
    for (int p : test_primes) {
        int phi = p - 1;
        int g = find_gen(p);
        auto dlog = make_dlog(p, g);

        vector<cx> omega(phi);
        for (int j = 0; j < phi; j++)
            omega[j] = cx(cos(2*M_PI*j/phi), sin(2*M_PI*j/phi));

        vector<cx> S(phi, cx(0, 0));
        for (int n = 1; n <= N; n++) {
            if (Lambda[n] == 0) continue;
            int r = n % p;
            if (r == 0) continue;
            int dl = dlog[r];
            double Ln = Lambda[n];
            for (int ci = 1; ci < phi; ci++) {
                int idx = (ci * dl) % phi;
                S[ci] += Ln * omega[idx];
            }
        }

        double L = 0, max_S2 = 0;
        for (int ci = 1; ci < phi; ci++) {
            double S2 = norm(S[ci]);
            L += S2;
            if (S2 > max_S2) max_S2 = S2;
        }

        double avg = L / (phi - 1);
        double C = max_S2 / avg;

        printf("  %-8d %6s %6d %14.0f %14.0f %10.2f %10.4f\n",
               p, "primo", phi, L, max_S2, C, C/phi);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
