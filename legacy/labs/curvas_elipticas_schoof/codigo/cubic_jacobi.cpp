// cubic_jacobi.cpp — Compute Jacobi sum J(χ₂,χ₃) directly and find
// the relationship between J and the primary π for y²=x³+D
// g++ -O3 -march=native -std=c++17 -o cubic_jacobi.exe cubic_jacobi.cpp
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

struct EisInt { i64 A, B; };

EisInt find_primary(i64 s, i64 t) {
    i64 rawA = s + t, rawB = t;
    EisInt assocs[6] = {
        {rawA, rawB}, {-rawA, -rawB},
        {-rawB, rawA - rawB}, {rawB, rawB - rawA},
        {rawB - rawA, -rawA}, {rawA - rawB, rawA}
    };
    for (auto& a : assocs) {
        i64 am = ((a.A % 3) + 3) % 3, bm = ((a.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return a;
    }
    return {0, 0};
}

EisInt cornacchia(i64 p) {
    i64 lim = (i64)floor(sqrt((double)p));
    for (i64 s = 0; s <= lim; s++) {
        i64 disc = 4 * p - 3 * s * s;
        if (disc < 0) break;
        i64 sd = (i64)round(sqrt((double)disc));
        if (sd * sd == disc && (-s + sd) % 2 == 0) {
            i64 t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t == p)
                return find_primary(s, t);
        }
    }
    return {0, 0};
}

i64 count_ap(i64 D, i64 p) {
    i64 N = 1;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
        if (rhs == 0) N++; else if (powmod(rhs, (p - 1) / 2, p) == 1) N += 2;
    }
    return p + 1 - N;
}

// Find primitive root mod p
i64 primitive_root(i64 p) {
    vector<i64> factors;
    i64 phi = p - 1, n = phi;
    for (i64 d = 2; d * d <= n; d++) {
        if (n % d == 0) { factors.push_back(d); while (n % d == 0) n /= d; }
    }
    if (n > 1) factors.push_back(n);
    for (i64 g = 2; g < p; g++) {
        bool ok = true;
        for (i64 f : factors) if (powmod(g, phi / f, p) == 1) { ok = false; break; }
        if (ok) return g;
    }
    return -1;
}

// Compute Jacobi sum J(χ₂, χ₃) in Z[ω]
// χ₂ = Legendre symbol, χ₃ = cubic character based on ω_p
// J = Σ_{a=2..p-1} χ₂(a) · χ₃(1-a)
// Result as (Re, Im·√3) in the embedding of Z[ω] into R²
// Actually, return as (C, D) where J = C + D·ω
EisInt compute_jacobi(i64 p, i64 omega_p) {
    // χ₃(x) = ω^k where x^{(p-1)/3} = ω_p^k
    // J = Σ_{a=2..p-1} χ₂(a) · χ₃(1-a)
    // χ₂(a) ∈ {+1, -1}, χ₃(b) ∈ {1, ω, ω²}
    // So J = Σ χ₂(a) · ω^{ind₃(1-a)} where ind₃ gives the cubic index

    i64 omega_p2 = (i64)(((i128)omega_p * omega_p) % p);

    // J = j0 + j1·ω where j0, j1 are integer sums
    i64 j0 = 0, j1 = 0;

    for (i64 a = 2; a < p; a++) {
        // χ₂(a)
        i64 leg = powmod(a, (p - 1) / 2, p);
        i64 chi2 = (leg == 1) ? 1 : -1;

        // χ₃(1-a) = (1-a)^{(p-1)/3} compared to {1, ω_p, ω_p²}
        i64 b = (1 - a % p + p) % p;
        if (b == 0) continue; // χ₃(0) = 0

        i64 chi3_val = powmod(b, (p - 1) / 3, p);

        // chi3_val is 1, ω_p, or ω_p². Map to ω^k:
        if (chi3_val == 1) {
            // χ₃ = ω^0 = 1. Contribution: chi2 · 1 = chi2 + 0·ω
            j0 += chi2;
        } else if (chi3_val == omega_p) {
            // χ₃ = ω. Contribution: chi2 · ω = 0 + chi2·ω
            j1 += chi2;
        } else if (chi3_val == omega_p2) {
            // χ₃ = ω². Contribution: chi2 · ω² = chi2·(-1-ω) = -chi2 + (-chi2)·ω
            j0 -= chi2;
            j1 -= chi2;
        }
    }

    return {j0, j1};
}

int main() {
    i64 D = 7;
    i64 MAX_P = 3000;

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    printf("p\tA\tB\tJ.A\tJ.B\tunit\ta_p\t-Tr(J)_chk\n");

    int total = 0, exact = 0;
    // Track: which unit u satisfies J = u · π ?
    int unit_counts[6] = {};
    const char* unit_names[6] = {"1", "-1", "w", "-w", "w2", "-w2"};

    for (i64 p = 7; p <= MAX_P; p++) {
        if (!isp[p] || p % 3 != 1) continue;
        if ((27 * D * D) % p == 0) continue;

        EisInt pi = cornacchia(p);
        if (pi.A == 0 && pi.B == 0) continue;

        // ω_p = -A/B mod p
        i64 Bmod = ((pi.B % p) + p) % p, Amod = ((pi.A % p) + p) % p;
        i64 omega_p = (i64)(((p - Amod) % p * modinv(Bmod, p)) % p);

        // Compute Jacobi sum
        EisInt J = compute_jacobi(p, omega_p);

        // Verify: N(J) should be p
        i64 normJ = J.A * J.A - J.A * J.B + J.B * J.B;

        // Find which unit maps π to J: J = u · π
        // Test all 6 units
        EisInt associates[6] = {
            {pi.A, pi.B},                      // ×1
            {-pi.A, -pi.B},                    // ×(-1)
            {-pi.B, pi.A - pi.B},              // ×ω
            {pi.B, pi.B - pi.A},               // ×(-ω)
            {pi.B - pi.A, -pi.A},              // ×ω²
            {pi.A - pi.B, pi.A}                // ×(-ω²)
        };

        int unit = -1;
        for (int i = 0; i < 6; i++) {
            if (associates[i].A == J.A && associates[i].B == J.B) {
                unit = i;
                break;
            }
        }

        // a_p from J: a_p should relate to J and D
        i64 ap_real = count_ap(D, p);

        // The formula: a₁(D) = χ₃(D)·J + χ̄₃(D)·J̄
        // So a_p = p + 1 - N_p = -(a₁(D)) when N_p = p + a₁(D)... hmm
        // Actually: N_p = p + 1 - a_p, and a₁ = Σ χ₂(x³+D)
        // a_p = -a₁(D) if a₁ = Σ (x³+D/p) = N_p - 1 - p ... hmm
        // Let's just check: does -Tr(J) = a_p (for D=1 case)?
        i64 trJ = 2 * J.A - J.B;

        if (total < 20) {
            printf("%lld\t%lld\t%lld\t%lld\t%lld\t%s\t%lld\t%lld\n",
                   p, pi.A, pi.B, J.A, J.B,
                   unit >= 0 ? unit_names[unit] : "??",
                   ap_real, -trJ);
        }

        if (unit >= 0) unit_counts[unit]++;
        if (-trJ == ap_real) exact++;
        total++;
    }

    printf("\n═══ RESULTS (D=%lld, %d primes) ═══\n", D, total);
    printf("  J = u·π distribution:\n");
    for (int i = 0; i < 6; i++)
        printf("    %s: %d (%.1f%%)\n", unit_names[i], unit_counts[i], 100.0*unit_counts[i]/total);
    printf("\n  -Tr(J) = a_p: %d/%d (%.1f%%)\n", exact, total, 100.0*exact/total);

    // Now the key: does χ₃(D)·J give the correct a_p?
    // a_p = -(χ₃(D)·J + χ̄₃(D)·J̄) = -Tr(ω^k · J) where k = cubic residue of D
    printf("\n  Testing a_p = -Tr(ω^k · J) for correct k:\n");
    int exact2 = 0;
    for (i64 p = 7; p <= MAX_P; p++) {
        if (!isp[p] || p % 3 != 1) continue;
        if ((27 * D * D) % p == 0) continue;

        EisInt pi = cornacchia(p);
        i64 Bmod = ((pi.B % p) + p) % p, Amod = ((pi.A % p) + p) % p;
        i64 omega_p = (i64)(((p - Amod) % p * modinv(Bmod, p)) % p);
        i64 omega_p2 = (i64)(((i128)omega_p * omega_p) % p);

        EisInt J = compute_jacobi(p, omega_p);
        i64 r = powmod(((D % p) + p) % p, (p - 1) / 3, p);

        // ω^k · J
        i64 JA, JB;
        if (r == 1) { JA = J.A; JB = J.B; }
        else if (r == omega_p) { JA = -J.B; JB = J.A - J.B; }
        else { JA = J.B - J.A; JB = -J.A; }

        i64 trJk = 2 * JA - JB;
        i64 ap_real = count_ap(D, p);

        if (-trJk == ap_real) exact2++;
    }
    printf("    a_p = -Tr(ω^k · J): %d/%d (%.1f%%)\n", exact2, total, 100.0*exact2/total);

    return 0;
}
