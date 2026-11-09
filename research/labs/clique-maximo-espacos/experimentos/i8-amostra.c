// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-amostra
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Mais evidência para a hipótese "I8 separa todos os grafos não isomorfos" (fita-pascal-remocao-2026-11-09.md §6),
// além de n=10. Sorteia grafos d-regulares (onde tudo que vem do grau empata) ou G(n,1/2) se d=0, com n <= 20.
// Para cada grafo: H_v = soma_{S contém v} R[|S|][e(S)] (hash do polinômio enraizado de v), hash do grafo = H_v
// ordenados e mesclados. Se o hash já existe, testa isomorfismo EXATO (backtracking que só manda v em w com H_v = H_w
// e que confere toda adjacência, presente e ausente) contra cada representante com o mesmo hash:
//   isomorfo   -> mesma classe, conta como "confirmação" (controle positivo: o hash e o teste estão lendo);
//   nenhum     -> CONTRAEXEMPLO candidato: I8 (pelo hash) igual e grafos não isomorfos. Imprime os dois.
// Hash igual não prova I8 igual; um contraexemplo candidato tem de ser conferido de forma exata depois.
// Uso: i8-amostra <n> <d> <amostras> <semente>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

static int n, d; static uint64_t R[21][191], sm;
static uint64_t rnd64(void) { uint64_t z = (sm += 0x9E3779B97F4A7C15ULL); z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL; return z ^ (z >> 31); }
static unsigned short *e; static unsigned char *sz;
static int cmpU(const void *a, const void *b) { uint64_t x = *(const uint64_t *)a, y = *(const uint64_t *)b; return x < y ? -1 : x > y; }

static uint64_t hashI8(const uint32_t *adj, uint64_t *H) {
  int N = 1 << n; memset(H, 0, 8 * n); e[0] = 0; sz[0] = 0;
  for (int S = 1; S < N; S++) { int i = 31 - __builtin_clz(S), Rm = S ^ (1 << i);
    e[S] = e[Rm] + __builtin_popcount(adj[i] & Rm); sz[S] = sz[Rm] + 1;
    uint64_t r = R[sz[S]][e[S]]; for (int T = S; T; T &= T - 1) H[__builtin_ctz(T)] += r; }
  uint64_t s[32]; memcpy(s, H, 8 * n); qsort(s, n, 8, cmpU);
  uint64_t g = 1469598103934665603ULL; for (int v = 0; v < n; v++) { g ^= s[v]; g *= 1099511628211ULL; g ^= g >> 29; } return g;
}
static int sorteia(uint32_t *adj) {
  memset(adj, 0, 4 * n);
  if (d == 0) { for (int v = 1; v < n; v++) for (int u = 0; u < v; u++) if (rnd64() & 1) { adj[u] |= 1u << v; adj[v] |= 1u << u; } return 1; }
  int st[400], m = n * d; if (m % 2) return 0;
  for (int t = 0; t < 1000; t++) {
    for (int i = 0; i < m; i++) st[i] = i / d;
    for (int i = m - 1; i > 0; i--) { int j = rnd64() % (i + 1), x = st[i]; st[i] = st[j]; st[j] = x; }
    memset(adj, 0, 4 * n); int ok = 1;
    for (int i = 0; i < m && ok; i += 2) { int a = st[i], b = st[i + 1]; if (a == b || (adj[a] >> b & 1)) ok = 0; else { adj[a] |= 1u << b; adj[b] |= 1u << a; } }
    if (ok) return 1; }
  return 0;
}
// isomorfismo exato
static const uint32_t *GA, *GB; static const uint64_t *HA, *HB; static int mp[32], usado;
static int bt(int v) {
  if (v == n) return 1;
  for (int w = 0; w < n; w++) if (!(usado >> w & 1) && HA[v] == HB[w]) {
    int ok = 1; for (int u = 0; u < v && ok; u++) if (((GA[v] >> u) & 1) != ((GB[w] >> mp[u]) & 1)) ok = 0;
    if (ok) { mp[v] = w; usado |= 1 << w; if (bt(v + 1)) return 1; usado &= ~(1 << w); } }
  return 0;
}
static int iso(const uint32_t *a, const uint64_t *ha, const uint32_t *b, const uint64_t *hb) { GA = a; GB = b; HA = ha; HB = hb; usado = 0; return bt(0); }

typedef struct { uint64_t g; uint32_t adj[20]; uint64_t H[20]; int prox; } Rep;
int main(int argc, char **argv) {
  if (argc < 5) { fprintf(stderr, "uso: i8-amostra n d amostras semente\n"); return 2; }
  n = atoi(argv[1]); d = atoi(argv[2]); long A = atol(argv[3]); sm = strtoull(argv[4], 0, 10) * 0x2545F4914F6CDD1DULL + 1;
  uint64_t semR = sm; sm = 0x1234567ULL; for (int a = 0; a < 21; a++) for (int b = 0; b < 191; b++) R[a][b] = rnd64(); sm = semR;
  e = malloc(2 << n); sz = malloc(1 << n);
  int cap = 1 << 20, TB = 1 << 21; Rep *rep = malloc(sizeof(Rep) * cap); int nrep = 0; int *tab = malloc(4 * TB); memset(tab, -1, 4 * TB);
  long confirmacoes = 0, contra = 0, falhaSorteio = 0;
  for (long s = 0; s < A; s++) {
    uint32_t adj[20]; uint64_t H[20]; if (!sorteia(adj)) { falhaSorteio++; continue; }
    uint64_t g = hashI8(adj, H); int b = (int)(g & (TB - 1)), achou = 0, mesmoHash = 0;
    for (int r = tab[b]; r >= 0; r = rep[r].prox) if (rep[r].g == g) { mesmoHash = 1; if (iso(adj, H, rep[r].adj, rep[r].H)) { achou = 1; break; } }
    if (achou) { confirmacoes++; continue; }
    if (mesmoHash) { contra++; if (contra <= 3) {
        int par = -1; for (int r = tab[b]; r >= 0; r = rep[r].prox) if (rep[r].g == g) { par = r; break; }
        printf("CANDIDATO A %d", n); for (int v = 1; v < n; v++) for (int u = 0; u < v; u++) if (adj[u] >> v & 1) printf(" %d-%d", u, v); printf("\n");
        printf("CANDIDATO B %d", n); for (int v = 1; v < n; v++) for (int u = 0; u < v; u++) if (rep[par].adj[u] >> v & 1) printf(" %d-%d", u, v); printf("\n"); } }
    if (nrep == cap) { fprintf(stderr, "capacidade esgotada\n"); break; }
    rep[nrep].g = g; memcpy(rep[nrep].adj, adj, 4 * n); memcpy(rep[nrep].H, H, 8 * n); rep[nrep].prox = tab[b]; tab[b] = nrep; nrep++;
  }
  printf("n=%d d=%d amostras=%ld classes_achadas=%d confirmacoes_iso=%ld contraexemplos_candidatos=%ld sorteios_falhos=%ld\n", n, d, A, nrep, confirmacoes, contra, falhaSorteio);
  return 0;
}
