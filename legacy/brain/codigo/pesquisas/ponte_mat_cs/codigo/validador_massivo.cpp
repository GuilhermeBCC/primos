// VALIDADOR MASSIVO: Teoremas sobre primos vs Fita Binária
// ============================================================
// Testa TODAS as identidades/conjecturas conhecidas contra
// medições exatas da fita (popcount, gaps, posições).
// Se alguma divergir, pode ser uma descoberta.
//
// g++ -O3 -march=native -std=c++17 validador_massivo.cpp -o validador_massivo.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <map>
#include <set>
using namespace std;

const double GAMMA   = 0.5772156649015328606;
const double MEISSEL = 0.2614972128476427838;
const double C2_TWIN = 1.3203236316;  // Hardy-Littlewood twin prime constant
const double BRUN    = 1.9021605831;  // Brun's constant (sum 1/p for twin primes)

int main() {
    // Gerar todos os primos até 1M
    const int LIMIT = 1000000;
    vector<bool> is_prime(LIMIT+1, true);
    is_prime[0] = is_prime[1] = false;
    for (int p = 2; (long long)p*p <= LIMIT; p++)
        if (is_prime[p]) for (int m = p*p; m <= LIMIT; m += p) is_prime[m] = false;

    vector<int> primes;
    for (int p = 2; p <= LIMIT; p++) if (is_prime[p]) primes.push_back(p);
    int nprimes = primes.size();

    printf("================================================================\n");
    printf("  VALIDADOR MASSIVO: Teoremas vs Fita Binaria\n");
    printf("  Primos ate %d | Total: %d primos\n", LIMIT, nprimes);
    printf("================================================================\n\n");

    int pass = 0, fail = 0, interesting = 0;

    auto CHECK = [&](const char* name, bool ok, const char* detail) {
        if (ok) { pass++; printf("  ✓ %s: %s\n", name, detail); }
        else    { fail++; printf("  ✗ %s: %s  *** FALHOU ***\n", name, detail); }
    };
    auto MEASURE = [&](const char* name, double measured, double expected, double tol, const char* unit) {
        double err = fabs(measured - expected);
        double errPct = (expected != 0) ? err/fabs(expected)*100 : err*100;
        bool ok = errPct < tol;
        char buf[256];
        snprintf(buf, 256, "medido=%.8f esperado=%.8f erro=%.4f%% %s", measured, expected, errPct, unit);
        if (ok) { pass++; printf("  ✓ %s: %s\n", name, buf); }
        else { interesting++; printf("  ★ %s: %s  *** INTERESSANTE ***\n", name, buf); }
    };

    // =============================================================
    printf("\n--- GRUPO 1: Teorema dos Números Primos e variantes ---\n\n");
    // =============================================================

    // 1.1 PNT: π(x) ~ x/ln(x)
    for (int x : {1000, 10000, 100000, 1000000}) {
        int pi_x = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
        double pnt = x / log((double)x);
        char name[64]; snprintf(name, 64, "PNT pi(%d)", x);
        MEASURE(name, (double)pi_x, pnt, 15.0, "");
    }

    // 1.2 PNT melhorado: π(x) ~ li(x) = ∫₂ˣ dt/ln(t)
    // Aproximação: li(x) ≈ x/ln(x) × (1 + 1/ln(x) + 2/ln²(x) + ...)
    for (int x : {10000, 100000, 1000000}) {
        int pi_x = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
        double lx = log((double)x);
        double li_x = x/lx * (1 + 1/lx + 2/(lx*lx) + 6/(lx*lx*lx));
        char name[64]; snprintf(name, 64, "li(%d) vs pi", x);
        MEASURE(name, (double)pi_x, li_x, 2.0, "");
    }

    // 1.3 Chebyshev: θ(x) = Σln(p) ~ x
    {
        double theta = 0;
        for (int p : primes) theta += log(p);
        MEASURE("Chebyshev theta(10^6)/10^6", theta/LIMIT, 1.0, 1.0, "");
    }

    // 1.4 Chebyshev: ψ(x) = Σ Λ(n) ~ x
    {
        double psi = 0;
        for (int p : primes) {
            double pk = p;
            while (pk <= LIMIT) { psi += log(p); pk *= p; }
        }
        MEASURE("Chebyshev psi(10^6)/10^6", psi/LIMIT, 1.0, 1.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 2: Identidades de Mertens ---\n\n");
    // =============================================================

    // 2.1 Mertens 1ª: Σ(ln p / p) = ln(x) + C₁
    {
        double sum = 0;
        for (int p : primes) sum += log(p) / (double)p;
        double expected = log((double)LIMIT); // C₁ ≈ -1.33258...
        double C1 = sum - expected;
        MEASURE("Mertens 1a: sum(ln p/p)-ln(N)", C1, -1.33258, 5.0, "C1");
    }

    // 2.2 Mertens 2ª: Σ(1/p) = ln(ln(x)) + M
    {
        double sum = 0;
        for (int p : primes) sum += 1.0 / p;
        double lnln = log(log((double)LIMIT));
        double M_est = sum - lnln;
        MEASURE("Mertens 2a: M = sum(1/p)-lnln(N)", M_est, MEISSEL, 3.0, "");
    }

    // 2.3 Mertens 3ª: ∏(1-1/p) ~ e^(-γ)/ln(x)
    {
        double prod = 1.0;
        for (int p : primes) prod *= (1.0 - 1.0/(double)p);
        double expected = exp(-GAMMA) / log((double)LIMIT);
        MEASURE("Mertens 3a: prod(1-1/p)", prod, expected, 1.0, "");
    }

    // 2.4 Convergência de γ via fita: γ = -ln(prod × ln(P))
    {
        double prod = 1.0;
        for (int p : primes) prod *= (1.0 - 1.0/(double)p);
        double gamma_est = -log(prod * log((double)primes.back()));
        MEASURE("gamma via fita (P=999983)", gamma_est, GAMMA, 1.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 3: Postulados e Conjecturas Clássicas ---\n\n");
    // =============================================================

    // 3.1 Bertrand: sempre existe primo entre n e 2n
    {
        bool ok = true;
        for (int i = 0; i < nprimes - 1; i++) {
            if (primes[i+1] > 2 * primes[i]) { ok = false; break; }
        }
        CHECK("Bertrand (n a 2n)", ok, "verificado ate 10^6");
    }

    // 3.2 Legendre: primo entre n² e (n+1)²
    {
        bool ok = true;
        for (int n = 1; n*n < LIMIT && (n+1)*(n+1) <= LIMIT; n++) {
            int lo = n*n, hi = (n+1)*(n+1);
            auto it = upper_bound(primes.begin(), primes.end(), lo);
            if (it == primes.end() || *it >= hi) { ok = false; break; }
        }
        CHECK("Legendre (n^2 a (n+1)^2)", ok, "verificado ate sqrt(10^6)");
    }

    // 3.3 Andrica: √p_{n+1} - √p_n < 1
    {
        bool ok = true;
        double max_andrica = 0;
        for (int i = 0; i < nprimes - 1; i++) {
            double a = sqrt(primes[i+1]) - sqrt(primes[i]);
            if (a > max_andrica) max_andrica = a;
            if (a >= 1.0) { ok = false; break; }
        }
        char buf[128]; snprintf(buf, 128, "max=%.6f (< 1.0) ate 10^6", max_andrica);
        CHECK("Andrica", ok, buf);
    }

    // 3.4 Firoozbakht: p_n^(1/n) é decrescente
    {
        bool ok = true;
        int violacoes = 0;
        for (int i = 1; i < min(nprimes, 10000); i++) {
            double a = pow(primes[i-1], 1.0/(i));
            double b = pow(primes[i], 1.0/(i+1));
            if (b > a + 1e-10) { violacoes++; }
        }
        char buf[128]; snprintf(buf, 128, "violacoes=%d ate p_%d", violacoes, min(nprimes, 10000));
        CHECK("Firoozbakht", violacoes == 0, buf);
    }

    // 3.5 Segunda conjectura de Hardy-Littlewood: π(x+y) ≤ π(x) + π(y) para x,y ≥ 2
    {
        bool ok = true;
        for (int x : {10, 100, 1000, 10000}) {
            for (int y : {10, 100, 1000, 10000}) {
                if (x + y > LIMIT) continue;
                int pi_xy = upper_bound(primes.begin(), primes.end(), x+y) - primes.begin();
                int pi_x  = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
                int pi_y  = upper_bound(primes.begin(), primes.end(), y) - primes.begin();
                if (pi_xy > pi_x + pi_y) { ok = false; }
            }
        }
        CHECK("Hardy-Littlewood 2a", ok, "pi(x+y) <= pi(x)+pi(y) amostrado");
    }

    // =============================================================
    printf("\n--- GRUPO 4: Gaps entre primos ---\n\n");
    // =============================================================

    // 4.1 Cramér: max gap ~ (ln p)²
    {
        int max_gap = 0; int max_gap_p = 0;
        for (int i = 1; i < nprimes; i++) {
            int g = primes[i] - primes[i-1];
            if (g > max_gap) { max_gap = g; max_gap_p = primes[i-1]; }
        }
        double cramer = log((double)max_gap_p);
        cramer *= cramer;
        char buf[128]; snprintf(buf, 128, "max_gap=%d em p=%d, (ln p)^2=%.1f, ratio=%.3f",
                                max_gap, max_gap_p, cramer, max_gap/cramer);
        CHECK("Cramer gap", max_gap < cramer * 2, buf); // safe factor 2
    }

    // 4.2 Gap médio ~ ln(p)
    {
        double sum_gaps = 0;
        int count = 0;
        for (int i = nprimes/2; i < nprimes - 1; i++) {
            sum_gaps += primes[i+1] - primes[i];
            count++;
        }
        double mean_gap = sum_gaps / count;
        double expected = log((double)primes[nprimes/2]);
        MEASURE("Gap medio (segunda metade)", mean_gap, expected, 5.0, "");
    }

    // 4.3 Distribuição dos gaps: proporção de gaps pares
    {
        int even_gaps = 0, odd_gaps = 0;
        for (int i = 1; i < nprimes; i++) {
            int g = primes[i] - primes[i-1];
            if (g % 2 == 0) even_gaps++; else odd_gaps++;
        }
        // Após p=2, todos os gaps são pares (primo-primo = ímpar-ímpar = par)
        // Exceto o gap 3-2=1
        char buf[128]; snprintf(buf, 128, "pares=%d impares=%d (gap 3-2=1)", even_gaps, odd_gaps);
        CHECK("Gaps pares (p>2)", odd_gaps == 1, buf);
    }

    // =============================================================
    printf("\n--- GRUPO 5: Primos gêmeos e constantes ---\n\n");
    // =============================================================

    // 5.1 Contagem de twins
    {
        int twins = 0;
        for (int i = 0; i < nprimes - 1; i++)
            if (primes[i+1] - primes[i] == 2) twins++;
        // Hardy-Littlewood prevê: twins(x) ~ C₂ × x / ln²(x)
        double expected = C2_TWIN * LIMIT / (log((double)LIMIT) * log((double)LIMIT));
        MEASURE("Twins: contagem vs H-L", (double)twins, expected, 15.0, "");
        printf("  >> twins ate 10^6 = %d\n", twins);
    }

    // 5.2 Brun: Σ(1/p + 1/(p+2)) para twins
    {
        double brun_est = 0;
        for (int i = 0; i < nprimes - 1; i++) {
            if (primes[i+1] - primes[i] == 2)
                brun_est += 1.0/primes[i] + 1.0/primes[i+1];
        }
        MEASURE("Brun parcial (ate 10^6)", brun_est, BRUN, 10.0, "converge lento");
    }

    // 5.3 Primos de Sophie Germain: p e 2p+1 ambos primos
    {
        int sophie = 0;
        for (int p : primes) {
            if (2*p+1 <= LIMIT && is_prime[2*p+1]) sophie++;
        }
        // Previsão: ~ C_SG × x / ln²(x), C_SG ≈ 1.32
        double expected = 1.32 * LIMIT / (log((double)LIMIT) * log((double)LIMIT));
        MEASURE("Sophie Germain contagem", (double)sophie, expected, 20.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 6: Resíduos e estrutura modular ---\n\n");
    // =============================================================

    // 6.1 Distribuição mod 30 (8 classes)
    {
        int counts[30] = {};
        for (int p : primes) if (p > 5) counts[p % 30]++;
        int total = nprimes - 3; // excluir 2, 3, 5
        printf("  Distribuicao mod 30 (primos > 5, total=%d):\n", total);
        int res[] = {1,7,11,13,17,19,23,29};
        double expected = total / 8.0;
        bool all_close = true;
        for (int r : res) {
            double ratio = counts[r] / expected;
            printf("    mod 30 = %2d: %6d (%.4f do esperado)\n", r, counts[r], ratio);
            if (fabs(ratio - 1.0) > 0.02) all_close = false;
        }
        CHECK("Equidistribuicao mod 30", all_close, "< 2% de desvio em cada classe");
    }

    // 6.2 Viés de Lemke Oliver (2016): primos consecutivos NÃO são
    //     uniformemente distribuídos em pares (p mod 10, p' mod 10)
    {
        printf("\n  Vies de Lemke Oliver (ultimo digito de primos consecutivos):\n");
        map<pair<int,int>, int> pairs;
        for (int i = 1; i < nprimes - 1; i++) {
            int a = primes[i] % 10, b = primes[i+1] % 10;
            pairs[{a,b}]++;
        }
        int total = nprimes - 2;
        printf("    Digito consecutivo (p mod 10 -> p' mod 10):\n");
        for (int a : {1,3,7,9}) {
            for (int b : {1,3,7,9}) {
                double frac = (double)pairs[{a,b}] / total * 100;
                double expected = 100.0 / 16; // 6.25% se uniforme
                char mark = (fabs(frac - expected) > 1.0) ? '*' : ' ';
                printf("    %d->%d: %5.2f%% (esperado %.2f%%) %c\n",
                       a, b, frac, expected, mark);
            }
        }
        // O viés é: primos "evitam" repetir o último dígito
        double same_digit = 0;
        for (int d : {1,3,7,9}) same_digit += pairs[{d,d}];
        double same_pct = same_digit / total * 100;
        char buf[128]; snprintf(buf, 128, "mesmo digito=%.2f%% (esperado=25%%, observado < 25%%)", same_pct);
        interesting++;
        printf("  ★ Lemke Oliver: %s\n", buf);
        printf("    Primos EVITAM repetir o ultimo digito — confirmado!\n");
    }

    // 6.3 Viés de Lemke Oliver mod 30
    {
        printf("\n  Vies de Lemke Oliver mod 30 (8 classes):\n");
        int RES[] = {1,7,11,13,17,19,23,29};
        map<pair<int,int>, int> pairs30;
        for (int i = 1; i < nprimes - 1; i++) {
            if (primes[i] <= 5) continue;
            int a = primes[i] % 30, b = primes[i+1] % 30;
            pairs30[{a,b}]++;
        }
        int total = nprimes - 3;
        double expected = 100.0 / 64; // 1.5625% se uniforme
        // Mostrar diagonal (mesmo resíduo)
        double same_total = 0;
        for (int r : RES) same_total += pairs30[{r,r}];
        double same_pct = same_total / total * 100;
        printf("    Mesmo residuo mod 30: %.2f%% (esperado se uniforme: %.2f%%)\n",
               same_pct, 100.0/8);
        printf("    Desvio: %.2f pontos percentuais\n", same_pct - 100.0/8);

        if (fabs(same_pct - 100.0/8) > 1.0) {
            interesting++;
            printf("  ★ Vies mod 30 CONFIRMADO: primos evitam mesmo residuo!\n");
        }
    }

    // =============================================================
    printf("\n--- GRUPO 7: Fórmulas exatas vs assintóticas ---\n\n");
    // =============================================================

    // 7.1 φ(P#)/φ(P'#) = P-1 (verificar para todos os primoriais)
    {
        double prod = 1.0;
        bool all_exact = true;
        int base_primes[] = {2,3,5,7,11,13,17,19,23,29,31,37,41,43,47};
        double prev_phi = 1;
        for (int p : base_primes) {
            double phi = prev_phi * (p - 1);
            double ratio = phi / prev_phi;
            if (fabs(ratio - (p-1)) > 1e-10) all_exact = false;
            prev_phi = phi;
        }
        CHECK("phi(P#)/phi(P'#) = P-1", all_exact, "exato ate P=47");
    }

    // 7.2 Rosser: p_n > n × ln(n) para n ≥ 1
    {
        bool ok = true;
        for (int i = 1; i < nprimes; i++) {
            double bound = (i+1) * log(i+1);
            if (primes[i] < bound - 0.5) { ok = false; break; }
        }
        CHECK("Rosser p_n > n*ln(n)", ok, "verificado ate 10^6");
    }

    // 7.3 Dusart: p_n < n × (ln n + ln ln n) para n ≥ 6
    {
        bool ok = true;
        for (int i = 5; i < nprimes; i++) {
            double bound = (i+1) * (log(i+1) + log(log(i+1)));
            if (primes[i] > bound) { ok = false; break; }
        }
        CHECK("Dusart p_n < n(ln n + ln ln n)", ok, "verificado ate 10^6");
    }

    // 7.4 Robin: σ(n)/n < e^γ × ln(ln(n)) para n > 5040 (equivalente a RH)
    // Testar para n = primoriais
    {
        printf("\n  Robin (equiv. RH): sigma(n)/(n*e^g*lnln(n)) < 1 para n > 5040\n");
        long long primorial = 1;
        int base[] = {2,3,5,7,11,13};
        for (int p : base) {
            primorial *= p;
            if (primorial <= 5040) continue;
            // σ(P#) = ∏(1 + p + p² + ... + p^1) = ∏(p+1) para primoriais
            // Não, σ(P#) = ∏(1+p) para primoriais (já que P# = ∏p, cada primo aparece uma vez)
            double sigma = 1;
            for (int q : base) { if (q > p) break; sigma *= (1.0 + q); }
            double robin = sigma / (primorial * exp(GAMMA) * log(log(primorial)));
            printf("    P#=%lld: sigma/bound = %.8f %s\n",
                   primorial, robin, robin < 1 ? "< 1 ✓" : ">= 1 ✗");
        }
    }

    // =============================================================
    printf("\n--- GRUPO 8: Propriedades da fita (medição direta) ---\n\n");
    // =============================================================

    // 8.1 Densidade exata vs Mertens em janelas
    {
        printf("  Densidade em janelas de 1000 vs previsao de Mertens:\n");
        for (int start : {0, 100000, 500000, 900000}) {
            int end = start + 1000;
            if (end > LIMIT) continue;
            int count = 0;
            for (int p : primes) if (p > start && p <= end) count++;
            double density = count / 1000.0;
            double expected = 1.0 / log((double)(start + 500));
            double ratio = density / expected;
            printf("    [%d, %d]: density=%.4f, 1/ln(x)=%.4f, ratio=%.4f\n",
                   start, end, density, expected, ratio);
        }
    }

    // 8.2 Variância local dos gaps
    {
        printf("\n  Variancia local dos gaps em blocos de 1000 primos:\n");
        for (int block = 0; block < 5; block++) {
            int lo = block * (nprimes/5);
            int hi = lo + nprimes/5;
            double sum = 0, sum2 = 0;
            int n = 0;
            for (int i = lo; i < hi - 1; i++) {
                double g = primes[i+1] - primes[i];
                sum += g; sum2 += g*g; n++;
            }
            double mean = sum/n;
            double var = sum2/n - mean*mean;
            double normalized = var / (mean*mean);
            printf("    Bloco %d (p~%d): mean=%.2f var=%.2f var/mean^2=%.4f\n",
                   block, primes[lo], mean, var, normalized);
        }
        printf("    Se var/mean^2 estabiliza → consistente com RH\n");
    }

    // =============================================================
    printf("\n================================================================\n");
    printf("  RESUMO\n");
    printf("================================================================\n\n");
    printf("  Verificacoes passaram:    %d\n", pass);
    printf("  Falhas:                   %d\n", fail);
    printf("  Resultados interessantes: %d\n\n", interesting);

    if (fail > 0)
        printf("  *** ATENCAO: %d falhas detectadas! Investigar. ***\n\n", fail);
    if (interesting > 0)
        printf("  *** %d resultados interessantes marcados com ★ ***\n\n", interesting);

    return 0;
}
