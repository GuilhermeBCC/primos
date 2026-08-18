/*
 * fractional_elevation_variance_verifier.c
 * ========================================
 * Verificador computacional da Teoria Forte da Elevação Fraccional.
 *
 * Mede, para q primorial e 1 < s <= 2:
 *
 *   E_{q,s}(X,a) =
 *       psi(X^s; q,a) - psi(X; q,a) - (X^s - X) / phi(q)
 *
 *   V_{q,s}(X) = sum_{a mod q}^* |E_{q,s}(X,a)|^2
 *
 * e imprime:
 *
 *   V_{q,s}(X) / X^s
 *   max_a |E_{q,s}(X,a)| / X^{s/2}
 *
 * Autoria intelectual da pesquisa:
 *   Guilherme Farias Lima, cientista da computação formado na UFPA.
 *
 * Compilação:
 *   gcc -O3 -march=native -o frac_elev_var fractional_elevation_variance_verifier.c -lm
 *
 * Uso:
 *   ./frac_elev_var              # X até 10000, upper até 1e8
 *   ./frac_elev_var 30000        # X até 30000, upper até 9e8
 *
 * Observação:
 *   Este verificador usa crivo simples em memória até max_X^2. Para escalas
 *   acima de ~1e8-1e9, trocar por crivo segmentado/SpokeBit.
 */

#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define MAX_Q 30030
#define N_Q 4
#define N_S 7
#define N_X_DEFAULT 3

static const uint32_t Q_LIST[N_Q] = {30, 210, 2310, 30030};
static const double S_LIST[N_S] = {1.05, 1.10, 1.25, 1.50, 1.75, 1.90, 2.00};
static const uint64_t X_DEFAULT[N_X_DEFAULT] = {1000ULL, 3000ULL, 10000ULL};

static uint64_t gcd_u64(uint64_t a, uint64_t b) {
    while (b) {
        uint64_t t = b;
        b = a % b;
        a = t;
    }
    return a;
}

static uint64_t pow_u64_floor(uint64_t x, double s) {
    long double y = powl((long double)x, (long double)s);
    if (y > (long double)UINT64_MAX) {
        fprintf(stderr, "upper overflow for X=%llu s=%.2f\n",
                (unsigned long long)x, s);
        exit(1);
    }
    return (uint64_t)floorl(y + 1e-9L);
}

static int build_spoke_index(uint32_t q, int *spoke_index, uint32_t *spokes) {
    for (uint32_t i = 0; i < q; i++) spoke_index[i] = -1;

    int phi = 0;
    for (uint32_t a = 1; a < q; a++) {
        if (gcd_u64(a, q) == 1) {
            spoke_index[a] = phi;
            spokes[phi++] = a;
        }
    }
    return phi;
}

static uint32_t *generate_primes(uint64_t limit, size_t *n_primes_out) {
    uint8_t *is_comp = calloc((size_t)limit + 1, 1);
    if (!is_comp) {
        fprintf(stderr, "calloc failed for sieve limit=%llu\n",
                (unsigned long long)limit);
        exit(1);
    }

    for (uint64_t i = 2; i * i <= limit; i++) {
        if (!is_comp[i]) {
            for (uint64_t j = i * i; j <= limit; j += i) {
                is_comp[j] = 1;
            }
        }
    }

    size_t n = 0;
    for (uint64_t i = 2; i <= limit; i++) {
        if (!is_comp[i]) n++;
    }

    uint32_t *primes = malloc(n * sizeof(uint32_t));
    if (!primes) {
        fprintf(stderr, "malloc failed for primes\n");
        exit(1);
    }

    size_t k = 0;
    for (uint64_t i = 2; i <= limit; i++) {
        if (!is_comp[i]) primes[k++] = (uint32_t)i;
    }

    free(is_comp);
    *n_primes_out = n;
    return primes;
}

static void measure_one(uint32_t q,
                        int phi,
                        const int *spoke_index,
                        const uint32_t *primes,
                        size_t n_primes,
                        uint64_t X,
                        double s) {
    uint64_t upper = pow_u64_floor(X, s);
    double *psi_interval = calloc((size_t)phi, sizeof(double));
    if (!psi_interval) {
        fprintf(stderr, "calloc failed for psi_interval phi=%d\n", phi);
        exit(1);
    }

    for (size_t i = 0; i < n_primes; i++) {
        uint64_t p = primes[i];
        if (p > upper) break;

        double logp = log((double)p);
        uint64_t pk = p;
        while (pk <= upper) {
            if (pk > X) {
                uint32_t r = (uint32_t)(pk % q);
                int idx = spoke_index[r];
                if (idx >= 0) psi_interval[idx] += logp;
            }
            if (pk > upper / p) break;
            pk *= p;
        }
    }

    double expected = ((double)upper - (double)X) / (double)phi;
    double variance = 0.0;
    double max_abs = 0.0;

    for (int i = 0; i < phi; i++) {
        double err = psi_interval[i] - expected;
        variance += err * err;
        double aerr = fabs(err);
        if (aerr > max_abs) max_abs = aerr;
    }

    double domain = pow((double)X, s);
    double variance_norm = variance / domain;
    double max_norm = max_abs / pow((double)X, s / 2.0);

    printf(" %-6u | %-7.2f | %-8llu | %-12llu | %-5d | %-13.6e | %-13.6e | %-13.6e\n",
           q,
           s,
           (unsigned long long)X,
           (unsigned long long)upper,
           phi,
           variance,
           variance_norm,
           max_norm);

    free(psi_interval);
}

int main(int argc, char **argv) {
    uint64_t max_x = X_DEFAULT[N_X_DEFAULT - 1];
    if (argc > 1) {
        max_x = (uint64_t)strtoull(argv[1], NULL, 10);
        if (max_x < 1000) max_x = 1000;
    }

    uint64_t x_values[N_X_DEFAULT];
    int n_x = 0;
    for (int i = 0; i < N_X_DEFAULT; i++) {
        if (X_DEFAULT[i] <= max_x) x_values[n_x++] = X_DEFAULT[i];
    }
    if (n_x == 0 || x_values[n_x - 1] < max_x) {
        if (n_x < N_X_DEFAULT) {
            x_values[n_x++] = max_x;
        } else {
            x_values[n_x - 1] = max_x;
        }
    }

    uint64_t max_upper = max_x * max_x;
    printf("==========================================================================\n");
    printf(" FRACTIONAL ELEVATION VARIANCE VERIFIER\n");
    printf(" Medindo V_{q,s}(X) para q={30,210,2310,30030}, 1<s<=2\n");
    printf(" max_X=%llu, max_upper=max_X^2=%llu\n",
           (unsigned long long)max_x,
           (unsigned long long)max_upper);
    printf("==========================================================================\n\n");

    time_t t0 = time(NULL);
    size_t n_primes = 0;
    uint32_t *primes = generate_primes(max_upper, &n_primes);
    time_t t1 = time(NULL);

    printf("[setup] primes up to %llu: %zu generated in %ds\n\n",
           (unsigned long long)max_upper,
           n_primes,
           (int)difftime(t1, t0));

    printf(" q      | s       | X        | floor(X^s)   | phi   | V_qs          | V_qs/X^s     | maxE/X^(s/2)\n");
    printf("--------+---------+----------+--------------+-------+---------------+---------------+---------------\n");

    int spoke_index[MAX_Q];
    uint32_t spokes[MAX_Q];

    for (int qi = 0; qi < N_Q; qi++) {
        uint32_t q = Q_LIST[qi];
        int phi = build_spoke_index(q, spoke_index, spokes);

        for (int xi = 0; xi < n_x; xi++) {
            for (int si = 0; si < N_S; si++) {
                measure_one(q, phi, spoke_index, primes, n_primes, x_values[xi], S_LIST[si]);
            }
        }
    }

    free(primes);

    printf("\nInterpretação:\n");
    printf("  - V_qs/X^s aproximadamente constante ou lentamente crescente suporta estabilidade fraccional.\n");
    printf("  - maxE/X^(s/2) aproximadamente controlado suporta anti-concentração por spoke.\n");
    printf("  - Este teste é finito; não prova o limite assintótico.\n");

    return 0;
}
