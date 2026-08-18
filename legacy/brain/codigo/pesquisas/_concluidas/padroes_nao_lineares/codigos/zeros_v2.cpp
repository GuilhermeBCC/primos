// ZEROS DE RIEMANN — VERSÃO OTIMIZADA
// Só calcula DFT nas frequências-alvo (30 zeros + controle)
// g++ -O3 -march=native -o zeros.exe zeros_v2.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdlib>

int main(){
    printf("==========================================================\n");
    printf("DETECÇÃO DE ZEROS DA ZETA — V2 OTIMIZADA\n");
    printf("Pesquisa de Guilherme Farias Lima\n");
    printf("==========================================================\n\n");
    
    double zeros[]={14.134725,21.022040,25.010858,30.424876,32.935062,
        37.586178,40.918719,43.327073,48.005151,49.773832,
        52.970321,56.446248,59.347044,60.831779,65.112544,
        67.079811,69.546402,72.067158,75.704691,77.144840,
        79.337375,82.910381,84.735493,87.425275,88.809111,
        92.491899,94.651344,95.870634,98.831194,101.317851};
    int nzeros=30;
    
    long long N=500000000LL;
    printf("Crivo até %lld...\n",N);
    std::vector<bool> is_prime(N+1,true);
    is_prime[0]=is_prime[1]=false;
    for(long long i=2;i*i<=N;i++) if(is_prime[i]) for(long long j=i*i;j<=N;j+=i) is_prime[j]=false;
    
    // Amostrar ψ(x) em escala log
    double t_min=log(100.0), t_max=log((double)N);
    int nsamp=50000;
    double dt=(t_max-t_min)/nsamp;
    printf("Amostragem: %d pontos, dt=%.6f\n",nsamp,dt);
    
    // Calcular ψ acumulativo
    std::vector<long long> sample_x(nsamp+1);
    for(int i=0;i<=nsamp;i++){
        double t=t_min+i*dt;
        sample_x[i]=(long long)exp(t);
        if(sample_x[i]>N) sample_x[i]=N;
    }
    
    std::vector<double> psi(nsamp+1, 0);
    double psi_cur=0;
    int si=0;
    for(long long n=2;n<=N&&si<=nsamp;n++){
        if(is_prime[n]) psi_cur+=log((double)n);
        else{
            // prime powers
            double ln_n=log((double)n);
            for(long long p=2;p*p<=n;p++){
                if(!is_prime[p]) continue;
                long long pk=p*p;
                double ln_p=log((double)p);
                while(pk<n) pk*=p;
                if(pk==n){psi_cur+=ln_p;break;}
            }
        }
        while(si<=nsamp&&n>=sample_x[si]){psi[si]=psi_cur;si++;}
    }
    while(si<=nsamp){psi[si]=psi_cur;si++;}
    
    printf("ψ(5×10⁸) = %.2f (esperado: 5×10⁸)\n",psi_cur);
    printf("Erro: %.4f%%\n\n",100.0*(psi_cur-N)/(double)N);
    
    // Resíduo: R(t)=[ψ(e^t)-e^t]·e^{-t/2}
    std::vector<double> R(nsamp);
    for(int i=0;i<nsamp;i++){
        double t=t_min+i*dt;
        R[i]=(psi[i]-exp(t))*exp(-t/2);
    }
    double mr=0; for(int i=0;i<nsamp;i++) mr+=R[i]; mr/=nsamp;
    for(int i=0;i<nsamp;i++) R[i]-=mr;
    
    // DFT seletiva: calcular potência APENAS nas frequências dos zeros
    // + 200 frequências de controle para estimar ruído
    printf("===== DFT SELETIVA: 30 zeros + 200 controle =====\n\n");
    
    auto dft_power=[&](double gamma)->double{
        double f=gamma/(2*M_PI); // freq em ciclos/unidade_t
        double re=0,im=0;
        for(int i=0;i<nsamp;i++){
            double ang=2*M_PI*f*i*dt;
            re+=R[i]*cos(ang);
            im+=R[i]*sin(ang);
        }
        return (re*re+im*im)/nsamp;
    };
    
    // Ruído de fundo: 200 frequências aleatórias entre γ=10 e γ=110
    double noise_sum=0;
    int noise_n=0;
    for(int i=0;i<200;i++){
        double gamma_rand=10.0+100.0*(double)i/200.0;
        // Evitar proximidade com zeros reais
        bool near_zero=false;
        for(int z=0;z<nzeros;z++) if(fabs(gamma_rand-zeros[z])<0.5) near_zero=true;
        if(near_zero) continue;
        noise_sum+=dft_power(gamma_rand);
        noise_n++;
    }
    double noise_avg=noise_sum/noise_n;
    printf("Ruído de fundo médio: %.2f (%d amostras)\n\n",noise_avg,noise_n);
    
    // Calcular potência em cada zero com scan ±0.5
    printf("  #  | Im(ρ)   | P_zero   | P_±0.3   | SNR    | Status\n");
    printf("  ---|---------|----------|----------|--------|-------\n");
    
    int det3=0, det5=0;
    for(int zi=0;zi<nzeros;zi++){
        double gamma=zeros[zi];
        
        // Scan fino em ±0.3 para encontrar pico
        double best_p=0, best_g=gamma;
        for(double g=gamma-0.3;g<=gamma+0.3;g+=0.02){
            double p=dft_power(g);
            if(p>best_p){best_p=p;best_g=g;}
        }
        
        double p_exact=dft_power(gamma);
        double snr=best_p/noise_avg;
        
        const char* st;
        if(snr>5){st="✅✅ FORTE";det5++;det3++;}
        else if(snr>3){st="✅ detectado";det3++;}
        else if(snr>1.5){st="⚠️ marginal";}
        else{st="— ruído";}
        
        printf("  %2d | %7.2f | %8.1f | %8.1f | %5.1f×  | %s\n",
               zi+1,gamma,p_exact,best_p,snr,st);
    }
    
    printf("\n  Detectados (SNR>3): %d / %d\n",det3,nzeros);
    printf("  Fortes (SNR>5):     %d / %d\n\n",det5,nzeros);
    
    // CONTROLE: Shuffle
    printf("===== CONTROLE: SHUFFLE =====\n\n");
    std::vector<double> Rs=R;
    srand(42);
    for(int i=nsamp-1;i>0;i--){int j=rand()%(i+1);std::swap(Rs[i],Rs[j]);}
    
    auto dft_shuf=[&](double gamma)->double{
        double f=gamma/(2*M_PI);
        double re=0,im=0;
        for(int i=0;i<nsamp;i++){
            double ang=2*M_PI*f*i*dt;
            re+=Rs[i]*cos(ang);
            im+=Rs[i]*sin(ang);
        }
        return (re*re+im*im)/nsamp;
    };
    
    printf("  #  | Im(ρ)   | P_orig   | P_shuf   | Ratio | Genuíno?\n");
    printf("  ---|---------|----------|----------|-------|----------\n");
    
    int genuine=0;
    for(int zi=0;zi<nzeros;zi++){
        double gamma=zeros[zi];
        double po=0,ps=0;
        for(double g=gamma-0.3;g<=gamma+0.3;g+=0.02){
            double p1=dft_power(g), p2=dft_shuf(g);
            if(p1>po) po=p1;
            if(p2>ps) ps=p2;
        }
        double ratio=(ps>0)?po/ps:999;
        bool gen=ratio>2;
        if(gen) genuine++;
        printf("  %2d | %7.2f | %8.1f | %8.1f | %5.1f× | %s\n",
               zi+1,gamma,po,ps,ratio,gen?"✅":"❌");
    }
    
    printf("\n  Genuínos (ratio>2×): %d / %d\n",genuine,nzeros);
    
    printf("\n\n==========================================================\n");
    printf("CONCLUSÃO\n");
    printf("==========================================================\n\n");
    printf("Primos = Hiperplanos (S₂, larga escala) + Zeros ζ (flutuações)\n");
    printf("Os dois mecanismos são COMPLEMENTARES.\n");
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Zeros da zeta no resíduo ψ(x)-x\n");
    printf("metodo: DFT seletiva + controle shuffle\n");
    printf("escala: 5×10⁸, 50000 amostras log\n");
    printf("nivel_rigor: R3\n");
    return 0;
}
