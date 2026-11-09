// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-exato
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// I8 EXATO (sem hash) para grafos de até 28 vértices, lidos de arquivo, e comparação de todos os pares.
// I8 = multiconjunto, por vértice v, da tabela T_v[s][e] = nº de conjuntos S que contêm v com |S| = s e e(S) = e.
// Percorre os 2^n conjuntos em profundidade (inclui/exclui vértice a vértice, levando |S| e e(S)); sem tabela de 2^n.
// Comparação: ordena as n tabelas de cada grafo (memcmp) e compara grafo a grafo byte a byte.
// Entrada (gerada por i8-grafos-duros.js): uma linha por grafo: "nome n u-v u-v ...".
// Uso: i8-exato <arquivo>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#define MAXN 28
#define ME 379
static int n; static uint32_t adj[MAXN]; static uint32_t (*T)[MAXN + 1][ME];
static int pilha[MAXN];
static void dfs(int i, int s, int e) {
  if (i == n) { for (int k = 0; k < s; k++) T[pilha[k]][s][e]++; return; }
  dfs(i + 1, s, e);
  int c = 0; for (int k = 0; k < s; k++) c += (adj[i] >> pilha[k]) & 1;
  pilha[s] = i; dfs(i + 1, s + 1, e + c);
}
static size_t TAM = sizeof(uint32_t) * (MAXN + 1) * ME;
static int cmpT(const void *a, const void *b) { return memcmp(a, b, TAM); }
int main(int argc, char **argv) {
  FILE *f = fopen(argv[1], "r"); if (!f) { perror(argv[1]); return 2; }
  char nome[64][64]; int ng = 0, ns[64]; void *sig[64]; static char linha[1 << 16];
  while (fgets(linha, sizeof linha, f) && ng < 64) {
    char *p = strtok(linha, " \n"); if (!p) continue; strcpy(nome[ng], p); n = atoi(strtok(0, " \n")); ns[ng] = n;
    memset(adj, 0, sizeof adj); while ((p = strtok(0, " \n"))) { int u, v; sscanf(p, "%d-%d", &u, &v); adj[u] |= 1u << v; adj[v] |= 1u << u; }
    T = calloc(MAXN, TAM); dfs(0, 0, 0); qsort(T, n, TAM, cmpT); sig[ng] = T;
    uint64_t h = 1469598103934665603ULL; const unsigned char *b = (const unsigned char *)T; for (size_t k = 0; k < TAM * n; k++) { h ^= b[k]; h *= 1099511628211ULL; }
    printf("%-14s n=%2d  resumo_I8=%016llx\n", nome[ng], n, (unsigned long long)h); fflush(stdout); ng++;
  }
  printf("pares com I8 IGUAL (exato):\n"); int alguma = 0;
  for (int a = 0; a < ng; a++) for (int b = a + 1; b < ng; b++) if (ns[a] == ns[b] && !memcmp(sig[a], sig[b], TAM * ns[a])) { printf("  %s = %s\n", nome[a], nome[b]); alguma = 1; }
  if (!alguma) printf("  nenhum\n");
  return 0;
}
