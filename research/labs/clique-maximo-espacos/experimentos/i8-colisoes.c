// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-colisoes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Peneira rápida para o invariante I8 de polinomio-isomorfismo.js em TODAS as classes de n vértices (n <= 10).
// I8 = multiconjunto, por vértice v, do polinômio soma_{S contém v} x^|S| y^e(S).
// Aqui cada polinômio de vértice vira um hash: H_v = soma_{S contém v} R[|S|][e(S)], R aleatório de 64 bits fixo
// (soma de contagens vezes R: dois polinômios iguais dão o mesmo H_v sempre). Hash do grafo = H_v ordenados, mesclados.
// Hash igual NÃO prova I8 igual: os grupos de hash igual saem em arquivo e são conferidos de forma EXATA em JS
// (polinomio-isomorfismo-confere.js). Hash diferente prova I8 diferente.
// Formato de entrada: o de gerar-classes.c (uint64 por classe, par {a<b} no bit b(b-1)/2 + a).
// Uso: i8-colisoes <n> <classes.bin> <saida.txt>   -> linhas "indiceA indiceB" para hashes iguais (vizinhos na ordem)
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

typedef struct { uint64_t h; uint32_t i; } Par;
static int cmpPar(const void *a, const void *b) { const Par *x = a, *y = b; return x->h < y->h ? -1 : x->h > y->h ? 1 : (x->i < y->i ? -1 : 1); }
static int cmpU(const void *a, const void *b) { uint64_t x = *(const uint64_t *)a, y = *(const uint64_t *)b; return x < y ? -1 : x > y; }
static uint64_t sm = 0x9E3779B97F4A7C15ULL;
static uint64_t mix(void) { uint64_t z = (sm += 0x9E3779B97F4A7C15ULL); z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL; return z ^ (z >> 31); }

int main(int argc, char **argv) {
  if (argc < 4) { fprintf(stderr, "uso: i8-colisoes n classes.bin saida.txt\n"); return 2; }
  int n = atoi(argv[1]); FILE *f = fopen(argv[2], "rb"); if (!f) { perror(argv[2]); return 2; }
  fseek(f, 0, SEEK_END); long tam = ftell(f); fseek(f, 0, SEEK_SET); size_t C = tam / 8;
  uint64_t *cls = malloc(tam); if (fread(cls, 8, C, f) != C) { fprintf(stderr, "leitura curta\n"); return 2; } fclose(f);
  static uint64_t R[17][137]; for (int a = 0; a < 17; a++) for (int b = 0; b < 137; b++) R[a][b] = mix();
  Par *P = malloc(sizeof(Par) * C); int N = 1 << n; unsigned short *e = malloc(2 * N); unsigned char *sz = malloc(N);
  for (size_t c = 0; c < C; c++) {
    int adj[16] = {0}; uint64_t m = cls[c];
    for (int b = 1; b < n; b++) for (int a = 0; a < b; a++) if ((m >> (b * (b - 1) / 2 + a)) & 1) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    uint64_t H[16] = {0}; e[0] = 0; sz[0] = 0;
    for (int S = 1; S < N; S++) { int i = 31 - __builtin_clz(S), Rm = S ^ (1 << i);
      e[S] = e[Rm] + __builtin_popcount(adj[i] & Rm); sz[S] = sz[Rm] + 1;
      uint64_t r = R[sz[S]][e[S]]; for (int T = S; T; T &= T - 1) H[__builtin_ctz(T)] += r; }
    qsort(H, n, 8, cmpU); uint64_t g = 1469598103934665603ULL; for (int v = 0; v < n; v++) { g ^= H[v]; g *= 1099511628211ULL; g ^= g >> 29; }
    P[c].h = g; P[c].i = (uint32_t)c;
  }
  qsort(P, C, sizeof(Par), cmpPar);
  FILE *o = fopen(argv[3], "w"); size_t pares = 0;
  for (size_t k = 1; k < C; k++) if (P[k].h == P[k - 1].h) { fprintf(o, "%u %u\n", P[k - 1].i, P[k].i); pares++; }
  fclose(o); printf("n=%d classes=%zu pares_com_hash_igual=%zu\n", n, C, pares); return 0;
}
