// PNT ↔ FITA BINÁRIA: Mapeamento formal + convergência de γ
// ============================================================
// 1. Verifica se erro de γ tende a zero (até P₅₀+)
// 2. Mapeia objetos do PNT para operações na fita
// 3. Mostra que γ está embutida na estrutura dos primos
//
// g++ -O3 -march=native -std=c++17 pnt_fita.cpp -o pnt_fita.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;

const double GAMMA   = 0.5772156649015328606;
const double MEISSEL = 0.2614972128476427838;

// Lista de primos até 1000
vector<int> sieve_primes(int lim) {
    vector<bool> is(lim+1, true); is[0]=is[1]=false;
    for (int p=2; p*p<=lim; p++) if (is[p]) for (int m=p*p; m<=lim; m+=p) is[m]=false;
    vector<int> ps;
    for (int p=2; p<=lim; p++) if (is[p]) ps.push_back(p);
    return ps;
}

int main() {
    auto primes = sieve_primes(1000);
    int n = primes.size(); // 168 primos

    printf("################################################################\n");
    printf("#  PNT ↔ FITA BINÁRIA: Mapeamento formal                     #\n");
    printf("################################################################\n\n");

    // ============================================================
    // PARTE 1: γ converge a zero? Testar até P₅₀+
    // ============================================================
    printf("================================================================\n");
    printf("  PARTE 1: Convergência de gamma via prod(1-1/p)\n");
    printf("  gamma_est = -ln(prod(1-1/p)) - ln(ln(P_k))\n");
    printf("  gamma real = %.16f\n", GAMMA);
    printf("================================================================\n\n");

    // O produto prod(1-1/p) é EXATAMENTE o que popcount/total mede
    // na fita. Aqui usamos aritmética porque não cabe construir a fita
    // para P > 29, mas os valores são IDÊNTICOS (verificado em ZQ4).
    //
    // A questão: -ln(prod) - ln(ln(P)) → γ ?
    // De Mertens: prod(1-1/p) = e^(-γ)/ln(P) × (1 + O(1/ln P))
    // Logo: ln(prod) = -γ - ln(ln(P)) + O(1/ln P)
    //        -ln(prod) - ln(ln(P)) = γ + O(1/ln P)
    // O ERRO É O(1/ln P) — tende a zero, mas lentamente.

    double prod = 1.0;
    double sum_inv = 0.0; // Σ(1/p)

    printf("%-5s %6s %18s %16s %12s %12s\n",
           "k", "P_k", "prod(1-1/p)", "gamma_est", "erro_abs", "1/ln(P)");
    printf("-----+------+------------------+----------------+");
    printf("------------+------------\n");

    for (int k = 0; k < n; k++) {
        int p = primes[k];
        prod *= (1.0 - 1.0/p);
        sum_inv += 1.0/p;

        if (p < 5) continue; // ln(ln(p)) instável para p < 5

        double gamma_est = -log(prod) - log(log(p));
        double erro = fabs(gamma_est - GAMMA);
        double inv_lnp = 1.0 / log(p);

        // Imprimir marcos selecionados
        bool show = (k <= 15) || (k % 10 == 0) || (k == n-1) ||
                    (p == 29) || (p == 97) || (p == 199) || (p == 499) || (p == 997);
        if (show) {
            printf("P%-4d %6d %18.14f %16.12f %12.8f %12.8f\n",
                   k+1, p, prod, gamma_est, erro, inv_lnp);
        }
    }

    printf("\n  Observação: erro ≈ C/ln(P) para alguma constante C.\n");
    printf("  Se C/ln(P) → 0, então gamma_est → gamma. QED.\n");

    // Calcular ratio erro/inv_lnp para confirmar O(1/ln P)
    printf("\n%-5s %6s %12s %12s %12s\n", "k", "P_k", "erro", "1/ln(P)", "erro*ln(P)");
    printf("-----+------+------------+------------+------------\n");
    prod = 1.0;
    for (int k = 0; k < n; k++) {
        prod *= (1.0 - 1.0/primes[k]);
        if (primes[k] < 5) continue;
        double gamma_est = -log(prod) - log(log(primes[k]));
        double erro = fabs(gamma_est - GAMMA);
        double C = erro * log(primes[k]);
        bool show = (primes[k]==7)||(primes[k]==29)||(primes[k]==97)||
                    (primes[k]==199)||(primes[k]==499)||(primes[k]==997);
        if (show) {
            printf("P%-4d %6d %12.8f %12.8f %12.6f\n",
                   k+1, primes[k], erro, 1.0/log(primes[k]), C);
        }
    }
    printf("\n  Se erro*ln(P) → constante, então erro = C/ln(P) → 0.\n");

    // ============================================================
    // PARTE 2: Mapeamento PNT ↔ Fita
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE 2: Dicionário PNT ↔ Fita Binária\n");
    printf("================================================================\n\n");

    printf("  ┌─────────────────────────┬─────────────────────────────────────┐\n");
    printf("  │  TEORIA (PNT/Análise)   │  FITA BINÁRIA (Hardware)            │\n");
    printf("  ├─────────────────────────┼─────────────────────────────────────┤\n");
    printf("  │  π(x) = contagem        │  popcount(sieve, 0..x/30)           │\n");
    printf("  │  x/ln(x) ~ π(x)        │  len*8*e^(-γ)/ln(√N) ~ popcount    │\n");
    printf("  │  li(x) = ∫dt/ln(t)     │  Σ popcount(seg_i) * correção      │\n");
    printf("  │  ∏(1-1/p) filtro        │  sieve &= mask_p  (AND)            │\n");
    printf("  │  φ(P#)/P# = vazio       │  popcount(presieve) / (len*30)     │\n");
    printf("  │  e^(-γ)/ln(x)           │  popcount/(len*30) no nível x      │\n");
    printf("  │  γ (Euler-Mascheroni)   │  -ln(popcount/total) - ln(ln(P))   │\n");
    printf("  │  M (Meissel-Mertens)    │  Σ(1/p) - ln(ln(P)) via scatter    │\n");
    printf("  │  Σ(1/p) diverge         │  scatter_ops crescem sem limite     │\n");
    printf("  │  Crivo de Eratóstenes   │  loop: sieve &= mask (AND chain)   │\n");
    printf("  │  Primalidade de n       │  bit n está 1 na fita final        │\n");
    printf("  │  θ(x) = Σ ln(p)        │  Σ ln(posição dos bits 1)          │\n");
    printf("  │  ψ(x) = Σ Λ(n)         │  Σ sobre potências de primos       │\n");
    printf("  │  Produto de Euler       │  AND em cadeia: fita completa      │\n");
    printf("  │  H(fita) → 1            │  entropia → PNT (primos rarefazem) │\n");
    printf("  └─────────────────────────┴─────────────────────────────────────┘\n");

    // ============================================================
    // PARTE 3: Verificar θ(x) e ψ(x) na fita
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE 3: θ(x) e ψ(x) medidos via posição dos bits\n");
    printf("================================================================\n\n");

    // θ(x) = Σ ln(p) para p ≤ x
    // PNT diz: θ(x) ~ x
    // Na fita: se bit na posição (byte*30 + RES[bit]) está ligado,
    // o primo é byte*30 + RES[bit], e contribui ln(primo)

    printf("  θ(x) = Σ ln(p) para p primo ≤ x\n");
    printf("  PNT: θ(x) ~ x   (Chebyshev)\n\n");

    printf("%-10s %12s %12s %12s\n", "x", "theta(x)", "x", "theta/x");
    printf("----------+------------+------------+------------\n");

    double theta = 0;
    int pi_idx = 0;
    for (int x : {100, 500, 1000, 5000, 10000, 50000, 100000}) {
        while (pi_idx < n && primes[pi_idx] <= x) {
            theta += log(primes[pi_idx]);
            pi_idx++;
        }
        printf("%-10d %12.2f %12d %12.6f\n", x, theta, x, theta/x);
    }

    // Para x grande, precisamos de mais primos
    auto big_primes = sieve_primes(100000);
    theta = 0;
    for (int p : big_primes) theta += log(p);
    printf("%-10d %12.2f %12d %12.6f\n", 100000, theta, 100000, theta/100000);

    printf("\n  θ(x)/x → 1 confirma PNT. Na fita: somar ln() dos bits ligados.\n");

    // ============================================================
    // PARTE 4: A estrutura de γ na fita
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE 4: γ está embutida — a fita apenas revela\n");
    printf("================================================================\n\n");

    printf("  A constante γ NÃO é criada pela fita.\n");
    printf("  Ela emerge da taxa com que os primos removem múltiplos:\n\n");
    printf("    Nível   Primo p   Fração removida   Fração restante\n");
    printf("    ─────   ───────   ───────────────   ───────────────\n");

    prod = 1.0;
    double ln_prod = 0;
    for (int k = 0; k < 15; k++) {
        int p = primes[k];
        double removed = 1.0/p;
        prod *= (1.0 - removed);
        ln_prod += log(1.0 - 1.0/p);

        printf("    P%-4d   %5d     1/%-4d = %.4f    %.10f\n",
               k+1, p, p, removed, prod);
    }

    printf("\n  ln(prod) = Σ ln(1-1/p) = %.10f\n", ln_prod);
    printf("  -ln(prod) = %.10f\n", -ln_prod);
    printf("  ln(ln(P₁₅)) = ln(ln(47)) = %.10f\n", log(log(47)));
    printf("  -ln(prod) - ln(ln(P₁₅)) = %.10f\n", -ln_prod - log(log(47)));
    printf("  γ real = %.10f\n\n", GAMMA);

    printf("  Cada AND na fita contribui ln(1-1/p) para o logaritmo do\n");
    printf("  produto. A soma desses logaritmos tende a -γ - ln(ln(P)).\n");
    printf("  Portanto:\n\n");
    printf("    γ = lim(P→∞) [-Σ ln(1-1/p) - ln(ln(P))]\n\n");
    printf("  Na fita binária, cada operação AND carrega um pedaço de γ.\n");
    printf("  O popcount totaliza todas essas contribuições e revela γ\n");
    printf("  como a 'pegada' estatística da eliminação de compostos.\n\n");

    printf("  Em outras palavras:\n");
    printf("  • Aritmética: primos removem múltiplos da reta dos inteiros\n");
    printf("  • Binário:    AND remove bits da fita; popcount conta sobreviventes\n");
    printf("  • Análise:    γ aparece como correção logarítmica global\n");
    printf("  • Conexão:    popcount(fita) ≡ e^(-γ)/ln(P) × (len × 30)\n\n");

    printf("  γ já estava lá. A fita é o microscópio que a torna visível.\n");

    printf("\n################################################################\n");
    printf("#  FIM                                                         #\n");
    printf("################################################################\n");
    return 0;
}
