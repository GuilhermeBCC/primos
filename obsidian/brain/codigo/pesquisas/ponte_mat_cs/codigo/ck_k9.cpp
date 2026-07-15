// C_9: P9# = 223092870, φ = 36495360 caracteres
// P9# = 2·3·5·7·11·13·17·19·23
//
// Mesma estratégia de k=8:
// - Média ANALÍTICA via ortogonalidade
// - Max via amostragem: 50K × 3 seeds (§28)
// - Ground truth (§30)
//
// g++ -O3 -march=native -std=c++17 ck_k9.cpp -o ck_k9.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <complex>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u64=uint64_t;
using cx=complex<double>;

int find_gen(int p){for(int g=2;g<p;g++){bool ok=1;int x=1;for(int i=1;i<p-1;i++){x=(x*g)%p;if(x==1){ok=0;break;}}if(ok)return g;}return-1;}
vector<int> make_dlog(int p,int g){vector<int>d(p,-1);int x=1;for(int i=0;i<p-1;i++){d[x]=i;x=(x*g)%p;}return d;}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  C_k para k=8,9: completar a série\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int N=100000;
    vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30: π(%d) = %d (ref: 9592) → %s\n\n",N,pi_N,pi_N==9592?"✅":"❌");

    vector<double>Lambda(N+1,0);
    for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);int pk=p;while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}}

    struct PrimorialCfg {
        int k;
        vector<int> primes;
        u64 q;
        u64 phi;
    };

    // k=2..9
    vector<PrimorialCfg> cfgs = {
        {2, {2,3}, 6, 2},
        {3, {2,3,5}, 30, 8},
        {4, {2,3,5,7}, 210, 48},
        {5, {2,3,5,7,11}, 2310, 480},
        {6, {2,3,5,7,11,13}, 30030, 5760},
        {7, {2,3,5,7,11,13,17}, 510510, 92160},
        {8, {2,3,5,7,11,13,17,19}, 9699690, 1658880},
        {9, {2,3,5,7,11,13,17,19,23}, 223092870ULL, 36495360},
    };

    printf("  %-12s %3s %10s %10s %10s %8s %8s %6s\n",
           "Módulo","k","φ(q)","Max|S|²","Média|S|²","C_k","C_k/k","método");

    vector<double> all_k, all_Ck;

    for(auto& cfg : cfgs){
        struct F{int p,gen;vector<int>dlog;};
        vector<F> factors;
        for(int p:cfg.primes){int g=find_gen(p);factors.push_back({p,g,make_dlog(p,g)});}

        vector<vector<cx>> omega_pow;
        for(auto&f:factors){int m=f.p-1;vector<cx>ow(m);for(int j=0;j<m;j++)ow[j]=cx(cos(2*M_PI*j/m),sin(2*M_PI*j/m));omega_pow.push_back(ow);}

        struct Term{double Ln;vector<int>dlogs;};
        vector<Term> terms;
        double sum_L2=0, S_chi0_val=0;

        for(int n=1;n<=N;n++){
            if(Lambda[n]==0)continue;
            bool cop=true;
            vector<int>dl(factors.size());
            for(int fi=0;fi<(int)factors.size();fi++){
                int r=n%factors[fi].p;if(r==0){cop=false;break;}
                dl[fi]=factors[fi].dlog[r];
            }
            if(!cop)continue;
            terms.push_back({Lambda[n],dl});
            sum_L2+=Lambda[n]*Lambda[n];
            S_chi0_val+=Lambda[n];
        }

        // Média analítica
        double avg_S2 = ((double)cfg.phi*sum_L2 - S_chi0_val*S_chi0_val)/(cfg.phi-1);

        bool full_enum = (cfg.phi <= 6000);
        double max_S2 = 0;
        const char* method;

        if(full_enum){
            method = "exato";
            int total = (int)cfg.phi;
            for(int ci=1;ci<total;ci++){
                vector<int>js(factors.size());
                int val=ci;
                for(int fi=(int)factors.size()-1;fi>=0;fi--){
                    int sz=factors[fi].p-1;js[fi]=val%sz;val/=sz;
                }
                cx S_chi(0,0);
                for(auto&t:terms){
                    cx chi(1,0);
                    for(int fi=0;fi<(int)factors.size();fi++){
                        int idx=(js[fi]*t.dlogs[fi])%(factors[fi].p-1);
                        chi*=omega_pow[fi][idx];
                    }
                    S_chi+=t.Ln*chi;
                }
                double S2=norm(S_chi);
                if(S2>max_S2)max_S2=S2;
            }
        } else {
            method = "50K×3";
            // 3 seeds, 50K cada
            for(int seed_id=0;seed_id<3;seed_id++){
                mt19937 rng(seed_id*7919+42);
                int N_SAMPLE=50000;
                for(int si=0;si<N_SAMPLE;si++){
                    vector<int>js(factors.size());
                    bool triv=true;
                    for(int fi=0;fi<(int)factors.size();fi++){
                        uniform_int_distribution<int>dist(0,factors[fi].p-2);
                        js[fi]=dist(rng);if(js[fi]!=0)triv=false;
                    }
                    if(triv)continue;
                    cx S_chi(0,0);
                    for(auto&t:terms){
                        cx chi(1,0);
                        for(int fi=0;fi<(int)factors.size();fi++){
                            int idx=(js[fi]*t.dlogs[fi])%(factors[fi].p-1);
                            chi*=omega_pow[fi][idx];
                        }
                        S_chi+=t.Ln*chi;
                    }
                    double S2=norm(S_chi);
                    if(S2>max_S2)max_S2=S2;
                }
            }
        }

        double Ck=max_S2/avg_S2;
        printf("  %-12llu %3d %10llu %10.0f %10.0f %8.2f %8.4f %6s\n",
               (unsigned long long)cfg.q,cfg.k,(unsigned long long)cfg.phi,
               max_S2,avg_S2,Ck,Ck/cfg.k,method);
        all_k.push_back(cfg.k);
        all_Ck.push_back(Ck);
    }

    // Fit potência
    printf("\n══ Fit C_k = α·k^β ══\n\n");
    {
        int n=(int)all_k.size();
        double slx=0,sly=0,slxx=0,slxy=0;
        for(int i=0;i<n;i++){double lk=log(all_k[i]),lc=log(all_Ck[i]);slx+=lk;sly+=lc;slxx+=lk*lk;slxy+=lk*lc;}
        double beta=(n*slxy-slx*sly)/(n*slxx-slx*slx);
        double alpha=exp((sly-beta*slx)/n);

        printf("  C_k ≈ %.3f · k^{%.3f}\n\n",alpha,beta);

        printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
        for(int i=0;i<n;i++)
            printf("  %-5.0f %8.2f %8.4f %8.2f\n",all_k[i],all_Ck[i],all_Ck[i]/all_k[i],alpha*pow(all_k[i],beta));

        printf("\n  Evolução de β:\n");
        printf("  k=2..6: β = 1.82\n");
        printf("  k=2..7: β = 1.66\n");
        printf("  k=2..8: β = 1.48\n");
        printf("  k=2..9: β = %.2f\n\n",beta);

        if(beta<1.15)      printf("  → O(k) CONFIRMADO ✅\n");
        else if(beta<1.3)  printf("  → Convergindo para O(k) ⚠️ (quase lá)\n");
        else if(beta<1.5)  printf("  → Super-linear mas decrescendo ⚠️\n");
        else               printf("  → Ainda super-linear ❌\n");

        // Teste linear direto
        printf("\n  Teste alternativo: fit LINEAR C_k = a + b·k:\n");
        double sx=0,sy=0,sxx=0,sxy=0;
        for(int i=0;i<n;i++){sx+=all_k[i];sy+=all_Ck[i];sxx+=all_k[i]*all_k[i];sxy+=all_k[i]*all_Ck[i];}
        double b_lin=(n*sxy-sx*sy)/(n*sxx-sx*sx);
        double a_lin=(sy-b_lin*sx)/n;
        double ss_res=0,ss_tot=0;double ym=sy/n;
        for(int i=0;i<n;i++){double pred=a_lin+b_lin*all_k[i];ss_res+=(all_Ck[i]-pred)*(all_Ck[i]-pred);ss_tot+=(all_Ck[i]-ym)*(all_Ck[i]-ym);}
        double R2=1-ss_res/ss_tot;
        printf("  C_k = %.2f + %.2f·k (R² = %.4f)\n",a_lin,b_lin,R2);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
