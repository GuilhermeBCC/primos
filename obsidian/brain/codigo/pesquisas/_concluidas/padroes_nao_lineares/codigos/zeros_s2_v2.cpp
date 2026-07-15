// ZEROS × S₂: VERSÃO CORRIGIDA
// Pesquisa de Guilherme Farias Lima — 2026-05-12
// CORREÇÕES:
//   1. S₂ empírico: normalização correta π₂(N,d) × ln²(N) / N
//   2. Teste 3: Number Variance via contagem de PRIMOS, não gaps
//   3. Mais pontos para Teste 1 (1000 pontos em log-space)
// g++ -O3 -march=native -o zeros_s2_v2.exe zeros_s2_v2.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>

std::vector<bool> sieve(long long N){
    std::vector<bool> is_p(N+1,true);
    is_p[0]=is_p[1]=false;
    for(long long i=2;i*i<=N;i++) if(is_p[i]) for(long long j=i*i;j<=N;j+=i) is_p[j]=false;
    return is_p;
}

double li2(double N){
    int steps=10000;
    double a=2.0,b=N,h=(b-a)/steps,sum=0;
    for(int i=0;i<=steps;i++){
        double x=a+i*h, f=1.0/(log(x)*log(x));
        sum+=f*(i==0||i==steps?1:(i%2==1?4:2));
    }
    return sum*h/3.0;
}

double s2_teo(int d, const std::vector<int>& sp){
    if(d%2!=0) return 0;
    double prod=1;
    for(int p:sp){
        if(p<=2) continue;
        if(d%p==0) prod*=(double)(p-1)/(p-2);
        else prod*=1.0-1.0/((double)(p-1)*(p-1));
    }
    return 2*prod;
}

int main(){
    printf("==========================================================\n");
    printf("ZEROS × S₂ CORRIGIDO — V2\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    double zz[]={14.134725,21.022040,25.010858,30.424876,32.935062,
        37.586178,40.918719,43.327073,48.005151,49.773832,
        52.970321,56.446248,59.347044,60.831779,65.112544,
        67.079811,69.546402,72.067158,75.704691,77.144840,
        79.337375,82.910381,84.735493,87.425275,88.809111,
        92.491899,94.651344,95.870634,98.831194,101.317851};
    int NZ=30;
    
    std::vector<int> sp;
    {auto s=sieve(100000);for(int i=2;i<=100000;i++)if(s[i])sp.push_back(i);}
    
    long long N_max=500000000LL;
    auto is_p=sieve(N_max);
    
    // ==========================================
    // TESTE 1: S₂(2) residual via li₂ — 1000 pontos
    // ==========================================
    printf("===== TESTE 1: S₂(2) RESÍDUO vs ln(N), 1000 pontos =====\n\n");
    
    // Pré-calcular twin count
    std::vector<long long> tw_cum(N_max+1,0);
    {long long tc=0;
    for(long long n=3;n<=N_max-2;n++){
        if(is_p[n]&&is_p[n+2]) tc++;
        tw_cum[n]=tc;
    }
    for(long long n=N_max-1;n<=N_max;n++) tw_cum[n]=tc;}
    
    double s2_twin=s2_teo(2,sp);
    printf("S₂(2) teórico = %.6f\n\n",s2_twin);
    
    int np=1000;
    double ln_min=log(1e5), ln_max=log((double)N_max);
    double dln=(ln_max-ln_min)/np;
    
    std::vector<double> residuals(np);
    
    for(int i=0;i<np;i++){
        double t=ln_min+i*dln;
        long long N=(long long)exp(t);
        if(N>N_max)N=N_max;
        double li=li2((double)N);
        double s2_emp=(double)tw_cum[N]/li;
        residuals[i]=s2_emp-s2_twin;
    }
    
    // Remover tendência linear (o resíduo decai com 1/ln(N))
    // Fit: res = a + b*t
    double st=0,st2=0,sr=0,str=0;
    for(int i=0;i<np;i++){
        double t=ln_min+i*dln;
        st+=t; st2+=t*t; sr+=residuals[i]; str+=t*residuals[i];
    }
    double b_fit=(np*str-st*sr)/(np*st2-st*st);
    double a_fit=(sr-b_fit*st)/np;
    printf("Tendência: res = %.6f + %.6f * ln(N)\n",a_fit,b_fit);
    printf("Removendo tendência linear...\n\n");
    
    std::vector<double> res_detrend(np);
    for(int i=0;i<np;i++){
        double t=ln_min+i*dln;
        res_detrend[i]=residuals[i]-(a_fit+b_fit*t);
    }
    
    // DFT seletiva
    auto dft=[&](double gamma)->double{
        double f=gamma/(2*M_PI),re=0,im=0;
        for(int i=0;i<np;i++){
            double a=2*M_PI*f*i*dln;
            re+=res_detrend[i]*cos(a);im+=res_detrend[i]*sin(a);
        }
        return(re*re+im*im)/np;
    };
    
    // Ruído
    double noise=0;int nc=0;
    for(int i=0;i<500;i++){
        double g=5.0+110.0*i/500.0;
        bool near=false;
        for(int z=0;z<NZ;z++)if(fabs(g-zz[z])<0.5)near=true;
        if(near)continue;
        noise+=dft(g);nc++;
    }
    noise/=nc;
    
    printf("Ruído médio: %.2e (%d amostras)\n\n",noise,nc);
    printf("  #  | γ_zero  | Potência   | SNR    | Status\n");
    printf("  ---|---------|------------|--------|-------\n");
    
    int d3=0,d5=0;
    for(int zi=0;zi<NZ;zi++){
        double g=zz[zi],bp=0;
        for(double gg=g-0.3;gg<=g+0.3;gg+=0.01){
            double p=dft(gg);
            if(p>bp)bp=p;
        }
        double snr=bp/noise;
        if(snr>3)d3++; if(snr>5)d5++;
        const char*st=snr>10?"✅✅✅":snr>5?"✅✅":snr>3?"✅":snr>1.5?"⚠️":"—";
        if(zi<15||snr>3)
            printf("  %2d | %7.2f | %10.2e | %5.1f×  | %s\n",zi+1,g,bp,snr,st);
    }
    printf("\n  Detectados (SNR>3): %d/%d\n  Fortes (SNR>5):    %d/%d\n\n",d3,NZ,d5,NZ);
    
    // ==========================================
    // TESTE 2: Number Variance via contagem de primos REAL
    // ==========================================
    printf("===== TESTE 2: NUMBER VARIANCE Σ²(L) — CORRIGIDA =====\n\n");
    
    // Calcular contagem cumulativa de primos
    std::vector<long long> pi_cum(N_max+1,0);
    {long long cnt=0;
    for(long long n=0;n<=N_max;n++){
        if(n>=2 && is_p[n]) cnt++;
        pi_cum[n]=cnt;
    }}
    
    // Trabalhar em região [10⁸, 5×10⁸]
    long long base=100000000LL;
    double mean_gap_base=log((double)base);
    
    printf("  L   | W        | mean   | var     | var/mean | Σ²/L   | Δlog\n");
    printf("  ----|----------|--------|---------|----------|--------|------\n");
    
    std::vector<double> sigma2_vals, L_vals;
    
    for(int Li=1;Li<=80;Li++){
        double L=(double)Li;
        long long W=(long long)(L*mean_gap_base); // W = L × ⟨gap⟩
        if(W<2) continue;
        
        int n_win=0;
        double sum_count=0,sum_count2=0;
        
        for(long long x=base;x+W<=N_max;x+=W){
            long long cnt=pi_cum[x+W]-pi_cum[x];
            sum_count+=cnt;
            sum_count2+=cnt*cnt;
            n_win++;
        }
        if(n_win<100) break;
        
        double mean_c=sum_count/n_win;
        double var_c=sum_count2/n_win-mean_c*mean_c;
        double vm=var_c/mean_c;
        double s2L=var_c; // Σ²(L) ≈ var
        
        sigma2_vals.push_back(s2L);
        L_vals.push_back(L);
        
        if(Li<=10||Li%10==0)
            printf("  %3d | %8lld | %6.2f | %7.3f | %8.4f | %6.3f | \n",
                   Li,W,mean_c,var_c,vm,s2L/L);
    }
    
    // Fit Σ²(L) = a + c*L (linear)
    int ns=(int)sigma2_vals.size();
    double sL=0,sL2=0,sS=0,sLS=0;
    for(int i=0;i<ns;i++){
        sL+=L_vals[i]; sL2+=L_vals[i]*L_vals[i];
        sS+=sigma2_vals[i]; sLS+=L_vals[i]*sigma2_vals[i];
    }
    double c_slope=(ns*sLS-sL*sS)/(ns*sL2-sL*sL);
    double c_int=(sS-c_slope*sL)/ns;
    printf("\n  Fit linear: Σ²(L) = %.3f + %.4f × L\n",c_int,c_slope);
    printf("  c = var/mean ≈ %.4f\n\n",c_slope/(mean_gap_base));
    
    // Desvio de linearidade
    printf("===== DESVIO Σ²(L) - linear =====\n\n");
    std::vector<double> dev(ns);
    for(int i=0;i<ns;i++) dev[i]=sigma2_vals[i]-(c_int+c_slope*L_vals[i]);
    
    // Média e desvio
    double dev_mean=0;
    for(auto d:dev) dev_mean+=d;
    dev_mean/=ns;
    for(auto& d:dev) d-=dev_mean;
    
    // DFT do desvio nas frequências dos zeros
    auto dft2=[&](double gamma)->double{
        double f=gamma/(2*M_PI),re=0,im=0;
        for(int i=0;i<ns;i++){
            double a=2*M_PI*f*i*1.0;
            re+=dev[i]*cos(a);im+=dev[i]*sin(a);
        }
        return(re*re+im*im)/ns;
    };
    
    double noise2=0;int nc2=0;
    for(int i=0;i<200;i++){
        double g=5.0+110.0*i/200.0;
        bool near=false;
        for(int z=0;z<NZ;z++)if(fabs(g-zz[z])<0.5)near=true;
        if(near)continue;
        noise2+=dft2(g);nc2++;
    }
    noise2/=nc2;
    
    printf("  #  | γ_zero  | SNR     | Status\n");
    printf("  ---|---------|---------|-------\n");
    int d3_s=0;
    for(int zi=0;zi<std::min(NZ,15);zi++){
        double g=zz[zi],bp=0;
        for(double gg=g-0.5;gg<=g+0.5;gg+=0.02){
            double p=dft2(gg);
            if(p>bp)bp=p;
        }
        double snr=bp/noise2;
        if(snr>3)d3_s++;
        printf("  %2d | %7.2f | %5.1f×  | %s\n",zi+1,g,snr,snr>3?"✅":"—");
    }
    printf("\n  Zeros no desvio Σ²: %d / %d\n\n",d3_s,std::min(NZ,15));
    
    // ==========================================
    // TESTE 3: Correlação cruzada resíduo × amplitude do zero
    // ==========================================
    printf("===== TESTE 3: AMPLITUDE DOS ZEROS =====\n\n");
    
    // θ(x) já calculamos implicitamente. Usar π(x).
    // Resíduo de π(x): R(x) = π(x) - li(x)
    // Em x~5×10⁸, |R| ~ √x/ln(x) ~ 1000
    
    // Amplitude DFT para cada zero em θ(x) resíduo
    // (reproduzindo zeros_v3 mas medindo a AMPLITUDE)
    int ns2=5000;
    double t_min=log(1e5), t_max=log((double)N_max);
    double dt2=(t_max-t_min)/ns2;
    
    std::vector<double> R_theta(ns2);
    {double th=0;int si=0;
    std::vector<long long> sx(ns2+1);
    std::vector<double> theta(ns2+1,0);
    for(int i=0;i<=ns2;i++){sx[i]=(long long)exp(t_min+i*dt2);if(sx[i]>N_max)sx[i]=N_max;}
    si=0;
    for(long long n=2;n<=N_max&&si<=ns2;n++){
        if(is_p[n])th+=log((double)n);
        while(si<=ns2&&n>=sx[si]){theta[si]=th;si++;}
    }
    while(si<=ns2){theta[si]=th;si++;}
    for(int i=0;i<ns2;i++){
        double t=t_min+i*dt2;
        R_theta[i]=(theta[i]-exp(t))*exp(-t/2);
    }
    double mr=0;for(auto r:R_theta)mr+=r;mr/=ns2;
    for(auto&r:R_theta)r-=mr;
    }
    
    printf("  Amplitude dos 10 primeiros zeros no espectro de θ(x)-x:\n\n");
    printf("  #  | γ       | Amplitude | 1/γ     | Amp×γ\n");
    printf("  ---|---------|-----------|---------|------\n");
    
    for(int zi=0;zi<10;zi++){
        double g=zz[zi],bp=0;
        for(double gg=g-0.2;gg<=g+0.2;gg+=0.005){
            double f=gg/(2*M_PI),re=0,im=0;
            for(int j=0;j<ns2;j++){
                double a=2*M_PI*f*j*dt2;
                re+=R_theta[j]*cos(a);im+=R_theta[j]*sin(a);
            }
            double p=sqrt(re*re+im*im);
            if(p>bp)bp=p;
        }
        // Teoria: amplitude ~ 1/|ρ| = 1/sqrt(1/4+γ²) ≈ 1/γ para γ grande
        printf("  %2d | %7.2f | %9.2f | %7.4f | %6.2f\n",
               zi+1,g,bp,1.0/g,bp*g);
    }
    printf("\n  Se Amp×γ ≈ constante → amplitude segue 1/γ (fórmula explícita)\n");
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Zeros modulam S₂ e Σ²(L)\n");
    printf("escala: 5×10⁸, 1000 pontos\n");
    printf("nivel_rigor: R2\n");
    
    return 0;
}
