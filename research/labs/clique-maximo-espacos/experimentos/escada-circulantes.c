// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.escada-circulantes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-08): ver como a escada (perda = c_uv; u-w pelo triangulo + cliques em volta; w-w' pelo
// K4 + cliques em volta) cresce em grafos grandes. Em grafo grande sorteado as listas quase nunca se repetem e o teste
// "a chave decide?" fica vazio. Aqui se usam CIRCULANTES (vertices em Z_n, a~b se b-a em +-S), onde as listas se repetem:
// c_{a,b} so depende de b-a. Casos de n diferentes vao para a mesma tabela: dois casos de grafos diferentes cabem num
// grafo so (uniao disjunta), sem mudar listas nem deltas, entao uma ambiguidade entre n diferentes tambem e contraexemplo.
// Testes, profundidade d = tamanho maximo dos cliques em volta (0 = so o clique base):
//   U0: u-w pelas 3 listas do triangulo          U1: + K4 em volta (multiconjunto de trincas, fraca)   U2: + K5 em volta
//   W0: w-w' pelas 6 listas do K4 (chave fraca)   W1: + K5 em volta (quadras ordenadas)                  W2: + K6 em volta
// Em profundidade d a chave carrega, por construcao, quantos cliques de tamanho base+1..base+d existem em volta,
// que sao as primeiras entradas do delta; o teste so mede se o RESTO do delta sai das listas.
//   K5b: w-w' com o K5 {u,v,w,x,y} como base, listas nos papeis (pedido de 2026-11-09).
//   pascal: regra de Pascal com primos nos circulantes; filtro p/c: so n primo / so n nao primo (2026-11-09).
//   U0+1/U0+2, W0+1/W0+2 (2026-11-09): degrau raso + so a CONTAGEM de cliques 1 e 2 tamanhos acima em volta (delta[1], delta[2]).
//   U0s/W0s (2026-11-09): degrau raso + saco solto das listas que ligam a base aos vizinhos comuns (sem agrupar por vizinho).
//   6o argumento k (2026-11-09, pedido do Guilherme): so grafos conexos; circulante com mdc(n,S)=g>1 e g copias do
//   circulante de ordem n/g, que ja entra como n menor, e e pulado (contado em desconexos=).
//   filtros i/e/m (2026-11-09): so n impar nao primo / so n par / todos os n sem o salto n/2 em S.
// Uso: escada nmin nmax maxS semente   (por n: todos os S se 2^(n/2) <= maxS, senao maxS sorteados)
//      escada mostrar n Smask u v w [x]   (imprime o caso; S como mascara de saltos 1..n/2)
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

#define KL 16
typedef uint64_t u64;
static int n; static u64 nb[64]; static uint16_t Ld[64][KL]; static int ok;
static long long passos, limite = 2000000;

static void porTam(u64 cand, int t, uint32_t *out) { if (t > KL) { ok = 0; return; } /* clique grande demais: caso pulado */
  out[t]++; if (++passos > limite) { ok = 0; return; }
  while (cand && ok) { int x = __builtin_ctzll(cand); cand &= cand - 1; porTam(cand & nb[x], t + 1, out); } }
static int dif(int a, int b) { int d = ((b - a) % n + n) % n; return d; }
static const uint16_t *Lp(int a, int b) { return Ld[dif(a, b)]; }

/* tabela: chave (impressao 128) -> valor (impressao 64), 2 exemplos */
typedef struct { u64 a, b, v0, v1; u64 e0, e1; uint32_t hits; uint8_t used, nv, outro; } Ent; /* outro: chave vista em 2 grafos (n,S) diferentes */
#define GRAFO(e) ((e) & ((1ULL << 30) - 1))
typedef struct { Ent *t; size_t cap, cnt; long long amb; } Tab;
static void tinit(Tab *T, size_t cap) { T->cap = cap; T->cnt = 0; T->amb = 0; T->t = calloc(cap, sizeof(Ent)); if (!T->t) { fprintf(stderr, "sem memoria\n"); exit(1); } }
static u64 fnv(const void *p, int len, u64 h) { const unsigned char *k = p; for (int i = 0; i < len; i++) { h ^= k[i]; h *= 1099511628211ULL; } return h; }
static void tadd(Tab *T, const void *k, int len, const void *v, int vlen, u64 ex) {
  u64 a = fnv(k, len, 1469598103934665603ULL), b = fnv(k, len, 0x9e3779b97f4a7c15ULL) ^ (u64)len, vh = fnv(v, vlen, 7);
  size_t i = a % T->cap;
  for (;;) { Ent *e = &T->t[i];
    if (!e->used) { if (T->cnt * 10 > T->cap * 7) { fprintf(stderr, "tabela cheia\n"); exit(1); }
      e->used = 1; e->a = a; e->b = b; e->v0 = vh; e->e0 = ex; e->nv = 1; e->hits = 1; T->cnt++; return; }
    if (e->a == a && e->b == b) { if (e->hits < 0xffffffffu) e->hits++; if (GRAFO(ex) != GRAFO(e->e0)) e->outro = 1;
      if (e->nv == 1 && e->v0 != vh) { e->nv = 2; e->v1 = vh; e->e1 = ex; T->amb++; } return; }
    i = (i + 1) % T->cap; }
}
static int BB; static int cmpB(const void *x, const void *y) { return memcmp(x, y, BB); }
static void ordena(void *buf, int cnt, int B) { BB = B; qsort(buf, cnt, B, cmpB); }

static void monta(int N, u64 S) { n = N; memset(nb, 0, sizeof nb);
  for (int s = 1; s <= n / 2; s++) if (S >> (s - 1) & 1) for (int a = 0; a < n; a++) { nb[a] |= 1ULL << ((a + s) % n); nb[a] |= 1ULL << ((a - s + n) % n); } }
/* listas por diferenca: Ld[d][k-2] = k-cliques que contem 0 e d */
static int listas(void) { ok = 1; memset(Ld, 0, sizeof Ld);
  for (int d = 1; d < n; d++) if (nb[0] >> d & 1) { if (d > n - d && (nb[0] >> (n - d) & 1)) { memcpy(Ld[d], Ld[n - d], sizeof Ld[d]); continue; }
    uint32_t out[KL + 2] = {0}; passos = 0; porTam(nb[0] & nb[d], 0, out); if (!ok) return 0;
    for (int k = 0; k < KL; k++) { if (out[k] > 65535) return 0; Ld[d][k] = (uint16_t)out[k]; } if (out[KL]) return 0; }
  return 1; }
static u64 codEx(int N, u64 S, int v, int w, int x) { return ((u64)N) | (S << 6) | ((u64)v << 30) | ((u64)w << 36) | ((u64)x << 42); }

#define LB (KL * 2)
static void delta(u64 X, uint16_t *val) { uint32_t out[KL + 2] = {0}; passos = 0; ok = 1; porTam(X, 0, out);
  for (int k = 0; k < KL; k++) val[k] = (uint16_t)(out[k] > 65535 ? 65535 : out[k]); }

static Tab TU[3], TW[3], TK, TR[6]; /* TR: U0+1, U0+2, W0+1, W0+2 (rasos com contagem em volta), U0s, W0s (saco solto) */
static void caso(int N, u64 S) {
  int u = 0;
  for (int v = 1; v < n; v++) if (nb[0] >> v & 1) {
    u64 com = nb[u] & nb[v];
    /* u-w */
    for (int w = 0; w < n; w++) if (com >> w & 1) {
      u64 X = com & nb[w]; uint16_t val[KL]; delta(X, val); if (!ok) continue;
      unsigned char key[4096]; int p = 0;
      memcpy(key + p, Lp(u, v), LB); p += LB; memcpy(key + p, Lp(u, w), LB); p += LB; memcpy(key + p, Lp(v, w), LB); p += LB;
      /* U0: triangulo na posicao (uv, uw, vw) */
      tadd(&TU[0], key, p, val, sizeof val, codEx(N, S, v, w, 0));
      /* U0+1: + quantos K4 em volta (= delta[1]); U0+2: + quantos K5 em volta (= delta[2]) */
      { unsigned char kr[3 * LB + 4]; memcpy(kr, key, p); memcpy(kr + p, &val[1], 2); tadd(&TR[0], kr, p + 2, val, sizeof val, codEx(N, S, v, w, 0));
        memcpy(kr + p + 2, &val[2], 2); tadd(&TR[1], kr, p + 4, val, sizeof val, codEx(N, S, v, w, 0)); }
      /* U1: + trincas (c_ux, c_vx, c_wx) por x em X, cada trinca ordenada, multiconjunto ordenado */
      unsigned char tr[64][3 * LB]; int nx = 0; int xs[64];
      for (int x = 0; x < n; x++) if (X >> x & 1) { memcpy(tr[nx], Lp(u, x), LB); memcpy(tr[nx] + LB, Lp(v, x), LB); memcpy(tr[nx] + 2 * LB, Lp(w, x), LB);
        ordena(tr[nx], 3, LB); xs[nx] = x; nx++; }
      unsigned char k1[64 * 3 * LB]; for (int j = 0; j < nx; j++) memcpy(k1 + j * 3 * LB, tr[j], 3 * LB); ordena(k1, nx, 3 * LB);
      unsigned char *key1 = malloc(p + nx * 3 * LB + 8 + 64 * 64 * 4 * LB); memcpy(key1, key, p); memcpy(key1 + p, k1, nx * 3 * LB); int p1 = p + nx * 3 * LB;
      tadd(&TU[1], key1, p1, val, sizeof val, codEx(N, S, v, w, 0));
      /* U0s: U0 + saco solto das 3|X| listas c_uy, c_vy, c_wy (sem dizer qual lista veio de qual y) */
      { unsigned char *ks = malloc(p + nx * 3 * LB + 8); memcpy(ks, key, p); memcpy(ks + p, k1, nx * 3 * LB); ordena(ks + p, 3 * nx, LB);
        tadd(&TR[4], ks, p + nx * 3 * LB, val, sizeof val, codEx(N, S, v, w, 0)); free(ks); }
      /* U2: + K5 em volta: para cada aresta x-x' em X, a quadra ordenada (c_xx', e as trincas de x e x' ordenadas como par) */
      int ne = 0; unsigned char (*qd)[7 * LB] = malloc(sizeof(unsigned char[7 * LB]) * (nx * (nx - 1) / 2 + 1));
      for (int i = 0; i < nx; i++) for (int j = i + 1; j < nx; j++) if (nb[xs[i]] >> xs[j] & 1) {
        unsigned char A[3 * LB], B[3 * LB]; memcpy(A, tr[i], 3 * LB); memcpy(B, tr[j], 3 * LB);
        memcpy(qd[ne], Lp(xs[i], xs[j]), LB);
        if (memcmp(A, B, 3 * LB) <= 0) { memcpy(qd[ne] + LB, A, 3 * LB); memcpy(qd[ne] + 4 * LB, B, 3 * LB); } else { memcpy(qd[ne] + LB, B, 3 * LB); memcpy(qd[ne] + 4 * LB, A, 3 * LB); }
        ne++; }
      ordena(qd, ne, 7 * LB);
      unsigned char *key2 = malloc(p1 + ne * 7 * LB + 8); memcpy(key2, key1, p1); memcpy(key2 + p1, qd, ne * 7 * LB);
      tadd(&TU[2], key2, p1 + ne * 7 * LB, val, sizeof val, codEx(N, S, v, w, 0));
      free(key2); free(qd); free(key1);
    }
    /* w-w' */
    for (int w = 0; w < n; w++) if (com >> w & 1) for (int x = w + 1; x < n; x++) if ((com >> x & 1) && (nb[w] >> x & 1)) {
      u64 Y = com & nb[w] & nb[x]; uint16_t val[KL]; delta(Y, val); if (!ok) continue;
      unsigned char P1[2 * LB], P2[2 * LB], key[8 * LB]; int p = 0;
      const uint16_t *a1 = Lp(u, w), *b1 = Lp(v, w), *a2 = Lp(u, x), *b2 = Lp(v, x);
      if (memcmp(a1, b1, LB) <= 0) { memcpy(P1, a1, LB); memcpy(P1 + LB, b1, LB); } else { memcpy(P1, b1, LB); memcpy(P1 + LB, a1, LB); }
      if (memcmp(a2, b2, LB) <= 0) { memcpy(P2, a2, LB); memcpy(P2 + LB, b2, LB); } else { memcpy(P2, b2, LB); memcpy(P2 + LB, a2, LB); }
      memcpy(key + p, Lp(u, v), LB); p += LB; memcpy(key + p, Lp(w, x), LB); p += LB;
      if (memcmp(P1, P2, 2 * LB) <= 0) { memcpy(key + p, P1, 2 * LB); memcpy(key + p + 2 * LB, P2, 2 * LB); } else { memcpy(key + p, P2, 2 * LB); memcpy(key + p + 2 * LB, P1, 2 * LB); }
      p += 4 * LB;
      tadd(&TW[0], key, p, val, sizeof val, codEx(N, S, v, w, x));
      /* W0+1: + quantos K5 em volta (= delta[1]); W0+2: + quantos K6 em volta (= delta[2]) */
      { unsigned char kr[8 * LB + 4]; memcpy(kr, key, p); memcpy(kr + p, &val[1], 2); tadd(&TR[2], kr, p + 2, val, sizeof val, codEx(N, S, v, w, x));
        memcpy(kr + p + 2, &val[2], 2); tadd(&TR[3], kr, p + 4, val, sizeof val, codEx(N, S, v, w, x)); }
      unsigned char qd[64][4 * LB]; int ny = 0, ys[64];
      for (int y = 0; y < n; y++) if (Y >> y & 1) { memcpy(qd[ny], Lp(u, y), LB); memcpy(qd[ny] + LB, Lp(v, y), LB); memcpy(qd[ny] + 2 * LB, Lp(w, y), LB); memcpy(qd[ny] + 3 * LB, Lp(x, y), LB);
        ordena(qd[ny], 4, LB); ys[ny] = y; ny++; }
      unsigned char k1[64 * 4 * LB]; for (int j = 0; j < ny; j++) memcpy(k1 + j * 4 * LB, qd[j], 4 * LB); ordena(k1, ny, 4 * LB);
      unsigned char *key1 = malloc(p + ny * 4 * LB + 8); memcpy(key1, key, p); memcpy(key1 + p, k1, ny * 4 * LB); int p1 = p + ny * 4 * LB;
      tadd(&TW[1], key1, p1, val, sizeof val, codEx(N, S, v, w, x));
      /* W0s: W0 + saco solto das 4|Y| listas c_uy, c_vy, c_wy, c_xy */
      { unsigned char *ks = malloc(p + ny * 4 * LB + 8); memcpy(ks, key, p); memcpy(ks + p, k1, ny * 4 * LB); ordena(ks + p, 4 * ny, LB);
        tadd(&TR[5], ks, p + ny * 4 * LB, val, sizeof val, codEx(N, S, v, w, x)); free(ks); }
      /* K5b (pedido do Guilherme, 2026-11-09: "K5 como base"): cada K5 {u,v,w,x,y} inteiro, com as listas nos PAPEIS
         (a,b = pontas removidas; c,d = o par olhado; y = quinto vertice). Chave = c_uv, c_wx, (c_ac, c_bc, c_ad, c_bd),
         multiconjunto das quadras (c_ay, c_by, c_cy, c_dy); minimo sobre as 4 trocas a<->b, c<->d feitas JUNTAS em
         tudo. W1 ordenava cada quadra sozinha e perdia quem era o lado de u. */
      { int len = 6 * LB + ny * 4 * LB; unsigned char *best = malloc(len + 8), *buf = malloc(len + 8), *qq = malloc(ny * 4 * LB + 8); int tem = 0;
        int yl[64], m = 0; for (int y = 0; y < n; y++) if (Y >> y & 1) yl[m++] = y;
        for (int su = 0; su < 2; su++) for (int sw = 0; sw < 2; sw++) {
          int a = su ? v : u, b = su ? u : v, c = sw ? x : w, d = sw ? w : x; int q = 0;
          memcpy(buf + q, Lp(u, v), LB); q += LB; memcpy(buf + q, Lp(w, x), LB); q += LB;
          memcpy(buf + q, Lp(a, c), LB); q += LB; memcpy(buf + q, Lp(b, c), LB); q += LB; memcpy(buf + q, Lp(a, d), LB); q += LB; memcpy(buf + q, Lp(b, d), LB); q += LB;
          for (int j = 0; j < m; j++) { unsigned char *z = qq + j * 4 * LB; memcpy(z, Lp(a, yl[j]), LB); memcpy(z + LB, Lp(b, yl[j]), LB); memcpy(z + 2 * LB, Lp(c, yl[j]), LB); memcpy(z + 3 * LB, Lp(d, yl[j]), LB); }
          ordena(qq, m, 4 * LB); memcpy(buf + q, qq, m * 4 * LB);
          if (!tem || memcmp(buf, best, len) < 0) { memcpy(best, buf, len); tem = 1; } }
        tadd(&TK, best, len, val, sizeof val, codEx(N, S, v, w, x)); free(best); free(buf); free(qq); }
      int ne = 0; unsigned char (*q2)[9 * LB] = malloc(sizeof(unsigned char[9 * LB]) * (ny * (ny - 1) / 2 + 1));
      for (int i = 0; i < ny; i++) for (int j = i + 1; j < ny; j++) if (nb[ys[i]] >> ys[j] & 1) {
        memcpy(q2[ne], Lp(ys[i], ys[j]), LB);
        if (memcmp(qd[i], qd[j], 4 * LB) <= 0) { memcpy(q2[ne] + LB, qd[i], 4 * LB); memcpy(q2[ne] + 5 * LB, qd[j], 4 * LB); } else { memcpy(q2[ne] + LB, qd[j], 4 * LB); memcpy(q2[ne] + 5 * LB, qd[i], 4 * LB); }
        ne++; }
      ordena(q2, ne, 9 * LB);
      unsigned char *key2 = malloc(p1 + ne * 9 * LB + 8); memcpy(key2, key1, p1); memcpy(key2 + p1, q2, ne * 9 * LB);
      tadd(&TW[2], key2, p1 + ne * 9 * LB, val, sizeof val, codEx(N, S, v, w, x));
      free(key2); free(q2); free(key1);
    }
  }
}

static void imprimeEx(u64 e, int temx) { int N = e & 63; u64 S = (e >> 6) & 0xffffff; int v = (e >> 30) & 63, w = (e >> 36) & 63, x = (e >> 42) & 63;
  printf("n=%d S=", N); int pr = 0; for (int s = 1; s <= N / 2; s++) if (S >> (s - 1) & 1) { printf(pr ? ",%d" : "{%d", s); pr = 1; } printf("} u=0 v=%d w=%d", v, w);
  if (temx) printf(" x=%d", x); printf(" | mostrar %d %llu 0 %d %d", N, (unsigned long long)S, v, w); if (temx) printf(" %d", x); printf("\n"); }

int main(int argc, char **argv) {
  if (argc >= 7 && !strcmp(argv[1], "mostrar")) { /* mostra listas e delta de um caso */
    monta(atoi(argv[2]), strtoull(argv[3], 0, 10)); listas(); int u = atoi(argv[4]), v = atoi(argv[5]), w = atoi(argv[6]), x = argc > 7 ? atoi(argv[7]) : -1;
    u64 Z = nb[u] & nb[v] & nb[w]; if (x >= 0) Z &= nb[x]; uint16_t val[KL]; delta(Z, val);
    int base[4] = { u, v, w, x }, nbse = x >= 0 ? 4 : 3;
    printf("n=%d grau=%d | comuns a todos: [", n, __builtin_popcountll(nb[0])); int pr = 0; for (int y = 0; y < n; y++) if (Z >> y & 1) { printf(pr ? ",%d" : "%d", y); pr = 1; } printf("]\n");
    printf("  delta (k=tamanho base..): "); for (int k = 0; k < 8; k++) printf("%d ", val[k]); printf("\n");
    for (int i = 0; i < nbse; i++) for (int j = i + 1; j < nbse; j++) { printf("  c_%d,%d =", base[i], base[j]); const uint16_t *l = Lp(base[i], base[j]); for (int k = 0; k < 8; k++) printf(" %d", l[k]); printf("\n"); }
    return 0; }
  if (argc >= 5 && !strcmp(argv[1], "pascal")) {
    /* Regra de Pascal com primos (pedido de 2026-11-09): na linha p, C(p,k) e multiplo de p para 0<k<p. Num circulante
       em Z_n, T_k = numero de k-cliques = n * v_k / k (v_k = k-cliques que contem o vertice 0). Conta, por n, quantos
       circulantes tem T_k multiplo de n para todo 0<k<n. */
    int a = atoi(argv[2]), b = atoi(argv[3]); long long maxS = atoll(argv[4]); u64 rs = 99991;
    for (int N = a; N <= b; N++) { int h = N / 2; long long tot = 1LL << h, todos = 0, feitos = 0;
      int primo = N > 1; for (int d = 2; d * d <= N; d++) if (N % d == 0) primo = 0;
      for (long long r = 0; r < (tot <= maxS ? tot : maxS); r++) {
        u64 S; if (tot <= maxS) S = (u64)r; else { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; S = rs & ((1ULL << h) - 1); }
        if (!S) continue; monta(N, S); uint32_t out[KL + 2] = {0}; passos = 0; ok = 1; limite = 50000000; porTam(nb[0], 0, out); if (!ok) continue;
        feitos++; int div = 1; for (int k = 1; k < N && k <= KL; k++) { u64 vk = out[k - 1]; if ((u64)N * vk % k) { div = -1; break; } u64 Tk = (u64)N * vk / k; if (Tk % N) { div = 0; } }
        if (div < 0) { printf("ERRO n=%d: n*v_k/k nao inteiro\n", N); return 1; } todos += div; }
      printf("n=%d %s circulantes=%lld com todo T_k multiplo de n: %lld\n", N, primo ? "primo" : "nao-primo", feitos, todos); }
    return 0; }
  if (argc < 5) { fprintf(stderr, "uso: escada nmin nmax maxS semente [p|c|i|e|m|a] [k] | mostrar n S u v w [x] | pascal nmin nmax maxS\n"); return 2; }
  int nmin = atoi(argv[1]), nmax = atoi(argv[2]); long long maxS = atoll(argv[3]); u64 rs = strtoull(argv[4], 0, 10) * 2654435761ULL + 1;
  char filtro = argc > 5 ? argv[5][0] : 'a'; /* p = so n primo, c = so n nao primo, i = so n impar nao primo, e = so n par, m = todos sem o salto n/2, a = todos */
  int soConexo = argc > 6 && argv[6][0] == 'k'; /* 6o argumento k: so circulantes conexos (2026-11-09) */
  for (int t = 0; t < 3; t++) { tinit(&TU[t], 1 << 23); tinit(&TW[t], 1 << 23); } tinit(&TK, 1 << 23); for (int t = 0; t < 6; t++) tinit(&TR[t], 1 << 23);
  for (int N = nmin; N <= nmax; N++) {
    { int primo = N > 1; for (int d = 2; d * d <= N; d++) if (N % d == 0) primo = 0;
      if ((filtro == 'p' && !primo) || (filtro == 'c' && primo) || (filtro == 'i' && (primo || N % 2 == 0)) || (filtro == 'e' && N % 2)) continue; }
    int h = N / 2; long long tot = 1LL << h, feitos = 0, pulados = 0, desconexos = 0;
    for (long long r = 0; r < (tot <= maxS ? tot : maxS); r++) {
      u64 S; if (tot <= maxS) S = (u64)r; else { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; S = rs & ((1ULL << h) - 1); }
      if (!S) continue; if (filtro == 'm' && N % 2 == 0 && (S >> (h - 1) & 1)) continue;
      if (soConexo) { int g = N; for (int s = 1; s <= h; s++) if (S >> (s - 1) & 1) { int a = g, b = s; while (b) { int t = a % b; a = b; b = t; } g = a; }
        if (g > 1) { desconexos++; continue; } } /* mdc(n, S) > 1: o grafo se parte em g copias do circulante de ordem n/g */
      monta(N, S); if (!listas()) { pulados++; continue; } caso(N, S); feitos++; }
    printf("n=%d grafos=%lld pulados(cliques demais)=%lld desconexos=%lld | U0 amb=%lld U1 amb=%lld U2 amb=%lld | W0 amb=%lld W1 amb=%lld W2 amb=%lld | K5b amb=%lld\n",
      N, feitos, pulados, desconexos, TU[0].amb, TU[1].amb, TU[2].amb, TW[0].amb, TW[1].amb, TW[2].amb, TK.amb); fflush(stdout); }
  const char *nm[13] = { "U0", "U1", "U2", "W0", "W1", "W2", "K5b", "U0+1", "U0+2", "W0+1", "W0+2", "U0s", "W0s" }; Tab *TT[13] = { &TU[0], &TU[1], &TU[2], &TW[0], &TW[1], &TW[2], &TK, &TR[0], &TR[1], &TR[2], &TR[3], &TR[4], &TR[5] };
  for (int t = 0; t < 13; t++) { long long v2 = 0, og = 0, mg = 0; Ent *pe = NULL;
    for (size_t i = 0; i < TT[t]->cap; i++) { Ent *e = &TT[t]->t[i]; if (!e->used) continue; if (e->hits >= 2) v2++; if (e->outro) og++; if (e->nv > 1 && !pe) pe = e; if (e->nv > 1 && GRAFO(e->e0) == GRAFO(e->e1)) mg++; }
    printf("%s chaves=%zu ambiguas=%lld vistas>=2=%lld em_2_grafos=%lld amb_no_mesmo_grafo=%lld\n", nm[t], TT[t]->cnt, TT[t]->amb, v2, og, mg);
    if (pe) { printf("  ex1: "); imprimeEx(pe->e0, t >= 3 && t != 7 && t != 8 && t != 11); printf("  ex2: "); imprimeEx(pe->e1, t >= 3 && t != 7 && t != 8 && t != 11); } }
  return 0;
}
