// ---- main de contagem (T-235; nao faz parte de m2_ec_fast.cpp) ----
#include <cstdlib>
static bool rep_ok(i64 p,int s,int t){ return s>=0 && t>=0 && (i64)s*s+(i64)s*t+(i64)t*t==p; }
int main(int argc,char**argv){
    i64 PMAX = argc>1 ? atoll(argv[1]) : 1000000;
    std::vector<char> c(PMAX+1,0); c[0]=c[1]=1;
    for(i64 i=2;i*i<=PMAX;i++) if(!c[i]) for(i64 j=i*i;j<=PMAX;j+=i) c[j]=1;
    i64 pi6=0; for(i64 i=2;i<=1000000 && i<=PMAX;i++) if(!c[i]) pi6++;
    printf("ground_truth pi(min(PMAX,10^6)) = %lld (esperado 78498 se PMAX>=10^6)\n", pi6);
    i64 total=0;
    i64 o_false=0, o_false_gcubo=0, o_false_gnaocubo=0, o_true_div=0, o_true_div_ord=0, o_true_errado=0;
    i64 a_false=0, a_false_xlty=0, a_true_div=0, a_true_div_ord=0, a_true_errado=0;
    i64 s_false=0, s_div=0, s_div_ord=0, s_errado=0, bf_false=0;
    for(i64 p=7;p<=PMAX;p++){
        if(c[p]||p%3!=1) continue;
        total++;
        i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1) g++;
        bool gcubo = powmod(g,(p-1)/3,p)==1;
        int bs=0,bt=0; bool bok=eisenstein_bf(p,bs,bt);
        if(!bok||!rep_ok(p,bs,bt)){ bf_false++; continue; }
        int s=0,t=0;
        bool ok=cornacchia(p,s,t);
        if(!ok){ o_false++; if(gcubo)o_false_gcubo++; else o_false_gnaocubo++; }
        else {
            if(!rep_ok(p,s,t)) o_true_errado++;
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) o_true_div++;
            if(s!=bs||t!=bt) o_true_div_ord++;
        }
        s=0;t=0; ok=cornacchia_A(p,s,t);
        if(!ok){ a_false++; bool xlty = (bt%2==0) ? false : true; if(xlty)a_false_xlty++; }
        else {
            if(!rep_ok(p,s,t)) a_true_errado++;
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) a_true_div++;
            if(s!=bs||t!=bt) a_true_div_ord++;
        }
        s=-1;t=-1; ok=cornacchia_v2(p,s,t);
        if(!ok) s_false++;
        else {
            if(!rep_ok(p,s,t)) s_errado++;
            if(s!=bs||t!=bt) s_div++;               // comparacao do PAR ORDENADO (s,t) com eisenstein_bf
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) s_div_ord++;           // comparacao normalizada (min,max)
        }
    }
    printf("faixa: p = 1 mod 3, 7 <= p <= %lld\n", PMAX);
    printf("primos_na_faixa = %lld\n", total);
    printf("eisenstein_bf_false_ou_invalido = %lld\n", bf_false);
    printf("ORIG false = %lld (g_cubo %lld, g_nao_cubo %lld)\n", o_false, o_false_gcubo, o_false_gnaocubo);
    printf("ORIG true: rep_invalida=%lld div_par_ordenado=%lld div_normalizado=%lld\n", o_true_errado, o_true_div_ord, o_true_div);
    printf("A    false = %lld (dos quais com t de bf impar i.e. x<y: %lld)\n", a_false, a_false_xlty);
    printf("A    true: rep_invalida=%lld div_par_ordenado=%lld div_normalizado=%lld\n", a_true_errado, a_true_div_ord, a_true_div);
    printf("S    false = %lld  (%.6f%% dos primos da faixa)\n", s_false, total? 100.0*s_false/total : 0.0);
    printf("S    true: rep_invalida=%lld div_par_ordenado_vs_bf=%lld div_normalizado_vs_bf=%lld\n", s_errado, s_div, s_div_ord);
    return 0;
}
