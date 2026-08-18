// RED TEAM: A I.M. 67× em log-space é genuína ou artefato?
//
// Hipótese nula: log(exponencial) = Gumbel, que tem correlações diferentes.
//   A I.M. 67× pode ser propriedade da TRANSFORMAÇÃO, não dos primos.
//
// Testes:
// 1. I.M. de dados exponenciais SINTÉTICOS em log-space (baseline)
// 2. I.M. CONDICIONAL por spoke em log-space (Lemke-Oliver test)
// 3. I.M. multi-lag em log-space vs aditivo
// 4. Poder preditivo: R² de log(g_{n+1}) dado log(g_n) vs g vs controle
//
// Critério de morte: Se I.M. condicional (log) ≈ 0 → 100% Lemke-Oliver
// Critério de validação: Se I.M. condicional (log) > 0.01 → NOVO
//
// g++ -O3 -march=native -std=c++17 red_team_logspace.cpp -o red_team_logspace.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <map>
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
};

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  RED TEAM: A I.M. 67× em log-space é GENUÍNA?\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int LIMIT=100000000;
    vector<bool> is_p(LIMIT+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=LIMIT;p++)if(is_p[p])for(int m=p*p;m<=LIMIT;m+=p)is_p[m]=false;
    vector<int> primes;
    for(int p=2;p<=LIMIT;p++)if(is_p[p])primes.push_back(p);
    int N=primes.size();
    printf("  Primos: %d\n\n",N);

    // Gaps e log-gaps
    vector<double> gaps(N-1), log_gaps(N-1), norm_gaps(N-1), log_norm(N-1);
    vector<int> spoke_cur(N-1), spoke_next(N-1);
    int SPOKES[]={1,7,11,13,17,19,23,29};
    for(int i=0;i<N-1;i++){
        gaps[i]=primes[i+1]-primes[i];
        log_gaps[i]=log(gaps[i]);
        norm_gaps[i]=gaps[i]/log((double)primes[i]);
        log_norm[i]=log(norm_gaps[i]);
        spoke_cur[i]=primes[i]%30;
        if(i<N-2)spoke_next[i]=primes[i+1]%30;
    }

    // ═══════════════════════════════════════
    // TESTE 1: Baseline — dados exponenciais sintéticos
    // ═══════════════════════════════════════
    printf("══ TESTE 1: Baseline exponencial sintética ══\n\n");
    {
        mt19937 rng(42);
        // Gerar gaps exponenciais com mesma média e correlação lag-1
        double mean_g=0;for(auto g:gaps)mean_g+=g;mean_g/=(N-1);
        exponential_distribution<double> exp_dist(1.0/mean_g);

        vector<double> syn_gaps(N-1),syn_log(N-1);
        for(int i=0;i<N-1;i++){syn_gaps[i]=exp_dist(rng);syn_log[i]=log(syn_gaps[i]);}

        vector<double> a1(gaps.begin(),gaps.end()-1),a2(gaps.begin()+1,gaps.end());
        vector<double> la1(log_gaps.begin(),log_gaps.end()-1),la2(log_gaps.begin()+1,log_gaps.end());
        vector<double> sa1(syn_gaps.begin(),syn_gaps.end()-1),sa2(syn_gaps.begin()+1,syn_gaps.end());
        vector<double> sla1(syn_log.begin(),syn_log.end()-1),sla2(syn_log.begin()+1,syn_log.end());

        double mi_real_add=compute_MI(a1,a2,30);
        double mi_real_log=compute_MI(la1,la2,30);
        double mi_syn_add=compute_MI(sa1,sa2,30);
        double mi_syn_log=compute_MI(sla1,sla2,30);

        printf("  %-30s %10s %10s %10s\n","","Aditivo","Log","Ratio");
        printf("  %-30s %10.4f %10.4f %10.1f×\n","PRIMOS REAIS",mi_real_add,mi_real_log,mi_real_log/mi_real_add);
        printf("  %-30s %10.4f %10.4f %10.1f×\n","EXPONENCIAL i.i.d.",mi_syn_add,mi_syn_log,mi_syn_log/max(0.0001,mi_syn_add));
        printf("\n  Se exp. i.i.d. também dá ratio alto → artefato do log\n");
        printf("  Se exp. i.i.d. dá ratio ~1 → estrutura genuína nos primos\n\n");
    }

    // ═══════════════════════════════════════
    // TESTE 2: I.M. CONDICIONAL por spoke em log-space
    // ═══════════════════════════════════════
    printf("══ TESTE 2: I.M. condicional por spoke (log-space) ══\n\n");
    printf("  Se I.M.|spoke ≈ 0 → toda a I.M. é Lemke-Oliver (mesmo em log)\n");
    printf("  Se I.M.|spoke > 0 → estrutura NOVA revelada pelo log\n\n");
    {
        printf("  %-12s %10s %10s %10s %10s\n","Spoke","N","I.M.(add)","I.M.(log)","Log/Add");

        double total_mi_add=0,total_mi_log=0;int total_n=0;
        for(int s:SPOKES){
            vector<double> cg,clg,ng,nlg;
            for(int i=0;i<N-2;i++){
                if(spoke_cur[i]==s){
                    cg.push_back(gaps[i]);clg.push_back(log_gaps[i]);
                    ng.push_back(gaps[i+1]);nlg.push_back(log_gaps[i+1]);
                }
            }
            if(cg.size()<100)continue;
            double mi_a=compute_MI(cg,ng,20);
            double mi_l=compute_MI(clg,nlg,20);
            printf("  a=%-9d %10d %10.6f %10.6f %10.1f×\n",s,(int)cg.size(),mi_a,mi_l,mi_l/max(0.000001,mi_a));
            total_mi_add+=mi_a*cg.size();total_mi_log+=mi_l*cg.size();total_n+=cg.size();
        }
        double avg_add=total_mi_add/total_n,avg_log=total_mi_log/total_n;
        printf("\n  Média ponderada:  add=%.6f  log=%.6f  ratio=%.1f×\n",avg_add,avg_log,avg_log/max(0.000001,avg_add));

        if(avg_log<0.005)
            printf("\n  ❌ I.M. condicional (log) ≈ 0 → ARTEFATO Lemke-Oliver\n");
        else if(avg_log<0.02)
            printf("\n  ⚠️ I.M. condicional (log) fraca → sinal marginal\n");
        else
            printf("\n  ✅ I.M. condicional (log) > 0.02 → ESTRUTURA NOVA\n");
    }

    // ═══════════════════════════════════════
    // TESTE 3: I.M. multi-lag em log-space
    // ═══════════════════════════════════════
    printf("\n══ TESTE 3: I.M. por lag (log vs add) ══\n\n");
    printf("  %-6s %10s %10s %10s\n","Lag","I.M.(add)","I.M.(log)","Ratio");
    for(int lag=1;lag<=8;lag++){
        int m=N-1-lag;
        vector<double> a1(m),a2(m),l1(m),l2(m);
        for(int i=0;i<m;i++){a1[i]=gaps[i];a2[i]=gaps[i+lag];l1[i]=log_gaps[i];l2[i]=log_gaps[i+lag];}
        double mia=compute_MI(a1,a2,25),mil=compute_MI(l1,l2,25);
        printf("  %-6d %10.6f %10.6f %10.1f×\n",lag,mia,mil,mil/max(0.000001,mia));
    }

    // ═══════════════════════════════════════
    // TESTE 4: Spoke×Spoke I.M. em log-space
    // ═══════════════════════════════════════
    printf("\n══ TESTE 4: I.M.(log) por par de spokes (s_n, s_{n+1}) ══\n\n");
    {
        map<pair<int,int>,vector<pair<double,double>>> spoke_pairs;
        for(int i=0;i<N-2;i++){
            int s1=spoke_cur[i],s2=spoke_cur[i+1];
            spoke_pairs[{s1,s2}].push_back({log_gaps[i],log_gaps[i+1]});
        }
        printf("  %-10s %8s %10s\n","s→s'","N","I.M.(log)");
        int printed=0;
        for(auto&[k,v]:spoke_pairs){
            if(v.size()<1000)continue;
            vector<double>x(v.size()),y(v.size());
            for(int i=0;i<(int)v.size();i++){x[i]=v[i].first;y[i]=v[i].second;}
            double mi=compute_MI(x,y,15);
            if(printed<12||mi>0.01)
                printf("  %2d→%-6d %8d %10.6f %s\n",k.first,k.second,(int)v.size(),mi,mi>0.01?"★":"");
            printed++;
        }
    }

    // ═══════════════════════════════════════
    // TESTE 5: Poder preditivo — R² de regressão
    // ═══════════════════════════════════════
    printf("\n══ TESTE 5: Poder preditivo (R²) ══\n\n");
    {
        auto R2=[](const vector<double>&x,const vector<double>&y)->double{
            int n=x.size();double sx=0,sy=0,sxx=0,syy=0,sxy=0;
            for(int i=0;i<n;i++){sx+=x[i];sy+=y[i];sxx+=x[i]*x[i];syy+=y[i]*y[i];sxy+=x[i]*y[i];}
            double r=(n*sxy-sx*sy)/sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));return r*r;
        };
        int m=N-2;
        vector<double>g1(m),g2(m),lg1(m),lg2(m),ln1(m),ln2(m);
        for(int i=0;i<m;i++){
            g1[i]=gaps[i];g2[i]=gaps[i+1];
            lg1[i]=log_gaps[i];lg2[i]=log_gaps[i+1];
            ln1[i]=log_norm[i];ln2[i]=log_norm[i+1];
        }
        printf("  %-30s %10s\n","Modelo","R²");
        printf("  %-30s %10.6f\n","g_{n+1} ~ g_n (aditivo)",R2(g1,g2));
        printf("  %-30s %10.6f\n","log(g_{n+1}) ~ log(g_n)",R2(lg1,lg2));
        printf("  %-30s %10.6f\n","log(g/lnp)_{n+1} ~ (g/lnp)_n",R2(ln1,ln2));

        // Condicional por spoke
        for(int s:{1,7,29}){
            vector<double>cg1,cg2,cl1,cl2;
            for(int i=0;i<m;i++){if(spoke_cur[i]==s){cg1.push_back(g1[i]);cg2.push_back(g2[i]);cl1.push_back(lg1[i]);cl2.push_back(lg2[i]);}}
            printf("  %-30s %10.6f\n",(string("g|spoke=")+to_string(s)+" (add)").c_str(),R2(cg1,cg2));
            printf("  %-30s %10.6f\n",(string("g|spoke=")+to_string(s)+" (log)").c_str(),R2(cl1,cl2));
        }
    }

    printf("\n══ VEREDICTO ══\n\n");
    printf("  Compare Teste 1 (baseline) + Teste 2 (condicional) para decidir.\n");
    return 0;
}
