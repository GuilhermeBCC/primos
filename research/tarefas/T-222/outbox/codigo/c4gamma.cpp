// research-meta
// id: T-222.codigo.c4gamma-cpp
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- IMPLEMENTACAO 2 (C++) de c4(Gamma_n), independente da implementacao JS.
//
// Gamma_n: subgrafo do grafo de Paley/Jacobi em Z/nZ induzido por
//   S_n = { x : chi(x) = 1 e chi(x-1) = 1 },  x ~ y  sse  chi(x-y) = 1,
// com chi = simbolo de Jacobi (Legendre quando n e primo), chi(x) = 0 se gcd(x,n) > 1.
//
// ALGORITMO (deliberadamente diferente do JS, que usa bitsets de vizinhos superiores):
//   matriz de adjacencia densa; para cada vertice v, lista N(v) (TODOS os vizinhos em Gamma);
//   tri(v) = numero de triangulos dentro de N(v) por laco triplo com consulta a matriz;
//   c4 = (sum_v tri(v)) / 4   (cada K4 e contado uma vez por cada um de seus 4 vertices);
//   c3 = (sum_v arestas(N(v))) / 3.
// Tambem recomputa, para conferencia cruzada com o JS: |S|, u (so n primo), T5(n).
//   a_x = -sum_t chi(t(t-1)(t-x));  T5 = sum_{x=2}^{n-1} chi(x) a_x^2 + (n-3).
//
// Uso:  c4gamma <n1> <n2> ...    imprime CSV: n,S,c3G,c4G,T5,somaDivisivel
// Compilar: g++ -O2 -std=c++17 -o c4gamma c4gamma.cpp

#include <cstdio>
#include <cstdlib>
#include <vector>
#include <cstdint>

static int jacobi(long long a, long long n) {
  // n impar positivo
  a %= n; if (a < 0) a += n;
  int r = 1;
  while (a != 0) {
    while ((a & 1) == 0) { a >>= 1; long long m = n & 7; if (m == 3 || m == 5) r = -r; }
    long long t = a; a = n; n = t;
    if ((a & 3) == 3 && (n & 3) == 3) r = -r;
    a %= n;
  }
  return n == 1 ? r : 0;
}

int main(int argc, char** argv) {
  printf("n,S,c3G,c4G,T5,div4,div3\n");
  for (int ai = 1; ai < argc; ai++) {
    long long n = atoll(argv[ai]);
    std::vector<int> chi(n);
    for (long long x = 0; x < n; x++) chi[x] = jacobi(x, n);
    std::vector<int> S;
    for (long long x = 0; x < n; x++) if (chi[x] == 1 && chi[(x - 1 + n) % n] == 1) S.push_back((int)x);
    int m = (int)S.size();
    std::vector<std::vector<char>> adj(m, std::vector<char>(m, 0));
    for (int i = 0; i < m; i++) for (int j = 0; j < m; j++)
      if (i != j && chi[((long long)S[i] - S[j] + n) % n] == 1) adj[i][j] = 1;
    long long triSum = 0, edgeSum = 0;
    std::vector<int> N;
    for (int v = 0; v < m; v++) {
      N.clear();
      for (int w = 0; w < m; w++) if (adj[v][w]) N.push_back(w);
      int d = (int)N.size();
      for (int a = 0; a < d; a++) for (int b = a + 1; b < d; b++) {
        if (!adj[N[a]][N[b]]) continue;
        edgeSum++;
        const char* ra = adj[N[a]].data(); const char* rb = adj[N[b]].data();
        for (int c = b + 1; c < d; c++) { int z = N[c]; if (ra[z] && rb[z]) triSum++; }
      }
    }
    // T5
    long long T5 = 0;
    for (long long x = 2; x < n; x++) {
      long long ax = 0;
      for (long long t = 0; t < n; t++) {
        long long val = (t % n) * ((t - 1 + n) % n) % n * ((t - x % n + n) % n) % n;
        ax -= chi[val];
      }
      T5 += (long long)chi[x] * ax * ax;
    }
    T5 += n - 3;
    printf("%lld,%d,%lld,%lld,%lld,%d,%d\n", n, m, edgeSum / 3, triSum / 4, T5,
           (int)(triSum % 4 == 0), (int)(edgeSum % 3 == 0));
    fflush(stdout);
  }
  return 0;
}
