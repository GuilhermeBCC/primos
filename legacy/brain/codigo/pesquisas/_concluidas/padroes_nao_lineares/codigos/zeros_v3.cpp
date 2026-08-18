// ZEROS DE RIEMANN — V3 RÁPIDA
// Usa θ(x) = Σ ln(p) [sem prime powers] + DFT seletiva
// g++ -O3 -march=native -o zeros.exe zeros_v3.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdlib>

int main(){
    printf("==========================================================\n");
    printf("ZEROS DA ZETA NO RESÍDUO DOS HIPERPLANOS — V3\n");
    printf("==========================================================\n\n");
    
    double zz[]={14.134725,21.022040,25.010858,30.424876,32.935062,
        37.586178,40.918719,43.327073,48.005151,49.773832,
        52.970321,56.446248,59.347044,60.831779,65.112544,
        67.079811,69.546402,72.067158,75.704691,77.144840,
        79.337375,82.910381,84.735493,87.425275,88.809111,
        92.491899,94.651344,95.870634,98.831194,101.317851};
    int NZ=30;
    
    long long N=500000000LL;
    printf("Crivo até %lld...\n",N);
    std::vector<bool> is_p(N+1,true); is_p[0]=is_p[1]=false;
    for(long long i=2;i*i<=N;i++) if(is_p[i]) for(long long j=i*i;j<=N;j+=i) is_p[j]=false;
    
    // θ(x) = Σ_{p≤x} ln(p) — muito mais rápido que ψ
    // θ(x) ~ x (PNT), resíduo θ(x)-x tem mesmos zeros que ψ(x)-x
    printf("Calculando θ(x) e amostrando em log-space...\n");
    
    double t_min=log(1000.0), t_max=log((double)N);
    int nsamp=30000;
    double dt=(t_max-t_min)/nsamp;
    
    std::vector<long long> sx(nsamp+1);
    for(int i=0;i<=nsamp;i++){
        sx[i]=(long long)exp(t_min+i*dt);
        if(sx[i]>N) sx[i]=N;
    }
    
    std::vector<double> theta(nsamp+1,0);
    double th=0; int si=0;
    for(long long n=2;n<=N&&si<=nsamp;n++){
        if(is_p[n]) th+=log((double)n);
        while(si<=nsamp&&n>=sx[si]){theta[si]=th;si++;}
    }
    while(si<=nsamp){theta[si]=th;si++;}
    
    printf("θ(5×10⁸) = %.2f vs 5×10⁸ = %.2f\n",th,(double)N);
    printf("Erro: %.6f%%\n\n",100.0*(th-N)/(double)N);
    
    // R(t) = [θ(e^t) - e^t] / √(e^t)
    std::vector<double> R(nsamp);
    for(int i=0;i<nsamp;i++){
        double t=t_min+i*dt;
        R[i]=(theta[i]-exp(t))*exp(-t/2);
    }
    double mr=0; for(auto r:R) mr+=r; mr/=nsamp;
    for(auto&r:R) r-=mr;
    
    // DFT seletiva
    auto dft=[&](double gamma)->double{
        double f=gamma/(2*M_PI), re=0, im=0;
        for(int i=0;i<nsamp;i++){
            double a=2*M_PI*f*i*dt;
            re+=R[i]*cos(a); im+=R[i]*sin(a);
        }
        return(re*re+im*im)/nsamp;
    };
    
    printf("===== DFT SELETIVA =====\n\n");
    
    // Ruído de fundo
    double noise=0; int nc=0;
    for(int i=0;i<300;i++){
        double g=5.0+115.0*i/300.0;
        bool near=false;
        for(int z=0;z<NZ;z++) if(fabs(g-zz[z])<0.5) near=true;
        if(near) continue;
        noise+=dft(g); nc++;
    }
    noise/=nc;
    printf("Ruído médio: %.2f (%d amostras)\n\n",noise,nc);
    
    // Scan cada zero
    printf("  #  | γ_teo   | γ_det   | Δγ     | Potência | SNR    | Status\n");
    printf("  ---|---------|---------|--------|----------|--------|-------\n");
    
    int d3=0,d5=0,d10=0;
    for(int zi=0;zi<NZ;zi++){
        double g=zz[zi], bp=0, bg=g;
        for(double gg=g-0.2;gg<=g+0.2;gg+=0.01){
            double p=dft(gg);
            if(p>bp){bp=p;bg=gg;}
        }
        double snr=bp/noise;
        if(snr>3)d3++; if(snr>5)d5++; if(snr>10)d10++;
        const char*st=snr>10?"✅✅✅ MUITO FORTE":snr>5?"✅✅ FORTE":snr>3?"✅ detectado":snr>1.5?"⚠️ marginal":"— ruído";
        printf("  %2d | %7.2f | %7.2f | %+5.2f | %8.1f | %5.1f×  | %s\n",
               zi+1,g,bg,bg-g,bp,snr,st);
    }
    printf("\n  SNR > 3:  %d/%d detectados\n",d3,NZ);
    printf("  SNR > 5:  %d/%d fortes\n",d5,NZ);
    printf("  SNR > 10: %d/%d muito fortes\n\n",d10,NZ);
    
    // CONTROLE: Shuffle
    printf("===== CONTROLE SHUFFLE =====\n\n");
    std::vector<double> Rs=R;
    srand(42);
    for(int i=nsamp-1;i>0;i--){int j=rand()%(i+1);std::swap(Rs[i],Rs[j]);}
    
    auto dft_s=[&](double gamma)->double{
        double f=gamma/(2*M_PI),re=0,im=0;
        for(int i=0;i<nsamp;i++){
            double a=2*M_PI*f*i*dt;
            re+=Rs[i]*cos(a);im+=Rs[i]*sin(a);
        }
        return(re*re+im*im)/nsamp;
    };
    
    printf("  #  | γ       | P_orig   | P_shuf   | Ratio  | Genuíno?\n");
    printf("  ---|---------|----------|----------|--------|----------\n");
    int gen=0;
    for(int zi=0;zi<NZ;zi++){
        double g=zz[zi],po=0,ps=0;
        for(double gg=g-0.2;gg<=g+0.2;gg+=0.01){
            double p1=dft(gg),p2=dft_s(gg);
            if(p1>po)po=p1; if(p2>ps)ps=p2;
        }
        double rat=(ps>0)?po/ps:999;
        bool ok=rat>2;if(ok)gen++;
        printf("  %2d | %7.2f | %8.1f | %8.1f | %5.1f×  | %s\n",
               zi+1,g,po,ps,rat,ok?"✅":"❌");
    }
    printf("\n  Genuínos (ratio>2×): %d / %d\n",gen,NZ);
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Zeros da zeta no resíduo θ(x)-x\n");
    printf("escala: 5×10⁸, 30000 amostras\n");
    printf("nivel_rigor: R3\n");
    return 0;
}
