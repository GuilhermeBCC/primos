// divergencia_ap_escala.cpp — T-092 (derivado de divergencia_ap.cpp de T-091,
// sha256 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf)
//
// TRES alteracoes, e nenhuma toca os dois motores nem o oraculo:
//   (1) 3o argumento ORA_MAX = teto de p para a chamada do oraculo DENTRO da Fase 2.
//       Ausente => ORA_MAX = MAXP => comportamento identico ao fonte congelado.
//   (2) quando ORA_MAX < MAXP, S_r NAO e acumulado e a Fase 4 imprime NAO MEDIDA,
//       em vez de imprimir mu_oraculo derivado de um oraculo parcial.
//   (3) Fase 0 ganha a quarta linha de ground truth, pi(10^7) = 664579.
// F_compute_ap, D_compute_ap e ref_ap ficam byte a byte como no congelado.
//
// divergencia_ap.cpp — T-091
// Conta em quantos primos p <= 10^6 os DOIS motores de a_p divergem, com anatomia.
//
// Os dois motores sao portados 1:1 dos fontes congelados do bundle:
//   F_* : compute_ap_fast  de m2_ec_fast.cpp      (sha256 4a367ad3...)  L96-127
//   D_* : compute_ap       de m2_ec_detrended.cpp (sha256 f2c17abe...)  L79-89
//
// A UNICA alteracao e um parametro de saida `why` que registra POR QUAL caminho
// o retorno saiu. Nenhum `if` novo, nenhuma condicao alterada, nenhuma ordem
// trocada: o inteiro devolvido e o do original. A clausula 2 do criterio de
// morte de T-091 exige exatamente isso.
//
// g++ -O2 -std=c++17 -o divap divergencia_ap.cpp

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64 = long long;

// ---------------------------------------------------------------- codigos de saida
enum Why {
    W_INERT       = 0, // p%3==2 : a_p=0 e a RESPOSTA CERTA (primo inerte)
    W_SMALL       = 1, // fast: p<5   | det: p==2||p==3
    W_BADRED      = 2, // (27*D*D)%p==0  (p divide 1323 = 3^3*7^2)
    W_DECOMP_FAIL = 3, // decomposicao de Eisenstein falhou
    W_POINT_FAIL  = 4, // nenhum ponto achado no teto de busca
    W_NO_CAND     = 5, // nenhum candidato anulou -> return 0 final
    W_ZERO_OK     = 6, // um candidato de VALOR 0 anulou -> 0 devolvido como sucesso
    W_OK          = 7  // sucesso com valor != 0
};
static const char* WHY_NAME[8] = {
    "inerte(p%3==2)", "guarda-pequeno", "guarda-ma-reducao", "decomp-falhou",
    "ponto-falhou", "nenhum-candidato", "zero-como-sucesso", "ok"
};

// ================================================================ ARITMETICA
// Identica nos dois fontes (mulmod/powmod/modinv). Uma copia so.
static i64 mulmod(i64 a, i64 b, i64 m) { return (__int128)a * b % m; }
static i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulmod(r, b, m); b = mulmod(b, b, m); e >>= 1; } return r;
}
static i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

const i64 D = 7;

// ================================================================ MOTOR F (m2_ec_fast.cpp)
// cornacchia — m2_ec_fast.cpp:17-66, verbatim
static bool F_cornacchia(i64 p, int &s_out, int &t_out) {
    if(p==3){s_out=1;t_out=1;return true;}
    if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p);
    i64 r=(2*w+1)%p; if(r<0)r+=p;
    if(mulmod(r,r,p)!=((p-3)%p+p)%p) r=p-r;
    i64 r0=r; if(r0>p)r0-=p;
    i64 a=p, b=r0;
    i64 lim=(i64)(sqrt((double)p)*1.16)+1;
    while(b>lim){i64 t=a%b;a=b;b=t;}
    for(int sign=0;sign<2;sign++){
        i64 bb=sign?a:b;
        for(int k=0;k<4;k++){
            i64 u=bb; if(k>=2)u=2*p-bb; if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;
            i64 rem=4*p-u*u;
            if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3;
            i64 v=(i64)round(sqrt((double)v2));
            if(v*v!=v2)continue;
            if((u-v)%2==0&&(u-v)>=0){
                s_out=(int)((u-v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u+v)%2==0&&(u+v)>=0){
                s_out=(int)((u+v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u-v)%2==0){
                int ss=(int)abs((u-v)/2),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}
            }
        }
    }
    return false;
}

// eisenstein_bf — m2_ec_fast.cpp:69-78, verbatim
static bool F_eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){
        i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}
        }
    }return false;
}

struct FPt{i64 x,y;bool inf;};
static FPt F_INF={0,0,true};
// padd/smul — m2_ec_fast.cpp:82-93, verbatim
static FPt F_padd(FPt P,FPt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return F_INF;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return F_INF;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);
    i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
static FPt F_smul(i64 k,FPt P,i64 p){
    if(!k||P.inf)return F_INF;if(k<0){P.y=(p-P.y)%p;k=-k;}
    FPt r=F_INF,t=P;while(k>0){if(k&1)r=F_padd(r,t,p);t=F_padd(t,t,p);k>>=1;}return r;
}

// compute_ap_fast — m2_ec_fast.cpp:96-127.
// `why`, `st`, `cand`, `n_anula`, `mask_anula`, `idx_dev` sao SAIDA de diagnostico.
// n_anula/mask_anula sao calculados num laco SEPARADO, ANTES do laco de retorno,
// para nao interferir no `break`/`return` do original.
static int F_compute_ap(i64 p, int *why, int st[2], int cand[6], int *n_anula, int *mask_anula, int *idx_dev) {
    *why = W_OK; st[0]=st[1]=0; for(int i=0;i<6;i++)cand[i]=0;
    *n_anula = -1; *mask_anula = 0; *idx_dev = -1;
    // L97: guarda. Desdobrada em tres SO para o rotulo; a condicao e a mesma e na mesma ordem.
    if(p<5||p%3==2||(27*D*D)%p==0){
        if(p<5) *why = W_SMALL; else if(p%3==2) *why = W_INERT; else *why = W_BADRED;
        return 0;
    }
    int s,t;
    if(!F_cornacchia(p,s,t)&&!F_eisenstein_bf(p,s,t)){ *why = W_DECOMP_FAIL; return 0; }
    st[0]=s; st[1]=t;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    for(int i=0;i<6;i++)cand[i]=c[i];
    FPt P=F_INF;
    for(i64 x=1;x<200;x++){
        i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            i64 y; if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{
                i64 q=p-1;int ss2=0;while(!(q&1)){q>>=1;ss2++;}
                i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;
                i64 M=ss2,cc=powmod(z,q,p),tt=powmod(rhs,q,p),R=powmod(rhs,(q+1)/2,p);
                while(tt!=1){i64 i=1;i64 tmp=mulmod(tt,tt,p);while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}
                i64 b=cc;for(i64 j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;cc=mulmod(b,b,p);tt=mulmod(tt,cc,p);R=mulmod(R,b,p);}
                y=R;
            }
            if(mulmod(y,y,p)==rhs){P={x,y,false};break;}
        }
    }
    if(P.inf){ *why = W_POINT_FAIL; return 0; }

    // --- diagnostico: quantos dos SEIS anulam, sem a regra de pulo e sem break ---
    int na=0, mk=0;
    for(int i=0;i<6;i++){ i64 N=p+1-c[i]; if(F_smul(N,P,p).inf){ na++; mk|=(1<<i); } }
    *n_anula=na; *mask_anula=mk;

    // --- retorno logico: L121-126, verbatim ---
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(F_smul(N,P,p).inf){ *idx_dev=i; *why = (c[i]==0)?W_ZERO_OK:W_OK; return c[i]; }
    }
    *why = W_NO_CAND;
    return 0;
}

// ================================================================ MOTOR D (m2_ec_detrended.cpp)
// eisenstein — m2_ec_detrended.cpp:28-37, verbatim
static bool D_eisenstein(int p, int &s, int &t) {
    for(int ss=0;(long long)ss*ss<=p;ss++){
        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((long long)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(long long)ss*ss+(long long)ss*t+(long long)t*t==p){s=ss;return true;}
        }
    } return false;
}
// sqrt_mod — m2_ec_detrended.cpp:39-49, verbatim
static long long D_sqrt_mod(long long n, long long p) {
    n=((n%p)+p)%p; if(n==0)return 0;
    if(powmod(n,(p-1)/2,p)!=1)return -1;
    if(p%4==3)return powmod(n,(p+1)/4,p);
    long long q=p-1,ss=0; while(q%2==0){q/=2;ss++;}
    long long z=2; while(powmod(z,(p-1)/2,p)!=p-1)z++;
    long long M=ss,c=powmod(z,q,p),t=powmod(n,q,p),R=powmod(n,(q+1)/2,p);
    while(true){if(t==1)return R;long long i=1;long long tmp=mulmod(t,t,p);
    while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}long long b=c;
    for(long long j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;c=mulmod(b,b,p);t=mulmod(t,c,p);R=mulmod(R,b,p);}
}
struct DPt{long long x,y;bool inf;};
static DPt D_INF={0,0,true};
// padd/smul — m2_ec_detrended.cpp:53-64, verbatim
static DPt D_padd(DPt P,DPt Q,long long p){
    if(P.inf)return Q;if(Q.inf)return P;long long lam,num,den;
    if(P.x==Q.x){if(P.y==Q.y){if(P.y==0)return D_INF;num=mulmod(3,mulmod(P.x,P.x,p),p);den=mulmod(2,P.y,p);}
    else return D_INF;}else{num=((Q.y-P.y)%p+p)%p;den=((Q.x-P.x)%p+p)%p;}
    lam=mulmod(num,modinv(den,p),p);
    long long rx=((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p,ry=((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return{rx,ry,false};
}
static DPt D_smul(long long k,DPt P,long long p){
    if(k==0||P.inf)return D_INF;if(k<0){P.y=(p-P.y)%p;k=-k;}
    DPt r=D_INF,t=P;while(k>0){if(k&1)r=D_padd(r,t,p);t=D_padd(t,t,p);k>>=1;}return r;
}
// find_point — m2_ec_detrended.cpp:67-77, verbatim
static DPt D_find_point(long long DD, long long p) {
    for(long long x=1;x<p&&x<1000;x++){
        long long rhs=((mulmod(mulmod(x,x,p),x,p)+DD)%p+p)%p;
        if(rhs==0)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            long long y=D_sqrt_mod(rhs,p);
            if(y>=0&&mulmod(y,y,p)==rhs)return{x,y,false};
        }
    }
    return D_INF;
}
// compute_ap — m2_ec_detrended.cpp:79-89. `why`,`st`,`nr_out`,`px_out` sao diagnostico.
static int D_compute_ap(int p, int *why, int st[2], int *nr_out, long long *px_out) {
    *why = W_OK; st[0]=st[1]=0; *nr_out=-1; *px_out=-1;
    if(p==2||p==3){ *why=W_SMALL; return 0; }
    if(p%3==2){ *why=W_INERT; return 0; }
    if((27LL*D*D)%p==0){ *why=W_BADRED; return 0; }
    int s,t; if(!D_eisenstein(p,s,t)){ *why=W_DECOMP_FAIL; return 0; }
    st[0]=s; st[1]=t;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    int u[6];int nc=0;
    for(int i=0;i<6;i++){bool d=false;for(int j=0;j<nc;j++)if(u[j]==c[i]){d=true;break;}if(!d&&c[i]!=0)u[nc++]=c[i];}
    DPt P=D_find_point(D,p); if(P.inf){ *why=W_POINT_FAIL; return 0; }
    *px_out = P.x;
    int res[6];int nr=0;
    for(int i=0;i<nc;i++){long long N=(long long)p+1-u[i];DPt Q=D_smul(N,P,p);if(Q.inf)res[nr++]=u[i];}
    *nr_out = nr;
    if(nr>=1){ *why=(res[0]==0)?W_ZERO_OK:W_OK; return res[0]; }
    *why=W_NO_CAND; return 0;
}

// ================================================================ ORACULO DE REFERENCIA
// a_p = -(soma_{x=0}^{p-1} chi(x^3+D)), chi = simbolo de Legendre.
// Sai da definicao de #E(F_p) = 1 + soma_x (1 + chi(x^3+D)); nao usa nenhuma
// das duas implementacoes, nem a decomposicao de Eisenstein.
static vector<char> qrbuf;
static int ref_ap(long long p) {
    qrbuf.assign((size_t)p, 0);
    for (long long i = 1; i <= (p - 1) / 2; i++) qrbuf[(size_t)((i * i) % p)] = 1;
    long long acc = 0;
    for (long long x = 0; x < p; x++) {
        long long v = ((x * x) % p) * x % p; v = (v + D) % p;
        if (v == 0) continue;
        acc += qrbuf[(size_t)v] ? 1 : -1;
    }
    return (int)(-acc);
}

// ================================================================ MAIN
int main(int argc, char** argv) {
    const long long MAXP    = (argc > 1) ? atoll(argv[1]) : 1000000LL;
    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;
    const long long ORA_MAX = (argc > 3) ? atoll(argv[3]) : MAXP;   // T-092: teto do oraculo na Fase 2
    const bool ora_full = (ORA_MAX >= MAXP);                        // T-092
    auto T0 = chrono::high_resolution_clock::now();

    printf("=== T-091 - divergencia entre os dois motores de a_p ===\n");
    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld\n", MAXP, REF_MAX);
    printf("oraculo na Fase 2: %s (ORA_MAX = %lld)\n\n", ora_full ? "LIGADO na faixa inteira" : "DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida", ORA_MAX);

    // ---------------- FASE 0: ground truth do crivo (papel agente-cientifico, secao 3)
    printf("-- Fase 0: verificacao contra tabela conhecida --\n");
    vector<char> comp((size_t)MAXP + 1, 0);
    for (long long i = 2; i * i <= MAXP; i++) if (!comp[(size_t)i]) for (long long j = i * i; j <= MAXP; j += i) comp[(size_t)j] = 1;
    vector<long long> primes;
    long long pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;
    for (long long i = 2; i <= MAXP; i++) if (!comp[(size_t)i]) {
        primes.push_back(i);
        if (i <= 10000) pi4++;
        if (i <= 100000) pi5++;
        if (i <= 1000000) pi6++;
        if (i <= 10000000) pi7++;
    }
    struct GT { const char* nm; long long got, want, need; };
    GT gts[4] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000}, {"pi(10^7)", pi7, 664579, 10000000} };
    int gt_fail = 0;
    for (int i = 0; i < 4; i++) {
        if (MAXP < gts[i].need) { printf("   %-10s  n/a (fora da faixa rodada)\n", gts[i].nm); continue; }
        bool ok = gts[i].got == gts[i].want;
        if (!ok) gt_fail++;
        printf("   %-10s  obtido %-9lld  tabelado %-9lld  %s\n", gts[i].nm, gts[i].got, gts[i].want, ok ? "OK" : "FALHOU");
    }
    if (gt_fail) { printf("\n   GROUND TRUTH FALHOU - nenhum resultado deste programa vale. Abortando.\n"); return 1; }
    printf("   crivo conferido. %lld primos em [2,%lld]\n\n", (long long)primes.size(), MAXP);

    // ---------------- FASE 1: oraculo x cada motor, na subfaixa de referencia
    printf("-- Fase 1: oraculo independente (contagem de pontos por definicao) --\n");
    long long ref_n = 0, ref_f_wrong = 0, ref_d_wrong = 0, ref_both_wrong = 0;
    long long ref_f_missed_c1 = 0; // fast errou E o a_p verdadeiro era c[1] = -(2s+t)
    long long ref_f_zero_but_nonzero = 0, ref_d_zero_but_nonzero = 0;
    for (size_t i = 0; i < primes.size(); i++) {
        long long p = primes[i];
        if (p > REF_MAX) break;
        if (p == 2 || p == 3 || p == 7) continue; // curva singular mod p
        int r = ref_ap(p);
        int wf, wd, stf[2], std_[2], cf[6], na, mk, idev, nr; long long px;
        int af = F_compute_ap(p, &wf, stf, cf, &na, &mk, &idev);
        int ad = D_compute_ap((int)p, &wd, std_, &nr, &px);
        ref_n++;
        bool bf = (af != r), bd = (ad != r);
        if (bf) ref_f_wrong++;
        if (bd) ref_d_wrong++;
        if (bf && bd) ref_both_wrong++;
        if (af == 0 && r != 0) ref_f_zero_but_nonzero++;
        if (ad == 0 && r != 0) ref_d_zero_but_nonzero++;
        if (bf && r == cf[1] && cf[1] != 0) ref_f_missed_c1++;
        // anomalia: erro de FAST que o pulo de c[1] NAO explica
        if (bf && !(r == cf[1] && cf[1] != 0))
            printf("   [!] FAST != oraculo em p=%lld e NAO e o pulo de c[1] : ap_fast=%d ap_ref=%d c[]={%d,%d,%d,%d,%d,%d} (s,t)=(%d,%d) n_anula=%d idx_dev=%d caminho=%s\n",
                   p, af, r, cf[0], cf[1], cf[2], cf[3], cf[4], cf[5], stf[0], stf[1], na, idev, WHY_NAME[wf]);
        // anomalia: DETRENDED errando o oraculo e caso raro; imprime todos
        if (bd && ref_d_wrong <= 40)
            printf("   [!] DETRENDED != oraculo em p=%lld : ap_det=%d  ap_ref=%d  ap_fast=%d  (s,t)=(%d,%d) nr=%d Px=%lld caminho=%s\n",
                   p, ad, r, af, std_[0], std_[1], nr, px, WHY_NAME[wd]);
        // anomalia: os dois nao-zero e diferentes
        if (af != ad && af != 0 && ad != 0)
            printf("   [!] balde-1 em p=%lld : ap_fast=%d  ap_det=%d  ap_ref=%d  n_anula_fast=%d nr_det=%d\n",
                   p, af, ad, r, na, nr);
    }
    printf("   primos testados contra o oraculo: %lld  (2, 3 e 7 excluidos: curva singular)\n", ref_n);
    printf("   motor FAST      discorda do oraculo em %lld primos  (fracao %.6f)\n", ref_f_wrong, ref_n ? (double)ref_f_wrong / ref_n : 0.0);
    printf("   motor DETRENDED discorda do oraculo em %lld primos  (fracao %.6f)\n", ref_d_wrong, ref_n ? (double)ref_d_wrong / ref_n : 0.0);
    printf("   os dois errados no mesmo primo: %lld\n", ref_both_wrong);
    printf("   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST %lld   DETRENDED %lld\n", ref_f_zero_but_nonzero, ref_d_zero_but_nonzero);
    printf("   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): %lld\n\n", ref_f_missed_c1);

    // ---------------- FASE 2: divergencia sobre a faixa inteira
    printf("-- Fase 2: divergencia FAST x DETRENDED em p <= %lld --\n", MAXP);
    FILE* csv = fopen("divergencias.csv", "w");
    fprintf(csv, "p,ap_fast,why_fast,s_fast,t_fast,ap_det,why_det,s_det,t_det,balde,n_anula_fast,nr_det\n");

    long long n_tot = 0, n_igual = 0;
    long long b1 = 0, b2 = 0, b3 = 0;             // baldes pedidos pela montagem
    long long whyF[8] = {0}, whyD[8] = {0};
    long long hasse_f = 0, hasse_d = 0;
    long long multi_f = 0, multi_d = 0;           // >1 candidato anula
    long long st_diff = 0;                        // (s,t) diferente entre os motores
    double S_f = 0, S_d = 0, S_r = 0;
    long long ncsv = 0;
    // Fase 4 embutida: mu do ORACULO sobre a MESMA faixa.
    // O oraculo so e chamado onde algum dos dois motores PODE errar:
    //   - os dois discordam, ou
    //   - mais de um candidato anulou o ponto em algum dos dois (na>1 ou nr>1).
    // Onde os dois concordam E exatamente um candidato anulou, esse candidato e
    // o a_p verdadeiro: o verdadeiro esta na lista e anula, e e o unico que anula.
    // A subfaixa da Fase 1 testa essa premissa de fato — os 4 erros de DETRENDED
    // ali tem todos nr=2, e nenhum tem nr=1.
    long long n_oraculo = 0, n_ora_det_errou = 0, n_ora_fast_errou = 0;

    for (size_t i = 0; i < primes.size(); i++) {
        long long p = primes[i];
        int wf, wd, stf[2], std_[2], cf[6], na, mk, idev, nr; long long px;
        int af = F_compute_ap(p, &wf, stf, cf, &na, &mk, &idev);
        int ad = D_compute_ap((int)p, &wd, std_, &nr, &px);
        n_tot++; whyF[wf]++; whyD[wd]++;
        S_f += af / sqrt((double)p);
        S_d += ad / sqrt((double)p);
        if ((double)llabs(af) > 2.0 * sqrt((double)p)) hasse_f++;
        if ((double)llabs(ad) > 2.0 * sqrt((double)p)) hasse_d++;
        if (na > 1) multi_f++;
        if (nr > 1) multi_d++;
        if (stf[0] || stf[1]) { if (std_[0] || std_[1]) { if (stf[0] != std_[0] || stf[1] != std_[1]) st_diff++; } }

        int ar;
        if (ora_full) {                                              // T-092: bloco identico ao congelado
            if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
            else ar = ad;
            S_r += ar / sqrt((double)p);
        }                                                            // T-092: senao S_r nao e acumulado

        int balde = 0;
        if (af == ad) { n_igual++; }
        else if (af != 0 && ad != 0) { balde = 1; b1++; }
        else { balde = 2; b2++; }
        // balde 3: os dois devolvem zero, por caminhos diferentes
        if (af == 0 && ad == 0 && wf != wd) { balde = 3; b3++; }

        if (balde != 0) {
            ncsv++;
            fprintf(csv, "%lld,%d,%s,%d,%d,%d,%s,%d,%d,%d,%d,%d\n",
                    p, af, WHY_NAME[wf], stf[0], stf[1], ad, WHY_NAME[wd], std_[0], std_[1], balde, na, nr);
        }
    }
    fclose(csv);

    printf("   primos processados: %lld\n", n_tot);
    printf("   concordam (mesmo inteiro devolvido): %lld\n", n_igual);
    printf("   DIVERGEM (inteiro devolvido diferente): %lld   fracao %.6f\n\n", n_tot - n_igual, (double)(n_tot - n_igual) / n_tot);
    printf("   balde 1 - os dois nao-zero e diferentes ............. %lld\n", b1);
    printf("   balde 2 - um devolve zero e o outro nao ............. %lld\n", b2);
    printf("   balde 3 - os dois devolvem zero por caminhos difs ... %lld\n", b3);
    printf("   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,\n");
    printf("    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)\n\n");

    printf("   anatomia dos retornos, por caminho:\n");
    printf("   %-20s %12s %12s\n", "caminho", "FAST", "DETRENDED");
    for (int i = 0; i < 8; i++) printf("   %-20s %12lld %12lld\n", WHY_NAME[i], whyF[i], whyD[i]);
    long long fail_f = whyF[W_SMALL] + whyF[W_BADRED] + whyF[W_DECOMP_FAIL] + whyF[W_POINT_FAIL] + whyF[W_NO_CAND];
    long long fail_d = whyD[W_SMALL] + whyD[W_BADRED] + whyD[W_DECOMP_FAIL] + whyD[W_POINT_FAIL] + whyD[W_NO_CAND];
    printf("\n   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):\n");
    printf("     FAST      %lld\n     DETRENDED %lld\n\n", fail_f, fail_d);

    printf("   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST %lld   DETRENDED %lld\n", hasse_f, hasse_d);
    printf("   primos com >1 candidato anulando o ponto: FAST %lld   DETRENDED %lld\n", multi_f, multi_d);
    printf("   primos em que (s,t) difere entre os motores: %lld\n\n", st_diff);

    // ---------------- FASE 3: quanto isso move mu
    double mu_f = S_f / (double)n_tot, mu_d = S_d / (double)n_tot;
    printf("-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= %lld --\n", MAXP);
    printf("   denominador (todos os primos da faixa): %lld\n", n_tot);
    printf("   S2_fast      = %.6f      mu_fast      = %.8f\n", S_f, mu_f);
    printf("   S2_detrended = %.6f      mu_detrended = %.8f\n", S_d, mu_d);
    printf("   diferenca absoluta   mu_det - mu_fast = %.8f\n", mu_d - mu_f);
    printf("   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = %.6f\n", (mu_f != 0) ? (mu_d - mu_f) / fabs(mu_f) : 0.0);
    printf("   drift total mu*pi(X):  fast %.4f   detrended %.4f   dif %.4f\n",
           mu_f * n_tot, mu_d * n_tot, (mu_d - mu_f) * n_tot);
    printf("   ruido esperado sqrt(pi(X)) = %.4f\n", sqrt((double)n_tot));
    printf("   |dif de drift| / sqrt(pi(X)) = %.6f\n\n", fabs((mu_d - mu_f) * n_tot) / sqrt((double)n_tot));

    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    if (!ora_full) {                                                 // T-092
        printf("-- Fase 4: NAO MEDIDA nesta rodada --\n");
        printf("   o oraculo da Fase 2 foi desligado (ORA_MAX = %lld < MAXP = %lld).\n", ORA_MAX, MAXP);
        printf("   mu_oraculo, o erro de drift contra ground truth e a contagem de erros\n");
        printf("   de cada motor contra o oraculo NAO foram medidos em p <= %lld.\n", MAXP);
        printf("   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.\n\n");
        printf("   linhas gravadas em divergencias.csv: %lld\n", ncsv);
        printf("\ntempo total: %.1fs\n", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
        return 0;
    }
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --\n");
    printf("   primos em que o oraculo foi chamado: %lld de %lld\n", n_oraculo, n_tot);
    printf("   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)\n");
    printf("   nesses, DETRENDED errou %lld   FAST errou %lld\n", n_ora_det_errou, n_ora_fast_errou);
    printf("   S2_oraculo   = %.6f      mu_oraculo   = %.8f\n", S_r, mu_r);
    printf("   mu_fast      - mu_oraculo = %+.8f   (relativo %+.6f)\n", mu_f - mu_r, (mu_r != 0) ? (mu_f - mu_r) / fabs(mu_r) : 0.0);
    printf("   mu_detrended - mu_oraculo = %+.8f   (relativo %+.6f)\n", mu_d - mu_r, (mu_r != 0) ? (mu_d - mu_r) / fabs(mu_r) : 0.0);
    printf("   drift total mu*pi(X) oraculo = %.4f\n", mu_r * n_tot);
    printf("   erro de drift de FAST      / sqrt(pi(X)) = %.6f\n", fabs((mu_f - mu_r) * n_tot) / sqrt((double)n_tot));
    printf("   erro de drift de DETRENDED / sqrt(pi(X)) = %.6f\n\n", fabs((mu_d - mu_r) * n_tot) / sqrt((double)n_tot));

    printf("   linhas gravadas em divergencias.csv: %lld\n", ncsv);
    printf("\ntempo total: %.1fs\n", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
    return 0;
}
