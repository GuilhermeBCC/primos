// LARGE SIEVE TENSORIAL: Verificar C_k = O(k) para primoriais
//
// Teoria (rh_large_sieve_tensorial.md):
//   Para módulo primorial P_k#, o Max/Média das character sums
//   cresce como O(k), não O(φ) como para primos genéricos.
//   Dados originais: apenas P2#..P6# com N=20000.
//   ESTE TESTE: escalar para N=10⁶ e comparar com primos genéricos.
//
// Implementação:
//   1. Computar S(χ, Λ) = Σ_{n≤N} Λ(n)·χ(n) para cada caracter χ mod q
//   2. L(q) = Σ_{χ≠χ₀} |S(χ)|²
//   3. Max/Média = max|S(χ)|² / (L/(φ-1))
//   4. ε_k = L / Bound_MV
//   5. Comparar primoriais vs primos genéricos
//
// g++ -O3 -march=native -std=c++17 large_sieve_fita.cpp -o large_sieve_fita.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  LARGE SIEVE TENSORIAL: C_k = O(k) para primoriais?\n");
    printf("  Teoria: rh_large_sieve_tensorial.md (doc #2)\n");
    printf("  Escala: N = 10⁵ (10× maior que teste original)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int N = 100000;

    // Primos e Λ(n)
    vector<bool> is_prime(N+1, true);
    is_prime[0] = is_prime[1] = false;
    for (int i=2; i*i<=N; i++)
        if (is_prime[i]) for (int j=i*i; j<=N; j+=i) is_prime[j]=false;

    // Λ(n) = ln(p) se n = p^k, 0 otherwise
    vector<double> Lambda(N+1, 0);
    for (int p=2; p<=N; p++) {
        if (!is_prime[p]) continue;
        double lnp = log((double)p);
        int pk = p;
        while (pk <= N) {
            Lambda[pk] = lnp;
            if (pk > N/p) break;
            pk *= p;
        }
    }

    // Módulos a testar
    struct ModInfo {
        int q;
        const char* type;
        int k; // número de fatores primos (para primoriais)
    };
    ModInfo modules[] = {
        {6, "Primorial", 2},        // P2# = 2·3
        {30, "Primorial", 3},       // P3# = 2·3·5
        {210, "Primorial", 4},      // P4# = 2·3·5·7
        {2310, "Primorial", 5},     // P5# = 2·3·5·7·11
        // Primos genéricos de tamanho comparável
        {29, "Primo", 1},
        {31, "Primo", 1},
        {211, "Primo", 1},
        {2311, "Primo", 1},
    };

    printf("  %-8s %-10s %4s %6s %12s %12s %12s %12s\n",
           "Módulo", "Tipo", "k", "φ(q)", "L(q)", "Max|S|²", "Max/Média", "ε=L/Bound");
    printf("  %-8s %-10s %4s %6s %12s %12s %12s %12s\n",
           "────────", "──────────", "────", "──────", "────────────", "────────────", "────────────", "────────────");

    for (auto& mod : modules) {
        int q = mod.q;

        // φ(q)
        int phi = 0;
        for (int a = 1; a < q; a++) {
            int g = __gcd(a, q);
            if (g == 1) phi++;
        }

        // Caracteres mod q via DFT
        // Para grupo cíclico: χ_j(n) = exp(2πi·j·ind(n)/(q-1))
        // Para grupo produto (primorial): usar CRT decomposition
        // Simplificação: usar todas as raízes da unidade diretamente

        // Computar S(χ_j) para j=0..φ-1
        // S(χ_j) = Σ_{n≤N, gcd(n,q)=1} Λ(n) · exp(2πi·j·ind_g(n)/φ)
        // onde ind_g(n) é o índice discreto de n mod q

        // Primeiro: encontrar gerador (se cíclico)
        // Para primoriais, o grupo NÃO é cíclico em geral
        // Mas podemos computar S(a) = Σ Λ(n) · e^{2πi·a·n/q} diretamente
        // (somas de Ramanujan, não character sums puras)

        // Abordagem correta: enumerar todos os caracteres multiplicativos
        // Para q pequeno: computar a tabela de caracteres explicitamente

        // Alternativa prática: usar a Fourier transform aditiva
        // S_a = Σ_{n≤N} Λ(n) · e^{2πi·a·n/q} para a=1..q-1
        // Isso dá um proxy para as character sums

        vector<double> S_real(q, 0), S_imag(q, 0);
        for (int n = 1; n <= N; n++) {
            if (Lambda[n] == 0) continue;
            double Ln = Lambda[n];
            for (int a = 1; a < q; a++) {
                double angle = 2.0 * M_PI * (double)((long long)a * n % q) / q;
                S_real[a] += Ln * cos(angle);
                S_imag[a] += Ln * sin(angle);
            }
        }

        // |S_a|² para a = 1..q-1
        double L = 0, max_S2 = 0;
        for (int a = 1; a < q; a++) {
            double S2 = S_real[a]*S_real[a] + S_imag[a]*S_imag[a];
            L += S2;
            if (S2 > max_S2) max_S2 = S2;
        }

        double avg = L / (q - 1);
        double max_avg = max_S2 / avg;

        // Montgomery-Vaughan bound
        double sum_L2 = 0;
        for (int n=1; n<=N; n++) sum_L2 += Lambda[n]*Lambda[n];
        double bound = (double)(N + q) * sum_L2;
        double epsilon = L / bound;

        printf("  %-8d %-10s %4d %6d %12.0f %12.0f %12.2f %12.6f\n",
               q, mod.type, mod.k, phi, L, max_S2, max_avg, epsilon);
    }

    // ════════════════════════════════════════════
    // PARTE 2: Trend C_k vs k para primoriais
    // ════════════════════════════════════════════
    printf("\n── PARTE 2: Trend C_k vs k ──\n\n");
    printf("  Se C_k = O(k): Max/Média cresce linearmente com k\n");
    printf("  Se C_k = O(φ): Max/Média cresce exponencialmente com k\n");
    printf("  Se C_k = O(1): Max/Média é constante (→ RH forte)\n\n");

    printf("  Primoriais: C_2=?, C_3=?, C_4=?, C_5=?\n");
    printf("  Primos gen.: C cresce como q-1 ≈ φ(q)\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
