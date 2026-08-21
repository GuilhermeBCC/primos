// T-095 / outbox -- contagem exata de c_k(P_p), k=3..6, para p = 1 mod 4.
//
// Implementacao propria. Nenhum numero de exploratorio_c6/ nem de relatorio externo
// foi lido, importado ou usado como semente.
//
// Compilar:  g++ -O2 -std=c++17 -pthread -o contagem codigo-contagem.cpp
// Rodar:     ./contagem <PMAX> [M0MAX]     (default 409 409)
//
// TRES METODOS, medindo a MESMA quantidade (ver pre-registro 2.5 do resultado.md):
//   M0  enumeracao direta no grafo inteiro. Nenhuma simetria assumida.
//   M1  c_k = (p/k) * K_{k-1}(N(0)).                    Usa so translacao x -> x+t.
//   M2  c_k = [p(p-1)/4] * K_{k-2}(N(0)^N(1)) / C(k,2). Usa tambem x -> s.x, s em QR.
//
// M2 NAO serve de portao para c_3: ele embute |N(0)^N(1)| = (p-5)/4 na propria formula.
// O portao de instrumento do passo 2 le gate_c3_M0 e gate_c3_M1.

#include <cstdio>
#include <cstdint>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <thread>
#include <mutex>
#include <chrono>
#include <algorithm>

using u64 = uint64_t;
using i128 = __int128;

static const int MAXW = 8;  // 8*64 = 512 bits, cobre p <= 512

struct Graph {
    int n = 0, w = 0;
    std::vector<u64> adj;
    void init(int n_) {
        n = n_; w = (n + 63) / 64;
        if (w < 1) w = 1;
        adj.assign((size_t)n * w + w, 0ULL);
    }
    inline void set(int i, int j) { adj[(size_t)i * w + (j >> 6)] |= (1ULL << (j & 63)); }
    inline const u64* row(int i) const { return &adj[(size_t)i * w]; }
};

// Conta cliques de tamanho exatamente r dentro do conjunto candidato P.
// P contem apenas vertices > ultimo escolhido. Recursao sobre indice crescente.
static u64 countCliques(const Graph& g, const u64* P, int r) {
    const int w = g.w;
    if (r == 0) return 1;
    if (r == 1) {
        u64 s = 0;
        for (int k = 0; k < w; ++k) s += (u64)__builtin_popcountll(P[k]);
        return s;
    }
    u64 total = 0;
    u64 Q[MAXW];
    for (int k = 0; k < w; ++k) {
        u64 word = P[k];
        while (word) {
            const int b = __builtin_ctzll(word);
            word &= word - 1;
            const int v = k * 64 + b;
            const u64* av = g.row(v);
            for (int t = 0; t < k; ++t) Q[t] = 0;
            for (int t = k; t < w; ++t) Q[t] = P[t] & av[t];
            const int sh = (v & 63);
            const u64 maskLow = (sh == 63) ? 0ULL : (~0ULL << (sh + 1));
            Q[k] &= maskLow;
            total += countCliques(g, Q, r - 1);
        }
    }
    return total;
}

static u64 countK(const Graph& g, int k) {
    if (k <= 0) return 1;
    if (g.n == 0) return 0;
    std::vector<u64> P((size_t)g.w, 0ULL);
    for (int i = 0; i < g.n; ++i) P[i >> 6] |= (1ULL << (i & 63));
    return countCliques(g, P.data(), k);
}

static bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; (long long)d * d <= n; ++d) if (n % d == 0) return false;
    return true;
}

// p = a^2 + b^2, a impar, b par, sinal de a fixado por a = 1 (mod 4).  [pre-registro 2.2]
static void jacobiAB(int p, long long& a, long long& b) {
    a = 0; b = 0;
    for (long long x = 0; x * x <= p; ++x) {
        long long y2 = (long long)p - x * x;
        long long y = (long long)(std::sqrt((double)y2) + 0.5);
        if (y * y != y2) continue;
        long long odd, even;
        if (x % 2 == 1 && y % 2 == 0) { odd = x; even = y; }
        else if (y % 2 == 1 && x % 2 == 0) { odd = y; even = x; }
        else continue;
        long long s = odd;
        if (((s % 4) + 4) % 4 != 1) s = -s;
        a = s; b = (even < 0 ? -even : even);
        return;
    }
}

struct Row {
    int p; long long a, b;
    u64 c[3][7];
    u64 c3formula;
    bool gateM0, gateM1, okM0M1, okM0M2, okM1M2;
    double ms;
    bool m0done;
};

static Row measure(int p, bool doM0) {
    using clk = std::chrono::steady_clock;
    auto t0 = clk::now();
    Row r{}; r.p = p; r.m0done = doM0;
    jacobiAB(p, r.a, r.b);

    std::vector<char> isQR((size_t)p, 0);
    for (int x = 1; x < p; ++x) isQR[(size_t)(((long long)x * x) % p)] = 1;

    // --- M0
    if (doM0) {
        Graph G; G.init(p);
        for (int u = 0; u < p; ++u)
            for (int v = u + 1; v < p; ++v)
                if (isQR[(size_t)(v - u)]) { G.set(u, v); G.set(v, u); }
        for (int k = 3; k <= 6; ++k) r.c[0][k] = countK(G, k);
    }

    // --- M1
    std::vector<int> N0;
    for (int v = 1; v < p; ++v) if (isQR[(size_t)v]) N0.push_back(v);
    {
        Graph H; H.init((int)N0.size());
        for (size_t i = 0; i < N0.size(); ++i)
            for (size_t j = i + 1; j < N0.size(); ++j) {
                int d = ((N0[j] - N0[i]) % p + p) % p;
                if (isQR[(size_t)d]) { H.set((int)i, (int)j); H.set((int)j, (int)i); }
            }
        for (int k = 3; k <= 6; ++k) {
            u64 sub = countK(H, k - 1);
            i128 num = (i128)p * (i128)sub;
            r.c[1][k] = (num % k == 0) ? (u64)(num / k) : ~0ULL;
        }
    }

    // --- M2
    std::vector<int> S;
    for (int v = 2; v < p; ++v) {
        int d1 = ((v - 1) % p + p) % p;
        if (isQR[(size_t)v] && isQR[(size_t)d1]) S.push_back(v);
    }
    {
        Graph K; K.init((int)S.size());
        for (size_t i = 0; i < S.size(); ++i)
            for (size_t j = i + 1; j < S.size(); ++j) {
                int d = ((S[j] - S[i]) % p + p) % p;
                if (isQR[(size_t)d]) { K.set((int)i, (int)j); K.set((int)j, (int)i); }
            }
        const long long edges = (long long)p * (p - 1) / 4;
        for (int k = 3; k <= 6; ++k) {
            u64 sub = countK(K, k - 2);
            long long binom = (long long)k * (k - 1) / 2;
            i128 num = (i128)edges * (i128)sub;
            r.c[2][k] = (num % binom == 0) ? (u64)(num / binom) : ~0ULL;
        }
    }

    // --- portao de instrumento: c_3 = p(p-1)(p-5)/48
    i128 f = (i128)p * (i128)(p - 1) * (i128)(p - 5);
    const bool exact = (f % 48 == 0);
    r.c3formula = exact ? (u64)(f / 48) : ~0ULL;
    r.gateM0 = doM0 ? (exact && r.c[0][3] == r.c3formula) : true;
    r.gateM1 = (exact && r.c[1][3] == r.c3formula);

    r.okM0M1 = r.okM0M2 = r.okM1M2 = true;
    for (int k = 3; k <= 6; ++k) {
        if (doM0 && r.c[0][k] != r.c[1][k]) r.okM0M1 = false;
        if (doM0 && r.c[0][k] != r.c[2][k]) r.okM0M2 = false;
        if (r.c[1][k] != r.c[2][k]) r.okM1M2 = false;
    }

    r.ms = std::chrono::duration<double, std::milli>(clk::now() - t0).count();
    return r;
}

int main(int argc, char** argv) {
    const int PMAX  = (argc > 1) ? atoi(argv[1]) : 409;
    const int M0MAX = (argc > 2) ? atoi(argv[2]) : PMAX;

    std::vector<int> primes;
    for (int p = 5; p <= PMAX; ++p) if (p % 4 == 1 && isPrime(p)) primes.push_back(p);

    std::vector<Row> rows(primes.size());
    std::mutex mu; size_t next = 0;
    unsigned hc = std::thread::hardware_concurrency();
    int nthreads = (int)std::max(1u, std::min(12u, hc ? hc : 1u));
    std::vector<std::thread> ths;
    for (int t = 0; t < nthreads; ++t) ths.emplace_back([&]{
        for (;;) {
            size_t i;
            { std::lock_guard<std::mutex> lk(mu); if (next >= primes.size()) return; i = next++; }
            rows[i] = measure(primes[i], primes[i] <= M0MAX);
        }
    });
    for (auto& th : ths) th.join();

    printf("p,a,b,c3_M0,c4_M0,c5_M0,c6_M0,c3_M1,c4_M1,c5_M1,c6_M1,c3_M2,c4_M2,c5_M2,c6_M2,"
           "c3_formula,gate_c3_M0,gate_c3_M1,concord_M0M1,concord_M0M2,concord_M1M2,ms,m0_rodado\n");
    for (const auto& r : rows) {
        printf("%d,%lld,%lld,", r.p, r.a, r.b);
        for (int m = 0; m < 3; ++m)
            for (int k = 3; k <= 6; ++k) {
                if (m == 0 && !r.m0done) printf("NA,");
                else printf("%llu,", (unsigned long long)r.c[m][k]);
            }
        printf("%llu,%s,%s,%s,%s,%s,%.1f,%s\n",
               (unsigned long long)r.c3formula,
               r.m0done ? (r.gateM0 ? "OK" : "FALHOU") : "NA",
               r.gateM1 ? "OK" : "FALHOU",
               r.m0done ? (r.okM0M1 ? "OK" : "DIVERGE") : "NA",
               r.m0done ? (r.okM0M2 ? "OK" : "DIVERGE") : "NA",
               r.okM1M2 ? "OK" : "DIVERGE",
               r.ms, r.m0done ? "sim" : "nao");
    }
    return 0;
}
