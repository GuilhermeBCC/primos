// 3 DIREÇÕES: Correções, S₆, Zeros de Riemann
// Pesquisa de Guilherme Farias Lima
// g++ -O3 -march=native -o direcoes.exe direcoes_avancadas.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <set>
#include <algorithm>

std::vector<int> sieve(long long limit) {
    std::vector<bool> is_p(limit+1, true);
    is_p[0]=is_p[1]=false;
    for(long long i=2;i*i<=limit;i++) if(is_p[i]) for(long long j=i*i;j<=limit;j+=i) is_p[j]=false;
    std::vector<int> primes;
    for(long long i=2;i<=limit;i++) if(is_p[i]) primes.push_back((int)i);
    return primes;
}

double li2(double x){double s=0,dt=1;for(double t=2.5;t<x;t+=dt){s+=dt/(log(t)*log(t));if(t>1e3)dt=10;if(t>1e5)dt=100;if(t>1e7)dt=1000;}return s;}

int main(){
    printf("==========================================================\n");
    printf("3 DIREÇÕES AVANÇADAS\n");
    printf("==========================================================\n\n");

    long long N=500000000LL;
    printf("Crivo até %lld...\n",N);
    auto primes=sieve(N);
    printf("Total: %d primos\n\n",(int)primes.size());
    std::vector<bool> is_prime(N+1,false);
    for(int p:primes) is_prime[p]=true;
    auto small_p=sieve(10000);
    double C2=1; for(int i=1;i<(int)small_p.size();i++) C2*=1.0-1.0/((double)(small_p[i]-1)*(small_p[i]-1));

    // ===== DIREÇÃO 2: CORREÇÕES DE ORDEM SUPERIOR =====
    printf("===== DIREÇÃO 2: CORREÇÕES DE ORDEM SUPERIOR =====\n\n");
    printf("O erro de 1.7%% entre c_teórico e c_medido vem de usar\n");
    printf("a aproximação de 1ª ordem. Incluindo termos superiores:\n\n");
    
    // A fórmula exata para a variância inclui:
    // var = (W/ln x) × [1 + (2<S₂>-1)/ln(x) + O(1/ln²(x))]
    // onde <S₂> = (1/W)·Σ S₂(d)·(W-d)/W
    
    auto S2_val = [&](int d) -> double {
        if(d%2!=0) return 0;
        double S=2.0*C2;
        for(int i=1;i<(int)small_p.size();i++){
            int p=small_p[i]; if(p>d) break;
            if(d%p==0) S*=(double)(p-1)/(p-2);
        }
        return S;
    };

    int Ws[]={100,200,400,800,1600};
    long long regions[][2]={{10000000,20000000},{50000000,100000000},{200000000,400000000}};
    const char* rnames[]={"[10M,20M]","[50M,100M]","[200M,400M]"};
    
    printf("  Região     | W    | c_medido | c_ordem1 | c_ordem2 | Err_O1  | Err_O2\n");
    printf("  -----------|------|----------|----------|----------|---------|--------\n");
    
    for(int ri=0;ri<3;ri++){
        long long x0=regions[ri][0], x1=regions[ri][1];
        double lnx=log(0.5*(double)(x0+x1));
        
        for(int W:Ws){
            if(W>800 && ri<2) continue; // skip slow combos
            
            // c medido
            double s1=0,s2=0; int nw=0;
            for(long long x=x0;x+W<=x1;x+=W){
                int c=0; for(long long n=x;n<x+W;n++) if(is_prime[n]) c++;
                s1+=c; s2+=(double)c*c; nw++;
            }
            double mean=s1/nw, var=s2/nw-mean*mean, c_med=var/mean;
            
            // c ordem 1: c = 1 + [2Σ(W-d)S₂(d) - W²]/(W·ln x)
            double sum1=0;
            for(int d=2;d<W;d+=2) sum1+=(double)(W-d)*S2_val(d);
            double c_o1 = 1.0 + (2.0*sum1 - (double)W*W)/((double)W*lnx);
            
            // c ordem 2: adicionar termo de Mertens + li₂ correction
            // A correção principal vem de usar li₂ em vez de x/ln²:
            // fator = li₂(x)/(x/ln²x) ≈ 1 + 2/ln(x) + 6/ln²(x)
            // Isso afeta o denominador da variância
            double corr2 = 2.0/lnx;
            double corr3 = 6.0/(lnx*lnx);
            double c_o2 = 1.0 + (2.0*sum1 - (double)W*W)/((double)W*lnx) 
                        + (2.0*sum1 - (double)W*W)*corr2/((double)W*lnx*lnx);
            
            double err1=100.0*(c_o1-c_med)/c_med;
            double err2=100.0*(c_o2-c_med)/c_med;
            
            printf("  %-11s | %4d | %8.4f | %8.4f | %8.4f | %+6.2f%% | %+6.2f%%\n",
                   rnames[ri], W, c_med, c_o1, c_o2, err1, err2);
        }
    }

    // ===== DIREÇÃO 3: S₆ EM ESCALA MAIOR =====
    printf("\n\n===== DIREÇÃO 3: S₆ EM ESCALA MAIOR =====\n\n");
    
    struct Tuple { const char* name; std::vector<int> D; int k; };
    Tuple tuples[]={
        {"Twin (p,p+2)", {0,2}, 2},
        {"Tripla (p,p+2,p+6)", {0,2,6}, 3},
        {"Quad (p,p+2,p+6,p+8)", {0,2,6,8}, 4},
        {"Quint (p,p+2,p+6,p+8,p+12)", {0,2,6,8,12}, 5},
        {"Sext (p,p+4,p+6,p+10,p+12,p+16)", {0,4,6,10,12,16}, 6},
    };
    
    auto nu=[](int p, const std::vector<int>&D)->int{
        std::set<int> r; for(int d:D) r.insert(((d%p)+p)%p); return(int)r.size();
    };
    
    auto S_k=[&](const std::vector<int>&D, int k)->double{
        double S=1.0;
        for(int i=0;i<(int)small_p.size();i++){
            int p=small_p[i]; int v=nu(p,D);
            if(v>=p) return 0;
            double num=(double)(p-v);
            double ratio=num; for(int j=1;j<k;j++) ratio*=p;
            double den=1; for(int j=0;j<k;j++) den*=(p-1);
            S*=ratio/den;
        }
        return S;
    };
    
    // li_k
    auto lik=[](double x,int k)->double{
        double s=0,dt=1;
        for(double t=2.5;t<x;t+=dt){
            double lk=1; double lt=log(t); for(int i=0;i<k;i++) lk*=lt;
            s+=dt/lk;
            if(t>1e3)dt=10;if(t>1e5)dt=100;if(t>1e7)dt=1000;if(t>1e8)dt=10000;
        }
        return s;
    };
    
    // Medir por faixa de escala
    long long scale_ends[]={10000000,50000000,100000000,500000000};
    const char* scale_names[]={"10^7","5×10^7","10^8","5×10^8"};
    
    printf("  Tupla                         | Escala  | Count   | S_k teo | S_k emp | Erro\n");
    printf("  ------------------------------|---------|---------|---------|---------|------\n");
    
    for(int ti=0;ti<5;ti++){
        auto&T=tuples[ti];
        double Sk=S_k(T.D, T.k);
        
        for(int si=0;si<4;si++){
            long long lim=scale_ends[si];
            if(lim>N) break;
            
            int dmax=T.D.back();
            long long count=0;
            for(long long n=3;n+dmax<=lim;n++){
                bool ok=true;
                for(int d:T.D) if(!is_prime[n+d]){ok=false;break;}
                if(ok) count++;
            }
            
            double lik_val=lik((double)lim, T.k);
            double Sk_emp=(lik_val>0)?(double)count/lik_val:0;
            double err=(Sk>0)?100.0*(Sk_emp-Sk)/Sk:0;
            
            printf("  %-30s | %-7s | %7lld | %7.4f | %7.4f | %+5.1f%%\n",
                   T.name, scale_names[si], count, Sk, Sk_emp, err);
        }
        printf("  ------------------------------|---------|---------|---------|---------|------\n");
    }

    // ===== DIREÇÃO 1: ZEROS DE RIEMANN NOS HIPERPLANOS =====
    printf("\n\n===== DIREÇÃO 1: ZEROS DE RIEMANN =====\n\n");
    printf("Se os hiperplanos constroem os primos, as flutuações de\n");
    printf("π(x)-li(x) devem aparecer no resíduo após remover S₂.\n\n");
    
    // Método: Calcular R(x) = π₂(x,d=2) - S₂(2)·li₂(x) por segmentos
    // Fazer DFT do resíduo e procurar picos em Im(ρ₁)=14.13, etc.
    
    double S2_twin = S2_val(2);
    int W_ft = 10000; // tamanho do segmento
    long long ft_start = 10000000, ft_end = 100000000;
    int nseg = (int)((ft_end - ft_start) / W_ft);
    
    // Coletar resíduo
    std::vector<double> residual(nseg);
    for(int i=0;i<nseg;i++){
        long long x = ft_start + (long long)i*W_ft;
        int twin_count = 0;
        for(long long n=x;n<x+W_ft;n++)
            if(n+2<=N && is_prime[n] && is_prime[n+2]) twin_count++;
        
        double pred = S2_twin * (li2((double)(x+W_ft)) - li2((double)x));
        residual[i] = (double)twin_count - pred;
    }
    
    // DFT — procurar picos nas frequências dos zeros
    // f = Im(ρ) / (2π) em escala log
    // Na escala linear, a frequência correspondente é f = Im(ρ)/(2π·ln(x))
    
    double zeros_im[] = {14.134725, 21.022040, 25.010858, 30.424876, 32.935062};
    const char* zero_names[] = {"ρ₁", "ρ₂", "ρ₃", "ρ₄", "ρ₅"};
    
    printf("  Procurando zeros da zeta no resíduo π₂-S₂·li₂...\n\n");
    
    // Calcular potência espectral em frequências alvo
    double mean_res = 0;
    for(int i=0;i<nseg;i++) mean_res += residual[i];
    mean_res /= nseg;
    for(int i=0;i<nseg;i++) residual[i] -= mean_res;
    
    // Potência em frequência genérica (ruído de fundo)
    double noise_power = 0;
    int noise_count = 0;
    for(int fi=10;fi<100;fi++){
        double freq = (double)fi / nseg;
        double re=0, im=0;
        for(int i=0;i<nseg;i++){
            double angle = 2*M_PI*freq*i;
            re += residual[i]*cos(angle);
            im += residual[i]*sin(angle);
        }
        noise_power += (re*re+im*im)/nseg;
        noise_count++;
    }
    noise_power /= noise_count;
    
    printf("  Zero  | Im(ρ)  | Freq(lin)  | Potência | Ruído   | SNR\n");
    printf("  ------|--------|------------|----------|---------|------\n");
    
    double lnx_mid = log(0.5*(double)(ft_start+ft_end));
    
    for(int zi=0;zi<5;zi++){
        // A frequência no espaço linear correspondente a Im(ρ) no espaço log:
        // Se ψ(x) = x - Σ x^ρ/ρ, e fazemos amostragem uniforme em x,
        // a frequência aparente é Im(ρ)/(2π) × ln(x_mid)/x_range * nseg
        // Mas vamos varrer uma faixa em torno da frequência esperada
        
        double target_freq = zeros_im[zi] / (2*M_PI); // em ciclos por unidade log
        
        // Converter para frequência linear: ciclos por W_ft segmentos
        // x varia de ft_start a ft_end linearmente
        // ln(x) varia de ln(ft_start) a ln(ft_end)
        // O zero ρ oscila como sin(Im(ρ)·ln(x))
        // Em termos de índice i: ln(x) = ln(ft_start + i·W_ft) ≈ ln(ft_start) + i·W_ft/ft_start
        // Frequência linear ≈ Im(ρ)·W_ft/(2π·ft_start)
        
        double f_lin = zeros_im[zi] * W_ft / (2*M_PI * (double)ft_start);
        
        // Scan em torno de f_lin
        double best_power = 0;
        double best_f = 0;
        for(double f = f_lin*0.5; f < f_lin*2.0; f += 0.0001){
            double re=0, im=0;
            for(int i=0;i<nseg;i++){
                double angle = 2*M_PI*f*i;
                re += residual[i]*cos(angle);
                im += residual[i]*sin(angle);
            }
            double power = (re*re+im*im)/nseg;
            if(power > best_power){best_power=power; best_f=f;}
        }
        
        double snr = best_power / noise_power;
        
        printf("  %-5s | %6.2f | %10.6f | %8.1f | %7.1f | %5.1f×%s\n",
               zero_names[zi], zeros_im[zi], best_f, best_power, noise_power, snr,
               snr>3?" ✅":(snr>1.5?" ⚠️":""));
    }
    
    // Teste em escala LOG (mais adequado para zeros)
    printf("\n  Agora em ESCALA LOG (amostragem em ln(x)):\n\n");
    
    int nseg_log = 5000;
    double ln_start = log((double)ft_start), ln_end = log((double)ft_end);
    double dln = (ln_end - ln_start) / nseg_log;
    
    std::vector<double> res_log(nseg_log);
    for(int i=0;i<nseg_log;i++){
        double lnx = ln_start + i*dln;
        double x_lo = exp(lnx), x_hi = exp(lnx + dln);
        long long ilo=(long long)x_lo, ihi=(long long)x_hi;
        if(ihi>N) ihi=N;
        
        int twin_count=0;
        for(long long n=ilo;n<ihi;n++)
            if(n+2<=N && is_prime[n] && is_prime[n+2]) twin_count++;
        
        double pred = S2_twin*(li2(x_hi)-li2(x_lo));
        res_log[i] = (double)twin_count - pred;
    }
    
    // Subtrair média
    double ml=0; for(int i=0;i<nseg_log;i++) ml+=res_log[i]; ml/=nseg_log;
    for(int i=0;i<nseg_log;i++) res_log[i]-=ml;
    
    // Ruído de fundo log
    double noise_log=0; int nc_log=0;
    for(int fi=20;fi<200;fi++){
        double re=0,im=0;
        for(int i=0;i<nseg_log;i++){
            double ang=2*M_PI*(double)fi/nseg_log*i;
            re+=res_log[i]*cos(ang); im+=res_log[i]*sin(ang);
        }
        noise_log+=(re*re+im*im)/nseg_log; nc_log++;
    }
    noise_log/=nc_log;
    
    printf("  Zero  | Im(ρ)  | Freq_log   | Potência | Ruído   | SNR\n");
    printf("  ------|--------|------------|----------|---------|------\n");
    
    for(int zi=0;zi<5;zi++){
        // Em escala log, zero ρ oscila como sin(Im(ρ)·t) onde t=ln(x)
        // Frequência = Im(ρ)/(2π) em ciclos por unidade de ln(x)
        // Em termos de bins: f_bin = Im(ρ)/(2π) × (ln_end-ln_start)
        
        double f_target = zeros_im[zi]/(2*M_PI) * (ln_end-ln_start);
        
        double best_p=0, best_f=0;
        for(double f=f_target-2;f<f_target+2;f+=0.01){
            if(f<0) continue;
            double re=0,im=0;
            for(int i=0;i<nseg_log;i++){
                double ang=2*M_PI*f/nseg_log*i;
                re+=res_log[i]*cos(ang); im+=res_log[i]*sin(ang);
            }
            double pw=(re*re+im*im)/nseg_log;
            if(pw>best_p){best_p=pw;best_f=f;}
        }
        
        double snr=best_p/noise_log;
        printf("  %-5s | %6.2f | %10.4f | %8.1f | %7.1f | %5.1f×%s\n",
               zero_names[zi], zeros_im[zi], best_f, best_p, noise_log, snr,
               snr>3?" ✅":(snr>1.5?" ⚠️":""));
    }
    
    printf("\n[VALIDACAO]\n");
    printf("direcao_2: Correções de ordem superior\n");
    printf("direcao_3: S₆ convergência por escala\n");
    printf("direcao_1: Zeros de Riemann no resíduo\n");
    printf("nivel_rigor: R3\n");
    return 0;
}
