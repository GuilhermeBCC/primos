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

// Cornacchia: p = s² + st + t², O(log p)
bool cornacchia(i64 p, int &s_out, int &t_out) {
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
int compute_ap_fast(i64 p){
    if(p<5||p%3==2||(27*D*D)%p==0)return 0;
    int s,t;
    if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    Pt P=INF_P;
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
    if(P.inf)return 0;
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}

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
    const i64 MAX_P=1000000000LL; // 10⁹ — mudar para 10'000'000'000LL para 10¹⁰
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
        int ap=compute_ap_fast(p);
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
            int ap=compute_ap_fast(p);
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
    // === T-104: as tres leituras de mu, todas impressas ===
    // R1 (intacta), R2 (incremento sobre a faixa das amostras restritas, ESCOLHIDA),
    // R3 (media das razoes cumulativas das amostras restritas).
    double mu_R1 = S2 / total_p;
    double mu_R2 = 0.0, mu_R3 = 0.0;
    {
        const Sample *first = nullptr, *last = nullptr;
        double acc = 0.0; long long cnt = 0;
        for (auto &s : samples) {
            if (s.X < 5e2 || s.X > 5e6) continue;
            if (!first) first = &s;
            last = &s;
            if (s.pi_x > 0) { acc += s.s2r / (double)s.pi_x; cnt++; }
        }
        if (first && last && last->pi_x > first->pi_x)
            mu_R2 = (last->s2r - first->s2r) / (double)(last->pi_x - first->pi_x);
        if (cnt > 0) mu_R3 = acc / (double)cnt;
        printf("  MU_JANELA amostras_na_uniao=%lld X_primeira=%.6f X_ultima=%.6f\n",
               cnt, first ? first->X : 0.0, last ? last->X : 0.0);
    }
    printf("  MU_R1_intacta          = %.12f\n", mu_R1);
    printf("  MU_R2_incremento       = %.12f\n", mu_R2);
    printf("  MU_R3_media_de_razoes  = %.12f\n", mu_R3);
    double mu = mu_R2;   // T-104: leitura R2, ver bundle/instrucoes.md defeito 1
    printf("  mu_linear = %.8f\n", mu);

    // Fit S2 ~ A*log(X) + B via least squares
    vector<double> lxs, sys;
    for(auto&s:samples){if(s.X<5e2||s.X>5e6)continue;lxs.push_back(log(s.X)); sys.push_back(s.s2r);}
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
    int NW_CV=4;  // T-096: janelas comuns as quatro escalas

    // === FUNCAO OBJETIVO EXTRAIDA (T-093) ===
    // Corpo verbatim do laco original de find_theta (linhas 262-276 do fonte
    // congelado bcedb551...), agora funcao de (alpha, mode). O ramo `vv<4`
    // devolve 1e30, que reproduz exatamente o `continue` original: com bc
    // iniciando em 1e30 e comparacao estrita `d<bc`, o ponto nunca e escolhido.
    auto cv_at = [&](double alpha, int mode) -> double {
        double mv[7]={};int cc[7]={};
        for(auto&s:ds){
            double val;
            switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
                         case 2:val=s.logg;break;default:val=s.logfit;}
            val=val*val/pow(s.X,2*alpha);
            for(int w=0;w<NW_CV;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
        }
        double m=0;int vv=0;
        for(int w=0;w<NW_CV;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
        if(vv<4)return 1e30;
        m/=vv;
        double d=0;for(int w=0;w<NW_CV;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
        d=sqrt(d/vv)/(m+1e-30);
        return d;
    };

    // === REFINAMENTO LOCAL (T-093) ===
    // Estagio 1: a varredura original, intacta, produz o bracket.
    // Estagio 2: secao aurea sobre [alpha_{i-1}, alpha_{i+1}], padrao de
    //            legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190.
    // Argmin no extremo da varredura NAO tem bracket: marcado saturado e
    // devolvido com o valor da grade, sem refinar (OP-318 / OP-198).
    struct ThetaRes {
        double theta, cv;        // valores publicados
        double a_grid, a_ref;    // alpha vencedor da grade, alpha refinado
        double bracket, step;    // largura final do bracket, passo da grade
        int iters; bool saturated;
    };
    auto find_theta = [&](int mode) -> ThetaRes {
        // mode: 0=raw, 1=lin, 2=log, 3=logfit
        double ba=0, bc=1e30; int bi=-1;
        vector<double> ga, gc;
        for(int ti=0;ti<4000;ti++){
            double alpha=-0.3+1.0*ti/3999.0;
            double d=cv_at(alpha,mode);
            ga.push_back(alpha); gc.push_back(d);
            if(d<bc){bc=d;ba=alpha;bi=ti;}
        }
        int NT=(int)ga.size();
        double step=(NT>1)?(ga[1]-ga[0]):0.0;
        if(bi<=0||bi>=NT-1){
            // saturado: sem ponto a direita (ou a esquerda) para fechar o intervalo
            return {ba+0.5, bc, ba, ba, step*2.0, step, 0, true};
        }
        double lo=ga[bi-1], hi=ga[bi+1];
        double gr=(sqrt(5.0)-1)/2;
        int iter=0;
        for(;iter<60;iter++){
            double d=hi-lo;
            double t1=hi-gr*d, t2=lo+gr*d;
            double f1=cv_at(t1,mode), f2=cv_at(t2,mode);
            if(f1<f2)hi=t2;else lo=t1;
        }
        double aref=(lo+hi)/2;
        double cref=cv_at(aref,mode);
        return {aref+0.5, cref, ba, aref, hi-lo, step, iter, false};
    };

    ThetaRes r_raw    = find_theta(0);
    ThetaRes r_lin    = find_theta(1);
    ThetaRes r_log    = find_theta(2);
    ThetaRes r_logfit = find_theta(3);
    double t_raw=r_raw.theta,       cv_raw=r_raw.cv;
    double t_lin=r_lin.theta,       cv_lin=r_lin.cv;
    double t_log=r_log.theta,       cv_log=r_log.cv;
    double t_logfit=r_logfit.theta, cv_logfit=r_logfit.cv;

    printf("============================================================\n");
    printf("  RESULTADO: theta_EC por metodo de detrending\n");
    printf("============================================================\n");
    printf("  %-18s  theta           CV\n","Metodo");
    printf("  %-18s  %.10f    %.10f\n","RAW (nenhum)",t_raw,cv_raw);
    printf("  %-18s  %.10f    %.10f\n","LINEAR (mu*pi)",t_lin,cv_lin);
    printf("  %-18s  %.10f    %.10f\n","LOG (C*lnX)",t_log,cv_log);
    printf("  %-18s  %.10f    %.10f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
    printf("  %-18s  %.10f    (referencia)\n\n","theta_Riemann",0.503);

    // --- T-093: diagnostico do refinamento, por modo ---
    // Sem estes quatro numeros nao ha como distinguir "convergiu no mesmo ponto"
    // de "nao mexeu em nada", nem conferir que o refinamento convergiu.
    {
        const char* nm[4]={"RAW","LINEAR","LOG","LOGFIT"};
        ThetaRes rr[4]={r_raw,r_lin,r_log,r_logfit};
        printf("  REFINO  passo_da_grade = %.12e\n", r_lin.step);
        printf("  %-8s %-18s %-18s %-14s %-6s %s\n",
               "modo","alpha_grade","alpha_refinado","bracket_final","iters","estado");
        for(int i=0;i<4;i++){
            printf("  REFINO %-8s %.12f %.12f %.6e %5d %s\n",
                   nm[i], rr[i].a_grid, rr[i].a_ref, rr[i].bracket, rr[i].iters,
                   rr[i].saturated ? "SATURADO-NAO-REFINADO" : "refinado");
        }
        printf("  REFINO  deslocamento LINEAR (refinado - grade) = %.12e\n",
               r_lin.a_ref - r_lin.a_grid);
        printf("\n");
    }

    // --- T-093: varredura densa de CV(alpha) na bacia do theta LINEAR ---
    // argmin da grade +/- 3 passos, 200 pontos por passo (1201 pontos).
    // Unica evidencia que separa "a grade mudou a funcao objetivo" de
    // "a bacia nao e unimodal". Custo: 1201 avaliacoes de um modo so.
    {
        printf("  CURVA_CV_HEADER modo=LINEAR argmin_grade=%.12f passo=%.12e pontos=1201 raio=3passos\n",
               r_lin.a_grid, r_lin.step);
        for(int j=-600;j<=600;j++){
            double alpha=r_lin.a_grid + j*(r_lin.step/200.0);
            printf("  CURVA_CV %+5d %.15f %.15e\n", j, alpha, cv_at(alpha,1));
        }
        printf("  CURVA_CV_END\n\n");
    }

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
