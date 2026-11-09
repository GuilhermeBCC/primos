// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-conexo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09): provar que I7 = soma_S x^|S| y^e(S) decide se o grafo é conexo
// (polinomio-de-cliques-consolidado-2026-11-09.md §6b, conferido só até n=8). Antes da prova, mais evidência:
// para TODAS as classes de n (gerar-classes.c, arquivo c<n>.bin), calcula a tabela I7 (contagem por |S| e e(S)),
// o hash dela e se o grafo é conexo. Ordena por hash; todo grupo de hash igual com conexo E desconexo é conferido
// com a tabela EXATA (recalculada) e, se as tabelas são iguais, imprime o par: CONTRAEXEMPLO.
// Controle positivo: modo "dup" lê o arquivo duas vezes (o mesmo grafo aparece 2x); exige que todo grafo ache o
// gêmeo de hash igual (prova que o hash e a ordenação estão lendo).
// Uso: i7-conexo <c<n>.bin> <n> [dup]
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

static int n;
typedef struct { uint64_t h, mask; int conexo; } Reg;
static void adjDe(uint64_t mask, uint32_t *adj) { memset(adj, 0, 4 * n);
  for (int b = 1; b < n; b++) for (int a = 0; a < b; a++) if ((mask >> (b * (b - 1) / 2 + a)) & 1) { adj[a] |= 1u << b; adj[b] |= 1u << a; } }
static void tabela(const uint32_t *adj, uint32_t *T) { // T[k*W+e]
  int N = 1 << n, W = n * (n - 1) / 2 + 1; static unsigned char e[1 << 16], sz[1 << 16]; memset(T, 0, 4 * (n + 1) * W);
  e[0] = 0; sz[0] = 0; T[0] = 1;
  for (int S = 1; S < N; S++) { int i = 31 - __builtin_clz(S), R = S ^ (1 << i); e[S] = e[R] + __builtin_popcount(adj[i] & R); sz[S] = sz[R] + 1; T[sz[S] * W + e[S]]++; } }
static int conexo(const uint32_t *adj) { uint32_t vis = 1, fr = 1; while (fr) { uint32_t nx = 0; for (uint32_t x = fr; x; x &= x - 1) nx |= adj[__builtin_ctz(x)]; nx &= ~vis; vis |= nx; fr = nx; } return vis == (1u << n) - 1; }
static uint64_t hashT(const uint32_t *T, int len) { uint64_t g = 1469598103934665603ULL; for (int i = 0; i < len; i++) { g ^= T[i] + 0x9E3779B97F4A7C15ULL * (i + 1); g *= 1099511628211ULL; g ^= g >> 29; } return g; }
static int cmp(const void *a, const void *b) { const Reg *x = a, *y = b; return x->h < y->h ? -1 : x->h > y->h ? 1 : x->conexo - y->conexo; }
int main(int argc, char **argv) {
  if (argc < 3) { fprintf(stderr, "uso: i7-conexo <c<n>.bin> <n> [dup]\n"); return 2; }
  n = atoi(argv[2]); int dup = argc > 3 && !strcmp(argv[3], "dup");
  FILE *f = fopen(argv[1], "rb"); if (!f) { perror("arquivo"); return 2; } fseek(f, 0, SEEK_END); long M = ftell(f) / 8; fseek(f, 0, SEEK_SET);
  uint64_t *ms = malloc(8 * M); if (fread(ms, 8, M, f) != (size_t)M) return 2; fclose(f);
  long R = dup ? 2 * M : M; Reg *r = malloc(sizeof(Reg) * R); int W = n * (n - 1) / 2 + 1, len = (n + 1) * W;
  uint32_t adj[32], *T = malloc(4 * len), *T2 = malloc(4 * len); long nconexo = 0;
  for (long i = 0; i < M; i++) { adjDe(ms[i], adj); tabela(adj, T); r[i].h = hashT(T, len); r[i].mask = ms[i]; r[i].conexo = conexo(adj); nconexo += r[i].conexo; if (dup) r[M + i] = r[i]; }
  qsort(r, R, sizeof(Reg), cmp);
  long grupos = 0, mistos = 0, contra = 0, gemeosOk = 0;
  for (long i = 0; i < R;) { long j = i; while (j < R && r[j].h == r[i].h) j++; grupos++;
    if (dup) { // controle: cada máscara deve aparecer pelo menos 2x no grupo
      for (long a = i; a < j; a++) { int achou = 0; for (long b = i; b < j && !achou; b++) if (b != a && r[b].mask == r[a].mask) achou = 1; gemeosOk += achou; } }
    if (r[i].conexo != r[j - 1].conexo) { mistos++;
      for (long a = i; a < j; a++) if (!r[a].conexo) for (long b = i; b < j; b++) if (r[b].conexo) {
        adjDe(r[a].mask, adj); tabela(adj, T); adjDe(r[b].mask, adj); tabela(adj, T2);
        if (!memcmp(T, T2, 4 * len)) { contra++; if (contra <= 20) printf("CONTRAEXEMPLO n=%d desconexo=%llu conexo=%llu\n", n, (unsigned long long)r[a].mask, (unsigned long long)r[b].mask); } } }
    i = j; }
  printf("n=%d classes=%ld conexas=%ld grupos_de_hash=%ld grupos_mistos=%ld contraexemplos_exatos=%ld", n, M, nconexo, grupos, mistos, contra);
  if (dup) printf(" controle_dup: registros=%ld com_gemeo=%ld", R, gemeosOk);
  printf("\n"); return 0;
}
