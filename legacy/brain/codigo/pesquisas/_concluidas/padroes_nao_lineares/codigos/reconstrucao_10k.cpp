// RECONSTRUÇÃO θ(x) COM 10.000 ZEROS DE ODLYZKO
// Pesquisa de Guilherme Farias Lima — 2026-05-12
//
// Os 10.000 primeiros zeros de Riemann (Odlyzko, precisão 4×10⁻⁹)
// Último zero: γ₁₀₀₀₀ ≈ 9877.78
//
// TESTES:
//   1. RMSE incremental: 30, 100, 500, 1000, 5000, 10000 zeros
//   2. Comparação pontual em potências de 10
//   3. Escala do resíduo |θ-θ_K|/√x
//   4. Detecção de primos na região [100,300] com 10K zeros
//   5. Verificação de Amp×γ para zeros > 100
//
// g++ -O3 -march=native -o rec10k.exe reconstrucao_10k.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <fstream>
#include <string>

int main(){
    printf("==========================================================\n");
    printf("RECONSTRUÇÃO θ(x) COM 10.000 ZEROS DE ODLYZKO\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    // Carregar zeros
    std::vector<double> zeros;
    {
        std::ifstream f("zeros_10000.txt");
        std::string line;
        while(std::getline(f, line)){
            // Remover BOM, whitespace, \r
            while(!line.empty() && (line[0]==' '||line[0]=='\t'||line[0]=='\r'||
                  (unsigned char)line[0]==0xEF||(unsigned char)line[0]==0xBB||
                  (unsigned char)line[0]==0xBF)) line.erase(0,1);
            while(!line.empty() && (line.back()==' '||line.back()=='\t'||line.back()=='\r'))
                line.pop_back();
            if(line.empty()) continue;
            try { double v = std::stod(line); if(v > 0) zeros.push_back(v); }
            catch(...) { /* skip */ }
        }
    }
    printf("Zeros carregados: %d\n", (int)zeros.size());
    printf("γ₁ = %.6f, γ₁₀₀₀₀ = %.6f\n\n", zeros[0], zeros.back());
    
    int NZ = (int)zeros.size();
    
    // Crivo
    long long N = 500000000LL;
    printf("Crivo até %lld...\n", N);
    std::vector<bool> is_p(N+1, true);
    is_p[0]=is_p[1]=false;
    for(long long i=2; i*i<=N; i++) if(is_p[i]) for(long long j=i*i; j<=N; j+=i) is_p[j]=false;
    
    // θ(x) cumulativo
    printf("Calculando θ(x)...\n");
    // Vamos precisar de θ em pontos específicos, então pré-calculamos incrementalmente
    
    // Função de reconstrução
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
            double re_contrib = sqx * (cos_g * re_inv - sin_g * im_inv);
            sum -= 2.0 * re_contrib;
        }
        return sum;
    };
    
    // ==========================================
    // TESTE 1: RMSE incremental
    // ==========================================
    printf("\n===== TESTE 1: RMSE vs K zeros =====\n\n");
    
    // Amostrar θ real em 200 pontos log-space
    int nsamp = 200;
    double t_min = log(1000.0), t_max = log((double)N);
    double dt = (t_max-t_min)/nsamp;
    
    std::vector<double> x_samp(nsamp), theta_real(nsamp);
    {
        double th = 0; int si = 0;
        std::vector<long long> sx(nsamp);
        for(int i=0; i<nsamp; i++){
            sx[i] = (long long)exp(t_min + i*dt);
            if(sx[i] > N) sx[i] = N;
        }
        si = 0;
        for(long long n=2; n<=N && si<nsamp; n++){
            if(is_p[n]) th += log((double)n);
            while(si<nsamp && n>=sx[si]){
                theta_real[si] = th;
                x_samp[si] = (double)sx[si];
                si++;
            }
        }
        while(si<nsamp){ theta_real[si]=th; x_samp[si]=(double)N; si++; }
    }
    
    int K_vals[] = {1, 5, 10, 30, 50, 100, 200, 500, 1000, 2000, 5000, 10000};
    int n_K = 12;
    
    printf("  K zeros | RMSE       | RMSE/√N   | Melhoria vs K=0\n");
    printf("  --------|------------|-----------|----------------\n");
    
    // K=0 baseline (θ ≈ x)
    double rmse0 = 0;
    {
        for(int i=0; i<nsamp; i++){
            double err = x_samp[i] - log(2*M_PI) - theta_real[i];
            rmse0 += err*err;
        }
        rmse0 = sqrt(rmse0/nsamp);
    }
    printf("  %5d   | %10.1f | %9.4f | baseline\n", 0, rmse0, rmse0/sqrt((double)N));
    
    for(int ki=0; ki<n_K; ki++){
        int K = K_vals[ki];
        if(K > NZ) K = NZ;
        
        double sum_sq = 0;
        for(int i=0; i<nsamp; i++){
            double approx = theta_K(x_samp[i], K);
            double err = approx - theta_real[i];
            sum_sq += err*err;
        }
        double rmse = sqrt(sum_sq/nsamp);
        double improve = 100*(rmse0-rmse)/rmse0;
        printf("  %5d   | %10.1f | %9.4f | %+.1f%%\n", K, rmse, rmse/sqrt((double)N), improve);
    }
    
    // ==========================================
    // TESTE 2: Comparação pontual
    // ==========================================
    printf("\n===== TESTE 2: COMPARAÇÃO PONTUAL =====\n\n");
    
    long long test_x[] = {1000, 10000, 100000, 1000000, 10000000, 100000000, 500000000};
    int n_test = 7;
    
    // K = 30 vs 1000 vs 10000
    int K_comp[] = {30, 1000, 10000};
    
    printf("  x         | θ(x) real    |");
    for(int c=0; c<3; c++) printf(" θ_%d err%% |", K_comp[c]);
    printf("\n  ----------|--------------|");
    for(int c=0; c<3; c++) printf("------------|");
    printf("\n");
    
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        double theta_r = 0;
        {for(long long n=2; n<=x && n<=N; n++) if(is_p[n]) theta_r += log((double)n);}
        
        printf("  %9lld | %12.1f |", x, theta_r);
        for(int c=0; c<3; c++){
            double approx = theta_K((double)x, K_comp[c]);
            double err_pct = 100*(approx - theta_r)/theta_r;
            printf(" %+8.4f%%  |", err_pct);
        }
        printf("\n");
    }
    
    // ==========================================
    // TESTE 3: |θ-θ_K|/√x para K=30,1000,10000
    // ==========================================
    printf("\n===== TESTE 3: RESÍDUO/√x =====\n\n");
    printf("  x         |");
    for(int c=0; c<3; c++) printf(" K=%5d  |", K_comp[c]);
    printf("\n  ----------|");
    for(int c=0; c<3; c++) printf("----------|");
    printf("\n");
    
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        double theta_r = 0;
        {for(long long n=2; n<=x && n<=N; n++) if(is_p[n]) theta_r += log((double)n);}
        double sqx = sqrt((double)x);
        
        printf("  %9lld |", x);
        for(int c=0; c<3; c++){
            double approx = theta_K((double)x, K_comp[c]);
            double ratio = fabs(approx - theta_r) / sqx;
            printf(" %8.3f  |", ratio);
        }
        printf("\n");
    }
    printf("\n  Resíduo/√x deve DIMINUIR com mais zeros (cada zero remove ~1/γ)\n");
    
    // ==========================================
    // TESTE 4: Detecção de primos [100,300]
    // ==========================================
    printf("\n===== TESTE 4: DETECÇÃO DE PRIMOS COM 10K ZEROS =====\n\n");
    
    // Derivada de θ_K — picos em primos
    int hits=0, fp=0, fn=0, total_primes=0;
    
    for(int x=101; x<=300; x++){
        double dx=0.3;
        double dtheta = (theta_K(x+dx,10000) - theta_K(x-dx,10000)) / (2*dx);
        bool is_peak = (dtheta > 1.3);
        bool is_prime = is_p[x];
        if(is_prime) total_primes++;
        
        if(is_peak && is_prime) hits++;
        else if(is_peak && !is_prime) fp++;
        else if(!is_peak && is_prime) fn++;
    }
    printf("  Região [101, 300]: %d primos\n", total_primes);
    printf("  Acertos: %d, FP: %d, FN: %d\n", hits, fp, fn);
    printf("  Precisão: %.1f%%, Recall: %.1f%%\n\n",
           100.0*hits/(hits+fp+0.001), 100.0*hits/(hits+fn+0.001));
    
    // Também testar com 30 zeros para comparação
    {
        int h30=0,f30=0,n30=0;
        for(int x=101;x<=300;x++){
            double dx=0.3;
            double d30=(theta_K(x+dx,30)-theta_K(x-dx,30))/(2*dx);
            bool pk=d30>1.3; bool pp=is_p[x];
            if(pk&&pp)h30++; else if(pk&&!pp)f30++; else if(!pk&&pp)n30++;
        }
        printf("  Comparação K=30:  Precisão %.1f%%, Recall %.1f%%\n",
               100.0*h30/(h30+f30+0.001), 100.0*h30/(h30+n30+0.001));
        printf("  Comparação K=10K: Precisão %.1f%%, Recall %.1f%%\n\n",
               100.0*hits/(hits+fp+0.001), 100.0*hits/(hits+fn+0.001));
    }
    
    // ==========================================
    // TESTE 5: Amp×γ para zeros 100-1000
    // ==========================================
    printf("===== TESTE 5: Amp×γ PARA ZEROS 100-1000 =====\n\n");
    
    // Recalcular espectro de θ(x)-x com 5000 amostras
    int ns=5000;
    double tm=log(1e5), tM=log((double)N);
    double ds=(tM-tm)/ns;
    
    std::vector<double> R(ns);
    {
        double th=0; int si=0;
        std::vector<long long> sx(ns+1);
        std::vector<double> thetav(ns+1,0);
        for(int i=0;i<=ns;i++){sx[i]=(long long)exp(tm+i*ds);if(sx[i]>N)sx[i]=N;}
        si=0;
        for(long long n=2;n<=N&&si<=ns;n++){
            if(is_p[n])th+=log((double)n);
            while(si<=ns&&n>=sx[si]){thetav[si]=th;si++;}
        }
        while(si<=ns){thetav[si]=th;si++;}
        for(int i=0;i<ns;i++){
            double t=tm+i*ds;
            R[i]=(thetav[i]-exp(t))*exp(-t/2);
        }
        double mr=0;for(auto r:R)mr+=r;mr/=ns;
        for(auto&r:R)r-=mr;
    }
    
    // Medir amplitude em zeros 1-10, 100, 200, 500, 1000
    int zi_test[] = {0,1,2,4,9,49,99,199,499,999};
    int n_zi = 10;
    
    printf("  #     | γ        | Amplitude | Amp×γ\n");
    printf("  ------|----------|-----------|------\n");
    
    for(int t=0; t<n_zi; t++){
        int zi = zi_test[t];
        if(zi >= NZ) break;
        double g = zeros[zi];
        double bp = 0;
        for(double gg=g-0.3;gg<=g+0.3;gg+=0.01){
            double f=gg/(2*M_PI),re=0,im=0;
            for(int j=0;j<ns;j++){
                double a=2*M_PI*f*j*ds;
                re+=R[j]*cos(a);im+=R[j]*sin(a);
            }
            double p=sqrt(re*re+im*im);
            if(p>bp)bp=p;
        }
        printf("  %5d | %8.2f | %9.2f | %6.1f\n", zi+1, g, bp, bp*g);
    }
    printf("\n  Se Amp×γ ≈ constante → decaimento 1/γ confirmado até γ~1000\n");
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Reconstrução θ com 10K zeros melhora significativamente\n");
    printf("escala: 5×10⁸, 10000 zeros Odlyzko\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
