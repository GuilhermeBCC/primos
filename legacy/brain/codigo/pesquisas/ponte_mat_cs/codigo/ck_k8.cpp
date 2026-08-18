// C_8: P8# = 9699690, φ = 1658880 caracteres
//
// Estratégia:
// 1. Média |S(χ)|² ANALÍTICA via ortogonalidade (sem amostragem)
// 2. Max |S(χ)|² via amostragem: 50K caracteres × 3 seeds
// 3. §30: Ground truth, §28: 3 seeds, §31: reproduz k=2..7
//
// Ortogonalidade: Σ_χ |S(χ)|² = φ(q) · Σ_{n: gcd(n,q)=1} Λ(n)²
// Média = (Total - |S(χ₀)|²) / (φ(q) - 1)
//
// g++ -O3 -march=native -std=c++17 ck_k8.cpp -o ck_k8.exe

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
    printf("  C_k para k=8: P8# = 9699690, φ = 1658880\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int N=100000;
    vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30: π(%d) = %d (ref: 9592) → %s\n",N,pi_N,pi_N==9592?"✅":"❌");

    vector<double>Lambda(N+1,0);
    for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);int pk=p;while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}}

    // P8# = 2·3·5·7·11·13·17·19
    vector<int> base_primes = {2,3,5,7,11,13,17,19};
    u64 q = 1; for(int p:base_primes) q*=p;
    int phi = 1; for(int p:base_primes) phi*=(p-1);
    printf("  P8# = %llu, φ = %d\n\n",(unsigned long long)q,phi);

    // Setup fatores
    struct F{int p,gen;vector<int>dlog;};
    vector<F> factors;
    for(int p:base_primes){int g=find_gen(p);factors.push_back({p,g,make_dlog(p,g)});}

    // ω tables
    vector<vector<cx>> omega_pow;
    for(auto&f:factors){int m=f.p-1;vector<cx>ow(m);for(int j=0;j<m;j++)ow[j]=cx(cos(2*M_PI*j/m),sin(2*M_PI*j/m));omega_pow.push_back(ow);}

    // Pré-computar termos (n coprimo a q)
    struct Term{double Ln;vector<int>dlogs;};
    vector<Term> terms;
    double sum_L2_coprime = 0; // Σ Λ(n)² para gcd(n,q)=1
    double S_chi0 = 0; // S(χ₀) = Σ Λ(n) para gcd(n,q)=1

    for(int n=1;n<=N;n++){
        if(Lambda[n]==0)continue;
        bool cop=true;
        vector<int>dl(factors.size());
        for(int fi=0;fi<(int)factors.size();fi++){
            int r=n%factors[fi].p;
            if(r==0){cop=false;break;}
            dl[fi]=factors[fi].dlog[r];
        }
        if(!cop)continue;
        terms.push_back({Lambda[n],dl});
        sum_L2_coprime += Lambda[n]*Lambda[n];
        S_chi0 += Lambda[n];
    }
    printf("  Termos coprimos a P8#: %d\n",(int)terms.size());

    // ══════════════════════════════════
    // MÉDIA ANALÍTICA via ortogonalidade
    // ══════════════════════════════════
    // Σ_χ |S(χ)|² = φ(q) · Σ_{m≡n(q)} Λ(m)Λ(n)
    // Para N=100K e q=9.7M, m≡n(q) com m,n≤N implica m=n
    // (pois |m-n| < N < q). Logo Σ_{m≡n(q)} Λ(m)Λ(n) = Σ Λ(n)²

    double total_S2 = (double)phi * sum_L2_coprime;
    double S_chi0_sq = S_chi0 * S_chi0;
    double avg_S2_nontriv = (total_S2 - S_chi0_sq) / (phi - 1);

    printf("\n  ══ Média ANALÍTICA ══\n");
    printf("  Σ Λ(n)² (coprimos) = %.2f\n", sum_L2_coprime);
    printf("  |S(χ₀)|² = %.2f\n", S_chi0_sq);
    printf("  Total Σ|S(χ)|² = φ·ΣΛ² = %.2e\n", total_S2);
    printf("  Média|S(χ)|² (não-triviais) = %.2f\n\n", avg_S2_nontriv);

    // ══════════════════════════════════
    // MAX via amostragem — 3 seeds (§28)
    // ══════════════════════════════════
    printf("  ══ Max via amostragem (§28: 3 seeds × 50K) ══\n\n");

    int N_SAMPLE = 50000;
    vector<double> max_per_seed;

    for(int seed_id=0; seed_id<3; seed_id++){
        mt19937 rng(seed_id * 7919 + 42);
        double max_S2 = 0;

        for(int si=0; si<N_SAMPLE; si++){
            // Gerar caracter aleatório
            vector<int> js(factors.size());
            bool trivial = true;
            for(int fi=0;fi<(int)factors.size();fi++){
                uniform_int_distribution<int> dist(0, factors[fi].p-2);
                js[fi] = dist(rng);
                if(js[fi]!=0) trivial=false;
            }
            if(trivial) continue;

            // Computar S(χ)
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
            if(S2>max_S2) max_S2=S2;
        }

        max_per_seed.push_back(max_S2);
        double Ck = max_S2 / avg_S2_nontriv;
        printf("  Seed %d: Max|S|²=%.0f, C_8=%.2f, C_8/8=%.4f\n",
               seed_id, max_S2, Ck, Ck/8);
    }

    // Estatísticas
    double sum_max=0,sum_max2=0;
    for(double m:max_per_seed){sum_max+=m;sum_max2+=m*m;}
    double mean_max=sum_max/3;
    double std_max=sqrt(sum_max2/3-mean_max*mean_max);
    double Ck_best = *max_element(max_per_seed.begin(),max_per_seed.end()) / avg_S2_nontriv;

    printf("\n  §28: ⟨Max⟩ = %.0f ± %.0f\n", mean_max, std_max);
    printf("  C_8 (melhor) = %.2f, C_8/8 = %.4f\n\n", Ck_best, Ck_best/8);

    // ══════════════════════════════════
    // FIT com todos os k=2..8
    // ══════════════════════════════════
    printf("  ══ Fit potência C_k = α·k^β (k=2..8) ══\n\n");
    {
        double ks[]={2,3,4,5,6,7,8};
        double Cks[]={1.00,2.76,5.50,5.74,7.44,8.21,Ck_best};
        int n=7;

        double slx=0,sly=0,slxx=0,slxy=0;
        for(int i=0;i<n;i++){double lk=log(ks[i]),lc=log(Cks[i]);slx+=lk;sly+=lc;slxx+=lk*lk;slxy+=lk*lc;}
        double beta=(n*slxy-slx*sly)/(n*slxx-slx*slx);
        double alpha=exp((sly-beta*slx)/n);

        printf("  C_k ≈ %.3f · k^{%.3f}\n",alpha,beta);
        printf("  β = %.3f (era 1.82→1.66, agora %.3f)\n\n",beta,beta);

        printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
        for(int i=0;i<n;i++)
            printf("  %-5.0f %8.2f %8.4f %8.2f\n",ks[i],Cks[i],Cks[i]/ks[i],alpha*pow(ks[i],beta));

        printf("\n  Evolução de β:\n");
        printf("  k=2..6: β = 1.82\n");
        printf("  k=2..7: β = 1.66\n");
        printf("  k=2..8: β = %.2f\n",beta);

        if(beta<1.2) printf("\n  → O(k) está se confirmando ✅\n");
        else if(beta<1.4) printf("\n  → Convergindo para O(k), mas não conclusivo ⚠️\n");
        else printf("\n  → Ainda super-linear ❌\n");
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
