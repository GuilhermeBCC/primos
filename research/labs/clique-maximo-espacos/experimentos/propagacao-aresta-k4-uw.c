// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-aresta-k4-uw
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pergunta do Guilherme (2026-11-08): e verdade que, se os K4 em volta decidirem o que u-w perde, fecha a regra
// "tudo se decide pelos K4 em volta da aresta"? Este programa testa a parte que faltava, em TODO grafo rotulado.
// Remover uv; w vizinho comum. delta_uw[k] = k-cliques que contem u, v e w.
// "K4 em volta" do triangulo uvw = os K4 {u,v,w,x}, x vizinho de u, v e w. Chaves:
//   F (forte): listas c_uv, c_uw, c_vw na posicao, + multiconjunto das trincas (c_ux, c_vx, c_wx) por x.
//   S (fraca): mesma coisa com cada trinca ordenada e o triangulo ordenado (sem saber quem e u, v, w).
//   N (so contagem): (c_uv, c_uw, c_vw) + numero de x (para ver se a lista dos x acrescenta algo).
// Chave guardada como impressao digital de 128 bits (duas FNV-1a de 64 bits com sementes diferentes).
// Saida: linhas "<teste> <impressao> <delta k=3..n> <exemplo> <vezes que a chave apareceu>", juntadas por propagacao-aresta-juntar.js.
// O binario NAO fica no repositorio. Uso:
//   gcc -O2 -o <scratch>/k4uw.exe propagacao-aresta-k4-uw.c
//   <scratch>/k4uw.exe n ini fim [cap_log2] > parte.txt        (todo g em [ini, fim))
//   <scratch>/k4uw.exe n -Q semente [cap_log2] > parte.txt     (AMOSTRA de Q grafos sorteados, cada aresta com 1/2; n<=10)
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

static int n, M, PU[64], PV[64], IDX[16][16], L;
static unsigned char c0[64][16];
static int viz[16];

static void cont(int cand, int W) {
  int S[16], s = 0; for (int x = 0; x < n; x++) if (W >> x & 1) S[s++] = x;
  if (s >= 2) for (int a = 0; a < s; a++) for (int b = a + 1; b < s; b++) c0[IDX[S[a]][S[b]]][s]++;
  while (cand) { int x = __builtin_ctz(cand); cand &= cand - 1; cont(cand & viz[x], W | 1 << x); }
}
static void porTam(int cand, int t, int *out) { out[t]++; while (cand) { int x = __builtin_ctz(cand); cand &= cand - 1; porTam(cand & viz[x], t + 1, out); } }

#define VMAX 4
typedef struct { uint64_t a, b; long long hits; int used, nv; unsigned char v[VMAX][8]; long long ex[VMAX]; } Ent;
typedef struct { Ent *t; size_t cap, cnt; } Tab;
static void tinit(Tab *T, size_t cap) { T->cap = cap; T->cnt = 0; T->t = calloc(cap, sizeof(Ent)); if (!T->t) { fprintf(stderr, "sem memoria\n"); exit(1); } }
static uint64_t fnv(const unsigned char *k, int len, uint64_t h) { for (int i = 0; i < len; i++) { h ^= k[i]; h *= 1099511628211ULL; } return h; }
static void tadd(Tab *T, const unsigned char *k, int len, const unsigned char *v, long long ex) {
  uint64_t a = fnv(k, len, 1469598103934665603ULL), b = fnv(k, len, 0x9e3779b97f4a7c15ULL) ^ (uint64_t)len;
  size_t i = a % T->cap;
  for (;;) { Ent *e = &T->t[i];
    if (!e->used) { if (T->cnt * 10 > T->cap * 7) { fprintf(stderr, "tabela cheia\n"); exit(1); }
      e->used = 1; e->hits = 1; e->a = a; e->b = b; e->nv = 1; memcpy(e->v[0], v, 8); e->ex[0] = ex; T->cnt++; return; }
    if (e->a == a && e->b == b) { e->hits++; for (int j = 0; j < e->nv; j++) if (!memcmp(e->v[j], v, 8)) return;
      if (e->nv < VMAX) { memcpy(e->v[e->nv], v, 8); e->ex[e->nv] = ex; e->nv++; } return; }
    i = (i + 1) % T->cap; }
}
/* ordena blocos de tamanho B (bytes) em buf com cnt blocos */
static int BB; static int cmpB(const void *x, const void *y) { return memcmp(x, y, BB); }
static void ordena(unsigned char *buf, int cnt, int B) { BB = B; qsort(buf, cnt, B, cmpB); }

int main(int argc, char **argv) {
  if (argc < 4) { fprintf(stderr, "uso: n ini fim [cap_log2=21]\n"); return 2; }
  n = atoi(argv[1]); long long ini = atoll(argv[2]), fim = atoll(argv[3]); int capl = argc > 4 ? atoi(argv[4]) : 21;
  M = 0; for (int u = 0; u < n; u++) for (int v = u + 1; v < n; v++) { PU[M] = u; PV[M] = v; IDX[u][v] = IDX[v][u] = M; M++; }
  L = n - 1;
  Tab TF, TS, TN; tinit(&TF, (size_t)1 << capl); tinit(&TS, (size_t)1 << capl); tinit(&TN, (size_t)1 << 16);
  long long casos = 0;
  int amostra = ini < 0; long long Q = -ini; uint64_t rs = (uint64_t)fim * 2654435761ULL + 1;
  if (amostra) { ini = 0; fim = Q; }
  for (long long t = ini; t < fim; t++) { long long g = t;
    if (amostra) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; g = (long long)(rs & ((1ULL << M) - 1)); }
    memset(viz, 0, sizeof viz);
    for (int i = 0; i < M; i++) if (g >> i & 1LL) { viz[PU[i]] |= 1 << PV[i]; viz[PV[i]] |= 1 << PU[i]; }
    memset(c0, 0, sizeof c0); cont((1 << n) - 1, 0);
    for (int i = 0; i < M; i++) { if (!(g >> i & 1LL)) continue;
      int u = PU[i], v = PV[i], com = viz[u] & viz[v];
      for (int w = 0; w < n; w++) if (com >> w & 1) { casos++;
        int X = com & viz[w], out[17] = {0}; porTam(X, 0, out);
        unsigned char val[8] = {0}; for (int k = 3; k <= n; k++) val[k - 3] = (unsigned char)out[k - 3];
        const unsigned char *Luv = c0[i] + 2, *Luw = c0[IDX[u][w]] + 2, *Lvw = c0[IDX[v][w]] + 2;
        unsigned char kf[512], ks[512], tri[64], xs[16][64], xss[16][64]; int nx = 0, T3 = 3 * L;
        for (int x = 0; x < n; x++) if (X >> x & 1) {
          memcpy(xs[nx], c0[IDX[u][x]] + 2, L); memcpy(xs[nx] + L, c0[IDX[v][x]] + 2, L); memcpy(xs[nx] + 2 * L, c0[IDX[w][x]] + 2, L);
          memcpy(xss[nx], xs[nx], T3); ordena(xss[nx], 3, L); nx++; }
        /* F */
        memcpy(kf, Luv, L); memcpy(kf + L, Luw, L); memcpy(kf + 2 * L, Lvw, L);
        unsigned char tmp[16 * 64]; for (int j = 0; j < nx; j++) memcpy(tmp + j * T3, xs[j], T3); ordena(tmp, nx, T3);
        memcpy(kf + T3, tmp, nx * T3); tadd(&TF, kf, T3 + nx * T3, val, g * 4096 + u * 256 + v * 16 + w);
        /* S */
        memcpy(tri, kf, T3); ordena(tri, 3, L); memcpy(ks, tri, T3);
        for (int j = 0; j < nx; j++) memcpy(tmp + j * T3, xss[j], T3); ordena(tmp, nx, T3);
        memcpy(ks + T3, tmp, nx * T3); tadd(&TS, ks, T3 + nx * T3, val, g * 4096 + u * 256 + v * 16 + w);
        /* N */
        kf[T3] = (unsigned char)nx; tadd(&TN, kf, T3 + 1, val, g * 4096 + u * 256 + v * 16 + w);
      } } }
  printf("R %lld 0\n", casos);
  Tab *TT[3] = { &TF, &TS, &TN }; const char *nm[3] = { "F", "S", "N" };
  for (int t = 0; t < 3; t++) for (size_t i = 0; i < TT[t]->cap; i++) { Ent *e = &TT[t]->t[i]; if (!e->used) continue;
    for (int j = 0; j < e->nv; j++) { printf("%s %016llx%016llx ", nm[t], (unsigned long long)e->a, (unsigned long long)e->b);
      for (int b = 0; b < n - 2; b++) printf("%02x", e->v[j][b]);
      printf(" %lld %lld\n", e->ex[j], j == 0 ? e->hits : 0LL); } }
  return 0;
}
