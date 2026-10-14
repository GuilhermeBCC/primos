// ===== T-252: cabeca de nulo-main.inc de T-250 (verbatim de T-245) ate antes de main; main e replicas novos abaixo =====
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
// ===== T-252: replicas e main novos =====
// Familias de replica: modo 0 = LEG (semente de T-250 verbatim: sm_state=seed*G+12345, fluxos deslocados);
// modo 1 = FIX (estado inicial = finalizador splitmix64 de seed*C1+C2, mesmo gerador sm_next, sem sobreposicao);
// modo 2 = MT (std::mt19937_64 por seed_seq, 64 sinais por palavra; gerador independente do splitmix).
#include <random>
static uint64_t sm_mix(uint64_t z){ z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
static double replica(const vector<double>& V, int modo, uint64_t seed, double& S2out){
    double S2=0; size_t n=V.size();
    if(modo==0){
        sm_state=seed*0x9E3779B97F4A7C15ULL+12345ULL;
        for(size_t i=0;i<n;i++){ uint64_t r=sm_next(); double av=fabs(V[i]); S2+=(r&1)?av:-av; }
    } else if(modo==1){
        sm_state=sm_mix(seed*0xD1B54A32D192ED03ULL+0x2545F4914F6CDD1DULL);
        for(size_t i=0;i<n;i++){ uint64_t r=sm_next(); double av=fabs(V[i]); S2+=(r&1)?av:-av; }
    } else {
        std::seed_seq sq{(uint32_t)(seed&0xFFFFFFFFULL),(uint32_t)(seed>>32),0x5eedU,0xC0FFEEU};
        std::mt19937_64 g(sq); uint64_t w=0; int nb=0;
        for(size_t i=0;i<n;i++){ if(nb==0){ w=g(); nb=64; } bool b=w&1; w>>=1; nb--; double av=fabs(V[i]); S2+=b?av:-av; }
    }
    S2out=S2; return S2/(double)n;
}
int main(int argc,char**argv){
    const char* cache=argc>1?argv[1]:nullptr;
    int nleg=argc>2?atoi(argv[2]):400, nfix=argc>3?atoi(argv[3]):1000, nmt=argc>4?atoi(argv[4]):400;
    auto T0=chrono::high_resolution_clock::now();
    auto el=[&](){ return chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count(); };
    vector<bool> comp(MAX_P+1,false);
    vector<int> P;
    for(i64 i=2;i<=MAX_P;i++){ if(!comp[i]){ P.push_back((int)i); for(i64 j=i*i;j<=MAX_P;j+=i)comp[j]=true; } }
    printf("GT pi(%lld)=%d\n",(long long)MAX_P,(int)P.size());
    vector<double> V(P.size());
    bool lido=false;
    if(cache){ FILE*f=fopen(cache,"rb"); if(f){ size_t k=fread(V.data(),sizeof(double),V.size(),f); fclose(f); if(k==V.size()){ lido=true; printf("V lido do cache %s (%zu valores)\n",cache,k);} } }
    if(!lido){
        long long nzero_split=0, nhasse=0, nnonzero=0; vector<int> zeros_split;
        for(size_t i=0;i<P.size();i++){
            i64 p=P[i];
            int ap=compute_ap_fast_v2(p);
            V[i]=ap/sqrt((double)p);
            if(ap!=0)nnonzero++;
            if((double)ap*ap>4.0*(double)p)nhasse++;
            if(p%3==1&&ap==0){nzero_split++; if(zeros_split.size()<20)zeros_split.push_back((int)p);}
            if(p%3==2&&ap!=0)nhasse+=1000000;
        }
        printf("APV2 tempo_s=%.1f nonzero=%lld hasse_violacoes(+1e6 se p=2mod3 nao nulo)=%lld zeros_em_p=1mod3=%lld\n",el(),nnonzero,nhasse,nzero_split);
        printf("ZEROS_P1MOD3 primeiros:"); for(int z:zeros_split)printf(" %d",z); printf("\n");
        fflush(stdout);
        if(cache){ FILE*f=fopen(cache,"wb"); if(f){ fwrite(V.data(),sizeof(double),V.size(),f); fclose(f); printf("V gravado em cache %s\n",cache);} }
    }
    double sumsq=0; for(double v:V)sumsq+=v*v;
    double msq=sumsq/P.size();
    printf("E[a_p^2/p] sobre todos os primos = %.6f ; sigma_pred(mu) = sqrt(E/pi) = %.6e\n",msq,sqrt(msq/P.size()));
    { double sabs=0; for(double v:V)sabs+=fabs(v); printf("E|a_p/sqrt(p)| sobre todos os primos = %.6f\n",sabs/P.size()); }
    fflush(stdout);
    // controle positivo: seed 0 = sinais reais, funcoes verbatim de T-250
    {
        i64 tot; double S2,mu;
        vector<Smp> sl=amostras(P,V,0,1200,tot,S2,mu);
        double tl=theta_de(sl,mu,-0.3,1.0,4000);
        printf("SEED0 %.8f %.2f %.4f\n",mu,S2,tl); fflush(stdout);
    }
    // correlacao teorica entre replicas LEG de deslocamento d: rho(d)=sum_i |V_i||V_{i+d}| / sum_i V_i^2
    {
        int D=nleg>0?nleg:1; vector<double> rho(D,0.0);
        vector<float> A(V.size()); for(size_t i=0;i<V.size();i++)A[i]=(float)fabs(V[i]);
        for(int d=1;d<D;d++){ double s=0; for(size_t i=0;i+d<V.size();i++)s+=(double)A[i]*(double)A[i+d]; rho[d]=s/sumsq; if(d<=5||d%50==0)printf("RHO %d %.6f\n",d,rho[d]); }
        double acc=0; long long np=0; for(int a=1;a<=nleg;a++)for(int b=a+1;b<=nleg;b++){ acc+=rho[b-a]; np++; }
        printf("RHO_MEDIO_PARES_LEG n=%d pares=%lld rho_medio=%.6f sd_ratio_previsto=sqrt(1-rho_medio)=%.6f\n",nleg,np,np?acc/np:0.0,np?sqrt(1-acc/np):0.0);
        fflush(stdout);
    }
    const char* nome[3]={"LEG","FIX","MT"}; int nrep[3]={nleg,nfix,nmt};
    for(int m=0;m<3;m++){
        for(int sd=1;sd<=nrep[m];sd++){ double S2; double mu=replica(V,m,(uint64_t)sd,S2); printf("%s %d %.10e %.4f\n",nome[m],sd,mu,S2); }
        fflush(stdout);
        printf("FIM_FAMILIA %s n=%d t=%.1fs\n",nome[m],nrep[m],el()); fflush(stdout);
    }
    printf("Tempo total: %.1fs\n",el());
    return 0;
}
