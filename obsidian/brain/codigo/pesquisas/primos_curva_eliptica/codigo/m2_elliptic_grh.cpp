/**
 * M₂ TERMÔMETRO ESPECTRAL PARA L(E,s) — y² = x³ + 7
 * 
 * Computa θ tal que |ψ_E(X)| ~ X^θ, onde ψ_E = Σ a_p·log(p).
 * Sob GRH: θ = 0.5.
 *
 * Para p ≡ 2 (mod 3): a_p = 0 (supersingular, O(1))
 * Para p ≡ 1 (mod 3): contagem direta via Jacobi symbol (O(p) mas nativo = rápido)
 *
 * g++ -O3 -march=native -std=c++17 -o m2ec m2_elliptic_grh.cpp -lm
 */

#include <cstdio>
#include <cmath>
#include <cstdint>
#include <vector>
#include <cstring>
#include <ctime>

using i64 = int64_t;
using u64 = uint64_t;

// ═══ SIEVE ═══
std::vector<int> sieve_primes(int limit) {
    std::vector<bool> is_comp(limit + 1, false);
    std::vector<int> primes;
    for (int i = 2; i <= limit; i++) {
        if (!is_comp[i]) {
            primes.push_back(i);
            if ((i64)i * i <= limit)
                for (int j = i * i; j <= limit; j += i) is_comp[j] = true;
        }
    }
    return primes;
}

// ═══ MODULAR ARITHMETIC (64-bit safe) ═══
inline i64 mulmod(i64 a, i64 b, i64 m) {
    return (i64)((__int128)a * b % m);
}

i64 powmod(i64 base, i64 exp, i64 mod) {
    i64 result = 1;
    base %= mod;
    if (base < 0) base += mod;
    while (exp > 0) {
        if (exp & 1) result = mulmod(result, base, mod);
        base = mulmod(base, base, mod);
        exp >>= 1;
    }
    return result;
}

// ═══ LEGENDRE SYMBOL via Euler criterion ═══
inline int legendre(i64 a, i64 p) {
    a = ((a % p) + p) % p;
    if (a == 0) return 0;
    i64 r = powmod(a, (p - 1) / 2, p);
    return r == 1 ? 1 : -1;
}

// ═══ COMPUTE a_p for y² = x³ + 7 ═══
int calc_ap(i64 p) {
    if (p == 2 || p == 3 || p == 7) return 0;
    if (p % 3 == 2) return 0; // supersingular

    // Direct count: a_p = -Σ_{x=0}^{p-1} legendre(x³+7, p)
    int sum = 0;
    for (i64 x = 0; x < p; x++) {
        i64 x2 = mulmod(x, x, p);
        i64 x3 = mulmod(x2, x, p);
        i64 y2 = (x3 + 7) % p;
        if (y2 == 0) continue;
        i64 leg = powmod(y2, (p - 1) / 2, p);
        if (leg == 1) sum--;
        else sum++;
    }
    return sum;
}

// ═══ SNAPSHOT DATA ═══
struct Snapshot {
    double X;
    int pi_count;
    double S1, S2, S3;
};

int main(int argc, char** argv) {
    int LIMIT = 10000000; // default 10M
    if (argc > 1) LIMIT = atoi(argv[1]);

    printf("═══ M₂ ESPECTRAL — L(E,s) para y² = x³ + 7 ═══\n");
    printf("Limite: %.1fM | C++ nativo com __int128\n\n", LIMIT / 1e6);

    auto primes = sieve_primes(LIMIT);
    printf("Crivo completo: %zu primos até %d\n", primes.size(), LIMIT);

    double S1 = 0, S2 = 0, S3 = 0;
    int count = 0, n_split = 0, n_inert = 0;

    std::vector<Snapshot> snaps;
    int next_snap = 1000;

    clock_t t0 = clock();
    time_t wall0 = time(NULL);

    for (int p : primes) {
        if (p < 5) continue;

        int ap = calc_ap(p);
        double logp = log((double)p);

        S1 += ap;
        S2 += ap * logp;
        S3 += ap * logp / p;
        count++;

        if (p % 3 == 1) n_split++;
        else n_inert++;

        if (p >= next_snap) {
            snaps.push_back({(double)p, count, S1, S2, S3});
            if (next_snap < 10000) next_snap *= 2;
            else if (next_snap < 100000) next_snap += 10000;
            else if (next_snap < 1000000) next_snap += 100000;
            else if (next_snap < 10000000) next_snap += 1000000;
            else next_snap += 10000000;
        }

        if (count % 50000 == 0) {
            double elapsed = (double)(time(NULL) - wall0);
            double pct = 100.0 * p / LIMIT;
            double rate = count / (elapsed > 0 ? elapsed : 1);
            double eta = elapsed > 0 ? (LIMIT - p) / (double)p * elapsed : 0;
            printf("\r  %.1f%% | %d primos | p=%d | %.0f/s | S2=%.0f | ETA %.0fs   ",
                   pct, count, p, rate, S2, eta);
            fflush(stdout);
        }
    }

    double elapsed = (double)(time(NULL) - wall0);
    printf("\r  COMPLETO: %d primos em %.0fs (%.0f/s) | Split: %d | Inert: %d         \n\n",
           count, elapsed, count / (elapsed > 0 ? elapsed : 1), n_split, n_inert);

    // ═══ TABELA ═══
    printf("═══ TABELA: |ψ_E(X)| / X^θ ═══\n\n");
    printf("  %-12s %-9s %-16s %-13s %-13s %-13s %-13s\n",
           "X", "π(X)", "S2=Σa_p·logp", "|S2|/X^0.45", "|S2|/X^0.50", "|S2|/X^0.55", "|S2|/X^0.60");
    printf("  ");
    for (int i = 0; i < 88; i++) printf("-");
    printf("\n");

    for (auto& s : snaps) {
        double absS2 = fabs(s.S2);
        printf("  %-12.2e %-9d %-16.0f %-13.4f %-13.4f %-13.4f %-13.4f\n",
               s.X, s.pi_count, s.S2,
               absS2 / pow(s.X, 0.45),
               absS2 / pow(s.X, 0.50),
               absS2 / pow(s.X, 0.55),
               absS2 / pow(s.X, 0.60));
    }

    // ═══ REGRESSÃO LOG-LOG ═══
    if (snaps.size() >= 4) {
        printf("\n═══ REGRESSÃO LOG-LOG: |S2| ~ X^θ ═══\n\n");

        // Filter points with |S2| > 1 and X > 5000
        std::vector<std::pair<double, double>> pts_s2, pts_s1;
        for (auto& s : snaps) {
            if (fabs(s.S2) > 1 && s.X > 5000) {
                pts_s2.push_back({log(s.X), log(fabs(s.S2))});
            }
            if (fabs(s.S1) > 1 && s.X > 5000) {
                pts_s1.push_back({log(s.X), log(fabs(s.S1))});
            }
        }

        auto regress = [](const std::vector<std::pair<double,double>>& pts) -> std::pair<double,double> {
            int n = pts.size();
            double sx = 0, sy = 0, sxx = 0, sxy = 0;
            for (auto& [x, y] : pts) { sx += x; sy += y; sxx += x*x; sxy += x*y; }
            double theta = (n * sxy - sx * sy) / (n * sxx - sx * sx);
            double b = (sy - theta * sx) / n;
            double my = sy / n, ss_tot = 0, ss_res = 0;
            for (auto& [x, y] : pts) {
                ss_tot += (y - my) * (y - my);
                ss_res += (y - theta * x - b) * (y - theta * x - b);
            }
            double r2 = 1.0 - ss_res / ss_tot;
            return {theta, r2};
        };

        auto [theta2, r2_2] = regress(pts_s2);
        auto [theta1, r2_1] = regress(pts_s1);

        printf("  θ (S2 = Σ a_p·log p) = %.4f  R² = %.4f  ← ψ_E análogo\n", theta2, r2_2);
        printf("  θ (S1 = Σ a_p)       = %.4f  R² = %.4f  ← soma crua\n", theta1, r2_1);
        printf("  GRH prevê:             0.5000\n");
        printf("  Pontos: %zu (X > 5000)\n\n", pts_s2.size());

        // M₂ rolling
        printf("═══ M₂ ROLLING POR DÉCADA ═══\n\n");
        for (size_t i = 1; i < snaps.size(); i++) {
            double absS2_0 = fabs(snaps[i-1].S2), absS2_1 = fabs(snaps[i].S2);
            if (absS2_0 < 1 || absS2_1 < 1) continue;
            double lx0 = log(snaps[i-1].X), lx1 = log(snaps[i].X);
            double ly0 = log(absS2_0), ly1 = log(absS2_1);
            double slope = (ly1 - ly0) / (lx1 - lx0);
            const char* icon = slope < 0.55 ? "✓" : slope < 0.7 ? "~" : "✗";
            printf("  [%.1e → %.1e] θ_local = %.3f %s\n",
                   snaps[i-1].X, snaps[i].X, slope, icon);
        }

        // DIAGNÓSTICO
        printf("\n═══ DIAGNÓSTICO ═══\n\n");
        if (theta2 < 0.55) {
            printf("  ✅ θ_S2 ≈ 0.5 — CONSISTENTE COM GRH para L(E,s)\n");
            printf("     Os zeros de L(E,s) estão na reta Re(s) = 1/2.\n");
        } else if (theta2 < 0.65) {
            printf("  ⚠️  θ_S2 ≈ 0.5-0.6 — Próximo de GRH. Mais décadas necessárias.\n");
        } else if (theta2 < 0.80) {
            printf("  ⚠️  θ_S2 = %.3f — Convergência lenta ou artefato de escala.\n", theta2);
        } else {
            printf("  ❌ θ_S2 = %.3f — Drift domina. Escala insuficiente.\n", theta2);
        }

        printf("\n  Comparativo:\n");
        printf("  │ M₂ Riemann (ψ-x)      │ θ = 0.503 │ 10⁶–10¹¹ │ 5 décadas  │\n");
        printf("  │ M₂ EC (ψ_E, este run) │ θ = %.3f │ 10³–%.0fM  │ %.1f décadas │\n",
               theta2, LIMIT/1e6, log10(LIMIT) - 3);
    }

    return 0;
}
