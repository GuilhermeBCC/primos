// X_MAX DA DETECÇÃO: Até onde 100K zeros detectam todos os primos?
// Pesquisa de Guilherme Farias Lima — 2026-05-13
//
// PERGUNTA: Qual é o maior x onde K=100000 zeros dão 100% recall?
// Resposta teórica: γ_max ≈ 2π × x / gap_médio
// Com γ_max=74920 e gap_médio ≈ ln(x), x_max ≈ 74920 × ln(x_max) / (2π)
// → x_max ≈ 100.000 a 200.000
//
// g++ -O3 -march=native -o xmax.exe xmax_deteccao.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>

int main(){
    printf("==========================================================\n");
    printf("X_MAX DA DETECÇÃO COM 100K ZEROS\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-13\n");
    printf("==========================================================\n\n");
    
    // Carregar zeros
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
    
    // Crivo até 10⁷ (suficiente para o teste)
    long long N = 10000000LL;
    printf("Crivo até %lld...\n", N);
    std::vector<bool> is_p(N+1, true);
    is_p[0]=is_p[1]=false;
    for(long long i=2; i*i<=N; i++) if(is_p[i]) for(long long j=i*i; j<=N; j+=i) is_p[j]=false;
    
    // Reconstrução
    auto theta_K = [&](double x, int K) -> double {
        double sum = x - log(2*M_PI);
        double lnx = log(x);
        double sqx = sqrt(x);
        for(int k=0; k<K && k<NZ; k++){
            double gamma = zeros[k];
            double cos_g = cos(gamma * lnx);
            double sin_g = sin(gamma * lnx);
            double denom = 0.25 + gamma*gamma;
            double re_inv = 0.5 / denom;
            double im_inv = -gamma / denom;
            sum -= 2.0 * sqx * (cos_g * re_inv - sin_g * im_inv);
        }
        return sum;
    };
    
    // Detecção de primos em janelas [lo, lo+width] para vários lo
    printf("\n===== TESTE 1: RECALL POR REGIÃO =====\n\n");
    printf("  Região        | Primos | K=100 rec | K=1K rec | K=10K rec | K=100K rec | K=100K prec\n");
    printf("  --------------|--------|-----------|----------|-----------|------------|----------\n");
    
    int K_vals[] = {100, 1000, 10000, 100000};
    
    struct Region { int lo, hi; };
    Region regions[] = {
        {101,200}, {201,500}, {501,1000}, {1001,2000}, {2001,5000},
        {5001,10000}, {10001,20000}, {20001,50000}, {50001,100000},
        {100001,200000}, {200001,500000}, {500001,1000000},
        {1000001,2000000}, {2000001,5000000}, {5000001,10000000}
    };
    int n_reg = 15;
    
    for(int r=0; r<n_reg; r++){
        int lo = regions[r].lo, hi = regions[r].hi;
        if(hi > N) hi = (int)N;
        
        // Contar primos na região
        int n_primes = 0;
        for(int x=lo; x<=hi; x++) if(is_p[x]) n_primes++;
        
        printf("  [%7d,%7d] | %5d  |", lo, hi, n_primes);
        
        for(int ki=0; ki<4; ki++){
            int K = K_vals[ki];
            int hits=0, fp=0, fn=0;
            double dx = 0.2;
            double threshold = 1.0; // mais permissivo para x grande
            
            for(int x=lo; x<=hi; x++){
                double dtheta = (theta_K(x+dx,K) - theta_K(x-dx,K)) / (2*dx);
                bool is_peak = (dtheta > threshold);
                bool prime = is_p[x];
                if(is_peak && prime) hits++;
                else if(is_peak && !prime) fp++;
                else if(!is_peak && prime) fn++;
            }
            
            double recall = (n_primes > 0) ? 100.0*hits/(hits+fn+0.001) : 0;
            double prec = (hits+fp > 0) ? 100.0*hits/(hits+fp+0.001) : 0;
            
            if(ki < 3){
                printf(" %6.1f%%  |", recall);
            } else {
                printf(" %7.1f%%   | %7.1f%%", recall, prec);
            }
        }
        printf("\n");
    }
    
    // ==========================================
    // TESTE 2: Encontrar x_max onde recall = 100%
    // ==========================================
    printf("\n===== TESTE 2: x_max PARA 100%% RECALL (K=100K) =====\n\n");
    
    // Testar janelas de 200 em 200
    int window = 200;
    int last_perfect = 0;
    int first_miss = 0;
    
    for(int lo=101; lo<100000; lo+=window){
        int hi = lo + window - 1;
        if(hi > (int)N) break;
        
        int hits=0, fn=0, fp=0, np=0;
        double dx = 0.2;
        for(int x=lo; x<=hi; x++){
            double dtheta = (theta_K(x+dx,100000) - theta_K(x-dx,100000)) / (2*dx);
            bool is_peak = (dtheta > 1.0);
            bool prime = is_p[x];
            if(prime) np++;
            if(is_peak && prime) hits++;
            else if(!is_peak && prime) fn++;
            else if(is_peak && !prime) fp++;
        }
        
        double recall = (np > 0) ? 100.0*hits/(hits+fn) : 100.0;
        double prec = (hits+fp > 0) ? 100.0*hits/(hits+fp) : 100.0;
        
        if(recall >= 99.99){
            last_perfect = hi;
        } else if(first_miss == 0){
            first_miss = lo;
            printf("  PRIMEIRO MISS: [%d, %d] — Recall=%.1f%%, %d primos, %d FN\n",
                   lo, hi, recall, np, fn);
        }
        
        // Imprimir pontos de interesse
        if(lo <= 1001 || lo == 2001 || lo == 5001 || lo == 10001 || lo == 20001 || 
           lo == 50001 || (first_miss > 0 && lo <= first_miss + 2*window)){
            printf("  [%6d,%6d]: %d primos, recall=%.1f%%, prec=%.1f%%\n",
                   lo, hi, np, recall, prec);
        }
    }
    
    printf("\n  ÚLTIMO PERFEITO (100%% recall): x ≤ %d\n", last_perfect);
    printf("  PRIMEIRO MISS: x = %d\n", first_miss);
    
    // ==========================================
    // TESTE 3: Nyquist teórico vs empírico
    // ==========================================
    printf("\n===== TESTE 3: RESOLUÇÃO TEÓRICA VS EMPÍRICA =====\n\n");
    
    printf("  x_max | gap médio | γ_min necessário | γ_max disponível | Suficiente?\n");
    printf("  ------|-----------|------------------|------------------|----------\n");
    
    int x_tests[] = {200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 500000, 1000000};
    for(int t=0; t<11; t++){
        int x = x_tests[t];
        double gap_mean = log((double)x);
        double gamma_needed = 2*M_PI * x / gap_mean; // Nyquist rough
        printf("  %6d | %6.1f    | %14.0f   | %14.0f   | %s\n",
               x, gap_mean, gamma_needed, zeros.back(),
               gamma_needed < zeros.back() ? "✅" : "❌");
    }
    
    printf("\n  Resolução Nyquist: γ_max ≥ 2π × x / gap_médio\n");
    printf("  Com γ_max = %.0f, limite teórico ≈ x = γ_max × ln(x) / (2π)\n", zeros.back());
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: 100K zeros detectam todos os primos até x_max\n");
    printf("escala: até 10⁷\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
