#include <cstdio>
#include <cmath>
#include <vector>

using namespace std;
typedef long long i64;

int main() {
    printf("=== ROSSER-SCHOENFELD: Bound Formal de Nicolas ===\n\n");
    
    // Mertens 2nd theorem (Rosser-Schoenfeld 1962, Theorem 7):
    //   prod_{p<=x} (1-1/p) lies in [e^{-gamma}/ln(x) * (1 - 1/(2*ln^2(x))),
    //                                 e^{-gamma}/ln(x) * (1 + 1/(2*ln^2(x)))]
    // for x >= 285.
    //
    // Taking reciprocals: prod p/(p-1) in
    //   [e^gamma * ln(x) / (1 + 1/(2*ln^2(x))),
    //    e^gamma * ln(x) / (1 - 1/(2*ln^2(x)))]
    //
    // Lower bound: prod p/(p-1) >= e^gamma * ln(x) * (1 - 1/(2*ln^2(x)))
    //
    // Nicolas requires: prod > e^gamma * ln(theta(x))
    //   where theta(x) = sum_{p<=x} ln(p)
    //
    // So sufficient condition: ln(x)*(1 - 1/(2*ln^2(x))) > ln(theta(x))
    //   i.e. ln(x) - ln(theta(x)) > 1/(2*ln(x))
    //
    // Now ln(x) - ln(theta(x)) = ln(x/theta(x))
    // And theta(x) = x - sqrt(x) - O(x^{1/3}) so x/theta(x) ~ 1 + 1/sqrt(x)
    // So ln(x/theta(x)) ~ 1/sqrt(x)
    //
    // Question: Is 1/sqrt(x) > 1/(2*ln(x))?
    // i.e. 2*ln(x) > sqrt(x)?
    // This FAILS for x > ~100 (2*ln(100) = 9.2, sqrt(100) = 10)
    //
    // CONCLUSION: Rosser-Schoenfeld bounds alone do NOT prove Nicolas!
    // The Mertens error term 1/ln^2(x) is LARGER than the theta deficit 1/sqrt(x).
    
    const double GAMMA = 0.57721566490153286060;
    
    printf("  Teste: 2*ln(x) vs sqrt(x) — quando o deficit theta perde para Mertens?\n\n");
    printf("       x |     2*ln(x) |     sqrt(x) | 2ln>sqrt? | Deficit theta | Mertens err\n");
    printf("  -------|-------------|-------------|-----------|---------------|------------\n");
    
    double tests[] = {10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e12, 1e18};
    for (double x : tests) {
        double two_ln = 2.0 * log(x);
        double sq = sqrt(x);
        bool ok = two_ln > sq;
        double deficit = 1.0 / sq;           // ln(x/theta(x)) ~ 1/sqrt(x)
        double mertens = 1.0 / (2 * log(x)); // Error from Mertens ~ 1/(2*ln(x))
        printf("  %7.0e | %11.4f | %11.4f | %9s | %13.2e | %11.2e\n",
               x, two_ln, sq, ok ? "SIM" : "NAO", deficit, mertens);
    }
    
    printf("\n  VEREDICTO: A partir de x ~ 100, sqrt(x) > 2*ln(x).\n");
    printf("  O deficit de theta (1/sqrt(x)) e MENOR que o erro de Mertens (1/(2*ln(x))).\n");
    printf("  Logo, Rosser-Schoenfeld sozinho NAO prova Nicolas incondicionalmente.\n\n");
    
    printf("  IMPLICACAO: Nicolas e uma equivalencia a RH (Nicolas 1983).\n");
    printf("  A protecao NAO vem do 'Escudo de Taylor' isolado, mas da cancellacao\n");
    printf("  precisa no erro de Mertens que SO ocorre quando os zeros de zeta\n");
    printf("  estao na reta Re(s) = 1/2. A RH CAUSA Nicolas, nao o contrario.\n\n");
    
    // Agora vamos medir empiricamente a decomposicao exata
    printf("=== DECOMPOSICAO EMPIRICA DO RATIO ===\n\n");
    
    const int X = 10000000;
    vector<bool> sieve(X + 1, true);
    sieve[0] = sieve[1] = false;
    for (i64 p = 2; p * p <= X; p++)
        if (sieve[p]) for (i64 j = p*p; j <= X; j += p) sieve[j] = false;
    
    double theta = 0, log_prod = 0;
    
    printf("       P |     ln(P) | ln(theta) | diff=ln(P/theta) | Mertens_err_bound | ratio_excess\n");
    printf("  -------|-----------|-----------|------------------|-------------------|-------------\n");
    
    vector<i64> cps = {1000, 10000, 100000, 1000000, 10000000};
    int ci = 0;
    
    for (i64 p = 2; p <= X; p++) {
        if (!sieve[p]) continue;
        theta += log((double)p);
        log_prod += log((double)p / (p - 1));
        
        if (ci < (int)cps.size() && p >= cps[ci]) {
            double lnP = log((double)p);
            double lnTheta = log(theta);
            double diff = lnP - lnTheta;
            double mertens_bound = 1.0 / (2.0 * lnP);
            double ratio = exp(log_prod) / (exp(GAMMA) * lnTheta);
            
            printf("  %7lld | %9.4f | %9.4f | %16.6e | %17.6e | %11.6e\n",
                   p, lnP, lnTheta, diff, mertens_bound, ratio - 1.0);
            ci++;
        }
    }
    
    printf("\n  NOTA: ratio_excess > 0 confirma Nicolas. Mas a margem e tao fina\n");
    printf("  que so a cancellacao dos zeros de zeta na reta 1/2 a garante.\n");
    
    return 0;
}
