// FRONTEIRA: Zeros da Zeta × Convergência de S₂(d)
// Pesquisa de Guilherme Farias Lima
// 2026-05-12
//
// PERGUNTA: O erro de 0.1% entre S₂_empírico e S₂_teórico OSCILA
// com as frequências dos zeros da zeta?
//
// TEORIA:
//   S₂(d) teórico é um produto INFINITO (assintótico).
//   S₂(d) empírico mede π₂(N,d) / li₂(N).
//   O resíduo ε(N,d) = S₂_emp - S₂_teo deveria oscilar como:
//     ε(N,d) ~ Σ_ρ c_ρ · N^(ρ-1) / ρ
//   Se ρ = 1/2 + iγ, então N^(ρ-1) = N^(-1/2) · e^{iγ·ln(N)}
//   → oscilações em ln(N) com frequência γ/(2π)
//
// TESTE 1: Medir S₂(d=2) em múltiplas escalas e detectar oscilações
// TESTE 2: Medir S₂(d) para múltiplos d numa escala fixa e detectar
//          periodicidade do RESÍDUO com respeito a ln(d)
// TESTE 3: Number Variance Σ²(L) vs L — o desvio de linearidade oscila?
//
// g++ -O3 -march=native -o zeros_s2.exe zeros_s2_modulacao.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <numeric>

// Crivo simples
std::vector<bool> sieve(long long N){
    std::vector<bool> is_p(N+1,true);
    is_p[0]=is_p[1]=false;
    for(long long i=2;i*i<=N;i++) if(is_p[i]) for(long long j=i*i;j<=N;j+=i) is_p[j]=false;
    return is_p;
}

// li₂(N) = ∫₂ᴺ dt/ln²(t) via Simpson
double li2(double N){
    int steps=10000;
    double a=2.0, b=N, h=(b-a)/steps, sum=0;
    for(int i=0;i<=steps;i++){
        double x=a+i*h;
        double f=1.0/(log(x)*log(x));
        sum += f * (i==0||i==steps ? 1 : (i%2==1 ? 4 : 2));
    }
    return sum*h/3.0;
}

// S₂ teórico via Hardy-Littlewood
double s2_teo(int d, const std::vector<int>& primes_small){
    if(d%2!=0) return 0;
    double prod=1;
    for(int p : primes_small){
        if(p<=2) continue;
        if(d%p==0) prod *= (double)(p-1)/(p-2);
        else prod *= 1.0 - 1.0/((double)(p-1)*(p-1));
    }
    return 2*prod;
}

int main(){
    printf("==========================================================\n");
    printf("ZEROS DA ZETA × CONVERGÊNCIA DE S₂(d)\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    // Primeiros 30 zeros
    double zz[]={14.134725,21.022040,25.010858,30.424876,32.935062,
        37.586178,40.918719,43.327073,48.005151,49.773832,
        52.970321,56.446248,59.347044,60.831779,65.112544,
        67.079811,69.546402,72.067158,75.704691,77.144840,
        79.337375,82.910381,84.735493,87.425275,88.809111,
        92.491899,94.651344,95.870634,98.831194,101.317851};
    int NZ=30;
    
    // Primos pequenos para S₂
    std::vector<int> sp;
    {auto s=sieve(100000);for(int i=2;i<=100000;i++) if(s[i]) sp.push_back(i);}
    
    // ==========================================
    // TESTE 1: S₂(d=2) em múltiplas escalas N
    // ==========================================
    printf("===== TESTE 1: S₂(2) vs N =====\n\n");
    
    long long N_max = 500000000LL;
    auto is_p = sieve(N_max);
    
    // Medir S₂(2) em muitos pontos
    int n_points = 200;
    double ln_min = log(1e6), ln_max = log((double)N_max);
    double dln = (ln_max - ln_min) / n_points;
    
    // Pré-calcular contagens cumulativas de twin primes
    std::vector<long long> twin_count(N_max+1, 0);
    long long tc = 0;
    for(long long n=3; n<=N_max-2; n++){
        if(is_p[n] && is_p[n+2]) tc++;
        twin_count[n] = tc;
    }
    for(long long n=N_max-1; n<=N_max; n++) twin_count[n] = tc;
    
    double s2_twin = s2_teo(2, sp);
    printf("S₂(2) teórico = %.6f\n\n", s2_twin);
    
    std::vector<double> t_vals, residuals;
    
    printf("  N         | π₂(N) | S₂_emp    | S₂_teo    | Resíduo\n");
    printf("  ----------|-------|-----------|-----------|--------\n");
    
    for(int i=0; i<=n_points; i++){
        double t = ln_min + i*dln;
        long long N = (long long)exp(t);
        if(N > N_max) N = N_max;
        if(N < 10) continue;
        
        long long tw = twin_count[N];
        double li = li2((double)N);
        double s2_emp = (double)tw / li;
        double res = s2_emp - s2_twin;
        
        t_vals.push_back(t);
        residuals.push_back(res);
        
        if(i%25==0)
            printf("  %10lld | %5lld | %9.6f | %9.6f | %+.6f\n",
                   N, tw, s2_emp, s2_twin, res);
    }
    
    printf("\n%d pontos amostrados.\n\n", (int)t_vals.size());
    
    // DFT do resíduo nas frequências dos zeros
    int np = (int)residuals.size();
    double mean_r = 0;
    for(auto r:residuals) mean_r+=r;
    mean_r /= np;
    for(auto& r:residuals) r -= mean_r;
    
    // Ruído de fundo
    double noise = 0; int nc = 0;
    for(int i=0; i<500; i++){
        double g = 5.0 + 110.0*i/500.0;
        bool near=false;
        for(int z=0;z<NZ;z++) if(fabs(g-zz[z])<0.5) near=true;
        if(near) continue;
        double f = g/(2*M_PI), re=0, im=0;
        for(int j=0;j<np;j++){
            double a=2*M_PI*f*j*dln;
            re+=residuals[j]*cos(a); im+=residuals[j]*sin(a);
        }
        noise += (re*re+im*im)/np;
        nc++;
    }
    noise /= nc;
    
    printf("===== S₂(2) RESÍDUO: ESPECTRO =====\n\n");
    printf("Ruído médio: %.2e (%d amostras)\n\n", noise, nc);
    printf("  #  | γ_zero  | Potência   | SNR    | Status\n");
    printf("  ---|---------|------------|--------|-------\n");
    
    int det3=0, det5=0;
    std::vector<double> snrs;
    for(int zi=0; zi<NZ; zi++){
        double g=zz[zi], bp=0;
        for(double gg=g-0.3; gg<=g+0.3; gg+=0.01){
            double f=gg/(2*M_PI), re=0, im=0;
            for(int j=0;j<np;j++){
                double a=2*M_PI*f*j*dln;
                re+=residuals[j]*cos(a); im+=residuals[j]*sin(a);
            }
            double p=(re*re+im*im)/np;
            if(p>bp) bp=p;
        }
        double snr=bp/noise;
        snrs.push_back(snr);
        if(snr>3) det3++; if(snr>5) det5++;
        const char* st = snr>10?"✅✅✅":snr>5?"✅✅":snr>3?"✅":snr>1.5?"⚠️":"—";
        printf("  %2d | %7.2f | %10.2e | %5.1f×  | %s\n",
               zi+1, g, bp, snr, st);
    }
    printf("\n  Detectados (SNR>3): %d/%d\n", det3, NZ);
    printf("  Fortes (SNR>5):     %d/%d\n\n", det5, NZ);
    
    // ==========================================
    // TESTE 2: S₂(d) para múltiplos d, resíduo em função de d
    // ==========================================
    printf("===== TESTE 2: S₂(d) MULTI-d EM N=10⁸ =====\n\n");
    
    long long N2 = 100000000LL;
    
    // Contar pares à distância d para d=2,4,6,...,200
    int max_d = 200;
    std::vector<long long> pair_count(max_d+1, 0);
    for(long long n=2; n<=N2-max_d; n++){
        if(!is_p[n]) continue;
        for(int d=2; d<=max_d; d+=2){
            if(n+d <= N2 && is_p[n+d]) pair_count[d]++;
        }
    }
    
    double li2_N2 = li2((double)N2);
    
    printf("  d   | Pares    | S₂_emp  | S₂_teo  | Resíduo\n");
    printf("  ----|----------|---------|---------|--------\n");
    
    std::vector<int> d_vals;
    std::vector<double> res_d;
    
    for(int d=2; d<=max_d; d+=2){
        double s_emp = (double)pair_count[d] / li2_N2;
        double s_teo = s2_teo(d, sp);
        double res = s_emp - s_teo;
        d_vals.push_back(d);
        res_d.push_back(res);
        
        if(d<=20 || d%10==0)
            printf("  %3d | %8lld | %7.4f | %7.4f | %+.4f\n",
                   d, pair_count[d], s_emp, s_teo, res);
    }
    
    // Estatísticas do resíduo
    double mean_res=0, var_res=0;
    for(auto r:res_d) mean_res+=r;
    mean_res /= res_d.size();
    for(auto r:res_d) var_res+=(r-mean_res)*(r-mean_res);
    var_res /= res_d.size();
    
    printf("\n  Resíduo: mean=%.6f, std=%.6f\n", mean_res, sqrt(var_res));
    printf("  Resíduo relativo: %.3f%%\n\n", 100*sqrt(var_res)/s2_twin);
    
    // Autocorrelação do resíduo com respeito a d
    printf("===== AUTOCORRELAÇÃO DO RESÍDUO DE S₂ =====\n\n");
    int nr = (int)res_d.size();
    double var_r2 = 0;
    for(auto r:res_d) var_r2 += r*r;
    var_r2 /= nr;
    
    printf("  Lag | Autocorr\n");
    printf("  ----|--------\n");
    for(int lag=1; lag<=10; lag++){
        double ac=0;
        int cnt=0;
        for(int i=0; i<nr-lag; i++){
            ac += res_d[i]*res_d[i+lag];
            cnt++;
        }
        ac /= cnt;
        printf("  %3d | %+.4f (%.1f%%)\n", lag*2, ac/var_r2, 100*ac/var_r2);
    }
    
    // ==========================================
    // TESTE 3: Σ²(L) — desvio de linearidade
    // ==========================================
    printf("\n===== TESTE 3: Σ²(L) DESVIO DE LINEARIDADE =====\n\n");
    
    // Contar primos em janelas para múltiplos L
    long long base = 100000000LL;
    long long end = 500000000LL;
    
    // Normalizar gaps
    std::vector<double> norm_gaps;
    long long prev = -1;
    for(long long n=base; n<=end; n++){
        if(is_p[n]){
            if(prev > 0){
                double mean_gap = log((double)n);
                norm_gaps.push_back((double)(n-prev)/mean_gap);
            }
            prev = n;
        }
    }
    printf("  %d gaps normalizados em [%lld, %lld]\n\n", (int)norm_gaps.size(), base, end);
    
    // Σ²(L) para L de 1 a 100
    printf("  L   | Σ²(L)   | L×c     | Desvio   | Desvio%%\n");
    printf("  ----|---------|---------|----------|--------\n");
    
    double c_fit = 0.60;
    std::vector<double> deviations;
    std::vector<double> L_log;
    
    for(int L=1; L<=100; L++){
        // Contar em janelas de tamanho L
        int ng = (int)norm_gaps.size();
        int n_win = ng / L;
        if(n_win < 100) break;
        
        double mean_count=0, var_count=0;
        std::vector<double> counts(n_win);
        for(int w=0; w<n_win; w++){
            double sum=0;
            for(int i=w*L; i<(w+1)*L && i<ng; i++) sum+=1;
            counts[w] = sum;
            mean_count += sum;
        }
        mean_count /= n_win;
        for(auto c:counts) var_count += (c-mean_count)*(c-mean_count);
        var_count /= n_win;
        
        double sigma2 = var_count;
        double linear = c_fit * L;
        double dev = sigma2 - linear;
        
        deviations.push_back(dev);
        L_log.push_back(log((double)L));
        
        if(L<=10 || L%10==0)
            printf("  %3d | %7.3f | %7.3f | %+7.3f  | %+.1f%%\n",
                   L, sigma2, linear, dev, 100*dev/linear);
    }
    
    // DFT do desvio
    printf("\n===== ESPECTRO DO DESVIO Σ²(L)-cL =====\n\n");
    int nd = (int)deviations.size();
    double d_mean=0;
    for(auto d:deviations) d_mean+=d;
    d_mean /= nd;
    for(auto& d:deviations) d -= d_mean;
    
    // Scan em frequências dos zeros
    double d_noise=0; int d_nc=0;
    for(int i=0;i<200;i++){
        double g=5.0+110.0*i/200.0;
        bool near=false;
        for(int z=0;z<NZ;z++) if(fabs(g-zz[z])<0.5) near=true;
        if(near) continue;
        double f=g/(2*M_PI), re=0, im=0;
        for(int j=0;j<nd;j++){
            re+=deviations[j]*cos(2*M_PI*f*j*1.0);
            im+=deviations[j]*sin(2*M_PI*f*j*1.0);
        }
        d_noise += (re*re+im*im)/nd;
        d_nc++;
    }
    d_noise /= d_nc;
    
    printf("  #  | γ_zero  | SNR     | Status\n");
    printf("  ---|---------|---------|-------\n");
    int d3_sigma=0;
    for(int zi=0;zi<std::min(NZ,15);zi++){
        double g=zz[zi], bp=0;
        for(double gg=g-0.5;gg<=g+0.5;gg+=0.02){
            double f=gg/(2*M_PI), re=0, im=0;
            for(int j=0;j<nd;j++){
                re+=deviations[j]*cos(2*M_PI*f*j*1.0);
                im+=deviations[j]*sin(2*M_PI*f*j*1.0);
            }
            double p=(re*re+im*im)/nd;
            if(p>bp) bp=p;
        }
        double snr=bp/d_noise;
        if(snr>3) d3_sigma++;
        printf("  %2d | %7.2f | %5.1f×  | %s\n",
               zi+1, g, snr, snr>3?"✅":"—");
    }
    printf("\n  Detectados em Σ²: %d / %d\n", d3_sigma, std::min(NZ,15));
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Zeros da zeta modulam convergência de S₂(d)\n");
    printf("escala: 5×10⁸\n");
    printf("nivel_rigor: R2 (3 testes independentes)\n");
    
    return 0;
}
