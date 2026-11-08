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
//   <scratch>/k4uw.exe n -f classes.bin parte partes [cap_log2] (UM grafo por classe de isomorfismo, de gerar-classes.c;
//       cada aresta nos dois sentidos (u,v) e (v,u), porque a chave F guarda posicao; e completo: todo grafo rotulado
//       e isomorfo a um representante, e as chaves e os deltas nao mudam por isomorfismo)
//   ... -f classes.bin parte partes cap_log2 hp HP : so guarda chaves da fatia hp de HP (memoria cabe); imprime resumo
//       'C <teste> chaves ambiguas vistas>=2' e 'X <teste> delta1 ex1 delta2 ex2' (primeira ambigua); somar os C entre fatias.
//   O exemplo impresso usa sempre a mascara em ordem LEXICOGRAFICA (a de conferir-exemplo-k4-uw.js).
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

#define VMAX 2 /* basta ver 2 valores diferentes para a chave ser ambigua */
typedef struct { uint64_t a, b; long long hits; int used, nv; unsigned char v[VMAX][8]; long long ex[VMAX]; } Ent;
static int cmpEnt(const void *x, const void *y) { const Ent *p = *(Ent *const *)x, *q = *(Ent *const *)y;
  if (p->a != q->a) return p->a < q->a ? -1 : 1; if (p->b != q->b) return p->b < q->b ? -1 : 1; return 0; }
typedef struct { Ent *t; size_t cap, cnt; } Tab;
static void tinit(Tab *T, size_t cap) { T->cap = cap; T->cnt = 0; T->t = calloc(cap, sizeof(Ent)); if (!T->t) { fprintf(stderr, "sem memoria\n"); exit(1); } }
static uint64_t fnv(const unsigned char *k, int len, uint64_t h) { for (int i = 0; i < len; i++) { h ^= k[i]; h *= 1099511628211ULL; } return h; }
static uint64_t HP = 1, hp = 0; /* fatia de chaves: so guarda chaves com b % HP == hp */
static void tadd(Tab *T, const unsigned char *k, int len, const unsigned char *v, long long ex) {
  uint64_t a = fnv(k, len, 1469598103934665603ULL), b = fnv(k, len, 0x9e3779b97f4a7c15ULL) ^ (uint64_t)len;
  if (b % HP != hp) return;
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
  n = atoi(argv[1]); int classes = !strcmp(argv[2], "-f"); long long ini = 0, fim = 0; int capl = 21, parte = 0, partes = 1;
  uint64_t *R = NULL; size_t nr = 0;
  if (classes) { FILE *F = fopen(argv[3], "rb"); if (!F) { fprintf(stderr, "nao abre %s\n", argv[3]); return 2; }
    fseek(F, 0, SEEK_END); long LL = ftell(F); fseek(F, 0, SEEK_SET); R = malloc(LL + 8); nr = fread(R, 8, LL / 8, F); fclose(F);
    parte = atoi(argv[4]); partes = atoi(argv[5]); if (argc > 6) capl = atoi(argv[6]); if (argc > 8) { hp = atoll(argv[7]); HP = atoll(argv[8]); } ini = parte; fim = (long long)nr; }
  else { ini = atoll(argv[2]); fim = atoll(argv[3]); if (argc > 4) capl = atoi(argv[4]); }
  M = 0; for (int u = 0; u < n; u++) for (int v = u + 1; v < n; v++) { PU[M] = u; PV[M] = v; IDX[u][v] = IDX[v][u] = M; M++; }
  L = n - 1;
  Tab TF, TS, TN, TW, TV; tinit(&TV, (size_t)1 << (capl > 18 ? capl - 1 : 16)); tinit(&TW, (size_t)1 << (capl > 18 ? capl - 2 : 16)); tinit(&TF, (size_t)1 << capl); tinit(&TS, (size_t)1 << (capl > 18 ? capl - 2 : 16)); tinit(&TN, (size_t)1 << 18);
  long long casos = 0;
  int amostra = !classes && ini < 0; long long Q = -ini; uint64_t rs = (uint64_t)fim * 2654435761ULL + 1;
  if (amostra) { ini = 0; fim = Q; }
  for (long long t = ini; t < fim; t += classes ? partes : 1) { long long g = t;
    if (amostra) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; g = (long long)(rs & ((1ULL << M) - 1)); }
    memset(viz, 0, sizeof viz);
    if (classes) { uint64_t r = R[t]; g = 0;
      for (int b = 1; b < n; b++) for (int a = 0; a < b; a++) if (r >> (b * (b - 1) / 2 + a) & 1) { viz[a] |= 1 << b; viz[b] |= 1 << a; g |= 1LL << IDX[a][b]; } }
    else for (int i = 0; i < M; i++) if (g >> i & 1LL) { viz[PU[i]] |= 1 << PV[i]; viz[PV[i]] |= 1 << PU[i]; }
    memset(c0, 0, sizeof c0); cont((1 << n) - 1, 0);
    for (int io = 0; io < 2 * M; io++) { int i = io >> 1, o = io & 1; if (!(g >> i & 1LL)) continue; if (o && !classes) continue;
      int u = o ? PV[i] : PU[i], v = o ? PU[i] : PV[i], com = viz[u] & viz[v];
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
      }
      /* W: delta_wx (w, x comuns ligados) pelas 6 listas do K4 uvwx; mesma chave de propagacao-aresta-completo.c
         (c_uv, c_wx, par ordenado {c_uw,c_vw}, par ordenado {c_ux,c_vx}, os dois pares ordenados). Exemplo:
         g*65536 + u*4096 + v*256 + w*16 + x. So no sentido o=0 (a chave nao depende do sentido). */
      if (!o) for (int w = 0; w < n; w++) if (com >> w & 1) for (int x = w + 1; x < n; x++) if ((com >> x & 1) && (viz[w] >> x & 1)) {
        int o2[17] = {0}; porTam(com & viz[w] & viz[x], 0, o2);
        unsigned char vk[8] = {0}; for (int k = 4; k <= n; k++) vk[k - 4] = (unsigned char)o2[k - 4];
        unsigned char P1[64], P2[64], kk[512];
        const unsigned char *a1 = c0[IDX[u][w]] + 2, *b1 = c0[IDX[v][w]] + 2, *a2 = c0[IDX[u][x]] + 2, *b2 = c0[IDX[v][x]] + 2;
        if (memcmp(a1, b1, L) <= 0) { memcpy(P1, a1, L); memcpy(P1 + L, b1, L); } else { memcpy(P1, b1, L); memcpy(P1 + L, a1, L); }
        if (memcmp(a2, b2, L) <= 0) { memcpy(P2, a2, L); memcpy(P2 + L, b2, L); } else { memcpy(P2, b2, L); memcpy(P2 + L, a2, L); }
        memcpy(kk, c0[i] + 2, L); memcpy(kk + L, c0[IDX[w][x]] + 2, L);
        if (memcmp(P1, P2, 2 * L) <= 0) { memcpy(kk + 2 * L, P1, 2 * L); memcpy(kk + 4 * L, P2, 2 * L); }
        else { memcpy(kk + 2 * L, P2, 2 * L); memcpy(kk + 4 * L, P1, 2 * L); }
        tadd(&TW, kk, 6 * L, vk, g * 65536 + u * 4096 + v * 256 + w * 16 + x);
        /* V: chave W + os K5 {u,v,w,x,y} em volta (y ligado aos quatro): multiconjunto das quadras ordenadas
           (c_uy, c_vy, c_wy, c_xy). Mesmo passo que, para u-w, levou do triangulo ao triangulo + K4 em volta. */
        { int Y = com & viz[w] & viz[x], ny = 0; unsigned char qd[16][64];
          for (int y = 0; y < n; y++) if (Y >> y & 1) { memcpy(qd[ny], c0[IDX[u][y]] + 2, L); memcpy(qd[ny] + L, c0[IDX[v][y]] + 2, L);
            memcpy(qd[ny] + 2 * L, c0[IDX[w][y]] + 2, L); memcpy(qd[ny] + 3 * L, c0[IDX[x][y]] + 2, L); ordena(qd[ny], 4, L); ny++; }
          unsigned char tq[16 * 64]; for (int j = 0; j < ny; j++) memcpy(tq + j * 4 * L, qd[j], 4 * L); ordena(tq, ny, 4 * L);
          memcpy(kk + 6 * L, tq, ny * 4 * L); tadd(&TV, kk, 6 * L + ny * 4 * L, vk, g * 65536 + u * 4096 + v * 256 + w * 16 + x); }
      } } }
  printf("R %lld 0\n", casos);
  if (HP > 1) { /* resumo: cada chave so existe nesta fatia, entao as contagens somam entre processos */
    Tab *TR[5] = { &TF, &TN, &TS, &TV, &TW }; const char *nr3[5] = { "F", "N", "S", "V", "W" };
    for (int t = 0; t < 5; t++) { long long ch = 0, am = 0, v2 = 0; int mostrou = 0;
      for (size_t i = 0; i < TR[t]->cap; i++) { Ent *e = &TR[t]->t[i]; if (!e->used) continue; ch++; if (e->hits >= 2) v2++;
        if (e->nv > 1) { am++; if (!mostrou) { mostrou = 1; printf("X %s", nr3[t]); for (int j = 0; j < 2; j++) { printf(" "); for (int q = 0; q < n - 2; q++) printf("%02x", e->v[j][q]); printf(" %lld", e->ex[j]); } printf("\n"); } } }
      printf("C %s %lld %lld %lld\n", nr3[t], ch, am, v2); }
    return 0; }
  /* saida ordenada por (tabela F < N < S, impressao digital): permite juntar partes grandes por intercalacao */
  Tab *TT[5] = { &TF, &TN, &TS, &TV, &TW }; const char *nm[5] = { "F", "N", "S", "V", "W" };
  for (int t = 0; t < 5; t++) { Ent **o = malloc(TT[t]->cnt * sizeof(Ent *) + 8); size_t k = 0;
    for (size_t i = 0; i < TT[t]->cap; i++) if (TT[t]->t[i].used) o[k++] = &TT[t]->t[i];
    qsort(o, k, sizeof(Ent *), cmpEnt);
    for (size_t i = 0; i < k; i++) { Ent *e = o[i];
    for (int j = 0; j < e->nv; j++) { printf("%s %016llx%016llx ", nm[t], (unsigned long long)e->a, (unsigned long long)e->b);
      for (int b = 0; b < n - 2; b++) printf("%02x", e->v[j][b]);
      printf(" %lld %lld\n", e->ex[j], j == 0 ? e->hits : 0LL); } } free(o); }
  return 0;
}
