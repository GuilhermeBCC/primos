// research-meta
// id: research.evidencias.omega-paley-exato
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-15
// atualizado_em: 2026-08-15
//
// Regenera a medicao de MED-C081-omega-exato-ate-1493.md (OP-105).
//   gcc -O2 -o omega_paley omega_paley.c -lm
//   ./omega_paley 1493        > exato.csv     (reducao arco-transitiva)
//   ./omega_paley 200 b       > brute.csv     (B&B no grafo inteiro, cross-check)
/* omega exato de grafos de Paley P_p, p primo = 1 mod 4.
   Reducao: Paley e rank-3 => arco-transitivo => existe clique maxima contendo
   a aresta {0,1}. Logo omega = 2 + omega(G[N(0) cap N(1)]).
   Busca: Tomita MCQ (branch and bound com coloracao gulosa), bitsets.
   Cross-check: modo brute (-b) roda B&B no grafo inteiro sem a reducao. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

#define MAXN 1600
#define MAXW (MAXN/64+1)
static int NW, n, best;
static unsigned long long adj[MAXN][MAXW];

static int firstbit(unsigned long long *S){
  for(int w=0;w<NW;w++) if(S[w]) return w*64+__builtin_ctzll(S[w]);
  return -1;
}
static int anybit(unsigned long long *S){
  for(int w=0;w<NW;w++) if(S[w]) return 1;
  return 0;
}
static void expand(unsigned long long *P, int rsize){
  int order[MAXN], colors[MAXN], cnt=0, color=0;
  unsigned long long U[MAXW], Q[MAXW];
  memcpy(U,P,NW*8);
  while(anybit(U)){
    color++;
    memcpy(Q,U,NW*8);
    int v;
    while((v=firstbit(Q))>=0){
      Q[v>>6] &= ~(1ULL<<(v&63));
      U[v>>6] &= ~(1ULL<<(v&63));
      for(int w=0;w<NW;w++) Q[w] &= ~adj[v][w];
      order[cnt]=v; colors[cnt]=color; cnt++;
    }
  }
  for(int i=cnt-1;i>=0;i--){
    if(rsize+colors[i] <= best) return;
    int v = order[i];
    unsigned long long newP[MAXW];
    int ne=0;
    for(int w=0;w<NW;w++){ newP[w]=P[w]&adj[v][w]; if(newP[w]) ne=1; }
    if(ne) expand(newP, rsize+1);
    else if(rsize+1>best) best=rsize+1;
    P[v>>6] &= ~(1ULL<<(v&63));
  }
}
static int isqr(int p, char *qr, int x){ x%=p; if(x<0)x+=p; return x!=0 && qr[x]; }

int omega_paley(int p, int brute){
  char qr[MAXN]; memset(qr,0,sizeof qr);
  for(int i=1;i<p;i++) qr[(int)(((long long)i*i)%p)]=1;
  int map[MAXN], nn=0;
  if(brute){ for(int x=0;x<p;x++) map[nn++]=x; }
  else { for(int x=0;x<p;x++) if(isqr(p,qr,x) && isqr(p,qr,x-1)) map[nn++]=x; }
  n=nn; NW=(n+63)/64;
  for(int i=0;i<n;i++) memset(adj[i],0,NW*8);
  for(int i=0;i<n;i++) for(int j=i+1;j<n;j++)
    if(isqr(p,qr,map[i]-map[j])){ adj[i][j>>6]|=1ULL<<(j&63); adj[j][i>>6]|=1ULL<<(i&63); }
  best=0;
  unsigned long long P[MAXW]; memset(P,0,NW*8);
  for(int i=0;i<n;i++) P[i>>6]|=1ULL<<(i&63);
  if(n>0) expand(P,0);
  return brute ? best : best+2;
}

int main(int argc,char**argv){
  int lim = argc>1?atoi(argv[1]):1201;
  int brute = argc>2 && argv[2][0]=='b';
  printf("p,omega,ratio\n");
  for(int p=5;p<=lim;p++){
    int isp=p>1; for(int d=2;(long long)d*d<=p;d++) if(p%d==0){isp=0;break;}
    if(!isp||p%4!=1) continue;
    int w=omega_paley(p,brute);
    printf("%d,%d,%.6f\n",p,w,w/log((double)p));
    fflush(stdout);
  }
  return 0;
}
