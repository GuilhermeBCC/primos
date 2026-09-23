// research-meta: T-182 | compara tres calculos de N_p = #E(F_p) para y^2 = x^3 + 7, p <= LIM:
//   (O) compute_ap do fonte original (linhas 29-86 copiadas verbatim de np_cm_transition.cpp, sha256 4b31ed53...)
//   (F) a mesma funcao com a linha 82 consertada (igual a np_cm_transition_fix82.cpp)
//   (X) calculo independente: p = x^2 + 3y^2 por busca direta, seis tracos {+-2x, +-(x+3y), +-(x-3y)},
//       filtrados por [p+1-t]P = O em ate 40 pontos distintos ate sobrar um (se sobrar mais de um, forca bruta);
//       conferido contra forca bruta (soma de Legendre) para todo p <= BRUTO.
// Saida: conferencias, Fase 2 e Fase 3 na regra de denominador do fonte (p > q), e K_crit por B em duas definicoes.
// Primos 2, 3, 7 (ma reducao) recebem N_p = p + 1 nas tres variantes, como o fonte faz.
// g++ -O3 -march=native -std=c++17 -o exato exato_e_kcrit.cpp -lm ; ./exato [LIM] [BRUTO]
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
int ap_orig(i64 p){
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
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i]; if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}
int ap_fix(i64 p){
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
// ---- (X) independente ----
static i64 sqrt_mod(i64 a,i64 p){ // Tonelli-Shanks; -1 se nao-residuo
  a%=p; if(a<0)a+=p; if(a==0)return 0; if(powmod(a,(p-1)/2,p)!=1)return -1;
  if(p%4==3)return powmod(a,(p+1)/4,p);
  i64 q=p-1; int s=0; while(!(q&1)){q>>=1;s++;} i64 z=2; while(powmod(z,(p-1)/2,p)!=p-1)z++;
  i64 m=s,c=powmod(z,q,p),t=powmod(a,q,p),r=powmod(a,(q+1)/2,p);
  while(t!=1){i64 i=0,u=t;while(u!=1){u=mulmod(u,u,p);i++;} i64 b=c;for(i64 j=0;j<m-i-1;j++)b=mulmod(b,b,p);m=i;c=mulmod(b,b,p);t=mulmod(t,c,p);r=mulmod(r,b,p);}
  return r;
}
static long ambiguos=0;
i64 N_bruto(i64 p);
static long fallback=0; static i64 fallback_max=0;
i64 N_exato(i64 p){
  if(p==2||p==3||p==7) return p+1;
  if(p%3==2) return p+1;
  i64 x=-1,y=-1;
  for(i64 yy=1;3*yy*yy<p;yy++){ i64 r=p-3*yy*yy; i64 xx=(i64)llround(sqrt((double)r)); while(xx*xx>r)xx--; while((xx+1)*(xx+1)<=r)xx++; if(xx*xx==r){x=xx;y=yy;break;} }
  if(x<0){fprintf(stderr,"sem x^2+3y^2 para %lld\n",p);exit(3);}
  vector<i64> c={2*x,-2*x,x+3*y,-(x+3*y),x-3*y,-(x-3*y)};
  sort(c.begin(),c.end()); c.erase(unique(c.begin(),c.end()),c.end());
  int usados=0;
  for(i64 x0=1; c.size()>1 && usados<40 && x0<p; x0++){
    i64 rhs=((mulmod(mulmod(x0,x0,p),x0,p)+7)%p+p)%p; i64 yv=sqrt_mod(rhs,p); if(yv<=0)continue;
    Pt P={x0,yv,false}; usados++;
    vector<i64> k; for(i64 t:c) if(smul(p+1-t,P,p).inf) k.push_back(t); c=k;
  }
  if(c.size()!=1){ if(c.size()>1 && p<=1000000){ fallback++; if(p>fallback_max)fallback_max=p; return N_bruto(p);} ambiguos++; fprintf(stderr,"ambiguo/vazio p=%lld (%zu)\n",p,c.size()); return -1;}
  return p+1-c[0];
}
i64 N_bruto(i64 p){ // #E(F_p) = 1 + sum_x (1 + (x^3+7 / p)) contado por tabela de quadrados
  vector<int> sq(p,0); for(i64 y=0;y<p;y++) sq[(y*y)%p]++;
  i64 n=1; for(i64 x=0;x<p;x++) n+=sq[(mulmod(mulmod(x,x,p),x,p)+7)%p]; return n;
}
int main(int argc,char**argv){
  const i64 LIM= argc>1?atoll(argv[1]):10000000; const i64 BRUTO= argc>2?atoll(argv[2]):200000;
  vector<bool> is_p(LIM+1,true); is_p[0]=is_p[1]=false;
  for(i64 i=2;i*i<=LIM;i++)if(is_p[i])for(i64 j=i*i;j<=LIM;j+=i)is_p[j]=false;
  vector<int> pr; for(i64 i=2;i<=LIM;i++) if(is_p[i]) pr.push_back((int)i);
  int pi6=0; for(int p:pr) if(p<=1000000) pi6++;
  printf("GROUND TRUTH: pi(1e6)=%d (tabela 78498) %s; pi(LIM=%lld)=%zu%s\n",pi6,pi6==78498?"OK":"FALHOU",LIM,pr.size(),
     LIM==10000000?(pr.size()==664579?" (tabela 664579) OK":" (tabela 664579) FALHOU"):"");
  size_t n=pr.size(); vector<i64> NO(n),NF(n),NX(n);
  long dOX=0,dFX=0,dOX0=0,split=0,brut=0,brutDiv=0,hasse=0; i64 maxN=0;
  for(size_t i=0;i<n;i++){ i64 p=pr[i];
    NO[i]=p+1-ap_orig(p); NF[i]=p+1-ap_fix(p); NX[i]=N_exato(p);
    if(p%3==1&&p>7){split++; if(NO[i]!=NX[i]){dOX++; if(NO[i]==p+1)dOX0++;} if(NF[i]!=NX[i]){dFX++; printf("F!=X: p=%lld N_F=%lld N_X=%lld | N_O=%lld\n",p,NF[i],NX[i],NO[i]);}}
    if(p!=2&&p!=3&&p!=7){ double h=2*sqrt((double)p); if(fabs((double)(NX[i]-(p+1)))>h)hasse++; }
    if(NX[i]>maxN)maxN=NX[i];
    if(p<=BRUTO && p!=2&&p!=3&&p!=7){brut++; if(N_bruto(p)!=NX[i])brutDiv++;}
  }
  printf("CONFERENCIA (X) contra forca bruta: %ld primos p<=%lld (sem 2,3,7), divergencias=%ld; fora de Hasse=%ld; ambiguos=%ld; resolvidos por forca bruta apos 40 pontos=%ld (maior p=%lld); max N_p=%lld\n",brut,BRUTO,brutDiv,hasse,ambiguos,fallback,fallback_max,maxN);
  printf("SPLIT p>7: %ld; (O)!=(X): %ld, dos quais (O) devolveu N_p=p+1: %ld; (F)!=(X): %ld\n",split,dOX,dOX0,dFX);
  vector<int> qs; for(int p:pr) if(p<=199) qs.push_back(p);
  auto leg=[&](int q){ i64 a=((-3)%q+q)%q; if(a==0)return 0; i64 v=powmod(a,(q-1)/2,q); return v==1?1:-1; };
  vector<int> R,NR; for(int q:qs){ if(q<=3)continue; (leg(q)==1?R:NR).push_back(q); }
  const char* nome[3]={"O(original)","F(fix82)","X(exato)"}; vector<i64>* V[3]={&NO,&NF,&NX};
  for(int v=0;v<3;v++){ vector<i64>& N=*V[v];
    printf("\n=== %s ===\nFase2 (denominador: primos p>q, p<=LIM; excesso = frac/(1/(q-1)) se ress, frac/(1/(q+1)) se nao-ress)\n",nome[v]);
    double sR=0,sN=0,sR2=0,sN2=0; int nR=0,nN=0;
    for(int q:qs){ long c=0,t=0; for(size_t i=0;i<n;i++){ if(pr[i]<=q)continue; t++; if(N[i]%q==0)c++; }
      double f=(double)c/t; int l=leg(q); double e=f/((l==1)?1.0/(q-1):1.0/(q+1));
      printf("  q=%d leg=%d cont=%ld tot=%ld frac=%.6f exc=%.4f\n",q,l,c,t,f,e);
      if(q>3){ if(l==1){sR+=e;sR2+=e*e;nR++;} else {sN+=e;sN2+=e*e;nN++;} } }
    printf("  MEDIA exc ress (n=%d) = %.4f dp=%.4f | nao-ress (n=%d) = %.4f dp=%.4f\n",nR,sR/nR,sqrt((sR2-sR*sR/nR)/(nR-1)),nN,sN/nN,sqrt((sN2-sN*sN/nN)/(nN-1)));
    long Bs[]={1000,5000,10000,50000,100000,500000,1000000,2000000,5000000,10000000}; 
    for(long B:Bs){ if(B>LIM)continue;
      printf("  B=%ld Fase3 (denominador por classe: primos q_k<p<=B):\n",B);
      int k0R=-1,k0N=-1,ktR=-1,ktN=-1;
      for(int k=1;k<=8;k++){ long cr=0,tr=0,cn=0,tn=0;
        for(size_t i=0;i<n&&pr[i]<=B;i++){ bool okr=true,okn=true; for(int j=0;j<k;j++){ if(N[i]%R[j])okr=false; if(N[i]%NR[j])okn=false; }
          if(pr[i]>R[k-1]){tr++; if(okr)cr++;} if(pr[i]>NR[k-1]){tn++; if(okn)cn++;} }
        double fr=(double)cr/tr, fn=(double)cn/tn;
        if(B==1000000||B==10000000||B==1000) printf("    k=%d R %ld/%ld=%.6f  N %ld/%ld=%.6f\n",k,cr,tr,fr,cn,tn,fn);
        if(cr==0&&k0R<0)k0R=k; if(cn==0&&k0N<0)k0N=k; if(fr<0.001&&ktR<0)ktR=k; if(fn<0.001&&ktN<0)ktN=k; }
      printf("    KCRIT B=%ld  limiar<0.001 (def. do fonte): R=%d N=%d | primeiro zero: R=%d N=%d | maior k com contagem>0: R=%d N=%d\n",B,ktR,ktN,k0R,k0N,k0R-1,k0N-1);
    }
  }
  return 0;
}
