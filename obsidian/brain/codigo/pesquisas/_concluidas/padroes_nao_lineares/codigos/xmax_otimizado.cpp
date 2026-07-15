// X_MAX OTIMIZADO: Apenas testar recall (não varrer todos os pontos)
// Pesquisa de Guilherme Farias Lima — 2026-05-13
//
// OTIMIZAÇÃO: Em vez de θ'(x) para cada x, calcular θ_K(p) para cada
// primo p e verificar se θ_K(p)-θ_K(p-1) > limiar (i.e., se o "degrau" é detectável)
//
// g++ -O3 -march=native -o xmax2.exe xmax_otimizado.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>

int main(){
    printf("==========================================================\n");
    printf("X_MAX OTIMIZADO — Detecção de Primos por Degrau\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-13\n");
    printf("==========================================================\n\n");
    
    // Carregar zeros (10K é suficiente para x < 50000, usar 100K para x > 50K)
    std::vector<double> zeros;
    {
        std::ifstream f("zeros_100000.txt");
        std::string line;
        while(std::getline(f, line)){
            while(!line.empty() && (line[0]==' '||line[0]=='\t'||line[0]=='\r'||
                  (unsigned char)line[0]==0xEF||(unsigned char)line[0]==0xBB||
                  (unsigned char)line[0]==0xBF)) line.erase(0,1);
            while(!line.empty() && (line.back()==' '||line.back()=='\t'||line.back()=='\r'))
                line.pop_back();
            if(line.empty()) continue;
            try { double v = std::stod(line); if(v > 0) zeros.push_back(v); }
            catch(...) {}
        }
    }
    int NZ = (int)zeros.size();
    printf("Zeros: %d (γ_max = %.1f)\n\n", NZ, zeros.back());
    
    // Crivo
    long long N = 1000000LL; // 10⁶
    printf("Crivo até %lld...\n", N);
    std::vector<bool> is_p(N+1, true);
    is_p[0]=is_p[1]=false;
    for(long long i=2; i*i<=N; i++) if(is_p[i]) for(long long j=i*i; j<=N; j+=i) is_p[j]=false;
    
    // Lista de primos
    std::vector<int> primes;
    for(int i=2; i<=(int)N; i++) if(is_p[i]) primes.push_back(i);
    printf("Primos: %d\n\n", (int)primes.size());
    
    // Reconstrução otimizada: derivada numérica em ponto específico
    auto dtheta = [&](double x, int K) -> double {
        double dx = 0.3;
        double sqxp = sqrt(x+dx), sqxm = sqrt(x-dx);
        double lnxp = log(x+dx), lnxm = log(x-dx);
        
        double sum_p = (x+dx) - log(2*M_PI);
        double sum_m = (x-dx) - log(2*M_PI);
        
        for(int k=0; k<K && k<NZ; k++){
            double g = zeros[k];
            double denom = 0.25 + g*g;
            double re_inv = 0.5/denom, im_inv = -g/denom;
            
            double cp = cos(g*lnxp), sp = sin(g*lnxp);
            double cm = cos(g*lnxm), sm = sin(g*lnxm);
            
            sum_p -= 2.0*sqxp*(cp*re_inv - sp*im_inv);
            sum_m -= 2.0*sqxm*(cm*re_inv - sm*im_inv);
        }
        return (sum_p - sum_m) / (2*dx);
    };
    
    // ==========================================
    // TESTE 1: Recall por faixa com K variáveis
    // ==========================================
    printf("===== TESTE 1: RECALL POR FAIXA =====\n\n");
    
    struct Faixa { int lo, hi; };
    Faixa faixas[] = {
        {100,200}, {200,500}, {500,1000}, {1000,2000}, {2000,5000},
        {5000,10000}, {10000,20000}, {20000,50000}, {50000,100000},
        {100000,200000}, {200000,500000}, {500000,1000000}
    };
    int n_faixas = 12;
    
    int K_test[] = {100, 1000, 10000, 100000};
    int n_K = 4;
    
    printf("  Faixa            |");
    for(int ki=0; ki<n_K; ki++) printf(" K=%6d  |", K_test[ki]);
    printf(" #primos\n");
    printf("  -----------------|");
    for(int ki=0; ki<n_K; ki++) printf("----------|");
    printf("--------\n");
    
    for(int fi=0; fi<n_faixas; fi++){
        int lo = faixas[fi].lo, hi = faixas[fi].hi;
        if(hi > (int)N) hi = (int)N;
        
        printf("  [%6d,%7d] |", lo, hi);
        
        for(int ki=0; ki<n_K; ki++){
            int K = K_test[ki];
            int hits=0, fn=0;
            double threshold = 1.0;
            
            // Testar apenas nos primos (recall)
            // E em compostos vizinhos (para precisão)
            int fp = 0;
            
            for(int pi=0; pi<(int)primes.size(); pi++){
                int p = primes[pi];
                if(p < lo || p > hi) continue;
                
                double d = dtheta((double)p, K);
                if(d > threshold) hits++;
                else fn++;
            }
            
            // Amostrar compostos para precisão (1 em 10)
            for(int x=lo; x<=hi; x+=3){
                if(is_p[x]) continue;
                double d = dtheta((double)x, K);
                if(d > threshold) fp++;
            }
            
            double recall = 100.0*hits/(hits+fn+0.001);
            printf(" %5.1f%%/%2d |", recall, fn);
        }
        
        // Contar primos
        int np = 0;
        for(int p : primes) if(p >= lo && p <= hi) np++;
        printf(" %6d\n", np);
    }
    printf("\n  Formato: recall%%/FN (falsos negativos)\n");
    
    // ==========================================
    // TESTE 2: Encontrar x_max exato para K=100K
    // ==========================================
    printf("\n===== TESTE 2: BUSCA DE x_max (K=100K, 100%% recall) =====\n\n");
    
    // Buscar em janelas de 500
    int window = 500;
    int last_perfect = 0;
    bool found_miss = false;
    
    for(int lo=100; lo<=100000 && !found_miss; lo+=window){
        int hi = lo + window - 1;
        if(hi > (int)N) hi = (int)N;
        
        int hits=0, fn=0;
        for(int p : primes){
            if(p < lo || p > hi) continue;
            double d = dtheta((double)p, 100000);
            if(d > 1.0) hits++;
            else { fn++; }
        }
        
        if(fn == 0){
            last_perfect = hi;
        } else {
            found_miss = true;
            printf("  Último 100%%: [%d, %d]\n", lo-window, lo-1);
            printf("  Primeiro miss: [%d, %d] — %d FN\n", lo, hi, fn);
            
            // Encontrar o primo exato que falha
            for(int p : primes){
                if(p < lo || p > hi) continue;
                double d = dtheta((double)p, 100000);
                if(d <= 1.0){
                    printf("  Primo que falha: p = %d, dθ/dx = %.4f\n", p, d);
                    break;
                }
            }
        }
    }
    
    if(!found_miss){
        printf("  100%% recall em TODA a faixa [100, 100000]!\n");
        // Continuar buscando acima de 100K
        for(int lo=100000; lo<=1000000; lo+=2000){
            int hi = lo + 1999;
            if(hi > (int)N) hi = (int)N;
            int hits=0, fn=0;
            for(int p : primes){
                if(p < lo || p > hi) continue;
                double d = dtheta((double)p, 100000);
                if(d > 1.0) hits++;
                else fn++;
            }
            if(fn > 0){
                printf("  Primeiro miss acima de 100K: [%d, %d] — %d FN\n", lo, hi, fn);
                for(int p : primes){
                    if(p < lo || p > hi) continue;
                    double d = dtheta((double)p, 100000);
                    if(d <= 1.0){
                        printf("  Primo que falha: p = %d, dθ/dx = %.4f\n", p, d);
                        break;
                    }
                }
                last_perfect = lo - 1;
                break;
            }
            last_perfect = hi;
        }
    }
    
    printf("\n  >>> x_max (100%% recall, K=100K) = %d <<<\n", last_perfect);
    printf("\n  Teoria: x_max ≈ γ_max × gap / (2π) ≈ %.0f × %.1f / 6.28 ≈ %.0f\n",
           zeros.back(), log((double)last_perfect), 
           zeros.back() * log((double)last_perfect) / (2*M_PI));
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: x_max cresce com γ_max/ln(x)\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
