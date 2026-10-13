// ---- main de contagem (T-239; nao faz parte de m2_ec_fast.cpp) ----
#include <cstdlib>
#include <ctime>
#include <cstring>
// cellular: tabela de ponteiros para as 8 celulas, na ordem de NOMES_CELULAS (O/F guarda, O/V cornacchia, 0/1 ordem)
typedef int (*apfn)(i64);
static int ap_OO0(i64 p){ return compute_ap_fast(p); }
static apfn CELULAS[8]={ap_OO0,compute_ap_OO1,compute_ap_OV0,compute_ap_OV1,compute_ap_FO0,compute_ap_FO1,compute_ap_FV0,compute_ap_FV1};

// forca bruta 1: tabela de quadrados (nao usa powmod)
static int ap_bf_tab(i64 p){
    std::vector<char> isq(p,0);
    for(i64 y=0;y<p;y++) isq[(y*y)%p]=1;
    i64 N=1;
    for(i64 x=0;x<p;x++){
        i64 r=((x*x%p)*x+7)%p;
        if(r==0) N+=1; else N+= isq[r]?2:0;   // 1+chi(r) = 2 (residuo), 0 (nao-residuo), 1 (zero)
    }
    return (int)(p+1-N);
}
// forca bruta 2: criterio de Euler (powmod)
static int ap_bf_euler(i64 p){
    i64 N=1;
    for(i64 x=0;x<p;x++){
        i64 r=((x*x%p)*x+7)%p;
        if(r==0){ N+=1; continue; }
        i64 e=powmod(r,(p-1)/2,p);
        N+= (e==1)?2:0;
    }
    return (int)(p+1-N);
}
int main(int argc,char**argv){
    i64 B = argc>1 ? atoll(argv[1]) : 100000;   // limite da extensao informativa (forca bruta)
    i64 MAIN_LIM = 30000;
    std::clock_t c0=std::clock(); auto w0=std::chrono::steady_clock::now();
    // ---- G1: crivo proprio, pi(10^6)
    const i64 PM=1000000;
    std::vector<char> comp(PM+1,0); comp[0]=comp[1]=1;
    for(i64 i=2;i*i<=PM;i++) if(!comp[i]) for(i64 j=i*i;j<=PM;j+=i) comp[j]=1;
    i64 pi6=0; for(i64 i=2;i<=PM;i++) if(!comp[i]) pi6++;
    printf("G1 ground_truth pi(10^6) = %lld (esperado 78498) %s\n",(long long)pi6, pi6==78498?"OK":"FALHOU");
    if(pi6!=78498){ printf("ABORTA: ground truth falhou\n"); return 2; }
    // ---- G2/G3/G4 sobre primos 11 <= p < MAIN_LIM
    i64 n_split=0, n_all=0, g2_disc=0, hasse_viol=0, ss_viol=0, c_viol=0, n2mod3=0, n_c=0;
    for(i64 p=11;p<MAIN_LIM;p++){
        if(comp[p]) continue;
        n_all++;
        int a1=ap_bf_tab(p), a2=ap_bf_euler(p);
        if(a1!=a2) g2_disc++;
        if((double)a1*a1>4.0*(double)p) hasse_viol++;
        if(p%3==2){ n2mod3++; if(a1!=0) ss_viol++; }
        else if(p%3==1){
            n_split++;
            int s=0,t=0;
            if(!cornacchia_v2(p,s,t)){ c_viol++; continue; }
            int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
            bool in=false; for(int k=0;k<6;k++) if(c[k]==a1) in=true;
            n_c++; if(!in) c_viol++;
        }
    }
    printf("G2 forca bruta tabela-de-quadrados vs Euler: primos=%lld discordancias=%lld %s\n",(long long)n_all,(long long)g2_disc,g2_disc==0?"OK":"FALHOU");
    printf("G3 Hasse |a_p|<=2sqrt(p): violacoes=%lld %s ; p=2 mod 3: n=%lld a_p!=0: %lld %s ; p=1 mod 3: n=%lld a_p fora de {c(s,t)} ou cornacchia_v2 false: %lld %s\n",
        (long long)hasse_viol,hasse_viol==0?"OK":"FALHOU",(long long)n2mod3,(long long)ss_viol,ss_viol==0?"OK":"FALHOU",(long long)n_c,(long long)c_viol,c_viol==0?"OK":"FALHOU");
    if(g2_disc||hasse_viol||ss_viol||c_viol){ printf("ABORTA: ground truth do instrumento falhou\n"); return 2; }
    // ---- G4 + tabela de verdade para a faixa principal
    std::vector<i64> split; std::vector<int> truth;
    for(i64 p=13;p<MAIN_LIM;p++) if(!comp[p] && p%3==1){ split.push_back(p); truth.push_back(ap_bf_tab(p)); }
    printf("G4 primos p=1 mod 3 com 13<=p<%lld : %zu (OP-899 diz 1609)\n",(long long)MAIN_LIM,split.size());
    // ---- matriz de celulas na faixa principal
    printf("\nMATRIZ (faixa 13<=p<%lld, p=1 mod 3, N=%zu): acertos | erros | dos quais devolve 0\n",(long long)MAIN_LIM,split.size());
    std::vector<std::vector<int>> got(8,std::vector<int>(split.size()));
    for(int k=0;k<8;k++){
        i64 ok=0,err=0,zer=0; std::vector<size_t> wrong;
        for(size_t i=0;i<split.size();i++){
            int a=CELULAS[k](split[i]); got[k][i]=a;
            if(a==truth[i]) ok++; else { err++; if(a==0) zer++; wrong.push_back(i); }
        }
        printf("  celula %s : acertos=%lld erros=%lld zeros=%lld\n",NOMES_CELULAS[k],(long long)ok,(long long)err,(long long)zer);
        if(k==0||k==2||k==4||k==6){
            printf("    primeiros erros (p,verdade,obtido):");
            for(size_t j=0;j<wrong.size()&&j<8;j++) printf(" (%lld,%d,%d)",(long long)split[wrong[j]],truth[wrong[j]],got[k][wrong[j]]);
            printf("\n");
        }
    }
    // ---- P4: efeito da ordem (s,t)
    for(int base=0;base<8;base+=2){
        i64 dif=0; for(size_t i=0;i<split.size();i++) if(got[base][i]!=got[base+1][i]) dif++;
        printf("  ordem (s,t) trocada: celula %s vs %s difere em %lld primos\n",NOMES_CELULAS[base],NOMES_CELULAS[base+1],(long long)dif);
    }
    // ---- tentativa 2: compute_ap_fast_v2 (guarda corrigida + cornacchia_v2 + desambiguacao)
    {
        i64 ok=0,err=0,zer=0,maxpts=0; std::vector<size_t> wrong;
        for(size_t i=0;i<split.size();i++){
            int a=compute_ap_fast_v2(split[i]); if(g_v2_pontos_usados>maxpts) maxpts=g_v2_pontos_usados;
            if(a==truth[i]) ok++; else { err++; if(a==0) zer++; wrong.push_back(i); }
        }
        printf("\nTENTATIVA 2 (compute_ap_fast_v2): acertos=%lld erros=%lld zeros=%lld ; maximo de pontos usados numa chamada=%lld\n",(long long)ok,(long long)err,(long long)zer,(long long)maxpts);
        for(size_t j=0;j<wrong.size()&&j<20;j++) printf("  erro p=%lld verdade=%d obtido=%d\n",(long long)split[wrong[j]],truth[wrong[j]],compute_ap_fast_v2(split[wrong[j]]));
        for(size_t j=0;j<wrong.size()&&j<20;j++){
            i64 pp=split[wrong[j]]; compute_ap_fast_v2(pp);
            printf("  diagnostico p=%lld: pontos_usados=%d sobreviventes=%d :",(long long)pp,g_v2_pontos_usados,g_v2_nsurv);
            i64 g=0; for(int k=0;k<g_v2_nsurv;k++){ i64 Nk=pp+1-g_v2_surv[k]; printf(" a=%d(N=%lld)",g_v2_surv[k],(long long)Nk); i64 x=Nk,y=g; while(y){ i64 r=x%y; x=y; y=r; } g=x; }
            printf(" ; mdc das ordens candidatas=%lld ; N verdadeiro=%lld\n",(long long)g,(long long)(pp+1-truth[wrong[j]]));
        }
    }
    // ---- celula final: diagnostico dos erros
    printf("\nDIAGNOSTICO celula final FV0 (guarda corrigida + cornacchia_v2): todos os candidatos aceitos por [N]P=O\n");
    i64 errosFV0=0;
    for(size_t i=0;i<split.size();i++){
        int a=got[6][i]; if(a==truth[i]) continue;
        errosFV0++;
        i64 p=split[i]; int s=0,t=0; cornacchia_v2(p,s,t);
        int d=compute_ap_DIAG(p);
        printf("  p=%lld verdade=%d obtido=%d (s,t)=(%d,%d) Px=%lld nhit=%d hits:",(long long)p,truth[i],a,s,t,(long long)g_px,g_nhit);
        for(int k=0;k<g_nhit;k++) printf(" %d",g_hit[k]);
        printf(" ; diag_primeiro=%d\n",d);
    }
    printf("  erros em FV0: %lld\n",(long long)errosFV0);
    // ---- extensao informativa: forca bruta ate B na celula FV0
    {
        i64 n=0,err=0,err2=0;
        for(i64 p=13;p<B;p++){
            if(comp[p]||p%3!=1) continue;
            n++; if(CELULAS[6](p)!=ap_bf_tab(p)) err++; if(compute_ap_fast_v2(p)!=ap_bf_tab(p)) err2++;
        }
        printf("\nEXTENSAO (informativa, nao e criterio): forca bruta em 13<=p<%lld, N=%lld: erros FV0=%lld ; erros compute_ap_fast_v2=%lld\n",(long long)B,(long long)n,(long long)err,(long long)err2);
    }
    // ---- tamanho do efeito: S2 e mu ate 10^6, original x FV0 x FV1
    {
        double S_o=0,S_f=0; i64 pi=0,dif=0,dif_split=0,n_split2=0;
        for(i64 p=2;p<=PM;p++){
            if(comp[p]) continue;
            pi++; int ao=compute_ap_fast(p), af=compute_ap_fast_v2(p);
            S_o+=ao/std::sqrt((double)p); S_f+=af/std::sqrt((double)p);
            if(p%3==1) n_split2++;
            if(ao!=af){ dif++; if(p%3==1) dif_split++; }
        }
        printf("EFEITO ate 10^6 (informativo): pi=%lld p=1mod3=%lld ; a_p original != sucessor em %lld primos; S2_orig=%.4f S2_suc=%.4f ; mu_orig=%.8f mu_suc=%.8f ; razao mu_orig/mu_suc=%.4f\n",
            (long long)pi,(long long)n_split2,(long long)dif,S_o,S_f,S_o/pi,S_f/pi,(S_o/pi)/(S_f/pi));
    }
    double cpu=(double)(std::clock()-c0)/CLOCKS_PER_SEC;
    double wall=std::chrono::duration<double>(std::chrono::steady_clock::now()-w0).count();
    printf("\ntempo (informativo): parede=%.3fs cpu=%.3fs cpu/parede=%.3f\n",wall,cpu,cpu/wall);
    return 0;
}
