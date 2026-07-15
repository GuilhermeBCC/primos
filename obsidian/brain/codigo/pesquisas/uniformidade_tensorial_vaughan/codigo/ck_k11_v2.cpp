// ck_k11_v2.cpp — CORRIGIDO para ser consistente com o programa original
// Diferenças críticas vs v1:
//   1. Lambda(n) inclui TODAS as potências de primos, não só primos
//   2. C_k = max(non-trivial) / avg(non-trivial) — chi_0 excluído de AMBOS
// Compile: g++ -O3 -march=native -o ck_k11v2 ck_k11_v2.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <chrono>

using cd = std::complex<double>;
const double PI = acos(-1.0);

const int PRIMES[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31};
const int K_MAX = 11;
const long long MAX_INNER = 2000000LL;

std::vector<int> sieve_primes(int N) {
    std::vector<bool> is_prime(N + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (int i = 2; (long long)i * i <= N; i++)
        if (is_prime[i])
            for (int j = i * i; j <= N; j += i)
                is_prime[j] = false;
    std::vector<int> primes;
    for (int i = 2; i <= N; i++)
        if (is_prime[i]) primes.push_back(i);
    return primes;
}

// Build von Mangoldt Lambda(n): log(p) if n = p^a, else 0
void build_lambda(int N, std::vector<double>& lambda) {
    lambda.assign(N + 1, 0.0);
    std::vector<int> min_prime(N + 1, 0);
    for (int i = 2; (long long)i * i <= N; i++)
        if (min_prime[i] == 0)
            for (int j = i * i; j <= N; j += i)
                if (min_prime[j] == 0) min_prime[j] = i;
    for (int i = 2; i <= N; i++) {
        if (min_prime[i] == 0) min_prime[i] = i;
        int temp = i, p = min_prime[i];
        while (temp % p == 0) temp /= p;
        if (temp == 1) lambda[i] = log((double)p);
    }
}

int find_generator(int p) {
    if (p == 2) return 1;
    int phi = p - 1;
    std::vector<int> factors;
    int n = phi;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) { factors.push_back(d); while (n % d == 0) n /= d; }
    }
    if (n > 1) factors.push_back(n);
    for (int g = 2; g < p; g++) {
        bool ok = true;
        for (int f : factors) {
            long long pw = 1;
            for (int i = 0; i < phi / f; i++) pw = pw * g % p;
            if (pw == 1) { ok = false; break; }
        }
        if (ok) return g;
    }
    return -1;
}

void build_dlog(int p, int g, std::vector<int>& dlog) {
    dlog.assign(p, -1);
    if (p == 2) { dlog[1] = 0; return; }
    long long pw = 1;
    for (int i = 0; i < p - 1; i++) {
        dlog[(int)pw] = i;
        pw = pw * g % p;
    }
}

int main() {
    auto t0 = std::chrono::high_resolution_clock::now();
    const int N = 50000;

    printf("=== Uniformidade Tensorial C_k (k=2..11) — V2 CORRIGIDO ===\n");
    printf("N = %d | Peso: Lambda(n) = log(p) para n=p^a\n", N);
    printf("Definicao: C_k = max(chi!=chi_0)|S|^2 / avg(chi!=chi_0)|S|^2\n\n");

    // Build Lambda(n) — includes ALL prime powers
    std::vector<double> lambda;
    build_lambda(N, lambda);

    // Build list of n with Lambda(n) > 0 and indices for each prime
    int dims[K_MAX];
    std::vector<int> dlogs[K_MAX];
    std::vector<std::vector<cd>> char_tables(K_MAX);

    for (int i = 0; i < K_MAX; i++) {
        int p = PRIMES[i];
        dims[i] = p - 1;
        int g = find_generator(p);
        build_dlog(p, g, dlogs[i]);
        int d = dims[i];
        char_tables[i].resize(d * d);
        for (int j = 0; j < d; j++)
            for (int r = 0; r < d; r++)
                char_tables[i][j * d + r] = std::polar(1.0, 2.0 * PI * j * r / d);
    }

    // For each k, build a list of (n, lambda(n), indices) that are coprime to P_k#
    struct NData { int idx[K_MAX]; double lam; };

    printf("| k  | P_k#              | phi(P_k#)         | C_k       | C_k/k  | slices    | tempo(s) |\n");
    printf("|----|-------------------|-------------------|-----------|--------|-----------|----------|\n");

    for (int k = 2; k <= K_MAX; k++) {
        auto tk0 = std::chrono::high_resolution_clock::now();

        long long phi_pk = 1, primorial = 1;
        for (int i = 0; i < k; i++) { phi_pk *= dims[i]; primorial *= PRIMES[i]; }

        // Build data: all n with Lambda(n)>0 and coprime to P_k#
        std::vector<NData> ndata;
        for (int n = 2; n <= N; n++) {
            if (lambda[n] == 0.0) continue;
            bool coprime = true;
            NData nd;
            nd.lam = lambda[n];
            for (int i = 0; i < k; i++) {
                int rem = n % PRIMES[i];
                if (rem == 0) { coprime = false; break; }
                nd.idx[i] = dlogs[i][rem];
                if (nd.idx[i] < 0) { coprime = false; break; }
            }
            if (coprime) ndata.push_back(nd);
        }

        // Determine split
        int inner_k = k;
        long long inner_size = phi_pk;
        while (inner_size > MAX_INNER && inner_k > 1) {
            inner_k--;
            inner_size = 1;
            for (int i = 0; i < inner_k; i++) inner_size *= dims[i];
        }
        int outer_k = k - inner_k;
        long long outer_size = 1;
        for (int i = inner_k; i < k; i++) outer_size *= dims[i];

        std::vector<long long> strides(inner_k);
        if (inner_k > 0) {
            strides[0] = 1;
            for (int i = 1; i < inner_k; i++)
                strides[i] = strides[i - 1] * dims[i - 1];
        }

        std::vector<cd> arr(inner_size);
        double max_sq = 0.0;
        double sum_sq_nontrivial = 0.0;  // sum EXCLUDING chi_0
        long long count_nontrivial = 0;

        for (long long oidx = 0; oidx < outer_size; oidx++) {
            int outer_j[K_MAX];
            { long long tmp = oidx;
              for (int oi = 0; oi < outer_k; oi++) {
                  outer_j[oi] = tmp % dims[inner_k + oi];
                  tmp /= dims[inner_k + oi];
              }
            }

            memset(arr.data(), 0, inner_size * sizeof(cd));

            for (size_t ni = 0; ni < ndata.size(); ni++) {
                const auto& nd = ndata[ni];
                cd weight(nd.lam, 0.0);
                for (int oi = 0; oi < outer_k; oi++) {
                    int di = inner_k + oi;
                    int d = dims[di];
                    weight *= char_tables[di][outer_j[oi] * d + nd.idx[di]];
                }
                long long ii = 0;
                for (int i = 0; i < inner_k; i++)
                    ii += nd.idx[i] * strides[i];
                arr[ii] += weight;
            }

            // Multi-dimensional DFT
            for (int dim = 0; dim < inner_k; dim++) {
                int d = dims[dim];
                long long stride = strides[dim];
                long long block = stride * d;

                for (long long base = 0; base < inner_size; base++) {
                    long long pib = base % block;
                    if (pib / stride != 0) continue;
                    long long fs = base - pib + (pib % stride);

                    std::vector<cd> fiber(d);
                    for (int j = 0; j < d; j++) fiber[j] = arr[fs + j * stride];
                    for (int j = 0; j < d; j++) {
                        cd s(0, 0);
                        for (int r = 0; r < d; r++)
                            s += fiber[r] * char_tables[dim][j * d + r];
                        arr[fs + j * stride] = s;
                    }
                }
            }

            // Detect trivial character and accumulate
            bool outer_triv = true;
            for (int oi = 0; oi < outer_k; oi++)
                if (outer_j[oi] != 0) { outer_triv = false; break; }

            for (long long i = 0; i < inner_size; i++) {
                bool triv = (outer_triv && i == 0);
                if (triv) continue;  // SKIP chi_0 entirely

                double sq = std::norm(arr[i]);
                sum_sq_nontrivial += sq;
                count_nontrivial++;
                if (sq > max_sq) max_sq = sq;
            }

            if (outer_size > 100 && (oidx + 1) % (outer_size / 20) == 0) {
                fprintf(stderr, "\r  k=%d: %lld/%lld slices (%.0f%%)",
                        k, oidx + 1, outer_size, 100.0 * (oidx + 1) / outer_size);
            }
        }
        if (outer_size > 100) fprintf(stderr, "\r                                          \r");

        double avg_sq = sum_sq_nontrivial / count_nontrivial;
        double C_k = (avg_sq > 0) ? max_sq / avg_sq : 0;

        auto tk1 = std::chrono::high_resolution_clock::now();
        double dt = std::chrono::duration<double>(tk1 - tk0).count();

        printf("| %2d | %17lld | %17lld | %9.4f | %6.3f | %9lld | %8.1f |\n",
               k, primorial, phi_pk, C_k, C_k / k, outer_size, dt);
        fflush(stdout);
    }

    auto t1 = std::chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f segundos\n",
           std::chrono::duration<double>(t1 - t0).count());
    return 0;
}
