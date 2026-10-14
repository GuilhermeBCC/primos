// research-meta
// id: research.tarefas.t-261.m2-ec-logdetrend-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Sucessor COMPLETO de `m2_ec_logdetrend.cpp` (copia recuperada por T-211 do blob git, sha256 LF
// bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a), entregue por T-261 como proposta de T-257.
// A fonte NAO e editada; este arquivo e novo e autocontido. Mesmo conserto de
// `research/evidencias/m2_ec_fast_v2.cpp` (T-257, OP-899), aplicado ao outro produtor afetado (T-239 §6).
//
// O QUE MUDA em relacao ao logdetrend (so isto; o resto e copia verbatim, gerada por
// outbox/codigo/gera-logd-v2.js a partir das fontes congeladas do bundle):
//   1. `cornacchia` -> `cornacchia_v2` (T-235, OP-893), verbatim.
//   2. `compute_ap_fast` -> `compute_ap_fast_v2` (T-239), verbatim: guarda corrigida (so o candidato
//      duplicado e pulado; o original nunca testava -c[0]); devolve 0 quando restam 2+ candidatos.
//   3. DESEMPATE `compute_ap_fast_v3` (T-246), verbatim, em `compute_ap_fast_sucessor` (identica a de
//      m2_ec_fast_v2.cpp): so quando v2 devolve 0 com 2+ sobreviventes, e o valor de v3 so e aceito se
//      estiver entre os sobreviventes de v2; senao 0. -DT257_SEM_V3 desliga o desempate (v2 puro).
//   4. main: `MAX_P` vem de `-DMAXP_VAL=<n>LL` (padrao 10^9, como o original) e as duas chamadas
//      `compute_ap_fast(p)` viram `compute_ap_fast_sucessor(p)`. Nenhuma outra linha de main muda.
//
// Compilar: g++ -O3 -march=native -ffp-contract=off -std=c++17 -o m2log_v2 m2_ec_logdetrend_v2.cpp -lm
// (T-245/T-257/T-261 usaram -ffp-contract=off; -DMAXP_VAL=100000000LL para 10^8).
// Dominio de a_p: p primo, p < 2^31. Devolve 0 em p=2 mod 3, p<5, p=7 (singular) e em abstencao.
// Evidencia (forca bruta ate 4e5, mu_linear a 10^8 contra o v2 de T-245): research/tarefas/T-261/outbox/resultado.md.

// ---- logdetrend original: cabecalho de comentario, includes, using, mulmod, powmod, modinv ----
// m2_ec_logdetrend.cpp — OP-011: Detrending Logarítmico M₂ EC
// Insight: drift de Σa_p/√p é C·log(X), NÃO μ·π(X)
// Para L(E,s) rank 0: -L'/L tem polo → drift ~ C·log(X)
// 
// 3 modos de detrend:
//   RAW:  S = Σ a_p/√p
//   LIN:  S - μ·π(X)                    (antigo, impreciso)
//   LOG:  S - C·log(X)                  (correto pela teoria)
//   LOGFIT: S - (A·log(X) + B)          (fit adaptativo)
//
// g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64 = long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// ---- cornacchia_v2 (T-235, verbatim do corpo, sem o selftest) ----
#include <cmath>

namespace cornacchia_v2_detail {
typedef long long ll;
static inline ll mulm(ll a, ll b, ll m) { return (ll)((__int128)a * b % m); }
static inline ll powm(ll b, ll e, ll m) {
    ll r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulm(r, b, m); b = mulm(b, b, m); e >>= 1; }
    return r;
}
static inline bool raiz_exata(ll x, ll &r) {
    if (x < 0) return false;
    r = (ll)std::sqrt((double)x);
    while (r > 0 && r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r * r == x;
}
}  // namespace cornacchia_v2_detail

// p = s^2 + s*t + t^2 com 0 <= s <= t.
inline bool cornacchia_v2(long long p, int &s_out, int &t_out) {
    using namespace cornacchia_v2_detail;
    if (p == 3) { s_out = 1; t_out = 1; return true; }
    if (p < 7 || p % 3 != 1) return false;
    ll h = 2; while (powm(h, (p - 1) / 3, p) == 1) h++;   // nao-residuo cubico (conserto 1)
    ll w = powm(h, (p - 1) / 3, p);                        // w^3 = 1, w != 1
    ll r = (2 * w + 1) % p;                                // r^2 = 4(w^2+w+1) - 3 = -3 (mod p)
    if (mulm(r, r, p) != p - 3) return false;              // defensivo: so falha se p nao for primo
    for (int tentativa = 0; tentativa < 2; tentativa++) {
        ll a = p, b = tentativa ? p - r : r;
        while (b * b >= p) { ll t = a % b; a = b; b = t; } // primeiro resto < sqrt(p) (conserto 2)
        ll resto = p - b * b, y;
        if (resto % 3 != 0 || !raiz_exata(resto / 3, y) || y == 0) continue;
        ll x = b, s, t;                                    // p = x^2 + 3y^2 (conserto 3)
        if (x >= y) { s = x - y; t = 2 * y; } else { s = y - x; t = x + y; }
        if (s > t) { ll k = s; s = t; t = k; }
        if (s * s + s * t + t * t != p) continue;
        s_out = (int)s; t_out = (int)t;
        return true;
    }
    return false;
}

// ---- logdetrend original: eisenstein_bf, Pt, padd, smul, D ----
bool eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){
        i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}
        }
    }return false;
}

struct Pt{i64 x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return INF_P;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return INF_P;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);
    i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
Pt smul(i64 k,Pt P,i64 p){
    if(!k||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

const i64 D=7;

// ---- compute_ap_fast_v2 (T-239, verbatim) ----
static bool ponto_em_x_v2(i64 x, i64 p, Pt &P) {
    i64 rhs = ((mulmod(mulmod(x, x, p), x, p) + D) % p + p) % p;   // mesma conta de m2_ec_fast.cpp l.103
    if (!rhs) return false;
    if (powmod(rhs, (p - 1) / 2, p) != 1) return false;
    i64 y;
    if (p % 4 == 3) y = powmod(rhs, (p + 1) / 4, p);
    else {  // Tonelli-Shanks, copiado de m2_ec_fast.cpp l.107-114
        i64 q = p - 1; int ss2 = 0; while (!(q & 1)) { q >>= 1; ss2++; }
        i64 z = 2; while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
        i64 M = ss2, cc = powmod(z, q, p), tt = powmod(rhs, q, p), R = powmod(rhs, (q + 1) / 2, p);
        while (tt != 1) {
            i64 i = 1; i64 tmp = mulmod(tt, tt, p); while (tmp != 1) { tmp = mulmod(tmp, tmp, p); i++; }
            i64 b = cc; for (i64 j = 0; j < M - i - 1; j++) b = mulmod(b, b, p);
            M = i; cc = mulmod(b, b, p); tt = mulmod(tt, cc, p); R = mulmod(R, b, p);
        }
        y = R;
    }
    if (mulmod(y, y, p) != rhs) return false;
    P = {x, y, false};
    return true;
}

static int g_v2_pontos_usados = 0;   // diagnostico: quantos pontos foram necessarios na ultima chamada
static int g_v2_nsurv = 0, g_v2_surv[6];   // diagnostico: candidatos que sobraram na ultima chamada

int compute_ap_fast_v2(i64 p) {
    g_v2_pontos_usados = 0; g_v2_nsurv = 0;
    if (p < 5 || p % 3 == 2 || (27 * D * D) % p == 0) return 0;
    int s, t;
    if (!cornacchia_v2(p, s, t) && !eisenstein_bf(p, s, t)) return 0;
    int c[6] = {2 * s + t, -(2 * s + t), s + 2 * t, -(s + 2 * t), t - s, -(t - s)};
    int cand[6]; int nc = 0;
    for (int i = 0; i < 6; i++) {        // candidatos distintos (guarda corrigida: so duplicata e pulada)
        bool dup = false;
        for (int j = 0; j < nc; j++) if (cand[j] == c[i]) dup = true;
        if (!dup) cand[nc++] = c[i];
    }
    const int MAX_PONTOS = 24;
    for (i64 x = 1; x < p && nc > 1 && g_v2_pontos_usados < MAX_PONTOS; x++) {
        Pt P = INF_P;
        if (!ponto_em_x_v2(x, p, P)) continue;
        g_v2_pontos_usados++;
        int k = 0;
        for (int j = 0; j < nc; j++) {
            i64 N = p + 1 - cand[j];
            if (smul(N, P, p).inf) cand[k++] = cand[j];
        }
        nc = k;
    }
    g_v2_nsurv = nc; for (int j = 0; j < nc; j++) g_v2_surv[j] = cand[j];
    return nc == 1 ? cand[0] : 0;
}

// ---- compute_ap_fast_v3 (T-246, verbatim) ----
#include <cstdint>
typedef long long i64;
typedef __int128 i128;
#ifndef T246_D
#define T246_D 7
#endif
static i64 v3_mulmod(i64 a, i64 b, i64 m){ return (i64)((i128)a*b % m); }
static i64 v3_mod(i64 a, i64 m){ a%=m; return a<0?a+m:a; }
static i64 v3_powmod(i64 a, i64 e, i64 m){ i64 r=1%m; a=v3_mod(a,m); while(e){ if(e&1) r=v3_mulmod(r,a,m); a=v3_mulmod(a,a,m); e>>=1;} return r; }
struct Ez { i64 x, y; };   // x + y*w
static Ez ez_mul(Ez a, Ez b){ return { a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x - a.y*b.y }; }
static Ez ez_conj(Ez a){ return { a.x - a.y, -a.y }; }
static i64 ez_norm(Ez a){ return a.x*a.x - a.x*a.y + a.y*a.y; }
static i64 ez_tr(Ez a){ return 2*a.x - a.y; }
// raiz de r^2+r+1 = 0 mod p (p primo, p = 1 mod 3): r = g^((p-1)/3) para g nao-cubo
static bool v3_raiz_w(i64 p, i64 &r){
    for (i64 g = 2; g < p; g++) { i64 t = v3_powmod(g, (p-1)/3, p); if (t != 1) { r = t; return (v3_mulmod(r, r, p) + r + 1) % p == 0; } }
    return false;
}
// pi com norma p: reducao de Gauss do reticulo {x + y*w : x + y*r = 0 mod p} na forma x^2-xy+y^2
static bool v3_pi(i64 p, i64 r, Ez &pi){
    Ez a = { v3_mod(-r, p), 1 }, b = { p, 0 };
    for (int it = 0; it < 200; it++) {
        if (ez_norm(a) > ez_norm(b)) { Ez t = a; a = b; b = t; }
        i128 na = ez_norm(a);
        i128 ip2 = (i128)2*a.x*b.x - (i128)a.x*b.y - (i128)a.y*b.x + (i128)2*a.y*b.y;   // 2*B(a,b)
        i128 den = 2*na;
        i128 q = (ip2 >= 0) ? (ip2 + na) / den : -((-ip2 + na) / den);
        Ez nb = { b.x - (i64)q*a.x, b.y - (i64)q*a.y };
        if (ez_norm(nb) >= ez_norm(a)) { b = nb; break; }
        b = a; a = nb;
    }
    if (ez_norm(a) == p) { pi = a; return true; }
    if (ez_norm(b) == p) { pi = b; return true; }
    return false;
}
static const Ez UN[6] = { {1,0}, {0,1}, {-1,-1}, {-1,0}, {0,-1}, {1,1} };   // 1, w, w^2, -1, -w, -w^2
static void v3_primario(Ez &pi){
    for (int k = 0; k < 6; k++) { Ez z = ez_mul(UN[k], pi); if (v3_mod(z.x,3)==2 && v3_mod(z.y,3)==0) { pi = z; return; } }
}
// variante de calibracao: bit0 = usar conj(u) em vez de u; bit1 = sinal +Tr em vez de -Tr
#ifndef T246_VARIANTE
#define T246_VARIANTE 1
#endif
static int g_v3_variante = T246_VARIANTE;
// Devolve 0 fora do dominio ou se algo falha (0 nunca e a_p de p = 1 mod 3: 4p = a^2+3b^2 com a=0 daria 4p=3b^2).
int compute_ap_fast_v3(i64 p){
    if (p < 5 || p % 3 != 1 || (27 * T246_D * T246_D) % p == 0) return 0;
    i64 r; Ez pi;
    if (!v3_raiz_w(p, r) || !v3_pi(p, r, pi)) return 0;
    v3_primario(pi);
    if (ez_norm(pi) != p || v3_mod(pi.y, p) == 0) return 0;
    // imagem de w em F_p mod pi: x + y*w = 0 -> w = -x/y
    i64 yinv = v3_powmod(pi.y, p - 2, p);
    i64 wimg = v3_mulmod(v3_mod(-pi.x, p), yinv, p);
    i64 chi = v3_powmod((4 * T246_D) % p, (p - 1) / 6, p);
    int k = -1;
    for (int i = 0; i < 6; i++) {
        Ez u = UN[i];
        i64 img = v3_mod(v3_mod(u.x, p) + v3_mulmod(v3_mod(u.y, p), wimg, p), p);
        if (img == chi) { if (k >= 0) return 0; k = i; }
    }
    if (k < 0) return 0;
    Ez u = UN[k]; if (g_v3_variante & 1) u = ez_conj(u);
    i64 t = ez_tr(ez_mul(u, pi));
    return (int)((g_v3_variante & 2) ? t : -t);
}

// ---- T-257: funcao do sucessor = v2, com desempate v3 restrito aos sobreviventes de v2 (identica a m2_ec_fast_v2.cpp) ----
static int g_sucessor_v3_usos = 0;   // diagnostico: quantas vezes v3 resolveu uma abstencao de v2
int compute_ap_fast_sucessor(i64 p) {
    int a = compute_ap_fast_v2(p);
    if (a != 0) return a;
#ifndef T257_SEM_V3
    if (p >= 13 && p % 3 == 1 && g_v2_nsurv >= 2) {
        int b = compute_ap_fast_v3(p);
        if (b != 0) {
            for (int j = 0; j < g_v2_nsurv; j++) if (g_v2_surv[j] == b) { g_sucessor_v3_usos++; return b; }
        }
    }
#endif
    return 0;
}

#ifndef MAXP_VAL
#define MAXP_VAL 1000000000LL
#endif

// ---- logdetrend original: lsq_fit..fim (main), com as substituicoes declaradas no cabecalho ----
// Least-squares fit: y = A·x + B (x=log(X), y=S2)
struct LinFit { double A, B, R2; };
LinFit lsq_fit(const vector<double>& xs, const vector<double>& ys) {
    int n = xs.size();
    double sx=0,sy=0,sxx=0,sxy=0,syy=0;
    for(int i=0;i<n;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];syy+=ys[i]*ys[i];}
    double d=n*sxx-sx*sx;
    double A=(n*sxy-sx*sy)/d, B=(sy*sxx-sx*sxy)/d;
    double ss_res=0,ss_tot=0; double ym=sy/n;
    for(int i=0;i<n;i++){double r=ys[i]-(A*xs[i]+B);ss_res+=r*r;ss_tot+=(ys[i]-ym)*(ys[i]-ym);}
    return {A, B, 1.0-ss_res/(ss_tot+1e-30)};
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=MAXP_VAL; // 10⁹ — mudar para 10'000'000'000LL para 10¹⁰
    printf("============================================================\n");
    printf("  OP-011: M2 EC DETRENDING LOGARITMICO\n");
    printf("  y^2 = x^3 + 7 (secp256k1) | Escala: %.0e\n", (double)MAX_P);
    printf("  Drift correto: C*log(X), NAO mu*pi(X)\n");
    printf("============================================================\n\n");

    // Segmented sieve setup
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    // Sample targets (log-spaced)
    struct Sample { double X; double s2r; i64 pi_x; };
    vector<Sample> samples;
    vector<double> targets;
    for(int i=0;i<1200;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1199.0;
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int next_s=0;

    double S2=0;
    i64 total_p=0;

    // Small primes
    for(int p:small_primes){
        int ap=compute_ap_fast_sucessor(p);
        S2+=ap/sqrt((double)p);
        total_p++;
        while(next_s<(int)targets.size()&&(double)p>=targets[next_s]){
            samples.push_back({(double)p, S2, total_p});
            next_s++;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Small primes done: %lld, S2=%.2f (%.1fs)\n",total_p,S2,
           chrono::duration<double>(T1-T0).count());

    // Segmented sieve
    const i64 SEG=1<<20;
    vector<bool> seg(SEG);
    i64 seg_cnt=0;
    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        i64 hi=min(lo+SEG-1,MAX_P);
        i64 len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int sp:small_primes){
            i64 start=((lo+sp-1)/sp)*sp;
            if(start==(i64)sp)start+=sp;
            for(i64 j=start;j<=hi;j+=sp)seg[j-lo]=false;
        }
        for(i64 i=0;i<len;i++){
            if(!seg[i])continue;
            i64 p=lo+i;
            int ap=compute_ap_fast_sucessor(p);
            S2+=ap/sqrt((double)p);
            total_p++;
            while(next_s<(int)targets.size()&&(double)p>=targets[next_s]){
                samples.push_back({(double)p, S2, total_p});
                next_s++;
            }
        }
        seg_cnt++;
        if(seg_cnt%200==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            double elapsed=chrono::duration<double>(tn-T0).count();
            double eta=elapsed/pct*100.0-elapsed;
            fprintf(stderr,"  %.1f%% | %lld primos | S2=%.1f | %.0fs (ETA %.0fs)\n",
                    pct,total_p,S2,elapsed,eta);
        }
    }
    auto T2=chrono::high_resolution_clock::now();
    printf("\n  Total: %lld primos, S2=%.2f\n",total_p,S2);
    printf("  Tempo: %.1fs\n\n",chrono::duration<double>(T2-T0).count());

    // Deduplicate samples
    vector<Sample> us;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        us.push_back(samples[i]);
    }
    samples=us;
    printf("  %d amostras em [%.0f, %.0f]\n\n",(int)samples.size(),samples.front().X,samples.back().X);

    // === DETRENDING ===
    double mu = S2 / total_p;  // linear drift per prime
    printf("  mu_linear = %.8f\n", mu);

    // Fit S2 ~ A*log(X) + B via least squares
    vector<double> lxs, sys;
    for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}
    LinFit fit = lsq_fit(lxs, sys);
    printf("  Log fit: S2 ~ %.4f * ln(X) + (%.4f)  R2=%.6f\n", fit.A, fit.B, fit.R2);
    printf("  => C_log = %.4f\n\n", fit.A);

    // Build detrended series
    struct DSample { double X; double raw, lin, logg, logfit; };
    vector<DSample> ds;
    for(auto&s:samples){
        double raw = s.s2r;
        double lin = s.s2r - mu*(double)s.pi_x;
        double logg = s.s2r - fit.A*log(s.X);  // subtract C*ln(X) only
        double logfit = s.s2r - (fit.A*log(s.X) + fit.B);  // full fit
        ds.push_back({s.X, raw, lin, logg, logfit});
    }

    // === M₂ ANALYSIS ===
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    // Find theta for each method
    auto find_theta = [&](int mode) -> pair<double,double> {
        // mode: 0=raw, 1=lin, 2=log, 3=logfit
        double ba=0, bc=1e30;
        for(int ti=0;ti<4000;ti++){
            double alpha=-0.3+1.0*ti/3999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:ds){
                double val;
                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
                             case 2:val=s.logg;break;default:val=s.logfit;}
                val=val*val/pow(s.X,2*alpha);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
            }
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=alpha;}
        }
        return {ba+0.5, bc};
    };

    auto [t_raw,cv_raw] = find_theta(0);
    auto [t_lin,cv_lin] = find_theta(1);
    auto [t_log,cv_log] = find_theta(2);
    auto [t_logfit,cv_logfit] = find_theta(3);

    printf("============================================================\n");
    printf("  RESULTADO: theta_EC por metodo de detrending\n");
    printf("============================================================\n");
    printf("  %-18s  theta     CV\n","Metodo");
    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);

    // Print M2 table for LOGFIT (the theoretically correct one)
    double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=6;
    printf("  M2 tabela — LOGFIT detrend:\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" a=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.logfit*s.logfit/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f",M[i]);}
        printf(" %3d\n",c);
    }

    // Diagnostic: S2_logfit / X^alpha at sparse points
    double a_opt = t_logfit - 0.5;
    printf("\n  Diagnostico: S2_logfit / X^%.3f\n", a_opt);
    printf("  %-12s  %-10s  %-10s  %-10s  ratio\n","X","S2_raw","S2_logfit","S2lf/X^a");
    double px=0;
    for(auto&s:ds){
        if(s.X<px*2.5&&s.X>2000)continue;
        printf("  %12.0f  %10.2f  %10.2f  %10.4f\n",
               s.X, s.raw, s.logfit, s.logfit/pow(s.X,a_opt));
        px=s.X;
    }

    // Verdict
    printf("\n============================================================\n");
    if(fabs(t_logfit-0.5)<0.08){
        printf("  UNIVERSALIDADE GRH CONFIRMADA: theta_EC(logfit) ~ 0.5\n");
        printf("  Zeros de L(E,s) governam com mesmo expoente que zeta(s)\n");
    } else if(t_logfit<t_raw-0.1){
        printf("  PROGRESSO: logfit reduziu theta de %.3f -> %.3f\n",t_raw,t_logfit);
        printf("  Delta vs 0.5: %.3f (escalar para 10^10 pode fechar)\n",fabs(t_logfit-0.5));
    } else {
        printf("  DRIFT RESIDUAL: theta_logfit=%.3f ainda alto\n",t_logfit);
        printf("  Investigar drift de ordem superior\n");
    }
    printf("============================================================\n");
    printf("\nTempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
