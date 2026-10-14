// research-meta
// id: research.tarefas.t-246.teste-ap-v3
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Driver: compara compute_ap_fast_v3 com dois oraculos de forca bruta (tabela de quadrados e
// criterio de Euler) para todo primo p = 1 mod 3 em [13, LIM]. Uso: teste LIM [calibra]
// (calibra: testa as 4 variantes de convencao so com p <= LIM e sai.)
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <chrono>
#include "compute-ap-v3.cpp"
static int bf_tab(i64 p){ std::vector<char> isq(p,0); for(i64 y=0;y<p;y++) isq[(y*y)%p]=1; i64 N=1;
  for(i64 x=0;x<p;x++){ i64 r=((x*x%p)*x+T246_D)%p; if(r==0) N+=1; else N+= isq[r]?2:0; } return (int)(p+1-N); }
static int bf_euler(i64 p){ i64 N=1; for(i64 x=0;x<p;x++){ i64 r=((x*x%p)*x+T246_D)%p; if(!r){N+=1;continue;} N+= (v3_powmod(r,(p-1)/2,p)==1)?2:0; } return (int)(p+1-N); }
int main(int argc,char**argv){
  i64 LIM = argc>1 ? atoll(argv[1]) : 100000; bool calibra = argc>2;
  const i64 PM=1000000; std::vector<char> c(PM+1,0); c[0]=c[1]=1; for(i64 i=2;i*i<=PM;i++) if(!c[i]) for(i64 j=i*i;j<=PM;j+=i) c[j]=1;
  i64 pi6=0; for(i64 i=2;i<=PM;i++) if(!c[i]) pi6++;
  printf("GROUND_TRUTH pi(10^6)=%lld esperado 78498 %s\n",(long long)pi6, pi6==78498?"OK":"FALHOU"); if(pi6!=78498) return 2;
  if (calibra) {
    for (int v=0; v<4; v++) { g_v3_variante=v; int ok=0, tot=0;
      for(i64 p=13;p<=LIM;p++) if(!c[p] && p%3==1){ tot++; if(compute_ap_fast_v3(p)==bf_tab(p)) ok++; }
      printf("CALIBRACAO variante=%d acertos=%d de %d (p em [13,%lld])\n", v, ok, tot, (long long)LIM); }
    return 0;
  }
  long tot=0, bad=0, bad_or=0, main_tot=0, main_bad=0; double tv3=0;
  for(i64 p=13;p<=LIM;p++){ if(c[p]||p%3!=1) continue; tot++;
    int a=bf_tab(p), b=bf_euler(p); if(a!=b){ bad_or++; printf("ORACULOS_DISCORDAM p=%lld %d %d\n",(long long)p,a,b);}
    auto s=std::chrono::steady_clock::now(); int v=compute_ap_fast_v3(p); tv3+=std::chrono::duration<double>(std::chrono::steady_clock::now()-s).count();
    if(p<30000) main_tot++;
    if(v!=a){ bad++; if(p<30000) main_bad++; if(bad<=20) printf("DIVERGE p=%lld v3=%d bf=%d\n",(long long)p,v,a);} }
  printf("p=13: v3=%d bf=%d\n", compute_ap_fast_v3(13), bf_tab(13));
  printf("p=181: v3=%d bf=%d\n", compute_ap_fast_v3(181), bf_tab(181));
  printf("RESULTADO primos p=1 mod 3 em [13,%lld]: total=%ld divergencias=%ld oraculos_discordam=%ld\n",(long long)LIM,tot,bad,bad_or);
  printf("ALVO primos p=1 mod 3 em [13,30000): total=%ld divergencias=%ld\n",main_tot,main_bad);
  printf("TEMPO v3 total=%.6f s por chamada=%.3e s (n=%ld)\n",tv3,tv3/tot,tot);
  return (bad||bad_or) ? 1 : 0; }
