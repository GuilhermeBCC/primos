// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-aresta-intercalar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Junta partes GRANDES de propagacao-aresta-k4-uw.c (n=10: milhoes de chaves) sem carregar tudo na memoria.
// Cada parte vem ordenada por (tabela, impressao digital); aqui se intercala, chave por chave, e se conta, por teste:
// chaves, ambiguas (mais de um delta) e vistas>=2. Mesmo resultado que propagacao-aresta-juntar.js, outro caminho.
// O binario NAO fica no repositorio. Uso: intercalar parte1.txt parte2.txt ...
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define KF 34 /* "F " + 32 hex */
static char lin[64][256]; static FILE *F[64]; static int vivo[64], nf;
static int le(int i) { if (!fgets(lin[i], sizeof lin[i], F[i])) { vivo[i] = 0; return 0; }
  if (lin[i][0] == 'R') return le(i); return 1; }
int main(int argc, char **argv) {
  nf = argc - 1; long long casos = 0;
  for (int i = 0; i < nf; i++) { F[i] = fopen(argv[i + 1], "r"); if (!F[i]) { fprintf(stderr, "nao abre %s\n", argv[i + 1]); return 2; }
    char b[256]; while (fgets(b, sizeof b, F[i])) { if (b[0] == 'R') { casos += atoll(b + 2); break; } }
    rewind(F[i]); vivo[i] = 1; le(i); }
  printf("casos=%lld partes=%d\n", casos, nf);
  char tab = 0; long long chaves = 0, amb = 0, v2 = 0; char ex1[256] = "", ex2[256] = "";
  for (;;) {
    int m = -1; for (int i = 0; i < nf; i++) if (vivo[i] && (m < 0 || strncmp(lin[i], lin[m], KF) < 0)) m = i;
    if (m < 0 || lin[m][0] != tab) {
      if (tab) { printf("  %c: chaves=%lld ambiguas=%lld vistas>=2=%lld\n", tab, chaves, amb, v2); if (ex1[0]) printf("    exemplo: %s    exemplo: %s", ex1, ex2); }
      if (m < 0) break; tab = lin[m][0]; chaves = amb = v2 = 0; ex1[0] = ex2[0] = 0; }
    char chave[KF + 1]; memcpy(chave, lin[m], KF); chave[KF] = 0;
    char d0[64] = ""; long long hits = 0; int difer = 0; char l0[256] = "";
    for (int i = 0; i < nf; i++) while (vivo[i] && !strncmp(lin[i], chave, KF)) {
      char t[4], fp[40], d[64]; long long e, h; sscanf(lin[i], "%3s %39s %63s %lld %lld", t, fp, d, &e, &h); hits += h;
      if (!d0[0]) { strcpy(d0, d); strcpy(l0, lin[i]); } else if (strcmp(d0, d) && !difer) { difer = 1; if (!ex1[0]) { strcpy(ex1, l0); strcpy(ex2, lin[i]); } }
      le(i); }
    chaves++; if (difer) amb++; if (hits >= 2) v2++;
  }
  return 0;
}
