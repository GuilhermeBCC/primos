// research-meta: T-182 | copia de np_cm_transition.cpp (sha256 4b31ed53..., fonte via T-144) com UMA linha alterada: a 82 (+3 desta linha de cabecalho).
// Original linha 82: if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;  -> pula sempre c[1]=-(2s+t).
// Conserto: pula so candidato que repete um candidato anterior. Nada mais muda. Compilar com a linha do cabecalho original.
// np_cm_transition.cpp — Oportunidade 3: Transição NP × Ressonador CM (C×B)
//
// OBJETIVO: Testar se N_p = p+1-a_p da curva y²=x³+7 exibe transição de fase
// na divisibilidade simultânea por conjuntos crescentes de primos q.
//
// CONEXÃO TEÓRICA:
//   Frente C: K_crit ≈ 0.43·π(B)² no Jacobsthal boundary (SAT→UNSAT)
//   Frente B: q | N_p com excesso ⟺ (-3/q) = +1 (Lei do Ressonador)
//
// EXPERIMENTO:
//   1. Computa a_p via V9 Eisenstein para p ≤ MAX_P
//   2. Para cada primo q, mede frac(q|N_p) e compara com 1/(q-1) vs 1/(q+1)
//   3. Para conjuntos crescentes Q = {q₁,...,q_k}, mede frac(lcm(Q)|N_p)
//   4. Identifica K_crit: o k onde a fração SAT colapsa
//   5. Compara transição para primos RESSONANTES vs NÃO-RESSONANTES
//
// g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
#include <numeric>
#include <string>
using namespace std;
using i64=long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// Eisenstein decomposition (brute force, fine for p ≤ 10⁷)
bool eisenstein(i64 p,int&s,int&t){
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
int compute_ap(i64 p){
    if(p<5||p%3==2||(27*D*D)%p==0)return 0;
    int s,t;if(!eisenstein(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    Pt P=INF_P;
    for(i64 x=1;x<200;x++){
        i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            i64 y;if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{i64 q=p-1;int ss2=0;while(!(q&1)){q>>=1;ss2++;}
            i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;
            i64 M=ss2,cc=powmod(z,q,p),tt=powmod(rhs,q,p),R=powmod(rhs,(q+1)/2,p);
            while(tt!=1){i64 i=1;i64 tmp=mulmod(tt,tt,p);while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}
            i64 b=cc;for(i64 j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;cc=mulmod(b,b,p);tt=mulmod(tt,cc,p);R=mulmod(R,b,p);}
            y=R;}
            if(mulmod(y,y,p)==rhs){P={x,y,false};break;}
        }
    }
    if(P.inf)return 0;
    for(int i=0;i<6;i++){
        {bool dup=false;for(int j=0;j<i;j++)if(c[j]==c[i])dup=true;if(dup)continue;}
        i64 N=p+1-c[i]; if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}

// Legendre symbol (a/p)
int legendre(int a, int p){
    i64 ap=((i64)a%(i64)p+(i64)p)%(i64)p;
    if(ap==0)return 0;
    i64 v=powmod(ap,((i64)p-1)/2,(i64)p);
    return v==1?1:(v==(i64)p-1?-1:0);
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=10000000; // 10⁷: ~665K primos, rápido
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  OPORTUNIDADE 3: Transição NP × Ressonador CM (C×B)           ║\n");
    printf("║  y² = x³ + 7  |  Disc = -3  |  p ≤ %dM                       ║\n", (int)(MAX_P/1000000));
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    // Crivo
    vector<bool> is_p(MAX_P+1,true); is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=MAX_P;i++)if(is_p[i])for(i64 j=i*i;j<=MAX_P;j+=i)is_p[j]=false;
    vector<int> primes;
    for(int i=2;i<=MAX_P;i++)if(is_p[i])primes.push_back(i);
    printf("  Primos até %dM: %d\n\n",(int)(MAX_P/1000000),(int)primes.size());

    // Computa a_p e N_p
    printf("── Fase 1: Computando a_p (V9 Eisenstein) ──\n\n");
    vector<i64> Np(primes.size());
    int ns=0,ni=0;
    for(int i=0;i<(int)primes.size();i++){
        int ap=compute_ap(primes[i]);
        Np[i]=(i64)primes[i]+1-ap;
        if(primes[i]%3==1)ns++;else ni++;
        if((i+1)%100000==0){
            auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %d/%d (%.0fs)\n",i+1,(int)primes.size(),
                    chrono::duration<double>(tn-T0).count());
        }
    }
    printf("  Split (p≡1 mod 3): %d, Inert (a_p=0): %d\n",ns,ni);
    auto T1=chrono::high_resolution_clock::now();
    printf("  Tempo: %.1fs\n\n",chrono::duration<double>(T1-T0).count());

    // ── Fase 2: Divisibilidade individual q | N_p ──
    printf("── Fase 2: Divisibilidade individual q | N_p ──\n\n");
    
    // Primos de teste (os q para divisibilidade)
    vector<int> test_q;
    for(int i=0;i<(int)primes.size()&&primes[i]<=200;i++)
        test_q.push_back(primes[i]);
    
    printf("  %-5s %-8s %-8s %-8s %-10s %-8s %-6s\n",
           "q","(-3/q)","frac","1/(q-1)","1/(q+1)","excesso","tipo");
    printf("  %-5s %-8s %-8s %-8s %-10s %-8s %-6s\n",
           "─────","────────","────────","────────","──────────","────────","──────");
    
    struct QInfo{int q; int leg; double frac; bool resonant;};
    vector<QInfo> qinfo;
    
    for(int q:test_q){
        int count=0;
        // Skip primes that are too small or equal to q
        int total=0;
        for(int i=0;i<(int)primes.size();i++){
            if(primes[i]<=q) continue; // skip p ≤ q
            total++;
            if(Np[i]%q==0)count++;
        }
        double frac=(double)count/total;
        int leg=legendre(-3,q);
        double pred_res=1.0/(q-1); // resonant: (-3/q)=+1
        double pred_non=1.0/(q+1); // non-resonant: (-3/q)=-1
        double pred=(leg==1)?pred_res:pred_non;
        double excess=frac/pred;
        bool res=(leg==1);
        qinfo.push_back({q,leg,frac,res});
        
        printf("  %-5d %-8d %-8.5f %-8.5f %-10.5f %-8.3f %-6s\n",
               q, leg, frac, pred_res, pred_non, excess,
               res?"RESS":"INERT");
    }

    // ── Fase 3: Transição de fase — constraints simultâneas ──
    printf("\n── Fase 3: Transição de fase (constraints simultâneas) ──\n\n");
    
    // Separar primos resonantes e não-resonantes
    vector<int> q_res, q_non;
    for(auto&qi:qinfo){
        if(qi.q<=3)continue; // skip 2,3 (special)
        if(qi.resonant) q_res.push_back(qi.q);
        else q_non.push_back(qi.q);
    }
    
    printf("  Primos ressonantes (-3/q)=+1: ");
    for(int i=0;i<min((int)q_res.size(),15);i++)printf("%d ",q_res[i]);
    printf("... (%d total)\n",(int)q_res.size());
    printf("  Primos não-ressoan (-3/q)=-1: ");
    for(int i=0;i<min((int)q_non.size(),15);i++)printf("%d ",q_non[i]);
    printf("... (%d total)\n\n",(int)q_non.size());
    
    // Para cada k = 1..max, contar quantos p ≤ MAX_P têm
    // q₁·q₂·...·q_k | N_p simultaneamente
    auto count_sat = [&](const vector<int>& qs, int k) -> pair<int,int> {
        int sat=0, total=0;
        for(int i=0;i<(int)primes.size();i++){
            if(primes[i]<=qs[k-1]) continue;
            total++;
            bool ok=true;
            for(int j=0;j<k;j++){
                if(Np[i]%qs[j]!=0){ok=false;break;}
            }
            if(ok)sat++;
        }
        return{sat,total};
    };
    
    printf("  ╔════════════════════════════════════════════════════════════════╗\n");
    printf("  ║  k  │ Q_res (SAT)  frac_res  │ Q_non (SAT)  frac_non  │ ratio║\n");
    printf("  ╠════════════════════════════════════════════════════════════════╣\n");
    
    int max_k=min((int)q_res.size(),(int)q_non.size());
    max_k=min(max_k,12); // limit
    
    double prev_fr=1, prev_fn=1;
    int k_crit_res=-1, k_crit_non=-1;
    
    for(int k=1;k<=max_k;k++){
        auto [sr,tr]=count_sat(q_res,k);
        auto [sn,tn]=count_sat(q_non,k);
        double fr=(double)sr/tr;
        double fn=(double)sn/tn;
        double ratio=(fn>1e-10)?fr/fn:999;
        
        printf("  ║ %2d  │ ",k);
        // Print which q's are in the set
        for(int j=0;j<k&&j<4;j++) printf("%d",q_res[j]);
        if(k>4) printf("+%d",k-4);
        printf("%*s",12-(k>4?6:min(k*2+(k-1),11)),"");
        printf(" %8.6f  │ ",fr);
        for(int j=0;j<k&&j<4;j++) printf("%d",q_non[j]);
        if(k>4) printf("+%d",k-4);
        printf("%*s",12-(k>4?6:min(k*2+(k-1),11)),"");
        printf(" %8.6f  │ %5.2f║\n",fn,ratio);
        
        if(fr<0.001&&k_crit_res<0)k_crit_res=k;
        if(fn<0.001&&k_crit_non<0)k_crit_non=k;
        prev_fr=fr; prev_fn=fn;
    }
    printf("  ╚════════════════════════════════════════════════════════════════╝\n\n");
    
    // ── Fase 4: Comparação com Jacobsthal scaling ──
    printf("── Fase 4: Comparação com Jacobsthal scaling ──\n\n");
    
    // For sub-ranges of B
    int bounds[]={1000,5000,10000,50000,100000,500000,1000000,5000000,10000000};
    int NB=9;
    
    printf("  %-10s %-8s %-8s %-8s %-8s %-8s\n",
           "B","π(B)","0.43π²","k_cr_R","k_cr_N","ratio");
    printf("  %-10s %-8s %-8s %-8s %-8s %-8s\n",
           "──────────","────────","────────","────────","────────","────────");
    
    for(int bi=0;bi<NB;bi++){
        int B=bounds[bi];
        // Count primes up to B
        int pi_B=0;
        for(int i=0;i<(int)primes.size()&&primes[i]<=B;i++)pi_B++;
        double jacobsthal=0.43*pi_B*(double)pi_B/(primes.size()); // normalized
        
        // Find k_crit for resonant and non-resonant within [2, B]
        int kr=-1,kn=-1;
        for(int k=1;k<=min(max_k,8);k++){
            // Count SAT for primes ≤ B only
            int sr=0,sn=0,tr=0,tn=0;
            for(int i=0;i<(int)primes.size()&&primes[i]<=B;i++){
                if(primes[i]<=max(q_res[k-1],q_non[k-1]))continue;
                bool ok_r=true, ok_n=true;
                for(int j=0;j<k;j++){
                    if(Np[i]%q_res[j]!=0)ok_r=false;
                    if(Np[i]%q_non[j]!=0)ok_n=false;
                }
                if(ok_r)sr++;tr++;
                if(ok_n)sn++;tn++;
            }
            double fr=tr>0?(double)sr/tr:0;
            double fn=tn>0?(double)sn/tn:0;
            if(fr<0.001&&kr<0)kr=k;
            if(fn<0.001&&kn<0)kn=k;
        }
        printf("  %-10d %-8d %-8.1f %-8s %-8s %-8s\n",
               B, pi_B, 0.43*pi_B*(double)pi_B,
               kr>0?to_string(kr).c_str():">8",
               kn>0?to_string(kn).c_str():">8",
               (kr>0&&kn>0)?to_string(kr-kn).c_str():"—");
    }

    // ── Fase 5: Distribuição de N_p smooth ──
    printf("\n── Fase 5: Smoothness de N_p (número de fatores primos ≤ 30) ──\n\n");
    
    // Count how many small prime factors N_p has
    vector<int> smooth_count(primes.size(),0);
    int small_q[]={2,3,5,7,11,13,17,19,23,29};
    for(int i=0;i<(int)primes.size();i++){
        for(int q:small_q){
            if(Np[i]%q==0)smooth_count[i]++;
        }
    }
    
    // Distribution
    int hist[11]={};
    for(int i=0;i<(int)primes.size();i++){
        if(smooth_count[i]<11)hist[smooth_count[i]]++;
    }
    printf("  Fatores ≤ 30 em N_p  |  contagem  |  fração\n");
    printf("  ─────────────────────|────────────|────────\n");
    for(int i=0;i<=10;i++){
        if(hist[i]==0)continue;
        printf("  %d fatores%*s|  %8d  |  %.5f\n",
               i,14-((i<10)?1:2),"",hist[i],(double)hist[i]/primes.size());
    }
    
    // Split by resonant vs non-resonant
    int res_factors=0,non_factors=0,res_count=0,non_count=0;
    for(int i=0;i<(int)primes.size();i++){
        // Count resonant factors vs non-resonant factors
        int rf=0,nf=0;
        for(int q:small_q){
            if(q<=3)continue;
            if(Np[i]%q==0){
                if(legendre(-3,q)==1)rf++;
                else nf++;
            }
        }
        res_factors+=rf;non_factors+=nf;
        if(rf>0)res_count++;
        if(nf>0)non_count++;
    }
    printf("\n  Média fatores ressonantes por N_p: %.4f\n",(double)res_factors/primes.size());
    printf("  Média fatores não-ress. por N_p:   %.4f\n",(double)non_factors/primes.size());
    printf("  Ratio ressonante/não:              %.3f\n\n",
           (double)res_factors/max(1,non_factors));
    
    // ── Conclusão ──
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║                    RESULTADO                                    ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                 ║\n");
    printf("║  Ressonância (-3/q)=+1 amplifica divisibilidade de N_p?         ║\n");
    printf("║  → Ratio factores ress./não-ress. = %.3f                       ║\n",
           (double)res_factors/max(1,non_factors));
    printf("║                                                                 ║\n");
    if(k_crit_res>0&&k_crit_non>0){
        printf("║  K_crit ressonante:     %d                                      ║\n",k_crit_res);
        printf("║  K_crit não-ressonante: %d                                      ║\n",k_crit_non);
        if(k_crit_non<k_crit_res)
            printf("║  ✅ Não-ressonantes saturam ANTES → transição mais abrupta    ║\n");
        else
            printf("║  ✅ Ressonantes persistem mais → estrutura CM protege SAT     ║\n");
    } else {
        printf("║  Transição incompleta na escala testada                       ║\n");
    }
    printf("║                                                                 ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");
    
    printf("\nTempo total: %.1fs\n",
           chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
