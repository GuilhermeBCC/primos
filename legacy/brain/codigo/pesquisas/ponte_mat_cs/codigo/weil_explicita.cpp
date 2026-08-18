// FÓRMULA EXPLÍCITA DE WEIL: Verificar Σh(γ) = W₀ - Σ_primos g(k·ln p)
//
// Teoria (rh_trace_selberg_operador.md):
//   Σ_ρ h(γ) = W₀(h) - Σ_{p,k} (ln p / p^{k/2}) [g(k·ln p) + g(-k·ln p)]
//
// Funções de teste h(r):
//   1. Gaussiana: h(r) = exp(-α·r²), g(u) = √(π/α) · exp(-u²/(4α))
//   2. Lorentziana: h(r) = 1/(r²+β²), g(u) = (π/β)·exp(-β|u|)
//
// Verifica: lado espectral (zeros Odlyzko) ≈ lado geométrico (primos)
//
// g++ -O3 -march=native -std=c++17 weil_explicita.cpp -o weil_explicita.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <sstream>
#include <string>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  FÓRMULA EXPLÍCITA DE WEIL: Espectro vs Geometria\n");
    printf("  Σh(γ) = W₀ - Σ_{primos} (ln p / √p) · g(ln p)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // ═══════════════════════════════════════════
    // Carregar zeros de Odlyzko
    // ═══════════════════════════════════════════
    vector<double> gammas;
    {
        ifstream f("zeros_odlyzko.txt");
        if (!f) { printf("ERRO: zeros_odlyzko.txt não encontrado\n"); return 1; }
        string line;
        while (getline(f, line)) {
            if (line.empty() || line[0]=='#') continue;
            double g;
            if (sscanf(line.c_str(), "%lf", &g) == 1)
                gammas.push_back(g);
        }
    }
    printf("  Zeros carregados: %d\n", (int)gammas.size());

    // Primos até 10⁷
    const int PLIM = 10000000;
    vector<bool> is_p(PLIM+1, true); is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++) if(is_p[p]) for(int m=p*p;m<=PLIM;m+=p) is_p[m]=false;
    vector<int> primes;
    for(int p=2;p<=PLIM;p++) if(is_p[p]) primes.push_back(p);
    printf("  Primos carregados: %d (até %d)\n\n", (int)primes.size(), PLIM);

    // ═══════════════════════════════════════════
    // Funções de teste
    // ═══════════════════════════════════════════
    struct TestFunc {
        const char* name;
        double param;
        // h(r) - spectral side
        double (*h)(double r, double param);
        // g(u) - geometric side (Fourier transform of h)
        double (*g)(double u, double param);
    };

    auto gauss_h = [](double r, double a) -> double { return exp(-a*r*r); };
    auto gauss_g = [](double u, double a) -> double { return sqrt(M_PI/a)*exp(-u*u/(4*a)); };

    auto lorentz_h = [](double r, double b) -> double { return 1.0/(r*r+b*b); };
    auto lorentz_g = [](double u, double b) -> double { return (M_PI/b)*exp(-b*fabs(u)); };

    struct TF {
        const char* name;
        double param;
        double (*hf)(double, double);
        double (*gf)(double, double);
    };

    TF tests[] = {
        {"Gauss α=0.01", 0.01, gauss_h, gauss_g},
        {"Gauss α=0.001", 0.001, gauss_h, gauss_g},
        {"Gauss α=0.0001", 0.0001, gauss_h, gauss_g},
        {"Lorentz β=1", 1.0, lorentz_h, lorentz_g},
        {"Lorentz β=2", 2.0, lorentz_h, lorentz_g},
        {"Lorentz β=5", 5.0, lorentz_h, lorentz_g},
    };
    int N_TESTS = 6;

    // ═══════════════════════════════════════════
    // W₀(h) - termos de background
    // W₀ = h(i/2) · ... (contribuição do polo em s=1)
    // Simplificação: W₀ ≈ -h(i/2)/2 + (1/2π) ∫ h(r) [Γ'/Γ terms] dr
    // Para Gaussiana e Lorentziana, o termo dominante é:
    // W₀ ≈ h(0) · [ln(π)/2 - γ/2] + ... (background logarítmico)
    // Vamos medir o resíduo diretamente
    // ═══════════════════════════════════════════

    printf("══ TESTE: Σh(γ_n) [espectral] vs -Σ (ln p/√p)·g(ln p) [geométrico] ══\n\n");
    printf("  %-18s %14s %14s %14s %14s\n",
           "Função", "Espectral", "Geométrico", "W₀ (resíduo)", "Ratio E/G");
    printf("  %-18s %14s %14s %14s %14s\n",
           "──────────────────", "──────────────", "──────────────", "──────────────", "──────────────");

    for (int ti = 0; ti < N_TESTS; ti++) {
        auto& t = tests[ti];

        // Lado ESPECTRAL: Σ h(γ_n)  (soma sobre zeros, ambos ±γ)
        double spectral = 0;
        for (double gam : gammas) {
            spectral += t.hf(gam, t.param); // h(γ)
            spectral += t.hf(-gam, t.param); // h(-γ) = h(γ) para funções pares
        }

        // Lado GEOMÉTRICO: -Σ_{p,k} (ln p / p^{k/2}) · [g(k·ln p) + g(-k·ln p)]
        double geometric = 0;
        for (int p : primes) {
            double lnp = log((double)p);
            // k=1 (dominante)
            double coeff = lnp / sqrt((double)p);
            double g_val = t.gf(lnp, t.param) + t.gf(-lnp, t.param);
            geometric -= coeff * g_val;
            // k=2
            if ((long long)p*p <= PLIM) {
                coeff = lnp / (double)p;
                g_val = t.gf(2*lnp, t.param) + t.gf(-2*lnp, t.param);
                geometric -= coeff * g_val;
            }
            // k=3 (small primes only)
            if ((long long)p*p*p <= PLIM) {
                coeff = lnp / pow((double)p, 1.5);
                g_val = t.gf(3*lnp, t.param) + t.gf(-3*lnp, t.param);
                geometric -= coeff * g_val;
            }
        }

        double residual = spectral - geometric;
        double ratio = (fabs(geometric) > 1e-10) ? spectral / geometric : 0;

        printf("  %-18s %14.4f %14.4f %14.4f %14.4f\n",
               t.name, spectral, geometric, residual, ratio);
    }

    // ═══════════════════════════════════════════
    // PARTE 2: Convergência com nº de zeros
    // ═══════════════════════════════════════════
    printf("\n── PARTE 2: Convergência do lado espectral com N_zeros ──\n\n");
    printf("  Usando Gauss α=0.001\n\n");

    int n_zeros_check[] = {10, 50, 100, 500, 1000, 5000, 10000, 50000, (int)gammas.size()};
    int n_checks = 9;

    // Geométrico fixo
    double geo_fixed = 0;
    for (int p : primes) {
        double lnp = log((double)p);
        double coeff = lnp / sqrt((double)p);
        double g_val = gauss_g(lnp, 0.001) + gauss_g(-lnp, 0.001);
        geo_fixed -= coeff * g_val;
        if ((long long)p*p <= PLIM) {
            coeff = lnp / (double)p;
            g_val = gauss_g(2*lnp, 0.001) + gauss_g(-2*lnp, 0.001);
            geo_fixed -= coeff * g_val;
        }
    }

    printf("  Geométrico fixo = %.4f\n\n", geo_fixed);
    printf("  %-12s %14s %14s %14s\n", "N_zeros", "Espectral", "Resíduo", "W₀ estimado");

    for (int ci = 0; ci < n_checks; ci++) {
        int nz = n_zeros_check[ci];
        if (nz > (int)gammas.size()) nz = (int)gammas.size();

        double spec = 0;
        for (int i = 0; i < nz; i++) {
            spec += gauss_h(gammas[i], 0.001);
            spec += gauss_h(-gammas[i], 0.001); // h(-γ) = h(γ) for even h
        }

        printf("  %-12d %14.4f %14.4f %14.4f\n",
               nz, spec, spec - geo_fixed, spec - geo_fixed);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
