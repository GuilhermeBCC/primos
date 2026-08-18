// C_k DEFINITIVO: k=2..9 com média analítica CORRIGIDA
//
// Bug anterior: para k≤6 (full enum), a média analítica dava negativo
// porque |S(χ₀)|² >> φ·ΣΛ² quando φ é pequeno.
// Correção: para full enum, computar média DIRETAMENTE da enumeração.
// Para sampling (k≥7), usar analítica (que funciona quando φ >> N).
//
// g++ -O3 -march=native -std=c++17 ck_definitivo.cpp -o ck_definitivo.exe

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
    printf("  C_k DEFINITIVO: k=2..9\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int N=100000;
    vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30: π(%d) = %d (ref: 9592) → %s\n\n",N,pi_N,pi_N==9592?"✅":"❌");

    vector<double>Lambda(N+1,0);
    for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);int pk=p;while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}}

    struct PrimorialCfg{int k;vector<int>primes;u64 q,phi;};
    vector<PrimorialCfg> cfgs = {
        {2,{2,3},6,2},{3,{2,3,5},30,8},{4,{2,3,5,7},210,48},
        {5,{2,3,5,7,11},2310,480},{6,{2,3,5,7,11,13},30030,5760},
        {7,{2,3,5,7,11,13,17},510510,92160},
        {8,{2,3,5,7,11,13,17,19},9699690,1658880},
        {9,{2,3,5,7,11,13,17,19,23},223092870ULL,36495360},
    };

    printf("  %-12s %3s %10s %8s %8s\n","Módulo","k","φ(q)","C_k","C_k/k");

    vector<double> all_k, all_Ck;

    for(auto& cfg : cfgs){
        struct F{int p,gen;vector<int>dlog;};
        vector<F> factors;
        for(int p:cfg.primes){int g=find_gen(p);factors.push_back({p,g,make_dlog(p,g)});}

        vector<vector<cx>> omega_pow;
        for(auto&f:factors){int m=f.p-1;vector<cx>ow(m);for(int j=0;j<m;j++)ow[j]=cx(cos(2*M_PI*j/m),sin(2*M_PI*j/m));omega_pow.push_back(ow);}

        struct Term{double Ln;vector<int>dlogs;};
        vector<Term> terms;
        for(int n=1;n<=N;n++){
            if(Lambda[n]==0)continue;
            bool cop=true;vector<int>dl(factors.size());
            for(int fi=0;fi<(int)factors.size();fi++){int r=n%factors[fi].p;if(r==0){cop=false;break;}dl[fi]=factors[fi].dlog[r];}
            if(!cop)continue;
            terms.push_back({Lambda[n],dl});
        }

        auto compute_S = [&](const vector<int>& js) -> double {
            cx S_chi(0,0);
            for(auto&t:terms){
                cx chi(1,0);
                for(int fi=0;fi<(int)factors.size();fi++){
                    int idx=(js[fi]*t.dlogs[fi])%(factors[fi].p-1);
                    chi*=omega_pow[fi][idx];
                }
                S_chi+=t.Ln*chi;
            }
            return norm(S_chi);
        };

        double max_S2=0, sum_S2=0;
        int n_nontriv=0;
        bool full_enum=(cfg.phi<=6000);

        if(full_enum){
            int total=(int)cfg.phi;
            for(int ci=1;ci<total;ci++){
                vector<int>js(factors.size());int val=ci;
                for(int fi=(int)factors.size()-1;fi>=0;fi--){int sz=factors[fi].p-1;js[fi]=val%sz;val/=sz;}
                double S2=compute_S(js);
                sum_S2+=S2;if(S2>max_S2)max_S2=S2;n_nontriv++;
            }
        } else {
            // Sampling: 50K × 3 seeds para max, média analítica
            // Média analítica: para φ >> N, a cross-terms são desprezíveis
            // Σ_{χ≠χ₀} |S(χ)|² ≈ (φ-1) · Σ Λ(n)²
            // Isso porque Σ_χ χ(m)χ̄(n) = φ·δ_{m≡n(q)} e m≡n(q)⟹m=n quando N<q
            double sum_L2=0;
            for(auto&t:terms) sum_L2+=t.Ln*t.Ln;
            sum_S2 = (cfg.phi-1) * sum_L2;
            // Subtrair contribuição do trivial que está incluída na soma total
            // mas não: a fórmula já dá a soma dos não-triviais quando N<q
            n_nontriv = cfg.phi - 1;

            for(int seed_id=0;seed_id<3;seed_id++){
                mt19937 rng(seed_id*7919+42);
                for(int si=0;si<50000;si++){
                    vector<int>js(factors.size());bool triv=true;
                    for(int fi=0;fi<(int)factors.size();fi++){
                        uniform_int_distribution<int>dist(0,factors[fi].p-2);
                        js[fi]=dist(rng);if(js[fi]!=0)triv=false;
                    }
                    if(triv)continue;
                    double S2=compute_S(js);
                    if(S2>max_S2)max_S2=S2;
                }
            }
        }

        double avg_S2=sum_S2/n_nontriv;
        double Ck=max_S2/avg_S2;
        printf("  %-12llu %3d %10llu %8.2f %8.4f\n",
               (unsigned long long)cfg.q,cfg.k,(unsigned long long)cfg.phi,Ck,Ck/cfg.k);
        all_k.push_back(cfg.k);
        all_Ck.push_back(Ck);
    }

    // Fit potência
    printf("\n══ Fit C_k = α·k^β (k=2..9) ══\n\n");
    {
        int n=(int)all_k.size();
        double slx=0,sly=0,slxx=0,slxy=0;
        for(int i=0;i<n;i++){double lk=log(all_k[i]),lc=log(all_Ck[i]);slx+=lk;sly+=lc;slxx+=lk*lk;slxy+=lk*lc;}
        double beta=(n*slxy-slx*sly)/(n*slxx-slx*slx);
        double alpha=exp((sly-beta*slx)/n);

        printf("  C_k ≈ %.3f · k^{%.3f}\n\n",alpha,beta);

        printf("  %-5s %8s %8s\n","k","C_k","C_k/k");
        for(int i=0;i<n;i++)
            printf("  %-5.0f %8.2f %8.4f\n",all_k[i],all_Ck[i],all_Ck[i]/all_k[i]);

        printf("\n  Evolução de β:\n");
        printf("  k=2..6: β = 1.82\n");
        printf("  k=2..7: β = 1.66\n");
        printf("  k=2..8: β = 1.48\n");
        printf("  k=2..9: β = %.2f\n\n",beta);

        // Fit linear
        double sx=0,sy=0,sxx=0,sxy=0;
        for(int i=0;i<n;i++){sx+=all_k[i];sy+=all_Ck[i];sxx+=all_k[i]*all_k[i];sxy+=all_k[i]*all_Ck[i];}
        double b_lin=(n*sxy-sx*sy)/(n*sxx-sx*sx);
        double a_lin=(sy-b_lin*sx)/n;
        double ss_res=0,ss_tot=0;double ym=sy/n;
        for(int i=0;i<n;i++){double pred=a_lin+b_lin*all_k[i];ss_res+=(all_Ck[i]-pred)*(all_Ck[i]-pred);ss_tot+=(all_Ck[i]-ym)*(all_Ck[i]-ym);}
        printf("  Fit linear: C_k = %.2f + %.2f·k (R² = %.4f)\n",a_lin,b_lin,1-ss_res/ss_tot);

        if(beta<1.15)      printf("\n  VEREDICTO: O(k) CONFIRMADO ✅\n");
        else if(beta<1.3)  printf("\n  VEREDICTO: Convergindo para O(k), β < 1.3 ⚠️\n");
        else               printf("\n  VEREDICTO: Super-linear (β = %.2f) ❌\n",beta);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
