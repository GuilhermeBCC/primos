// DIAGNÓSTICO: A I.M. intra-spoke vem de ONDE?
//
// S₂ i.i.d. NÃO reproduz a I.M. → a dependência NÃO é na distribuição
// marginal, é na SEQUÊNCIA. O que causa dependência entre g_n e g_{n+1}
// DENTRO de um spoke?
//
// Hipótese: A I.M. intra-spoke é efeito da discretização dos gaps
//   (gaps são pares, múltiplos de 6, etc.) em log-space.
//   log(2) ≈ 0.69, log(4) ≈ 1.39, log(6) ≈ 1.79 — poucos valores
//   discretos geram I.M. alta por simples tabela de frequência.
//
// Teste decisivo: I.M. com JITTERING (adicionar ruído aos log-gaps)
//   Se I.M. colapsa → artefato de discretização
//   Se I.M. persiste → dependência genuína
//
// g++ -O3 -march=native -std=c++17 diagnostico_im_fonte.cpp -o diagnostico_im.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
using namespace std;

auto compute_MI(const vector<double>& x, const vector<double>& y, int nb) -> double {
    int n=min(x.size(),y.size());
    double xmn=1e30,xmx=-1e30,ymn=1e30,ymx=-1e30;
    for(int i=0;i<n;i++){if(x[i]<xmn)xmn=x[i];if(x[i]>xmx)xmx=x[i];if(y[i]<ymn)ymn=y[i];if(y[i]>ymx)ymx=y[i];}
    double xbw=(xmx-xmn)/nb,ybw=(ymx-ymn)/nb;
    if(xbw<1e-15||ybw<1e-15)return 0;
    vector<vector<int>>jt(nb,vector<int>(nb,0));vector<int>mx(nb,0),my(nb,0);
    for(int i=0;i<n;i++){int bx=min(nb-1,max(0,(int)((x[i]-xmn)/xbw)));int by=min(nb-1,max(0,(int)((y[i]-ymn)/ybw)));jt[bx][by]++;mx[bx]++;my[by]++;}
    double hx=0,hy=0,hxy=0;
    for(int i=0;i<nb;i++){double p=(double)mx[i]/n;if(p>0)hx-=p*log2(p);p=(double)my[i]/n;if(p>0)hy-=p*log2(p);for(int j=0;j<nb;j++){p=(double)jt[i][j]/n;if(p>0)hxy-=p*log2(p);}}
    return hx+hy-hxy;
}

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  DIAGNÓSTICO: Fonte da I.M. intra-spoke em log-space\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int LIMIT=100000000;
    vector<bool> is_p(LIMIT+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=LIMIT;p++)if(is_p[p])for(int m=p*p;m<=LIMIT;m+=p)is_p[m]=false;
    vector<int> primes;
    for(int p=2;p<=LIMIT;p++)if(is_p[p])primes.push_back(p);
    int N=primes.size();

    vector<double> gaps(N-1), log_gaps(N-1);
    vector<int> spoke_v(N-1);
    for(int i=0;i<N-1;i++){gaps[i]=primes[i+1]-primes[i];log_gaps[i]=log(gaps[i]);spoke_v[i]=primes[i]%30;}

    // ═══════════════════════════════════════
    // TESTE A: Valores únicos de gap em log-space
    // ═══════════════════════════════════════
    printf("══ A: Discretização dos log-gaps ══\n\n");
    {
        // Gaps são sempre pares (exceto g=1 para p=2→3)
        // Dentro de um spoke, gaps são SEMPRE múltiplos de 30 +/- offsets fixos
        // Exemplo: spoke 1: p=31, next pode ser 37(g=6), 41(g=10), 43(g=12)...
        // Portanto log-gaps tomam poucos valores distintos

        for(int s:{1,7,29}){
            vector<int> gap_vals;
            for(int i=0;i<N-1;i++)if(spoke_v[i]==s)gap_vals.push_back((int)gaps[i]);
            sort(gap_vals.begin(),gap_vals.end());
            gap_vals.erase(unique(gap_vals.begin(),gap_vals.end()),gap_vals.end());

            printf("  Spoke %d: %d valores de gap distintos (primeiros 15: ",s,(int)gap_vals.size());
            for(int i=0;i<min(15,(int)gap_vals.size());i++)printf("%d ",gap_vals[i]);
            printf("...)\n");
        }

        // Entropia dos gaps (quantos bits?) 
        for(int s:{1,7,29}){
            vector<int>freq(1000,0);int total=0;
            for(int i=0;i<N-1;i++)if(spoke_v[i]==s&&gaps[i]<1000){freq[(int)gaps[i]]++;total++;}
            double H=0;
            for(int d=0;d<1000;d++){double p=(double)freq[d]/total;if(p>0)H-=p*log2(p);}
            printf("  Spoke %d: H(gap) = %.3f bits, N = %d\n",s,H,total);
        }
    }

    // ═══════════════════════════════════════
    // TESTE B: Jittering — adicionar ruído ao log
    // ═══════════════════════════════════════
    printf("\n══ B: I.M. com jittering (artefato de discretização?) ══\n\n");
    {
        mt19937 rng(42);
        normal_distribution<double> noise(0,1);

        printf("  %-12s %10s %10s\n","σ_jitter","I.M.(log)","I.M.|spoke1");

        for(double sigma:{0.0, 0.01, 0.05, 0.1, 0.2, 0.5, 1.0}){
            // Global com jitter
            vector<double>jl1(N-2),jl2(N-2);
            for(int i=0;i<N-2;i++){
                jl1[i]=log_gaps[i]+sigma*noise(rng);
                jl2[i]=log_gaps[i+1]+sigma*noise(rng);
            }
            double mi_global=compute_MI(jl1,jl2,25);

            // Spoke 1 com jitter
            vector<double>sl1,sl2;
            for(int i=0;i<N-2;i++){
                if(spoke_v[i]==1){
                    sl1.push_back(log_gaps[i]+sigma*noise(rng));
                    sl2.push_back(log_gaps[i+1]+sigma*noise(rng));
                }
            }
            double mi_spoke=compute_MI(sl1,sl2,20);

            printf("  σ=%-9.2f %10.4f %10.4f\n",sigma,mi_global,mi_spoke);
        }
        printf("\n  Se I.M. colapsa com σ>0 → artefato de discretização\n");
        printf("  Se I.M. persiste → dependência contínua genuína\n");
    }

    // ═══════════════════════════════════════
    // TESTE C: I.M. com N_BINS variável
    // ═══════════════════════════════════════
    printf("\n══ C: Sensibilidade ao número de bins ══\n\n");
    {
        printf("  %-8s %10s %10s\n","N_bins","I.M.(log)","I.M.|spoke1");

        vector<double>l1(N-2),l2(N-2);
        for(int i=0;i<N-2;i++){l1[i]=log_gaps[i];l2[i]=log_gaps[i+1];}

        vector<double>sl1,sl2;
        for(int i=0;i<N-2;i++){
            if(spoke_v[i]==1){sl1.push_back(log_gaps[i]);sl2.push_back(log_gaps[i+1]);}
        }

        for(int nb:{5,10,15,20,25,30,40,50,100}){
            double mi_g=compute_MI(l1,l2,nb);
            double mi_s=compute_MI(sl1,sl2,min(nb,40));
            printf("  %-8d %10.4f %10.4f\n",nb,mi_g,mi_s);
        }
        printf("\n  Se I.M. cresce sem limite com bins → artefato de discretização\n");
        printf("  Se I.M. satura → informação genuína\n");
    }

    // ═══════════════════════════════════════
    // TESTE D: Embaralhar dentro do spoke
    // ═══════════════════════════════════════
    printf("\n══ D: Controle — embaralhar gaps DENTRO do spoke ══\n\n");
    {
        mt19937 rng(42);

        for(int s:{1,7,11,29}){
            vector<double>spoke_lg;
            for(int i=0;i<N-1;i++)if(spoke_v[i]==s)spoke_lg.push_back(log_gaps[i]);

            // I.M. original
            int m=spoke_lg.size()-1;
            vector<double>o1(spoke_lg.begin(),spoke_lg.end()-1),o2(spoke_lg.begin()+1,spoke_lg.end());
            double mi_orig=compute_MI(o1,o2,20);

            // Embaralhar
            shuffle(spoke_lg.begin(),spoke_lg.end(),rng);
            vector<double>s1(spoke_lg.begin(),spoke_lg.end()-1),s2(spoke_lg.begin()+1,spoke_lg.end());
            double mi_shuf=compute_MI(s1,s2,20);

            printf("  Spoke %2d: I.M. original=%.4f, embaralhado=%.4f, ratio=%.1f×\n",
                   s,mi_orig,mi_shuf,mi_orig/max(0.0001,mi_shuf));
        }
        printf("\n  Se ratio >> 1 → dependência sequencial genuína\n");
        printf("  Se ratio ≈ 1 → I.M. vem da distribuição marginal, não da sequência\n");
    }

    return 0;
}
