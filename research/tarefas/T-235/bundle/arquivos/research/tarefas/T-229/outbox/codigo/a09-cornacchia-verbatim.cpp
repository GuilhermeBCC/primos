// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
// g++ -O3 -march=native -std=c++17 -o m2fast m2_ec_fast.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64=long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// Cornacchia: find s,t with p = s² + st + t², O(log p)
bool cornacchia(i64 p, int &s_out, int &t_out) {
    if(p==3){s_out=1;t_out=1;return true;}
    if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    // Find cube root of unity: g^((p-1)/3) where g is non-residue
    i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p);
    // sqrt(-3) = 2w+1 mod p
    i64 r=(2*w+1)%p; if(r<0)r+=p;
    // Verify r²≡-3 mod p
    if(mulmod(r,r,p)!=((p-3)%p+p)%p) r=p-r;
    // Cornacchia: solve 4p = u² + 3v² via Euclidean reduction
    // Reduce (2p, r or 2p-r) — we want r odd for u=r mod 2p
    i64 r0=r; if(r0>p)r0-=p; // ensure r0 < p
    // We need r² ≡ -3 mod p, and we reduce modulo p
    i64 a=p, b=r0;
    i64 lim=(i64)(sqrt((double)p)*1.16)+1; // slightly above sqrt(p)
    while(b>lim){i64 t=a%b;a=b;b=t;}
    // Now b² ≤ ~p. Check 4p - b² divisible by 3
    // Actually we want p = s²+st+t². Use: if b²≡p mod 3...
    // Try: p - b² should give 3*v² for some arrangement
    // 4p = (2b)² ... no. Let's check all small residues
    for(int sign=0;sign<2;sign++){
        i64 bb=sign?a:b; // try both the last two remainders
        for(int k=0;k<4;k++){
            i64 u=bb; if(k>=2)u=2*p-bb; if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;
            i64 rem=4*p-u*u;
            if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3;
            i64 v=(i64)round(sqrt((double)v2));
            if(v*v!=v2)continue;
            // u=2s+t, v=t → s=(u-v)/2, t=v
            if((u-v)%2==0&&(u-v)>=0){
                s_out=(int)((u-v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u+v)%2==0&&(u+v)>=0){
                s_out=(int)((u+v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            // try swapping s,t
            if((u-v)%2==0){
                int ss=(int)abs((u-v)/2),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}
            }
        }
    }
    return false;
}

#include <cstdlib>

// ---- main de contagem acrescentado por T-229 (nao faz parte de m2_ec_fast.cpp) ----
int main(int argc,char**argv){
    i64 PMAX = argc>1 ? atoll(argv[1]) : 1000000;
    std::vector<char> c(PMAX+1,0); c[0]=c[1]=1;
    for(i64 i=2;i*i<=PMAX;i++) if(!c[i]) for(i64 j=i*i;j<=PMAX;j+=i) c[j]=1;
    i64 pi6=0; for(i64 i=2;i<=1000000 && i<=PMAX;i++) if(!c[i]) pi6++;
    printf("ground_truth pi(min(PMAX,10^6)) = %lld (esperado 78498 se PMAX>=10^6)\n", pi6);
    i64 total=0, falha=0, falha_cubo=0, cubo=0;
    for(i64 p=7;p<=PMAX;p++){
        if(c[p]||p%3!=1) continue;
        total++;
        i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1) g++;
        bool ehCubo = powmod(g,(p-1)/3,p)==1;
        if(ehCubo) cubo++;
        int s=0,t=0; bool ok=cornacchia(p,s,t);
        if(ok && (i64)s*s+(i64)s*t+(i64)t*t!=p){ printf("ERRO: cornacchia true com s,t errados em p=%lld\n",p); return 1; }
        if(!ok){ falha++; if(ehCubo) falha_cubo++; }
    }
    printf("faixa: p = 1 mod 3, 7 <= p <= %lld\n", PMAX);
    printf("primos_na_faixa = %lld\n", total);
    printf("g_cubo = %lld\n", cubo);
    printf("cornacchia_false_total = %lld\n", falha);
    printf("cornacchia_false_com_g_cubo = %lld\n", falha_cubo);
    printf("cornacchia_false_com_g_nao_cubo = %lld\n", falha-falha_cubo);
    return 0;
}
  