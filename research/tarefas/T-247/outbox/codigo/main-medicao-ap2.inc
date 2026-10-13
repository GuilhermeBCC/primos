// research-meta
// id: research.tarefas.t-247.main-medicao-ap2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// main de contagem de T-247 (nao faz parte de nenhum dos fontes medidos). Modelo: T-239/outbox/codigo/main-medicao-ap.inc.
// Depende de AP_FN (macro definida pelo gerador: a funcao verbatim sob teste) e dos simbolos do fonte
// (i64, mulmod, powmod, cornacchia, eisenstein_bf). Uso: medicao <saida.tsv> <acertos_esperados_ou_-1> [B]
#include <cstdlib>
#include <cstdio>
#include <cmath>
#include <vector>
#include <ctime>
#include <chrono>

// forca bruta 1: tabela de quadrados (nao usa powmod)
static int bf_tab(i64 p){
    std::vector<char> isq(p,0);
    for(i64 y=0;y<p;y++) isq[(y*y)%p]=1;
    i64 N=1;
    for(i64 x=0;x<p;x++){
        i64 r=((x*x%p)*x+7)%p;
        if(r==0) N+=1; else N+= isq[r]?2:0;
    }
    return (int)(p+1-N);
}
// forca bruta 2: criterio de Euler
static int bf_euler(i64 p){
    i64 N=1;
    for(i64 x=0;x<p;x++){
        i64 r=((x*x%p)*x+7)%p;
        if(r==0){ N+=1; continue; }
        N+= (powmod(r,(p-1)/2,p)==1)?2:0;
    }
    return (int)(p+1-N);
}
static bool cm_ok(i64 p,i64 a){ i64 r=4*p-a*a; if(r<0||r%3) return false; i64 b2=r/3,b=(i64)std::llround(std::sqrt((double)b2)); for(i64 d=-1;d<=1;d++){ if((b+d)>=0&&(b+d)*(b+d)==b2) return true; } return false; }

int main(int argc,char**argv){
    const char* saida = argc>1 ? argv[1] : "saida.tsv";
    long esperado = argc>2 ? atol(argv[2]) : -1;
    i64 B = argc>3 ? atoll(argv[3]) : 100000;
    const i64 LIM=30000;
    std::clock_t c0=std::clock(); auto w0=std::chrono::steady_clock::now();
    printf("PROGRAMA SOB TESTE: %s\n", AP_NOME);
    // G1
    const i64 PM=1000000;
    std::vector<char> comp(PM+1,0); comp[0]=comp[1]=1;
    for(i64 i=2;i*i<=PM;i++) if(!comp[i]) for(i64 j=i*i;j<=PM;j+=i) comp[j]=1;
    i64 pi6=0; for(i64 i=2;i<=PM;i++) if(!comp[i]) pi6++;
    printf("G1 pi(10^6) = %lld (esperado 78498) %s\n",(long long)pi6, pi6==78498?"OK":"FALHOU");
    if(pi6!=78498){ printf("ABORTA\n"); return 2; }
    // G2/G3 sobre 5<=p<LIM
    i64 n_all=0,g2=0,hasse=0,ss_viol=0,cm_viol=0,n2=0,n1=0;
    for(i64 p=5;p<LIM;p++){
        if(comp[p]) continue;
        n_all++;
        int a1=bf_tab(p), a2=bf_euler(p);
        if(a1!=a2) g2++;
        if((double)a1*a1>4.0*(double)p) hasse++;
        if(p%3==2){ n2++; if(a1!=0) ss_viol++; }
        else if(p%3==1){ if(p==7){ printf("G3 nota: p=7 excluido da checagem CM (27*D*D=1323=3^3*7^2: reducao ruim, curva singular mod 7; a_7=%d)\n",a1); continue; } n1++; if(!cm_ok(p,a1)) { cm_viol++; printf("G3 violacao CM p=%lld a=%d\n",(long long)p,a1); } }
    }
    printf("G2 tabela-de-quadrados vs Euler, primos 5<=p<%lld: n=%lld discordancias=%lld %s\n",(long long)LIM,(long long)n_all,(long long)g2,g2==0?"OK":"FALHOU");
    printf("G3 Hasse violacoes=%lld %s ; p=2 mod 3: n=%lld a_p!=0: %lld %s ; p=1 mod 3 (exceto p=7): n=%lld sem 4p-a^2=3b^2: %lld %s\n",
        (long long)hasse,hasse==0?"OK":"FALHOU",(long long)n2,(long long)ss_viol,ss_viol==0?"OK":"FALHOU",(long long)n1,(long long)cm_viol,cm_viol==0?"OK":"FALHOU");
    if(g2||hasse||ss_viol||cm_viol){ printf("ABORTA: ground truth do instrumento falhou\n"); return 2; }
    // tabela de verdade
    std::vector<i64> split; std::vector<int> truth;
    for(i64 p=13;p<LIM;p++) if(!comp[p] && p%3==1){ split.push_back(p); truth.push_back(bf_tab(p)); }
    printf("G4 primos p=1 mod 3 com 13<=p<%lld : %zu (T-239: 1609)\n",(long long)LIM,split.size());
    // contagem
    i64 ok=0,err=0,zer=0,oposto=0,outro=0,errNegC0=0,semRep=0; std::vector<size_t> wrong; std::vector<int> got(split.size());
    for(size_t i=0;i<split.size();i++){
        int a=AP_FN(split[i]); got[i]=a;
        if(a==truth[i]) ok++;
        else {
            err++; wrong.push_back(i);
            if(a==0) zer++; else if(a==-truth[i]) oposto++; else outro++;
            int s=0,t=0;
            if(cornacchia(split[i],s,t)||eisenstein_bf(split[i],s,t)){ if(truth[i]==-(2*s+t)) errNegC0++; } else semRep++;
        }
    }
    printf("\nCONTAGEM (p=1 mod 3, 13<=p<%lld, N=%zu): acertos=%lld erros=%lld ; dos erros: devolve 0=%lld, devolve -verdade=%lld, outro valor=%lld ; verdade==-c[0] (c[0]=2s+t de cornacchia||eisenstein_bf)=%lld ; sem representacao=%lld\n",
        (long long)LIM,split.size(),(long long)ok,(long long)err,(long long)zer,(long long)oposto,(long long)outro,(long long)errNegC0,(long long)semRep);
    printf("  primeiros erros (p,verdade,obtido):");
    for(size_t j=0;j<wrong.size()&&j<12;j++) printf(" (%lld,%d,%d)",(long long)split[wrong[j]],truth[wrong[j]],got[wrong[j]]);
    printf("\n");
    if(esperado>=0) printf("G5 CONTROLE POSITIVO: acertos esperados=%ld obtidos=%lld %s\n",esperado,(long long)ok,(long long)ok==esperado?"OK":"FALHOU");
    { FILE*f=fopen(saida,"w"); if(f){ fprintf(f,"p\tverdade\tobtido\n"); for(size_t i=0;i<split.size();i++) fprintf(f,"%lld\t%d\t%d\n",(long long)split[i],truth[i],got[i]); fclose(f);} }
    // p = 2 mod 3 (informativo)
    { i64 n=0,nz=0; for(i64 p=11;p<LIM;p++) if(!comp[p]&&p%3==2){ n++; if(AP_FN(p)!=0) nz++; }
      printf("INFORMATIVO p=2 mod 3, 11<=p<%lld: n=%lld funcao devolve !=0 em %lld primos\n",(long long)LIM,(long long)n,(long long)nz); }
    // extensao
    { i64 n=0,e=0; for(i64 p=13;p<B;p++){ if(comp[p]||p%3!=1) continue; n++; if(AP_FN(p)!=bf_tab(p)) e++; }
      printf("EXTENSAO (informativa, nao e criterio): 13<=p<%lld, p=1 mod 3, N=%lld: erros=%lld\n",(long long)B,(long long)n,(long long)e); }
    double cpu=(double)(std::clock()-c0)/CLOCKS_PER_SEC;
    double wall=std::chrono::duration<double>(std::chrono::steady_clock::now()-w0).count();
    printf("\ntempo (informativo): parede=%.3fs cpu=%.3fs cpu/parede=%.3f\n",wall,cpu,cpu/wall);
    return (esperado>=0 && ok!=esperado) ? 3 : 0;
}
