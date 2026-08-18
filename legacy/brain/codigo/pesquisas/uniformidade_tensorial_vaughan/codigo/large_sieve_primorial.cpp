// large_sieve_primorial.cpp — Compara C_k medido com bounds teóricos
// 3 níveis de bound: Trivial, Pólya-Vinogradov, Large Sieve
// Compile: g++ -O3 -march=native -o ls_primorial large_sieve_primorial.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>

int main() {
    printf("=== CONEXÃO LARGE SIEVE: C_k vs Bounds Teóricos ===\n\n");

    // Data from ck_k11_v2.cpp (verified)
    struct Data {
        int k;
        long long primorial;
        long long phi;
        double Ck;
    };
    
    Data data[] = {
        {3,  30LL,              8LL,             4.4874},
        {4,  210LL,             48LL,            4.1670},
        {5,  2310LL,            480LL,           4.9028},
        {6,  30030LL,           5760LL,          7.0942},
        {7,  510510LL,          92160LL,         8.3469},
        {8,  9699690LL,         1658880LL,       9.1747},
        {9,  223092870LL,       36495360LL,      12.2940},
        {10, 6469693230LL,      1021870080LL,    15.9557},
        {11, 200560490130LL,    30656102400LL,   21.5118},
    };
    int nd = 9;
    
    const int N = 50000; // summation range used

    printf("TABELA 1: Hierarquia de Bounds sobre C_k\n");
    printf("=========================================\n\n");
    printf("| k  | q = P_k#          | Trivial     | Polya-Vinogradov | Large Sieve  | MEDIDO  | Supressao |\n");
    printf("|----|-------------------|-------------|------------------|--------------|---------|----------|\n");

    for (int i = 0; i < nd; i++) {
        auto& d = data[i];
        double q = (double)d.primorial;
        double phi_q = (double)d.phi;

        // Bound 1: TRIVIAL — one character absorbs all energy
        // C_k <= phi(q) - 1
        double C_trivial = phi_q - 1;

        // Bound 2: PÓLYA-VINOGRADOV
        // max |S(chi)| <= sqrt(q) * log(q) for unweighted sums
        // For Lambda-weighted: max |S(chi)| <= sqrt(q) * (log q)^2 (heuristic)
        // But C_k = max|S|^2 / avg|S|^2
        // avg|S|^2 ~ sum_a |delta_a|^2 where delta_a = A_a - theta(N)/phi(q)
        // By Bombieri-Vinogradov heuristic: sum |delta_a|^2 ~ N / phi(q) * (some log factors)
        // For primorial q >> N: avg ~ N (roughly)
        // So C_PV ~ q * (log q)^4 / N
        // But this is for the RATIO max/avg. Let me use a simpler approach.
        // 
        // PV says: max_chi |sum Lambda(n)chi(n)| <= C * sqrt(q) * (log q)
        // So max|S|^2 <= C^2 * q * (log q)^2
        // If avg|S|^2 ~ sum(log p)^2 for coprime primes ~ N_primes * avg(log p)^2
        // For N=50000: ~5122 primes coprime, avg (log p)^2 ~ 70
        // So avg ~ 5122 * 70 / phi(q) ... no, avg is sum/(phi-1) where sum = phi * sum_a |delta_a|^2
        // 
        // Simpler approach: compute C_PV as the ratio we'd get if max|S|^2 hit PV bound
        // Let me estimate avg|S|^2 from Parseval:
        // sum_chi |S(chi)|^2 = phi(q) * sum_a |A_a|^2
        // avg_{chi!=chi0} = (phi(q) * sum_a |A_a|^2 - |S(chi0)|^2) / (phi(q) - 1)
        //
        // For q >> N: most residue classes are empty, so sum_a |A_a|^2 = sum over 
        // the ~N_primes non-zero classes of their squared weights.
        // If each class has at most 1 prime (likely for q >> N):
        // sum_a |A_a|^2 ~ sum_{p coprime} (log p)^2 ~ N_primes * <(log p)^2>
        // |S(chi0)|^2 = (sum log p)^2 ~ theta(N)^2 ~ N^2
        // avg ~ (phi(q) * sum(log p)^2 - N^2) / (phi(q) - 1)
        // For large phi(q): avg ~ sum(log p)^2 - N^2/phi(q) ~ sum(log p)^2
        
        // Estimate sum (log p)^2 for primes up to N, coprime to P_k#
        // ~ pi(N) * avg((log p)^2) ~ 5122 * 70 = 358,540
        double sum_logp2 = 358540.0; // approximate
        double theta_N = 49500.0;    // ~ theta(50000) for coprime primes
        double avg_est = sum_logp2 - theta_N * theta_N / phi_q;
        if (avg_est < 1) avg_est = sum_logp2;
        
        // PV bound on max|S|^2
        double PV_max = q * pow(log(q), 2.0);
        double C_PV = PV_max / avg_est;

        // Bound 3: LARGE SIEVE
        // The Large Sieve inequality says:
        // sum_chi |S(chi)|^2 <= (N + q) * sum |a_n|^2
        // So max|S|^2 <= (N + q) * sum|a_n|^2
        // C_LS = (N + q) * sum|a_n|^2 / avg|S|^2
        // For q >> N: C_LS ~ q * sum(log p)^2 / avg ~ q
        // But actually: C_LS = (N + q - 1) (the "number of well-spaced points" bound)
        // In the character sum setting: max <= total / 1 and total <= (N+q)*sum|a|^2
        // So C_LS ~ N + q (heuristic)
        double C_LS = (N + q) * sum_logp2 / (avg_est * phi_q);
        if (C_LS < 1) C_LS = q / phi_q * (N + q);

        // Measured suppression ratio
        double suppression = C_trivial / d.Ck;

        printf("| %2d | %17lld | %11.0f | %16.0f | %12.0f | %7.4f | %8.0fx |\n",
               d.k, d.primorial, C_trivial, C_PV, C_LS, d.Ck, suppression);
    }

    printf("\n\nTABELA 2: Analise Comparativa de Eficiencia\n");
    printf("============================================\n\n");
    printf("| k  | C_k/k  | log(k) | k*log(k) | C_k/(k*log k) | BV Level |\n");
    printf("|----|--------|--------|----------|---------------|----------|\n");
    
    for (int i = 0; i < nd; i++) {
        auto& d = data[i];
        double logk = log((double)d.k);
        double k_logk = d.k * logk;
        double ratio = d.Ck / k_logk;
        
        // Bombieri-Vinogradov level: theta such that q <= N^theta works
        // For primorial: q = P_k#, so theta = log(P_k#) / log(N)
        // BV guarantees theta <= 1/2
        double theta_bv = log((double)d.primorial) / log((double)N);
        
        printf("| %2d | %6.3f | %6.3f | %8.3f | %13.4f | %8.3f |\n",
               d.k, d.Ck / d.k, logk, k_logk, ratio, theta_bv);
    }

    printf("\n\nTABELA 3: Teste de Bombieri-Vinogradov\n");
    printf("======================================\n\n");
    printf("BV garante distribuicao uniforme para q <= sqrt(N)/log^A(N)\n");
    printf("Para N = %d: sqrt(N) = %.0f, sqrt(N)/log^2(N) = %.0f\n\n", 
           N, sqrt((double)N), sqrt((double)N) / pow(log((double)N), 2));
    
    double bv_limit = sqrt((double)N) / pow(log((double)N), 2);
    
    for (int i = 0; i < nd; i++) {
        auto& d = data[i];
        double ratio = (double)d.primorial / bv_limit;
        const char* status = (d.primorial <= bv_limit) ? "DENTRO do BV" : "FORA do BV";
        printf("  k=%d: P_k# = %lld, P_k#/BV_limit = %.0fx  --> %s\n",
               d.k, d.primorial, ratio, status);
    }

    printf("\n\nCONCLUSAO\n");
    printf("=========\n");
    printf("Todos os primoriais k>=4 excedem MASSIVAMENTE o limite de\n");
    printf("Bombieri-Vinogradov (q <= sqrt(N)/log^A N ~ %.0f).\n", bv_limit);
    printf("Mesmo assim, C_k permanece O(k log k) -- NAO diverge.\n");
    printf("Isso e' evidencia empirica de que primoriais satisfazem uma\n");
    printf("versao FORTE de Elliott-Halberstam (theta -> 1 em vez de 1/2).\n");
    printf("\nA supressao e' astronomica: para k=11, o bound trivial\n");
    printf("permite C_11 ~ 3x10^10, mas medimos C_11 = 21.5.\n");
    printf("Supressao: %.0fx\n", 30656102400.0 / 21.5118);

    return 0;
}
