// ===== T-262: driver de deriva injetada no nulo FIX. A cabeca (ate antes de "T-255: replicas FIX") vem VERBATIM de nulo-t255.inc de T-255 (inclui amostras e theta_de); esta parte substitui o resto =====
// Uso: nulo.exe <cache> <variante> <seed_lo> <seed_hi>
//   variante V : so calcula a_p de v2 (V = a_p/sqrt p) e grava o cache; imprime controles GT/Hasse/zeros.
//   variante A : deriva aditiva v=(+-|v|)+mu_inj; theta_lin com mu=S2/total do sinal COM deriva (como o programa original).
//   variante B : deriva por desequilibrio de sinais: primo negativo vira positivo se u<q (u de r>>11), q=mu_inj/mean|V|.
//   variante C : amostras de A, theta_de com mu da replica SEM deriva (deriva nao subtraida): controle positivo.
//   variante W : igual a C mas na grade larga theta_de(...,-0.3,2.0,7999); imprime tambem o theta sem deriva na grade larga.
// Por semente: linha BASE (replica FIX sem deriva, caminho de amostras_fix de T-255) e, para g=0..10, linha DER.
static uint64_t sm_mix(uint64_t z){ z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
// mesma logica de amostras_fix de T-255 (estado inicial FIX, um r por primo, bit 0 = sinal); acrescenta a deriva.
static vector<Smp> amostras_deriva(const vector<int>& P, const vector<double>& V, uint64_t seed, int nt, char var, double minj, double q, i64& total, double& S2out, double& mu){
    vector<double> targets;
    for(int i=0;i<nt;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/(nt-1.0);
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int nx=0; double S2=0; total=0;
    vector<Smp> out;
    sm_state=sm_mix(seed*0xD1B54A32D192ED03ULL+0x2545F4914F6CDD1DULL);
    for(size_t i=0;i<P.size();i++){
        double v=V[i];
        { uint64_t r=sm_next(); double av=fabs(v); bool pos=(r&1)!=0;
          if(var=='B' && q>0 && !pos){ double u=(double)(r>>11)*(1.0/9007199254740992.0); if(u<q) pos=true; }
          v=pos?av:-av;
          if((var=='A'||var=='C'||var=='W') && minj!=0.0) v+=minj; }
        S2+=v; total++;
        while(nx<(int)targets.size()&&(double)P[i]>=targets[nx]){ out.push_back({(double)P[i],S2,total}); nx++; }
    }
    vector<Smp> u;
    for(size_t i=0;i<out.size();i++){ if(i>0&&out[i].X==out[i-1].X)continue; u.push_back(out[i]); }
    S2out=S2; mu=S2/total;
    return u;
}
int main(int argc,char**argv){
    const char* cache=argc>1?argv[1]:nullptr;
    char var=argc>2?argv[2][0]:'V';
    int lo=argc>3?atoi(argv[3]):1, hi=argc>4?atoi(argv[4]):1000;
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
    if(var=='V'){ printf("Tempo total: %.1fs\n",el()); return 0; }
    double sumabs=0; for(double v:V)sumabs+=fabs(v);
    double meanabs=sumabs/(double)P.size();
    printf("MEANABSV %.10f\n",meanabs);
    {
        i64 tot; double S2,mu;
        vector<Smp> sl=amostras(P,V,0,1200,tot,S2,mu);
        double tl=theta_de(sl,mu,-0.3,1.0,4000);
        printf("SEED0 %.8f %.2f %.4f\n",mu,S2,tl); fflush(stdout);
    }
    const double MUORIG = (MAX_P==10000000LL)?0.12569862:0.12655748; // mu_linear do original (T-245 out_logd_orig_{7,8}.txt)
    const double G[11]={0.0,0.0005,0.001,0.002,0.005,0.01,0.02,0.05,0.10,MUORIG,0.13};
    for(int g=0;g<11;g++)printf("GRADE %d %.8f\n",g,G[g]);
    printf("VARIANTE %c seeds %d..%d\n",var,lo,hi);
    for(int sd=lo;sd<=hi;sd++){
        i64 tot; double S2b,mub;
        vector<Smp> s0=amostras_deriva(P,V,(uint64_t)sd,1200,'0',0.0,0.0,tot,S2b,mub);
        double th0=theta_de(s0,mub,-0.3,1.0,4000);
        printf("BASE %d %.10e %.4f %.6f\n",sd,mub,S2b,th0);
        if(var=='W'){ double thw=theta_de(s0,mub,-0.3,2.0,7999); printf("BASEW %d %.6f\n",sd,thw); }
        for(int g=0;g<11;g++){
            double minj=G[g], q=(var=='B')?minj/meanabs:0.0;
            double S2,mu;
            vector<Smp> sl=amostras_deriva(P,V,(uint64_t)sd,1200,var,minj,q,tot,S2,mu);
            double th;
            if(var=='A'||var=='B') th=theta_de(sl,mu,-0.3,1.0,4000);
            else if(var=='C') th=theta_de(sl,mub,-0.3,1.0,4000);
            else th=theta_de(sl,mub,-0.3,2.0,7999);
            printf("DER %c %d %d %.10e %.6f\n",var,sd,g,mu,th);
        }
        if(sd%25==0)fflush(stdout);
    }
    fflush(stdout);
    printf("FIM_FRAGMENTO %c %d..%d t=%.1fs\n",var,lo,hi,el());
    printf("Tempo total: %.1fs\n",el());
    return 0;
}
