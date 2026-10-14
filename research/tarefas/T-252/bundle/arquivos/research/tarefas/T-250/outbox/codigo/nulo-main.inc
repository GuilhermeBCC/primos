// ===== T-245 nulo-main.inc =====
// Driver do modelo nulo. Calcula a_p de compute_ap_fast_v2 UMA vez para todo primo p <= MAXP_VAL,
// e reaplica as duas analises do codigo original (m2_ec_fast: mu + theta_det; m2_ec_logdetrend:
// mu + theta_lin) sobre (a) os sinais reais (seed 0 = controle positivo) e (b) sinais sorteados por
// seed com |a_p| preservado. Uso: nulo.exe <nseeds>
#include <cstring>
#include <string>
static const i64 MAX_P=MAXP_VAL; // T-245 s2: o original declara MAX_P local a main; o driver precisa dele em escopo de arquivo
static uint64_t sm_state;
static uint64_t sm_next(){ uint64_t z=(sm_state+=0x9E3779B97F4A7C15ULL); z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
struct Smp{double X; double s2r; i64 pi_x;};
struct Win{double lo,hi;};
static const Win WINS[7]={{5e2,5e3},{5e3,5e4},{5e4,5e5},{5e5,5e6},{5e6,5e7},{5e7,5e8},{5e8,1e9}};
// mesma funcao de custo de find_best (m2_ec_fast) / find_theta modo 1 (m2_ec_logdetrend); devolve alpha+0.5
static double theta_de(const vector<Smp>& sm, double mu, double a0, double span, int na){
    double ba=0,bc=1e30;
    for(int t=0;t<na;t++){
        double a=a0+span*t/(na-1.0);
        double mv[7]={};int cc[7]={};
        for(auto&s:sm){
            double d=s.s2r-mu*(double)s.pi_x;
            double v=d*d; v/=pow(s.X,2*a);
            for(int w=0;w<7;w++)if(s.X>=WINS[w].lo&&s.X<=WINS[w].hi){mv[w]+=v;cc[w]++;}
        }
        double m=0;int vv=0;
        for(int w=0;w<7;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
        if(vv<4)continue;m/=vv;
        double dd=0;for(int w=0;w<7;w++)if(cc[w]>0)dd+=(mv[w]-m)*(mv[w]-m);
        dd=sqrt(dd/vv)/(m+1e-30);
        if(dd<bc){bc=dd;ba=a;}
    }
    return ba+0.5;
}
static vector<Smp> amostras(const vector<int>& P, const vector<double>& V, uint64_t seed, int nt, i64& total, double& S2out, double& mu){
    // seed==0: sinais reais; seed>0: sinal sorteado com |V| preservado
    vector<double> targets;
    for(int i=0;i<nt;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/(nt-1.0);
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int nx=0; double S2=0; total=0;
    vector<Smp> out;
    sm_state=seed*0x9E3779B97F4A7C15ULL+12345ULL;
    for(size_t i=0;i<P.size();i++){
        double v=V[i];
        if(seed>0){ uint64_t r=sm_next(); double av=fabs(v); v=(r&1)?av:-av; }
        S2+=v; total++;
        while(nx<(int)targets.size()&&(double)P[i]>=targets[nx]){ out.push_back({(double)P[i],S2,total}); nx++; }
    }
    vector<Smp> u;
    for(size_t i=0;i<out.size();i++){ if(i>0&&out[i].X==out[i-1].X)continue; u.push_back(out[i]); }
    S2out=S2; mu=S2/total;
    return u;
}
int main(int argc,char**argv){
    int nseeds=argc>1?atoi(argv[1]):40;
    auto T0=chrono::high_resolution_clock::now();
    vector<bool> comp(MAX_P+1,false);
    vector<int> P;
    for(i64 i=2;i<=MAX_P;i++){ if(!comp[i]){ P.push_back((int)i); for(i64 j=i*i;j<=MAX_P;j+=i)comp[j]=true; } }
    printf("GT pi(%lld)=%d\n",(long long)MAX_P,(int)P.size());
    vector<double> V(P.size());
    long long nzero_split=0, nhasse=0, nnonzero=0; double sumsq=0; vector<int> zeros_split;
    for(size_t i=0;i<P.size();i++){
        i64 p=P[i];
        int ap=compute_ap_fast_v2(p);
        V[i]=ap/sqrt((double)p);
        sumsq+=V[i]*V[i];
        if(ap!=0)nnonzero++;
        if((double)ap*ap>4.0*(double)p)nhasse++;
        if(p%3==1&&ap==0){nzero_split++; if(zeros_split.size()<20)zeros_split.push_back((int)p);}
        if(p%3==2&&ap!=0)nhasse+=1000000; // p=2 mod 3 deve dar 0
    }
    printf("APV2 tempo_s=%.1f nonzero=%lld hasse_violacoes(+1e6 se p=2mod3 nao nulo)=%lld zeros_em_p=1mod3=%lld\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count(),nnonzero,nhasse,nzero_split);
    printf("ZEROS_P1MOD3 primeiros:"); for(int z:zeros_split)printf(" %d",z); printf("\n");
    double msq=sumsq/P.size();
    printf("E[a_p^2/p] sobre todos os primos = %.6f ; sigma_pred(mu) = sqrt(E/pi) = %.6e\n",msq,sqrt(msq/P.size()));
    printf("COLUNAS seed mu S2 theta_det theta_lin\n");
    for(int sd=0;sd<=nseeds;sd++){
        i64 tot; double S2,mu;
        vector<Smp> sf=amostras(P,V,sd,1000,tot,S2,mu);
        double td=theta_de(sf,mu,-0.2,0.8,3000);
        vector<Smp> sl=amostras(P,V,sd,1200,tot,S2,mu);
        double tl=theta_de(sl,mu,-0.3,1.0,4000);
        printf("SEED %d %.8f %.2f %.4f %.4f\n",sd,mu,S2,td,tl);
        fflush(stdout);
    }
    printf("Tempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
