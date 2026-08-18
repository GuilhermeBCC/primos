#include <cstdio>
#include <cmath>
#include <vector>
#include <cstring>
#include <algorithm>

using namespace std;
typedef long long i64;

int main() {
    printf("=== NICOLAS STREAMING ATE 10^9 (Crivo Segmentado) ===\n\n");
    
    const i64 N = 1000000000LL;
    const int SEG = 1 << 20; // ~1M por segmento
    const double GAMMA = 0.57721566490153286060;
    const double E_GAMMA = exp(GAMMA);
    
    // Fase 1: primos base ate sqrt(N)
    int sq = (int)sqrt((double)N) + 1;
    vector<bool> small(sq + 1, true);
    small[0] = small[1] = false;
    for (int i = 2; (i64)i * i <= sq; i++)
        if (small[i]) for (int j = i*i; j <= sq; j += i) small[j] = false;
    
    vector<int> base_p;
    for (int i = 2; i <= sq; i++) if (small[i]) base_p.push_back(i);
    printf("[1] %d primos base (ate sqrt(10^9) = %d)\n", (int)base_p.size(), sq);
    
    // Fase 2: crivo segmentado
    double theta = 0, log_prod = 0;
    i64 count = 0;
    double min_ratio = 1e30;
    i64 min_p = 0;
    
    vector<i64> checks = {1000, 10000, 100000, 1000000, 10000000, 50000000, 100000000, 500000000, 1000000000};
    int chk = 0;
    
    vector<bool> seg(SEG);
    
    printf("[2] Varrendo segmentos...\n\n");
    printf("       Primo P |       Theta(P) |  Ratio Nicolas |    Margem (R-1) | Primos ate P\n");
    printf("  -------------|----------------|----------------|-----------------|-------------\n");
    
    for (i64 low = 2; low <= N; low += SEG) {
        i64 high = min(low + (i64)SEG - 1, N);
        i64 sz = high - low + 1;
        
        fill(seg.begin(), seg.begin() + sz, true);
        if (low == 0) { seg[0] = seg[1] = false; }
        else if (low == 1) { seg[0] = false; }
        
        for (int p : base_p) {
            i64 start = max((i64)p * p, ((low + p - 1) / p) * p);
            for (i64 j = start; j <= high; j += p)
                seg[j - low] = false;
        }
        
        for (i64 i = 0; i < sz; i++) {
            if (!seg[i]) continue;
            i64 n = low + i;
            if (n < 2) continue;
            
            theta += log((double)n);
            log_prod += log((double)n / (n - 1));
            count++;
            
            if (theta > 1.0 && chk < (int)checks.size() && n >= checks[chk]) {
                double ratio = exp(log_prod) / (E_GAMMA * log(theta));
                if (ratio < min_ratio) { min_ratio = ratio; min_p = n; }
                printf("  %13lld | %14.2f | %14.10f | %15.2e | %lld\n",
                       n, theta, ratio, ratio - 1.0, count);
                fflush(stdout);
                chk++;
            } else if (theta > 1.0 && count % 5000000 == 0) {
                double ratio = exp(log_prod) / (E_GAMMA * log(theta));
                if (ratio < min_ratio) { min_ratio = ratio; min_p = n; }
            }
        }
    }
    
    printf("\n=== RESUMO FINAL ===\n");
    printf("  Primos verificados: %lld\n", count);
    printf("  Ratio minimo: %.10f em p = %lld\n", min_ratio, min_p);
    printf("  Margem minima: %.2e\n", min_ratio - 1.0);
    printf("  Violacoes: %s\n", min_ratio >= 1.0 ? "ZERO" : "*** ENCONTRADA ***");
    
    return 0;
}
