// research-meta
// id: research.tarefas.t-260.teste-v3-escala
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Harness de T-260: compara compute_ap_fast_v3 (bytes de bundle/arquivos/.../compute-ap-v3.cpp) com a
// contagem de pontos O(p) de y^2 = x^3 + 7 em 2000 primos p = 1 mod 3 amostrados (seed 20261014,
// estratos A-D) + 100 de borda (E), conforme o pre-registro em manifesto-montagem.md.
// Uso: g++ -O2 -std=c++17 -pthread -I<pasta de compute-ap-v3.cpp> -o teste teste-v3-escala.cpp
//      ./teste SAIDA_TSV [NTHREADS]     (SAIDA_TSV recebe uma linha por primo, ao terminar cada um)
// Oraculo: a_p = -soma_x chi(x^3+7), chi por bitset de quadrados; x^3 por diferencas finitas.
// Nenhuma parte do oraculo chama compute_ap_fast.
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <vector>
#include <algorithm>
#include <random>
#include <thread>
#include <atomic>
#include <mutex>
#include <chrono>
#include <cmath>
#include <set>
#include <string>
#ifdef _WIN32
#include <windows.h>
#endif
#include "compute-ap-v3.cpp"

typedef unsigned long long u64;

static double cpu_proc() {
#ifdef _WIN32
    FILETIME c, e, k, u; GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
    return (((u64)k.dwHighDateTime << 32 | k.dwLowDateTime) + ((u64)u.dwHighDateTime << 32 | u.dwLowDateTime)) * 1e-7;
#else
    return (double)clock() / CLOCKS_PER_SEC;
#endif
}

// ---------- crivo de Eratostenes, so impares, ate 1e9 ----------
static const u64 NMAX = 1000000000ULL;
static std::vector<uint64_t> comp;   // bit i => 2i+1 composto
static inline bool is_prime(u64 n) { if (n < 2) return false; if (n == 2) return true; if (!(n & 1)) return false; u64 i = n >> 1; return !((comp[i >> 6] >> (i & 63)) & 1); }
static void crivo() {
    u64 nb = NMAX / 2 + 1; comp.assign((nb >> 6) + 1, 0);
    for (u64 q = 3; q * q <= NMAX; q += 2) if (is_prime(q)) for (u64 m = q * q; m <= NMAX; m += 2 * q) { u64 i = m >> 1; comp[i >> 6] |= 1ULL << (i & 63); }
}
static u64 pi_ate(u64 x) { u64 c = x >= 2 ? 1 : 0; for (u64 n = 3; n <= x; n += 2) if (is_prime(n)) c++; return c; }

// ---------- oraculo ----------
static long long ap_bruta(u64 p, std::vector<uint64_t> &bs) {
    u64 nw = (p >> 6) + 1; std::fill(bs.begin(), bs.begin() + nw, 0ULL);
    u64 s = 0;
    for (u64 y = 0; y <= (p - 1) / 2; y++) { bs[s >> 6] |= 1ULL << (s & 63); s += 2 * y + 1; while (s >= p) s -= p; }
    u64 cube = 0, d1 = 1, d2 = 6; long long sum = 0;
    for (u64 x = 0; x < p; x++) {
        u64 v = cube + 7; if (v >= p) v -= p;
        if (v) sum += ((bs[v >> 6] >> (v & 63)) & 1) ? 1 : -1;
        cube += d1; if (cube >= p) cube -= p;
        d1 += d2; if (d1 >= p) d1 -= p;
        d2 += 6; if (d2 >= p) d2 -= p;
    }
    return -sum;
}
static u64 pw(u64 a, u64 e, u64 m) { u64 r = 1; a %= m; while (e) { if (e & 1) r = r * a % m; a = a * a % m; e >>= 1; } return r; }
static long long ap_euler(u64 p) {   // aritmetica independente da bitset: cubo por multiplicacao, chi por criterio de Euler
    long long sum = 0;
    for (u64 x = 0; x < p; x++) { u64 v = ((x * x % p) * x + 7) % p; if (!v) continue; sum += (pw(v, (p - 1) / 2, p) == 1) ? 1 : -1; }
    return -sum;
}
static bool quad_perfeito(long long n) { if (n < 0) return false; long long r = (long long)std::sqrt((double)n); while (r * r > n) r--; while ((r + 1) * (r + 1) <= n) r++; return r * r == n; }
static bool g3(u64 p, long long a) { long long t = 4LL * (long long)p - a * a; if (t < 0 || t % 3) return false; return quad_perfeito(t / 3); }

struct Item { char est; u64 p; };
struct Res { long long a; int v3; double sec; bool g2, g3, g4; };

int main(int argc, char **argv) {
    if (argc < 2) { fprintf(stderr, "uso: teste SAIDA_TSV [NTHREADS]\n"); return 2; }
    const char *saida = argv[1]; int NT = argc > 2 ? atoi(argv[2]) : 8;
    auto w0 = std::chrono::steady_clock::now(); double c0 = cpu_proc();
    crivo();
    bool gt = true;
    struct { u64 x; u64 pi; } tab[] = { {1000000ULL, 78498}, {10000000ULL, 664579}, {100000000ULL, 5761455}, {1000000000ULL, 50847534} };
    for (auto &t : tab) { u64 v = pi_ate(t.x); bool ok = v == t.pi; gt = gt && ok; printf("GT pi(%llu) = %llu esperado %llu %s\n", t.x, v, t.pi, ok ? "OK" : "FALHA"); }
    if (!gt) { printf("ESTADO erro: ground truth do crivo falhou\n"); return 3; }
    std::vector<uint64_t> bs0((20000 >> 6) + 2);
    { std::vector<uint64_t> b((30001 >> 6) + 2);
      long long a13 = ap_bruta(13, b), a181 = ap_bruta(181, b);
      printf("GT a_13 = %lld (esperado 7) %s ; a_181 = %lld (esperado -26) %s\n", a13, a13 == 7 ? "OK" : "FALHA", a181, a181 == -26 ? "OK" : "FALHA");
      if (a13 != 7 || a181 != -26) { printf("ESTADO erro\n"); return 3; }
      // G1a: oraculo (bitset) = Euler em todo p = 1 mod 3, 13 <= p <= 30000
      long n1 = 0, d1 = 0;
      for (u64 p = 13; p <= 30000; p++) if (is_prime(p) && p % 3 == 1) { n1++; if (ap_bruta(p, b) != ap_euler(p)) { d1++; printf("G1 DISCORDA p=%llu\n", p); } }
      printf("G1a Euler vs bitset em p=1 mod 3, 13..30000: n=%ld discordancias=%ld\n", n1, d1);
      if (d1) { printf("ESTADO erro\n"); return 3; } }

    // ---------- amostra ----------
    std::vector<Item> itens;
    std::set<u64> usados;
    std::vector<u64> borda;
    for (u64 n = NMAX; n >= 2 && borda.size() < 100; n--) if (n % 3 == 1 && is_prime(n)) borda.push_back(n);
    for (u64 p : borda) usados.insert(p);
    std::mt19937_64 rng(20261014ULL);
    struct Est { char nome; u64 lo, hi; int n; } ests[] = { {'A', 400000ULL, 9999999ULL, 500}, {'B', 10000000ULL, 99999999ULL, 500}, {'C', 100000000ULL, 499999999ULL, 500}, {'D', 500000000ULL, 1000000000ULL, 500} };
    for (auto &e : ests) { int got = 0; while (got < e.n) { u64 p = e.lo + (u64)rng() % (e.hi - e.lo + 1); if (p % 3 != 1 || !is_prime(p) || usados.count(p)) continue; usados.insert(p); itens.push_back({e.nome, p}); got++; } }
    for (u64 p : borda) itens.push_back({'E', p});
    printf("amostra: %zu primos (A-D %d + E %zu), seed 20261014\n", itens.size(), 2000, borda.size());
    // G1b: 20 menores do estrato A por Euler
    { std::vector<u64> pa; for (auto &it : itens) if (it.est == 'A') pa.push_back(it.p); std::sort(pa.begin(), pa.end()); pa.resize(20);
      std::vector<uint64_t> b(((pa.back()) >> 6) + 2); int d = 0;
      for (u64 p : pa) if (ap_bruta(p, b) != ap_euler(p)) { d++; printf("G1b DISCORDA p=%llu\n", p); }
      printf("G1b Euler vs bitset nos 20 menores de A (max p=%llu): discordancias=%d\n", pa.back(), d);
      if (d) { printf("ESTADO erro\n"); return 3; } }
    fflush(stdout);

    std::sort(itens.begin(), itens.end(), [](const Item &x, const Item &y) { return x.p > y.p; });
    std::vector<Res> res(itens.size()); std::vector<char> feito(itens.size(), 0);
    std::atomic<size_t> prox(0); std::mutex mx;
    FILE *fo = fopen(saida, "w"); if (!fo) { fprintf(stderr, "nao abre %s\n", saida); return 2; }
    fprintf(fo, "estrato\tp\ta_bruta\tv3\tigual\thasse\tcm\tsec_bruta\n"); fflush(fo);
    auto worker = [&]() {
        std::vector<uint64_t> bs((NMAX >> 6) + 2);
        for (;;) {
            size_t i = prox++; if (i >= itens.size()) break;
            u64 p = itens[i].p; auto t0 = std::chrono::steady_clock::now();
            long long a = ap_bruta(p, bs);
            double sec = std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();
            int v = compute_ap_fast_v3((i64)p);
            Res r; r.a = a; r.v3 = v; r.sec = sec;
            r.g2 = (double)a * (double)a <= 4.0 * (double)p + 1e-6; r.g3 = g3(p, a); r.g4 = a != 0;
            res[i] = r;
            std::lock_guard<std::mutex> lk(mx);
            feito[i] = 1;
            fprintf(fo, "%c\t%llu\t%lld\t%d\t%d\t%d\t%d\t%.2f\n", itens[i].est, p, a, v, (int)(v == a), (int)r.g2, (int)r.g3, sec); fflush(fo);
        }
    };
    std::vector<std::thread> th; for (int k = 0; k < NT; k++) th.emplace_back(worker);
    for (auto &t : th) t.join();
    fclose(fo);

    // ---------- resumo ----------
    long ntot = 0, nmain = 0, div = 0, divmain = 0, nz = 0, zero = 0, g2f = 0, g3f = 0, g4f = 0;
    for (char est : std::string("ABCDE")) {
        long n = 0, d = 0, z = 0, nn = 0; long long amax = 0; double sec = 0;
        for (size_t i = 0; i < itens.size(); i++) if (feito[i] && itens[i].est == est) {
            n++; sec += res[i].sec; if (res[i].a > amax) amax = res[i].a; if (-res[i].a > amax) amax = -res[i].a;
            if (res[i].v3 != res[i].a) { d++; if (res[i].v3 == 0) z++; else nn++; printf("DIVERGE estrato %c p=%llu v3=%d bruta=%lld\n", est, itens[i].p, res[i].v3, res[i].a); }
            if (!res[i].g2) g2f++; if (!res[i].g3) g3f++; if (!res[i].g4) g4f++;
        }
        printf("estrato %c: n=%ld divergencias=%ld (v3 zero=%ld, nao nulo errado=%ld) max|a_p|=%lld soma_sec_bruta=%.1f\n", est, n, d, z, nn, amax, sec);
        ntot += n; if (est != 'E') nmain += n; div += d; if (est != 'E') divmain += d; nz += nn; zero += z;
    }
    printf("TOTAL feitos=%ld (principais %ld de 2000, borda %ld de 100) divergencias=%ld (principais %ld) zero=%ld nao_nulo_errado=%ld\n", ntot, nmain, ntot - nmain, div, divmain, zero, nz);
    printf("GATES: G2 Hasse violacoes=%ld ; G3 CM (4p-a^2)/3 nao-quadrado=%ld ; G4 a_p=0=%ld\n", g2f, g3f, g4f);
    double wall = std::chrono::duration<double>(std::chrono::steady_clock::now() - w0).count(), cpu = cpu_proc() - c0;
    printf("TEMPO parede=%.1f s cpu_somada=%.1f s cpu/parede=%.2f threads=%d (informativo, OP-440)\n", wall, cpu, cpu / wall, NT);
    const char *estado = (g2f || g3f || g4f) ? "erro" : (nmain < 2000 ? "inconclusivo" : (div ? "falhou" : "passou"));
    printf("ESTADO %s\n", estado);
    return 0;
}
