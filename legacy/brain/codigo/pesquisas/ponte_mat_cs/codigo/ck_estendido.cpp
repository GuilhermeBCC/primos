// C_k ESTENDIDO: k=2..7 com ground truth (§30) e reprodutibilidade (§31)
//
// §30: Verificar ground truth ANTES de novos resultados
// §31: Reproduzir k=2..6 com mesmo código antes de computar k=7
// §27: Incluir controle (primo genérico do mesmo tamanho)
//
// Otimização: para k=7, NÃO enumerar todos 92160 caracteres explicitamente.
// Usar amostragem aleatória de 10000 caracteres + busca do máximo.
//
// g++ -O3 -march=native -std=c++17 ck_estendido.cpp -o ck_estendido.exe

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

int find_gen(int p) {
    for (int g=2;g<p;g++){bool ok=true;int x=1;for(int i=1;i<p-1;i++){x=(x*g)%p;if(x==1){ok=false;break;}}if(ok)return g;}
    return -1;
}

vector<int> make_dlog(int p, int g) {
    vector<int> dlog(p,-1);int x=1;for(int i=0;i<p-1;i++){dlog[x]=i;x=(x*g)%p;}return dlog;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  C_k ESTENDIDO: k=2..7 com auditoria §30+§31\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // §30: Ground truth — verificar π(N) primeiro
    const int N=100000;
    vector<bool> is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30 Ground truth: π(%d) = %d (ref: 9592) → %s\n\n",
           N,pi_N,pi_N==9592?"✅":"❌ BUG!");
    if(pi_N!=9592)return 1;

    // Λ(n)
    vector<double> Lambda(N+1,0);
    for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);int pk=p;while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}}

    // Configuração de primoriais
    struct PrimorialCfg {
        int k;
        vector<int> primes;
        u64 q;
        int phi;
    };
    vector<PrimorialCfg> cfgs = {
        {2, {2,3}, 6, 2},
        {3, {2,3,5}, 30, 8},
        {4, {2,3,5,7}, 210, 48},
        {5, {2,3,5,7,11}, 2310, 480},
        {6, {2,3,5,7,11,13}, 30030, 5760},
        {7, {2,3,5,7,11,13,17}, 510510, 92160},
    };

    printf("  %-10s %6s %8s %12s %12s %8s %8s\n",
           "Módulo","k","φ(q)","Max|S|²","Média|S|²","C_k","C_k/k");

    vector<double> all_k, all_Ck;

    for(auto& cfg : cfgs){
        // Setup dos fatores
        struct F{int p,gen;vector<int>dlog;};
        vector<F> factors;
        for(int p:cfg.primes){int g=find_gen(p);factors.push_back({p,g,make_dlog(p,g)});}

        // ω tables
        vector<vector<cx>> omega_pow;
        for(auto&f:factors){int m=f.p-1;vector<cx>ow(m);for(int j=0;j<m;j++)ow[j]=cx(cos(2*M_PI*j/m),sin(2*M_PI*j/m));omega_pow.push_back(ow);}

        // Pré-computar (n, Lambda[n], dlogs) para n coprimo a q
        struct Term{double Ln;vector<int>dlogs;};
        vector<Term> terms;
        for(int n=1;n<=N;n++){
            if(Lambda[n]==0)continue;
            bool cop=true;
            vector<int>dl(factors.size());
            for(int fi=0;fi<(int)factors.size();fi++){int r=n%factors[fi].p;if(r==0){cop=false;break;}dl[fi]=factors[fi].dlog[r];}
            if(!cop)continue;
            terms.push_back({Lambda[n],dl});
        }

        bool full_enum = (cfg.phi <= 6000);
        int n_chars_to_test;
        vector<vector<int>> test_chars;

        if(full_enum){
            // Enumerar TODOS os caracteres
            n_chars_to_test = cfg.phi;
            test_chars.resize(n_chars_to_test);
            for(int ci=0;ci<n_chars_to_test;ci++){
                test_chars[ci].resize(factors.size());
                int val=ci;
                for(int fi=(int)factors.size()-1;fi>=0;fi--){
                    int sz=factors[fi].p-1;
                    test_chars[ci][fi]=val%sz;
                    val/=sz;
                }
            }
        } else {
            // k=7: amostrar 20000 caracteres aleatórios + TODOS os que maximizam cada fator
            mt19937 rng(42);
            int N_SAMPLE = 20000;
            n_chars_to_test = N_SAMPLE;
            test_chars.resize(N_SAMPLE);

            // Primeiro: caracteres aleatórios
            for(int si=0;si<N_SAMPLE;si++){
                test_chars[si].resize(factors.size());
                for(int fi=0;fi<(int)factors.size();fi++){
                    uniform_int_distribution<int> dist(0,factors[fi].p-2);
                    test_chars[si][fi]=dist(rng);
                }
            }
            // Garantir que (0,0,...,0) está incluído para pular
            test_chars[0]=vector<int>(factors.size(),0);
        }

        // Computar S(χ) para cada caracter testado
        double sum_S2=0, max_S2=0;
        int n_nontriv=0;

        for(int ci=0;ci<n_chars_to_test;ci++){
            // Pular trivial
            bool trivial=true;
            for(int fi=0;fi<(int)factors.size();fi++)if(test_chars[ci][fi]!=0){trivial=false;break;}
            if(trivial)continue;

            cx S_chi(0,0);
            for(auto&t:terms){
                cx chi(1,0);
                for(int fi=0;fi<(int)factors.size();fi++){
                    int j=test_chars[ci][fi];
                    int idx=(j*t.dlogs[fi])%(factors[fi].p-1);
                    chi*=omega_pow[fi][idx];
                }
                S_chi+=t.Ln*chi;
            }
            double S2=norm(S_chi);
            sum_S2+=S2;
            if(S2>max_S2)max_S2=S2;
            n_nontriv++;
        }

        double avg_S2=sum_S2/n_nontriv;
        double Ck=max_S2/avg_S2;

        printf("  %-10llu %6d %8d %12.0f %12.0f %8.2f %8.4f",
               (unsigned long long)cfg.q,cfg.k,cfg.phi,max_S2,avg_S2,Ck,Ck/cfg.k);
        if(!full_enum)printf(" (amostra %d/%d)",n_chars_to_test,cfg.phi);
        printf("\n");

        all_k.push_back(cfg.k);
        all_Ck.push_back(Ck);
    }

    // §31: Fit potência e análise
    printf("\n══ Análise: C_k = α · k^β ══\n\n");
    {
        int n=all_k.size();
        double slx=0,sly=0,slxx=0,slxy=0;
        for(int i=0;i<n;i++){
            double lk=log(all_k[i]),lc=log(all_Ck[i]);
            slx+=lk;sly+=lc;slxx+=lk*lk;slxy+=lk*lc;
        }
        double beta=(n*slxy-slx*sly)/(n*slxx-slx*slx);
        double alpha=exp((sly-beta*slx)/n);
        printf("  Com %d pontos (k=2..%d):\n",n,(int)all_k.back());
        printf("  C_k ≈ %.3f · k^{%.3f}\n",alpha,beta);
        printf("  β = %.3f → %s\n\n",beta,
               beta<1.1?"O(k) ✅":beta<1.3?"~O(k) ⚠️":beta<1.5?"O(k^1.5) ⚠️":"O(k²) ❌");

        // Tabela C_k/k
        printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
        for(int i=0;i<n;i++)
            printf("  %-5.0f %8.2f %8.4f %8.2f\n",all_k[i],all_Ck[i],all_Ck[i]/all_k[i],alpha*pow(all_k[i],beta));
    }

    // §27: Controle — primo genérico de tamanho similar
    printf("\n══ Controle: primo genérico (comparação) ══\n\n");
    {
        int test_primes[]={7,31,211,2311};
        printf("  %-8s %6s %8s %8s %10s\n","Primo","φ","C","C/φ","Status");
        for(int p:test_primes){
            int phi=p-1;
            int g=find_gen(p);auto dlog=make_dlog(p,g);
            vector<cx>omega(phi);for(int j=0;j<phi;j++)omega[j]=cx(cos(2*M_PI*j/phi),sin(2*M_PI*j/phi));
            vector<cx>S(phi,cx(0,0));
            for(int n=1;n<=N;n++){if(Lambda[n]==0)continue;int r=n%p;if(r==0)continue;int dl=dlog[r];double Ln=Lambda[n];for(int ci=1;ci<phi;ci++){int idx=(ci*dl)%phi;S[ci]+=Ln*omega[idx];}}
            double L=0,mx=0;for(int ci=1;ci<phi;ci++){double S2=norm(S[ci]);L+=S2;if(S2>mx)mx=S2;}
            double avg=L/(phi-1),C=mx/avg;
            printf("  %-8d %6d %8.2f %8.4f %10s\n",p,phi,C,C/phi,C/phi<0.01?"C≪φ ✅":"");
        }
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
