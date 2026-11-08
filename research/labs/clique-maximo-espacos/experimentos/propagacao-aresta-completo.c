/* research-meta
 * id: research.labs.clique-maximo-espacos.experimentos.propagacao-aresta-completo
 * tipo_documento: evidencia.codigo
 * estado_documental: rascunho
 * autoria: Guilherme Farias Lima
 * criado_em: 2026-11-08
 * atualizado_em: 2026-11-08
 * Pedido do Guilherme (2026-11-08): teste COMPLETO (todo grafo rotulado) do que propagacao-cliques-aresta.js
 * so testou por amostra em n=7,8. Cada par e guarda c_e[k] = k-cliques que contem os dois pontas.
 * Ao remover uv:
 *   TRI: delta_uw (w comum) e funcao de (c_uv, c_uw, c_vw)?
 *   K4 : delta_wx (w,x comuns ligados) e funcao de (c_uv, c_wx, {{c_uw,c_vw},{c_ux,c_vx}})?  (mesma chave do .js)
 * Percorre os grafos g em [ini, fim) e imprime, por chave, os valores distintos vistos.
 * O binario NAO fica no repositorio (compile no scratchpad). Uso:
 *   gcc -O2 -o <scratch>/pac.exe propagacao-aresta-completo.c
 *   <scratch>/pac.exe n ini fim > parte.txt      (juntar as partes com propagacao-aresta-juntar.js)
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

static int n, M, PU[64], PV[64], IDX[16][16];
static unsigned char c0[64][16];   /* c0[e][k] */
static int viz[16];

static void cont(int cand, int t, int W, int base) { /* enumera cliques W nos cand; soma em c0 por par */
  (void)base;
  { int S[16], s = 0; for (int x = 0; x < n; x++) if (W >> x & 1) S[s++] = x;
    if (s >= 2) for (int a = 0; a < s; a++) for (int b = a + 1; b < s; b++) c0[IDX[S[a]][S[b]]][s]++; }
  while (cand) { int x = __builtin_ctz(cand); cand &= cand - 1; cont(cand & viz[x], t + 1, W | 1 << x, 0); }
}
static void porTam(int cand, int t, int *out) { out[t]++; while (cand) { int x = __builtin_ctz(cand); cand &= cand - 1; porTam(cand & viz[x], t + 1, out); } }

/* tabela hash: chave (bytes) -> ate 8 valores distintos */
#define KMAX 48
#define VMAX 8
typedef struct { int used, klen, nv; unsigned char k[KMAX]; unsigned char v[VMAX][16]; long long ex[VMAX]; } Ent;
typedef struct { Ent *t; size_t cap, cnt; } Tab;
static void tinit(Tab *T, size_t cap) { T->cap = cap; T->cnt = 0; T->t = calloc(cap, sizeof(Ent)); if (!T->t) { fprintf(stderr, "sem memoria\n"); exit(1); } }
static uint64_t hsh(const unsigned char *k, int L) { uint64_t h = 1469598103934665603ULL; for (int i = 0; i < L; i++) { h ^= k[i]; h *= 1099511628211ULL; } return h; }
static void tadd(Tab *T, const unsigned char *k, int L, const unsigned char *v, int VL, long long ex) {
  size_t i = hsh(k, L) % T->cap;
  for (;;) { Ent *e = &T->t[i];
    if (!e->used) { if (T->cnt * 10 > T->cap * 7) { fprintf(stderr, "tabela cheia\n"); exit(1); }
      e->used = 1; e->klen = L; memcpy(e->k, k, L); e->nv = 1; memcpy(e->v[0], v, VL); e->ex[0] = ex; T->cnt++; return; }
    if (e->klen == L && !memcmp(e->k, k, L)) { for (int j = 0; j < e->nv; j++) if (!memcmp(e->v[j], v, VL)) return;
      if (e->nv < VMAX) { memcpy(e->v[e->nv], v, VL); e->ex[e->nv] = ex; e->nv++; } return; }
    i = (i + 1) % T->cap; }
}
static int cmpL(const unsigned char *a, const unsigned char *b, int L) { return memcmp(a, b, L); }

int main(int argc, char **argv) {
  n = atoi(argv[1]); long long ini = atoll(argv[2]), fim = atoll(argv[3]);
  M = 0; for (int u = 0; u < n; u++) for (int v = u + 1; v < n; v++) { PU[M] = u; PV[M] = v; IDX[u][v] = IDX[v][u] = M; M++; }
  int L = n - 1; /* lista k=2..n */
  Tab TT, TK; tinit(&TT, 1 << 20); tinit(&TK, 1 << 21);
  long long rem = 0, perdaErr = 0;
  for (long long g = ini; g < fim; g++) {
    memset(viz, 0, sizeof viz);
    for (int i = 0; i < M; i++) if (g >> i & 1) { viz[PU[i]] |= 1 << PV[i]; viz[PV[i]] |= 1 << PU[i]; }
    memset(c0, 0, sizeof c0);
    cont((1 << n) - 1, 0, 0, 0);
    for (int i = 0; i < M; i++) { if (!(g >> i & 1)) continue; rem++;
      int u = PU[i], v = PV[i], com = viz[u] & viz[v];
      { int out[17] = {0}; porTam(com, 0, out); for (int k = 2; k <= n; k++) if (out[k - 2] != c0[i][k]) { perdaErr++; break; } }
      for (int w = 0; w < n; w++) if (com >> w & 1) {
        /* TRI */
        int out[17] = {0}; porTam(com & viz[w], 0, out);
        unsigned char key[KMAX], val[16] = {0};
        for (int k = 3; k <= n; k++) val[k - 2] = (unsigned char)out[k - 3];
        memcpy(key, c0[i] + 2, L); memcpy(key + L, c0[IDX[u][w]] + 2, L); memcpy(key + 2 * L, c0[IDX[v][w]] + 2, L);
        tadd(&TT, key, 3 * L, val, L, g * 4096 + u * 256 + v * 16 + w);
        /* K4 */
        for (int x = w + 1; x < n; x++) if ((com >> x & 1) && (viz[w] >> x & 1)) {
          int o2[17] = {0}; porTam(com & viz[w] & viz[x], 0, o2);
          unsigned char vk[16] = {0}; for (int k = 4; k <= n; k++) vk[k - 2] = (unsigned char)o2[k - 4];
          unsigned char A1[32], A2[32], *a1 = c0[IDX[u][w]] + 2, *b1 = c0[IDX[v][w]] + 2, *a2 = c0[IDX[u][x]] + 2, *b2 = c0[IDX[v][x]] + 2;
          if (cmpL(a1, b1, L) <= 0) { memcpy(A1, a1, L); memcpy(A1 + L, b1, L); } else { memcpy(A1, b1, L); memcpy(A1 + L, a1, L); }
          if (cmpL(a2, b2, L) <= 0) { memcpy(A2, a2, L); memcpy(A2 + L, b2, L); } else { memcpy(A2, b2, L); memcpy(A2 + L, a2, L); }
          unsigned char kk[KMAX]; memcpy(kk, c0[i] + 2, L); memcpy(kk + L, c0[IDX[w][x]] + 2, L);
          if (cmpL(A1, A2, 2 * L) <= 0) { memcpy(kk + 2 * L, A1, 2 * L); memcpy(kk + 4 * L, A2, 2 * L); }
          else { memcpy(kk + 2 * L, A2, 2 * L); memcpy(kk + 4 * L, A1, 2 * L); }
          tadd(&TK, kk, 6 * L, vk, L, g * 65536 + u * 4096 + v * 256 + w * 16 + x);
        } }
    } }
  printf("R %lld %lld\n", rem, perdaErr);
  Tab *TS[2] = { &TT, &TK }; const char *nm[2] = { "T", "K" };
  for (int t = 0; t < 2; t++) for (size_t i = 0; i < TS[t]->cap; i++) { Ent *e = &TS[t]->t[i]; if (!e->used) continue;
    for (int j = 0; j < e->nv; j++) { printf("%s ", nm[t]); for (int b = 0; b < e->klen; b++) printf("%02x", e->k[b]);
      printf(" "); for (int b = 0; b < L; b++) printf("%02x", e->v[j][b]); printf(" %lld\n", e->ex[j]); } }
  return 0;
}
