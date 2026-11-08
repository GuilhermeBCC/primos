// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gerar-classes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme (2026-11-08): levar o teste do K4 em volta de u-w para n > 8. Todo grafo rotulado com n=9
// sao 2^36; aqui se gera UM grafo por classe de isomorfismo, para o teste rodar so nos representantes.
// Grafo = mascara uint64 em ordem colex dos pares: par {a,b}, a<b, e o bit b(b-1)/2 + a (um grafo de n-1 vertices
// tem a mesma mascara dentro de n vertices).
// Geracao: cada classe de n-1 vertices + vertice novo ligado a cada subconjunto (2^(n-1) candidatos), forma canonica,
// tira repetidos. Forma canonica = menor mascara sobre todas as folhas de uma busca de individualizacao-refinamento
// (refinamento por cor + contagem de vizinhos por cor), com poda por automorfismos achados (folhas de mesma mascara).
// A poda so pula filho na mesma orbita de um filho ja visto, sob automorfismos que fixam o prefixo: nao muda o minimo.
// O binario NAO fica no repositorio. Uso:
//   gerar <n> <entrada.bin|-> <saida.bin> <parte> <partes>   (classes de n a partir das de n-1; '-' so para n=1)
//   juntar <saida.bin> <parte1.bin> ...                     (une e tira repetidos)
//   contar <arquivo.bin>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

static int N, A[16];
static uint64_t best; static int temBest, bestLab[16], firstLab[16]; static uint64_t firstMask;
#define GMAX 256
static int gens[GMAX][16], ngens;

static void refina(int *col) {
  for (;;) {
    int k = 0; for (int v = 0; v < N; v++) if (col[v] + 1 > k) k = col[v] + 1;
    int cm[16] = {0}; for (int v = 0; v < N; v++) cm[col[v]] |= 1 << v;
    int sig[16][17], ord[16];
    for (int v = 0; v < N; v++) { sig[v][0] = col[v]; for (int c = 0; c < k; c++) sig[v][c + 1] = __builtin_popcount(A[v] & cm[c]); ord[v] = v; }
    for (int i = 1; i < N; i++) { int x = ord[i], j = i - 1; while (j >= 0 && memcmp(sig[ord[j]], sig[x], (k + 1) * sizeof(int)) > 0) { ord[j + 1] = ord[j]; j--; } ord[j + 1] = x; }
    int nc[16], r = 0; nc[ord[0]] = 0;
    for (int i = 1; i < N; i++) { if (memcmp(sig[ord[i]], sig[ord[i - 1]], (k + 1) * sizeof(int))) r++; nc[ord[i]] = r; }
    memcpy(col, nc, N * sizeof(int));
    if (r + 1 == k) return;
  }
}
static uint64_t mascara(const int *lab) {
  uint64_t m = 0;
  for (int a = 0; a < N; a++) for (int b = a + 1; b < N; b++) if (A[a] >> b & 1) { int p = lab[a], q = lab[b]; if (p > q) { int t = p; p = q; q = t; } m |= 1ULL << (q * (q - 1) / 2 + p); }
  return m;
}
static void addAuto(const int *la, const int *lb) { /* g(v) = la^-1(lb(v)) */
  if (ngens >= GMAX) return; int inv[16]; for (int v = 0; v < N; v++) inv[la[v]] = v;
  int id = 1; for (int v = 0; v < N; v++) { gens[ngens][v] = inv[lb[v]]; if (gens[ngens][v] != v) id = 0; }
  if (!id) ngens++;
}
static int achar(int *p, int x) { while (p[x] != x) x = p[x] = p[p[x]]; return x; }
static void busca(int *col0, int *pref, int np) {
  int col[16]; memcpy(col, col0, N * sizeof(int)); refina(col);
  int sz[16] = {0}, alvo = -1; for (int v = 0; v < N; v++) sz[col[v]]++;
  for (int c = 0; c < N; c++) if (sz[c] > 1) { alvo = c; break; }
  if (alvo < 0) { uint64_t m = mascara(col);
    if (!temBest) { temBest = 1; best = m; firstMask = m; memcpy(bestLab, col, sizeof bestLab); memcpy(firstLab, col, sizeof firstLab); return; }
    if (m == firstMask) addAuto(firstLab, col);
    else if (m == best) addAuto(bestLab, col);
    if (m < best) { best = m; memcpy(bestLab, col, sizeof bestLab); }
    return; }
  int vistos[16], nv = 0;
  for (int v = 0; v < N; v++) { if (col[v] != alvo) continue;
    if (nv) { int p[16]; for (int x = 0; x < N; x++) p[x] = x;
      for (int g = 0; g < ngens; g++) { int fixa = 1; for (int i = 0; i < np; i++) if (gens[g][pref[i]] != pref[i]) { fixa = 0; break; }
        if (!fixa) continue; for (int x = 0; x < N; x++) { int a = achar(p, x), b = achar(p, gens[g][x]); if (a != b) p[a] = b; } }
      int pula = 0; for (int i = 0; i < nv; i++) if (achar(p, vistos[i]) == achar(p, v)) { pula = 1; break; }
      if (pula) continue; }
    int c2[16]; for (int u = 0; u < N; u++) c2[u] = col[u] > alvo ? col[u] + 1 : (col[u] == alvo ? alvo + 1 : col[u]);
    c2[v] = alvo; pref[np] = v; busca(c2, pref, np + 1); vistos[nv++] = v; }
}
static uint64_t canon(void) { int col[16] = {0}, pref[16]; temBest = 0; ngens = 0; busca(col, pref, 0); return best; }

/* conjunto de uint64 (vazio = ~0) */
typedef struct { uint64_t *t; size_t cap, cnt; } Set;
static void sinit(Set *S, size_t cap) { S->cap = cap; S->cnt = 0; S->t = malloc(cap * 8); if (!S->t) { fprintf(stderr, "sem memoria\n"); exit(1); } memset(S->t, 0xff, cap * 8); }
static void sadd(Set *S, uint64_t x) { size_t i = (x * 0x9e3779b97f4a7c15ULL) % S->cap;
  while (S->t[i] != ~0ULL) { if (S->t[i] == x) return; i = (i + 1) % S->cap; }
  if (S->cnt * 10 > S->cap * 7) { fprintf(stderr, "conjunto cheio\n"); exit(1); } S->t[i] = x; S->cnt++; }
static uint64_t *ler(const char *f, size_t *n) { FILE *F = fopen(f, "rb"); if (!F) { fprintf(stderr, "nao abre %s\n", f); exit(1); }
  fseek(F, 0, SEEK_END); long L = ftell(F); fseek(F, 0, SEEK_SET); uint64_t *b = malloc(L + 8); *n = fread(b, 8, L / 8, F); fclose(F); return b; }
static int cmpu(const void *a, const void *b) { uint64_t x = *(uint64_t *)a, y = *(uint64_t *)b; return x < y ? -1 : x > y; }
static void escrever(const char *f, Set *S) { uint64_t *o = malloc(S->cnt * 8 + 8); size_t k = 0;
  for (size_t i = 0; i < S->cap; i++) if (S->t[i] != ~0ULL) o[k++] = S->t[i]; qsort(o, k, 8, cmpu);
  FILE *F = fopen(f, "wb"); fwrite(o, 8, k, F); fclose(F); printf("%zu classes em %s\n", k, f); }

int main(int argc, char **argv) {
  if (argc >= 7 && !strcmp(argv[1], "gerar")) {
    N = atoi(argv[2]); int parte = atoi(argv[5]), partes = atoi(argv[6]);
    size_t nin = 1; uint64_t *in; uint64_t zero = 0;
    if (!strcmp(argv[3], "-")) in = &zero; else in = ler(argv[3], &nin);
    Set S; sinit(&S, (size_t)1 << 25);
    for (size_t r = parte; r < nin; r += partes) {
      for (int s = 0; s < 1 << (N - 1); s++) {
        memset(A, 0, sizeof A);
        for (int b = 1; b < N - 1; b++) for (int a = 0; a < b; a++) if (in[r] >> (b * (b - 1) / 2 + a) & 1) { A[a] |= 1 << b; A[b] |= 1 << a; }
        for (int a = 0; a < N - 1; a++) if (s >> a & 1) { A[a] |= 1 << (N - 1); A[N - 1] |= 1 << a; }
        sadd(&S, canon()); } }
    escrever(argv[4], &S); return 0; }
  if (argc >= 4 && !strcmp(argv[1], "juntar")) {
    Set S; sinit(&S, (size_t)1 << 26);
    for (int f = 3; f < argc; f++) { size_t n; uint64_t *b = ler(argv[f], &n); for (size_t i = 0; i < n; i++) sadd(&S, b[i]); free(b); }
    escrever(argv[2], &S); return 0; }
  if (argc >= 4 && !strcmp(argv[1], "conferir")) { /* soma n!/|Aut| = 2^C(n,2)? |Aut| por backtracking proprio, sem canon */
    N = atoi(argv[2]); size_t nr; uint64_t *R = ler(argv[3], &nr); double fat = 1; for (int i = 2; i <= N; i++) fat *= i;
    unsigned __int128 soma = 0; uint64_t fatI = (uint64_t)fat;
    for (size_t r = 0; r < nr; r++) {
      memset(A, 0, sizeof A);
      for (int b = 1; b < N; b++) for (int a = 0; a < b; a++) if (R[r] >> (b * (b - 1) / 2 + a) & 1) { A[a] |= 1 << b; A[b] |= 1 << a; }
      int img[16], usado = 0, d = 0; long long aut = 0; img[0] = -1;
      while (d >= 0) { /* atribui img[d] = proximo vertice livre com mesmo grau e adjacencias coerentes */
        int x = img[d] + 1; if (x > 0) usado &= ~(1 << img[d]);
        for (; x < N; x++) { if (usado >> x & 1) continue; if (__builtin_popcount(A[x]) != __builtin_popcount(A[d])) continue;
          int ok = 1; for (int e = 0; e < d; e++) if (((A[d] >> e) & 1) != ((A[x] >> img[e]) & 1)) { ok = 0; break; } if (ok) break; }
        if (x >= N) { img[d] = -1; d--; continue; }
        img[d] = x; usado |= 1 << x;
        if (d == N - 1) { aut++; continue; }
        d++; img[d] = -1; }
      soma += fatI / (uint64_t)aut; }
    unsigned __int128 alvo = (unsigned __int128)1 << (N * (N - 1) / 2);
    printf("n=%d classes=%zu soma n!/|Aut|=%llu 2^C(n,2)=%llu %s\n", N, nr, (unsigned long long)soma, (unsigned long long)alvo, soma == alvo ? "BATE" : "NAO BATE");
    return 0; }
  if (argc >= 3 && !strcmp(argv[1], "contar")) { size_t n; ler(argv[2], &n); printf("%zu\n", n); return 0; }
  fprintf(stderr, "uso: gerar n entrada saida parte partes | juntar saida partes... | contar arquivo\n"); return 2;
}
