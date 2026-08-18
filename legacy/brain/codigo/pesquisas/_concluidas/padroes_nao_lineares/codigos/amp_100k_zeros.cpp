// AMP×γ DEFINITIVO: 100.000 ZEROS DE ODLYZKO
// Pesquisa de Guilherme Farias Lima — 2026-05-13
//
// OBJETIVO: Verificar Amp×γ ≈ constante de γ=14 a γ=74920 (3.7 décadas)
// Se Re(ρ)=1/2, a amplitude decai como 1/γ → Amp×γ = constante
// Se Re(ρ)≠1/2, haveria crescimento ou decaimento exponencial
//
// TESTE ADICIONAL: Reconstrução θ(x) com 100K zeros
// e detecção de primos em regiões maiores [500,1000]
//
// g++ -O3 -march=native -o amp100k.exe amp_100k_zeros.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <fstream>
#include <string>
#include <numeric>

int main(){
    printf("==========================================================\n");
    printf("AMP×γ DEFINITIVO — 100.000 ZEROS DE ODLYZKO\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-13\n");
    printf("==========================================================\n\n");
    
    // Carregar todos os zeros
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
    printf("Zeros carregados: %d\n", NZ);
    printf("γ₁ = %.3f, γ_%d = %.3f\n\n", zeros[0], NZ, zeros.back());
    
    // Crivo até 5×10⁸
    long long N = 500000000LL;
    printf("Crivo até %lld...\n", N);
    std::vector<bool> is_p(N+1, true);
    is_p[0]=is_p[1]=false;
    for(long long i=2; i*i<=N; i++) if(is_p[i]) for(long long j=i*i; j<=N; j+=i) is_p[j]=false;
    
    // ==========================================
    // TESTE 1: Amp×γ em escala logarítmica — 20 pontos de γ=14 a γ=75000
    // ==========================================
    printf("\n===== TESTE 1: AMP×γ SOBRE 3.7 DÉCADAS =====\n\n");
    
    // Resíduo R(t) = [θ(eᵗ)-eᵗ]/√eᵗ
    int ns = 10000;
    double tm = log(1e4), tM = log((double)N);
    double ds = (tM-tm)/ns;
    
    std::vector<double> R(ns);
    {
        double th=0; int si=0;
        std::vector<long long> sx(ns+1);
        std::vector<double> thetav(ns+1, 0);
        for(int i=0; i<=ns; i++){sx[i]=(long long)exp(tm+i*ds); if(sx[i]>N)sx[i]=N;}
        si=0;
        for(long long n=2; n<=N && si<=ns; n++){
            if(is_p[n]) th+=log((double)n);
            while(si<=ns && n>=sx[si]){thetav[si]=th; si++;}
        }
        while(si<=ns){thetav[si]=th; si++;}
        for(int i=0; i<ns; i++){
            double t=tm+i*ds;
            R[i]=(thetav[i]-exp(t))*exp(-t/2);
        }
        double mr=0; for(auto r:R) mr+=r; mr/=ns;
        for(auto& r:R) r-=mr;
    }
    
    // DFT seletiva em zeros espaçados logaritmicamente
    // Indices: 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000
    int zi_test[] = {0, 1, 2, 4, 9, 19, 49, 99, 199, 499, 999, 
                     1999, 4999, 9999, 19999, 49999, 99999};
    int n_zi = 17;
    
    printf("  #      | γ         | Amplitude | Amp×γ    | log₁₀(γ)\n");
    printf("  -------|-----------|-----------|----------|--------\n");
    
    std::vector<double> ampg_vals;
    
    for(int t=0; t<n_zi; t++){
        int zi = zi_test[t];
        if(zi >= NZ) break;
        double g = zeros[zi];
        double bp = 0;
        
        // Scan mais fino para zeros de alta frequência
        double scan_range = (g < 100) ? 0.3 : (g < 1000) ? 0.1 : 0.05;
        double scan_step = scan_range / 30.0;
        
        for(double gg=g-scan_range; gg<=g+scan_range; gg+=scan_step){
            double f=gg/(2*M_PI), re=0, im=0;
            for(int j=0; j<ns; j++){
                double a=2*M_PI*f*j*ds;
                re+=R[j]*cos(a); im+=R[j]*sin(a);
            }
            double p=sqrt(re*re+im*im);
            if(p>bp) bp=p;
        }
        double ampg = bp * g;
        ampg_vals.push_back(ampg);
        
        printf("  %6d | %9.2f | %9.3f | %8.1f | %.2f\n", 
               zi+1, g, bp, ampg, log10(g));
    }
    
    // Estatísticas
    double mean_ag=0, var_ag=0;
    for(auto v:ampg_vals) mean_ag+=v;
    mean_ag /= ampg_vals.size();
    for(auto v:ampg_vals) var_ag += (v-mean_ag)*(v-mean_ag);
    var_ag = sqrt(var_ag/ampg_vals.size());
    
    printf("\n  Média Amp×γ = %.1f ± %.1f (%.1f%% variação)\n", mean_ag, var_ag, 100*var_ag/mean_ag);
    printf("  Faixa: γ ∈ [%.1f, %.1f] → log₁₀ span = %.2f décadas\n",
           zeros[0], zeros[zi_test[std::min(n_zi-1, NZ-1)]], 
           log10(zeros[zi_test[std::min(n_zi-1, NZ-1)]]) - log10(zeros[0]));
    
    // ==========================================
    // TESTE 2: Reconstrução θ(x) com 100K zeros
    // ==========================================
    printf("\n===== TESTE 2: θ(x) COM 100K ZEROS =====\n\n");
    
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
    
    // Comparação pontual: K=30 vs 10K vs 100K
    long long test_x[] = {1000, 10000, 100000, 1000000, 10000000, 100000000};
    int n_test = 6;
    
    printf("  x         | K=30 erro  | K=10K erro | K=100K erro\n");
    printf("  ----------|------------|------------|------------\n");
    
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        double theta_r = 0;
        {for(long long n=2; n<=x && n<=N; n++) if(is_p[n]) theta_r += log((double)n);}
        
        double e30 = 100*(theta_K((double)x, 30) - theta_r)/theta_r;
        double e10k = 100*(theta_K((double)x, 10000) - theta_r)/theta_r;
        double e100k = 100*(theta_K((double)x, 100000) - theta_r)/theta_r;
        
        printf("  %9lld | %+9.5f%% | %+9.5f%% | %+9.5f%%\n", x, e30, e10k, e100k);
    }
    
    // |θ-θ_K|/√x
    printf("\n  |θ-θ_K|/√x:\n");
    printf("  x         | K=30   | K=10K  | K=100K\n");
    printf("  ----------|--------|--------|-------\n");
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        double theta_r = 0;
        {for(long long n=2; n<=x && n<=N; n++) if(is_p[n]) theta_r += log((double)n);}
        double sqx = sqrt((double)x);
        printf("  %9lld | %6.3f | %6.3f | %6.3f\n", x,
               fabs(theta_K((double)x,30)-theta_r)/sqx,
               fabs(theta_K((double)x,10000)-theta_r)/sqx,
               fabs(theta_K((double)x,100000)-theta_r)/sqx);
    }
    
    // ==========================================
    // TESTE 3: Detecção de primos [101,300] e [501,1000] com 100K zeros
    // ==========================================
    printf("\n===== TESTE 3: DETECÇÃO DE PRIMOS =====\n\n");
    
    auto test_detection = [&](int lo, int hi, int K, const char* label){
        int hits=0, fp=0, fn=0, total=0;
        for(int x=lo; x<=hi; x++){
            double dx=0.2;
            double dtheta = (theta_K(x+dx,K) - theta_K(x-dx,K)) / (2*dx);
            bool is_peak = (dtheta > 1.2);
            bool is_prime = is_p[x];
            if(is_prime) total++;
            if(is_peak && is_prime) hits++;
            else if(is_peak && !is_prime) fp++;
            else if(!is_peak && is_prime) fn++;
        }
        printf("  %s [%d,%d]: %d primos, Prec=%.1f%% Rec=%.1f%% (TP=%d FP=%d FN=%d)\n",
               label, lo, hi, total,
               100.0*hits/(hits+fp+0.001), 100.0*hits/(hits+fn+0.001),
               hits, fp, fn);
    };
    
    // Comparações
    test_detection(101, 300, 30, "K=30    ");
    test_detection(101, 300, 10000, "K=10K   ");
    test_detection(101, 300, 100000, "K=100K  ");
    printf("\n");
    test_detection(501, 1000, 30, "K=30    ");
    test_detection(501, 1000, 10000, "K=10K   ");
    test_detection(501, 1000, 100000, "K=100K  ");
    printf("\n");
    test_detection(1001, 2000, 30, "K=30    ");
    test_detection(1001, 2000, 10000, "K=10K   ");
    test_detection(1001, 2000, 100000, "K=100K  ");
    
    // ==========================================
    // TESTE 4: Espaçamento médio de zeros — N(T) ~ T/(2π)·ln(T/(2πe))
    // ==========================================
    printf("\n===== TESTE 4: CONTAGEM DE ZEROS N(T) =====\n\n");
    
    printf("  N       | γ_N       | N(γ) teórico | Erro\n");
    printf("  --------|-----------|-------------|------\n");
    
    int check_n[] = {10, 100, 1000, 10000, 50000, 100000};
    for(int i=0; i<6; i++){
        int n = check_n[i];
        if(n > NZ) break;
        double g = zeros[n-1];
        // N(T) ~ T/(2π) · ln(T/(2πe)) + 7/8
        double T = g;
        double NT = T/(2*M_PI) * log(T/(2*M_PI*M_E)) + 7.0/8.0;
        double err = 100*(NT - n) / n;
        printf("  %7d | %9.2f | %11.1f | %+.2f%%\n", n, g, NT, err);
    }
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Amp×γ constante sobre 3.7 décadas (RH para ρ₁-ρ₁₀₀₀₀₀)\n");
    printf("escala: 5×10⁸, 100000 zeros Odlyzko\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
