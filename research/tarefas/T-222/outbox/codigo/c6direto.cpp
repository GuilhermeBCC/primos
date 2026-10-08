// research-meta
// id: T-222.codigo.c6direto-cpp
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- c6(P_p) por contagem GLOBAL direta de 6-cliques do grafo de Paley P_p.
// NAO usa transitividade de vertices nem de arestas, nem Gamma_p: enumera todo 6-clique
// v1 < v2 < ... < v6 por bitsets de vizinhos superiores. Serve para conferir a identidade
// de incidencia c6 = p(p-1) c4(Gamma_p) / 60 contra uma contagem que nao a pressupoe.
// Imprime tambem c3(P_p) global (ground truth G1: p(p-1)(p-5)/48).
//
// Uso:  c6direto <p1> <p2> ...     CSV: p,c3P,c6P,segundos
// Compilar: g++ -O2 -march=native -std=c++17 -o c6direto c6direto.cpp

#include <cstdio>
#include <cstdlib>
#include <vector>
#include <cstdint>
#include <chrono>

typedef unsigned long long u64;

int main(int argc, char** argv) {
  printf("p,c3P,c6P,segundos\n");
  for (int ai = 1; ai < argc; ai++) {
    int p = atoi(argv[ai]);
    auto t0 = std::chrono::steady_clock::now();
    std::vector<char> qr(p, 0);
    for (long long x = 1; x < p; x++) qr[(x * x) % p] = 1;
    int W = (p + 63) / 64;
    std::vector<u64> H((size_t)p * W, 0);  // vizinhos superiores
    for (int i = 0; i < p; i++) for (int j = i + 1; j < p; j++)
      if (qr[(j - i) % p]) H[(size_t)i * W + j / 64] |= 1ULL << (j % 64);
    long long c3 = 0, c6 = 0;
    std::vector<u64> L1(W), L2(W), L3(W), L4(W);
    auto row = [&](int v) { return &H[(size_t)v * W]; };
    for (int a = 0; a < p; a++) {
      const u64* Ha = row(a);
      for (int wa = 0; wa < W; wa++) { u64 x = Ha[wa]; while (x) { int b = wa * 64 + __builtin_ctzll(x); x &= x - 1;
        const u64* Hb = row(b);
        for (int k = 0; k < W; k++) L1[k] = Ha[k] & Hb[k];
        for (int k = 0; k < W; k++) c3 += __builtin_popcountll(L1[k]);
        for (int wb = 0; wb < W; wb++) { u64 y = L1[wb]; while (y) { int c = wb * 64 + __builtin_ctzll(y); y &= y - 1;
          const u64* Hc = row(c);
          for (int k = 0; k < W; k++) L2[k] = L1[k] & Hc[k];
          for (int wc = 0; wc < W; wc++) { u64 z = L2[wc]; while (z) { int d = wc * 64 + __builtin_ctzll(z); z &= z - 1;
            const u64* Hd = row(d);
            for (int k = 0; k < W; k++) L3[k] = L2[k] & Hd[k];
            for (int wd = 0; wd < W; wd++) { u64 t = L3[wd]; while (t) { int e = wd * 64 + __builtin_ctzll(t); t &= t - 1;
              const u64* He = row(e);
              long long s = 0;
              for (int k = 0; k < W; k++) s += __builtin_popcountll(L3[k] & He[k]);
              c6 += s;
            } }
          } }
        } }
      } }
    }
    double sec = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();
    printf("%d,%lld,%lld,%.2f\n", p, c3, c6, sec);
    fflush(stdout);
  }
  return 0;
}
