// cubic_character.cpp — Predict a_p via cubic residue character in Z[ω]
// For CM curves y²=x³+D (discriminant d=-3): O(√p) instead of O(p) or O(log⁵p)
// g++ -O3 -march=native -std=c++17 -o cubic_character.exe cubic_character.cpp
//
// Key insight: ω_p = -A·B⁻¹ (mod p), derived FROM π = A+Bω (primary),
// NOT computed independently as a root of x²+x+1.

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <chrono>
#include <vector>

using namespace std;
typedef long long i64;
typedef __int128_t i128;

// ═══════════════════════════════════════════════════════
// ARITHMETIC
// ═══════════════════════════════════════════════════════

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) {
        if (e & 1) r = (i64)(((i128)r * b) % m);
        b = (i64)(((i128)b * b) % m);
        e >>= 1;
    }
    return r;
}

i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

// ═══════════════════════════════════════════════════════
// CORNACCHIA: Decompose p = s² + st + t²  (p ≡ 1 mod 3)
// ═══════════════════════════════════════════════════════

struct Eisenstein { i64 s, t; bool ok; };

Eisenstein cornacchia(i64 p) {
    // Find r such that r² ≡ -3 (mod p), then use Euclidean algorithm
    // to reduce to the norm form s² + st + t² = p.
    //
    // Step 1: Find sqrt(-3) mod p
    i64 neg3 = (p - 3) % p;
    // Check if -3 is a QR mod p (it is iff p ≡ 1 mod 3)
    if (powmod(neg3, (p - 1) / 2, p) != 1) return {0, 0, false};

    // Tonelli-Shanks for sqrt(-3) mod p
    i64 sqrt_neg3;
    if (p % 4 == 3) {
        sqrt_neg3 = powmod(neg3, (p + 1) / 4, p);
    } else {
        // General Tonelli-Shanks
        i64 q = p - 1, s = 0;
        while (q % 2 == 0) { q /= 2; s++; }
        i64 z = 2;
        while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
        i64 M = s, c = powmod(z, q, p);
        i64 t = powmod(neg3, q, p), R = powmod(neg3, (q + 1) / 2, p);
        while (t != 1) {
            i64 i = 1, tmp = (i64)(((i128)t * t) % p);
            while (tmp != 1) { tmp = (i64)(((i128)tmp * tmp) % p); i++; }
            i64 b = c;
            for (i64 j = 0; j < M - i - 1; j++) b = (i64)(((i128)b * b) % p);
            M = i; c = (i64)(((i128)b * b) % p);
            t = (i64)(((i128)t * c) % p);
            R = (i64)(((i128)R * b) % p);
        }
        sqrt_neg3 = R;
    }
    // Verify
    if ((i64)(((i128)sqrt_neg3 * sqrt_neg3) % p) != neg3) return {0, 0, false};

    // Step 2: r₀ = (-1 + sqrt(-3)) / 2 mod p  (a cube root of unity)
    //         This gives us r₀ such that r₀² + r₀ + 1 ≡ 0 (mod p)
    //         Then 4p = (2r₀+1)² + 3, and we reduce via Euclidean alg.
    //
    // Actually, for the norm form s²+st+t² = p, we use:
    // Find r such that r² + r + 1 ≡ 0 (mod p) → r = (-1 + sqrt(-3))/2
    i64 inv2 = (p + 1) / 2;
    i64 r0 = (i64)((((i128)(p - 1) + sqrt_neg3) % p * inv2) % p);
    // Verify r0² + r0 + 1 ≡ 0 (mod p)
    i64 check = (i64)(((i128)r0 * r0 % p + r0 + 1) % p);
    if (check != 0) {
        r0 = (i64)((((i128)(p - 1) + p - sqrt_neg3) % p * inv2) % p);
        check = (i64)(((i128)r0 * r0 % p + r0 + 1) % p);
        if (check != 0) return {0, 0, false};
    }

    // Step 3: Euclidean reduction
    // We have t ≡ r0 (mod p), so p | (t² + t + 1) when we set up the lattice.
    // Use extended Euclidean on (p, r0) stopping when remainder < √p.
    i64 lim = (i64)floor(sqrt((double)p));
    i64 a = p, b_val = r0;
    while (b_val > lim) {
        i64 tmp = a % b_val;
        a = b_val;
        b_val = tmp;
    }
    // Now b_val ≤ √p. Check if p - b_val² - b_val·? works.
    // We need s, t ≥ 0 with s² + st + t² = p.
    // One of (a_prev, b_val) or their combinations should work.
    // b_val = one coordinate. Solve t from: b² + b·t + t² = p → quadratic in t.
    i64 s_val = b_val;
    // s² + st + t² = p → t = (-s ± √(4p - 3s²)) / 2
    i64 disc = 4 * p - 3 * s_val * s_val;
    if (disc < 0) return {0, 0, false};
    i64 sd = (i64)round(sqrt((double)disc));
    if (sd * sd != disc) return {0, 0, false};
    if ((-s_val + sd) % 2 != 0) {
        // Try with a instead
        s_val = a;
        disc = 4 * p - 3 * s_val * s_val;
        if (disc < 0) return {0, 0, false};
        sd = (i64)round(sqrt((double)disc));
        if (sd * sd != disc) return {0, 0, false};
    }
    i64 t_val = (-s_val + sd) / 2;
    if (t_val < 0) t_val = (-s_val - sd) / 2;
    if (t_val < 0) return {0, 0, false};

    // Verify
    if (s_val * s_val + s_val * t_val + t_val * t_val != p) {
        // Try flipping
        t_val = (-s_val - sd) / 2;
        if (t_val < 0 || s_val * s_val + s_val * t_val + t_val * t_val != p)
            return {0, 0, false};
    }

    // Ensure s ≤ t for canonical form
    if (s_val > t_val) { i64 tmp = s_val; s_val = t_val; t_val = tmp; }

    return {s_val, t_val, true};
}

// Brute force fallback for Cornacchia (for verification)
Eisenstein cornacchia_brute(i64 p) {
    i64 lim = (i64)floor(sqrt((double)p));
    for (i64 s = 0; s <= lim; s++) {
        i64 disc = 4 * p - 3 * s * s;
        if (disc < 0) break;
        i64 sd = (i64)round(sqrt((double)disc));
        if (sd * sd == disc && (-s + sd) % 2 == 0) {
            i64 t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t == p)
                return {s, t, true};
        }
    }
    return {0, 0, false};
}

// ═══════════════════════════════════════════════════════
// PRIMARY NORMALIZATION
// Find the unique associate u·π with A≡2(mod 3), B≡0(mod 3)
// where π = A + B·ω
// ═══════════════════════════════════════════════════════

struct EisInt { i64 A, B; }; // represents A + B·ω

EisInt find_primary(i64 s, i64 t) {
    // Raw π = (s+t) + t·ω
    i64 rawA = s + t, rawB = t;

    // The 6 associates: multiply by {1, -1, ω, -ω, ω², -ω²}
    // π = A + Bω
    // ω·π = -B + (A-B)ω
    // ω²·π = (B-A) + (-A)ω
    EisInt assocs[6] = {
        {rawA, rawB},           // ×1
        {-rawA, -rawB},         // ×(-1)
        {-rawB, rawA - rawB},   // ×ω
        {rawB, rawB - rawA},    // ×(-ω)
        {rawB - rawA, -rawA},   // ×ω²
        {rawA - rawB, rawA}     // ×(-ω²)
    };

    for (auto& a : assocs) {
        i64 am = ((a.A % 3) + 3) % 3;
        i64 bm = ((a.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return a;
    }

    // Should never happen for valid decomposition
    fprintf(stderr, "FATAL: no primary associate found for s=%lld, t=%lld\n", s, t);
    return {0, 0};
}

// ═══════════════════════════════════════════════════════
// CUBIC CHARACTER: predict a_p for y²=x³+D
// ═══════════════════════════════════════════════════════

// Returns a_p predicted via cubic residue, or 0x7FFFFFFF on failure
i64 cubic_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 != 1) return 0; // p ≡ 2 (mod 3) → a_p = 0

    // Step 1: Cornacchia decomposition
    Eisenstein e = cornacchia_brute(p); // use brute for reliability
    if (!e.ok) return 0x7FFFFFFF; // should not happen

    // Step 2: Find primary associate
    EisInt pi = find_primary(e.s, e.t);
    i64 A = pi.A, B = pi.B;

    // Step 3: Compute ω_p = -A · B⁻¹ (mod p)
    // This is the image of ω under Z[ω]/(π) → F_p
    i64 omega_p = (i64)((-(i128)A % p + p) % p * modinv(((B % p) + p) % p, p) % p);

    // Verify: ω_p² + ω_p + 1 ≡ 0 (mod p)
    i64 check = (i64)(((i128)omega_p * omega_p % p + omega_p + 1) % p);
    if (check != 0) {
        fprintf(stderr, "WARNING: omega_p check failed for p=%lld (A=%lld, B=%lld)\n", p, A, B);
        return 0x7FFFFFFF;
    }

    // Step 4: Compute D^{(p-1)/3} mod p
    i64 r = powmod(((D % p) + p) % p, (p - 1) / 3, p);

    // Step 5: Determine k from cubic residue symbol
    i64 omega_p2 = (i64)(((i128)omega_p * omega_p) % p);
    int k;
    if (r == 1) k = 0;
    else if (r == omega_p) k = 1;
    else if (r == omega_p2) k = 2;
    else {
        fprintf(stderr, "WARNING: r=%lld doesn't match any power of omega_p=%lld for p=%lld\n",
                r, omega_p, p);
        return 0x7FFFFFFF;
    }

    // Step 6: a_p = -Tr(ω^{-k} · π)
    //   k=0: Tr(π) = 2A - B        → a_p = B - 2A
    //   k=1: Tr(ω²π) = 2(B-A)-(-A) = 2B-A → a_p = A - 2B
    //   k=2: Tr(ωπ) = -2B-(A-B) = -(A+B)  → a_p = A + B
    switch (k) {
        case 0: return B - 2 * A;
        case 1: return A - 2 * B;
        case 2: return A + B;
    }
    return 0x7FFFFFFF;
}

// ═══════════════════════════════════════════════════════
// BRUTE-FORCE GROUND TRUTH
// ═══════════════════════════════════════════════════════

i64 count_ap(i64 D, i64 p) {
    i64 N = 1;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
        if (rhs == 0) N++;
        else if (powmod(rhs, (p - 1) / 2, p) == 1) N += 2;
    }
    return p + 1 - N;
}

// ═══════════════════════════════════════════════════════
// MAIN: VALIDATION
// ═══════════════════════════════════════════════════════

int main(int argc, char** argv) {
    i64 MAX_P = 100000;
    if (argc > 1) MAX_P = atoll(argv[1]);

    struct Profile { const char* name; i64 D; };
    Profile curves[] = {
        {"secp256k1 (D=7)",  7},
        {"y²=x³+1 (D=1)",   1},
        {"y²=x³+2 (D=2)",   2},
        {"y²=x³+27 (D=27)", 27},
    };

    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  CUBIC CHARACTER: a_p without point counting                   ║\n");
    printf("║  For CM curves y²=x³+D (disc=-3) via Z[ω] arithmetic          ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
    printf("  MAX_P = %lld\n\n", MAX_P);

    // Sieve primes
    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++)
        if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    for (auto& curve : curves) {
        printf("── %s ──\n", curve.name);
        auto T0 = chrono::high_resolution_clock::now();

        i64 ok = 0, fail = 0, skip_mod2 = 0, tested = 0;
        double cubic_ms = 0, brute_ms = 0;

        for (i64 p = 5; p <= MAX_P; p++) {
            if (!isp[p]) continue;
            if (p % 3 == 0) continue;
            if ((27 * curve.D * curve.D) % p == 0) continue; // singular

            if (p % 3 == 2) {
                // a_p = 0 by B1 — no computation needed
                skip_mod2++;
                continue;
            }

            // p ≡ 1 (mod 3): cubic character prediction
            auto t0 = chrono::high_resolution_clock::now();
            i64 ap_cubic = cubic_ap(curve.D, p);
            auto t1 = chrono::high_resolution_clock::now();
            i64 ap_real = count_ap(curve.D, p);
            auto t2 = chrono::high_resolution_clock::now();

            cubic_ms += chrono::duration<double, milli>(t1 - t0).count();
            brute_ms += chrono::duration<double, milli>(t2 - t1).count();
            tested++;

            if (ap_cubic == ap_real) {
                ok++;
            } else {
                fail++;
                if (fail <= 10) {
                    printf("  ✗ p=%lld: cubic=%lld real=%lld\n", p, ap_cubic, ap_real);
                }
            }

            if (tested % 1000 == 0 && tested > 0) {
                auto tn = chrono::high_resolution_clock::now();
                fprintf(stderr, "  %s: %lld tested, %lld ok, %lld fail (%.1fs)\n",
                        curve.name, tested, ok, fail,
                        chrono::duration<double>(tn - T0).count());
            }
        }

        auto T1 = chrono::high_resolution_clock::now();
        double total = chrono::duration<double>(T1 - T0).count();

        printf("  Resultado: %lld/%lld ✓  (p≡2 mod 3: %lld auto-zero)\n", ok, tested, skip_mod2);
        if (fail > 0)
            printf("  ✗ %lld FALHAS\n", fail);
        else
            printf("  ✓ ZERO falhas — Caráter cúbico ≡ brute-force para todo p ≡ 1 (mod 3)\n");

        printf("  Tempo: %.2fs total (cubic: %.2fms avg, brute: %.2fms avg)\n",
               total, tested > 0 ? cubic_ms/tested : 0, tested > 0 ? brute_ms/tested : 0);
        if (tested > 0)
            printf("  Speedup: %.0f× vs brute-force\n", brute_ms / (cubic_ms > 0 ? cubic_ms : 1));
        printf("\n");
    }

    // Summary banner
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  CUBIC CHARACTER ENGINE                                        ║\n");
    printf("║  Complexity: O(√p) Cornacchia + O(log p) powmod               ║\n");
    printf("║  vs O(p) brute-force, vs O(log⁵p) Schoof                     ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");
    return 0;
}
