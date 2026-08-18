// ck_estabilidade_N.cpp — Testa C_k/k para múltiplos valores de N
// Verifica se C_k depende de N (teste existencial da conjectura tensorial)
// Compile: g++ -O3 -march=native -o ck_estab ck_estabilidade_N.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <chrono>

using cd = std::complex<double>;
const double PI = acos(-1.0);
const int PRIMES[] = {2, 3, 5, 7, 11, 13, 17, 19, 23};
const int K_MAX = 9; // up to k=9 (phi = 36M, fits in memory)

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

void compute_ck(int N, int dims[], std::vector<int> dlogs[],
                std::vector<std::vector<cd>>& char_tables) {
    // Build Lambda(n)
    std::vector<double> lambda(N + 1, 0.0);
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

    printf("  N = %7d |", N);

    for (int k = 3; k <= K_MAX; k++) {
        long long phi_pk = 1;
        for (int i = 0; i < k; i++) phi_pk *= dims[i];

        // Build data list
        struct ND { int idx[K_MAX]; double lam; };
        std::vector<ND> ndata;
        for (int n = 2; n <= N; n++) {
            if (lambda[n] == 0.0) continue;
            bool coprime = true;
            ND nd; nd.lam = lambda[n];
            for (int i = 0; i < k; i++) {
                int rem = n % PRIMES[i];
                if (rem == 0) { coprime = false; break; }
                nd.idx[i] = dlogs[i][rem];
            }
            if (coprime) ndata.push_back(nd);
        }

        // Compute strides
        long long strides[K_MAX];
        strides[0] = 1;
        for (int i = 1; i < k; i++) strides[i] = strides[i-1] * dims[i-1];
        long long inner_size = phi_pk;

        // Fill histogram
        std::vector<cd> arr(inner_size, cd(0,0));
        for (auto& nd : ndata) {
            long long ii = 0;
            for (int i = 0; i < k; i++) ii += nd.idx[i] * strides[i];
            arr[ii] += cd(nd.lam, 0);
        }

        // Multi-dimensional DFT
        for (int dim = 0; dim < k; dim++) {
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
                    cd s(0,0);
                    for (int r = 0; r < d; r++)
                        s += fiber[r] * char_tables[dim][j * d + r];
                    arr[fs + j * stride] = s;
                }
            }
        }

        // Compute C_k (excluding trivial)
        double max_sq = 0, sum_sq = 0;
        long long count = 0;
        for (long long i = 0; i < inner_size; i++) {
            if (i == 0) continue; // skip trivial
            double sq = std::norm(arr[i]);
            sum_sq += sq;
            count++;
            if (sq > max_sq) max_sq = sq;
        }
        double avg_sq = sum_sq / count;
        double C_k = max_sq / avg_sq;
        printf(" %6.3f |", C_k / k);
    }
    printf("\n");
    fflush(stdout);
}

int main() {
    auto t0 = std::chrono::high_resolution_clock::now();

    printf("=== TESTE DE ESTABILIDADE: C_k/k vs N ===\n");
    printf("Pergunta: C_k/k depende de N?\n\n");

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

    printf("             |  k=3   |  k=4   |  k=5   |  k=6   |  k=7   |  k=8   |  k=9   |\n");
    printf("-------------|--------|--------|--------|--------|--------|--------|--------|\n");

    int Ns[] = {10000, 20000, 50000, 100000, 200000, 500000};
    for (int N : Ns) {
        compute_ck(N, dims, dlogs, char_tables);
    }

    auto t1 = std::chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f segundos\n",
           std::chrono::duration<double>(t1 - t0).count());
    return 0;
}
