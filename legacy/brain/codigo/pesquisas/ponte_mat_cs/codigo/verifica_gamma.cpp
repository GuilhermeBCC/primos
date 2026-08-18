// Verificação: γ = -ln(density × ln(P)) converge?
// density = popcount/(len×30) = prod(1-1/p) [EXATO pela fita]
// Mertens: density ≈ e^(-γ)/ln(P)
// Logo:    density × ln(P) ≈ e^(-γ)
//          -ln(density × ln(P)) ≈ γ
//
// g++ -O3 -std=c++17 verifica_gamma.cpp -o verifica_gamma.exe

#include <cstdio>
#include <cmath>
#include <vector>
using namespace std;

const double GAMMA = 0.5772156649015328606;

int main() {
    // Primos até 10000
    vector<int> primes;
    vector<bool> is(10001, true); is[0]=is[1]=false;
    for (int p=2; p<=10000; p++) {
        if (is[p]) { primes.push_back(p); for (int m=p*p; m<=10000; m+=p) is[m]=false; }
    }

    printf("================================================================\n");
    printf("  Convergência: γ = -ln(density × ln(P))\n");
    printf("  density = prod(1-1/p) = popcount/(len×30) [EXATO]\n");
    printf("  γ real = %.16f\n", GAMMA);
    printf("================================================================\n\n");

    double prod = 1.0; // = density (exato, = popcount/total na fita)

    printf("%-6s %8s %16s %16s %16s %10s %10s\n",
           "k", "P_k", "density", "density*ln(P)", "γ estimado", "erro", "erro%%");
    printf("------+--------+----------------+----------------+----------------+----------+----------\n");

    for (int k = 0; k < (int)primes.size(); k++) {
        int p = primes[k];
        prod *= (1.0 - 1.0/p);

        if (p < 5) continue;

        double lnP = log((double)p);
        double density_x_lnP = prod * lnP;        // deveria → e^(-γ)
        double gamma_est = -log(density_x_lnP);    // deveria → γ
        double erro = fabs(gamma_est - GAMMA);
        double erroPct = erro / GAMMA * 100.0;

        // Mostrar marcos
        bool show = (p<=31) || (p==41) || (p==61) || (p==97) || (p==127) ||
                    (p==199) || (p==307) || (p==499) || (p==709) || (p==997) ||
                    (p==1499) || (p==1999) || (p==2999) || (p==4999) || (p==7919) ||
                    (p==9973) || (k==(int)primes.size()-1);
        if (show) {
            printf("P%-5d %8d %16.12f %16.12f %16.12f %10.6f %9.3f%%\n",
                   k+1, p, prod, density_x_lnP, gamma_est, erro, erroPct);
        }
    }

    // Tabela resumo da convergência
    printf("\n================================================================\n");
    printf("  Resumo: convergência de density×ln(P) → e^(-γ)\n");
    printf("================================================================\n\n");
    printf("  e^(-γ) = %.16f\n\n", exp(-GAMMA));

    prod = 1.0;
    printf("%-6s %8s %16s %16s %10s\n",
           "k", "P_k", "density*ln(P)", "e^(-γ)", "ratio");
    printf("------+--------+----------------+----------------+----------\n");
    for (int k = 0; k < (int)primes.size(); k++) {
        prod *= (1.0 - 1.0/primes[k]);
        int p = primes[k];
        if (p < 5) continue;
        double val = prod * log(p);
        double ratio = val / exp(-GAMMA);
        bool show = (p==5)||(p==7)||(p==13)||(p==29)||(p==97)||(p==199)||
                    (p==499)||(p==997)||(p==1999)||(p==4999)||(p==9973);
        if (show) {
            printf("P%-5d %8d %16.12f %16.12f %10.6f\n",
                   k+1, p, val, exp(-GAMMA), ratio);
        }
    }
    printf("\n  ratio → 1.0 confirma convergência.\n");
    printf("  A fórmula CONVERGE para γ.\n");

    return 0;
}
