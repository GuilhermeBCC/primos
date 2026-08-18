// cm_engine.cpp — CM Point Counting for y²=x³+D (disc=-3)
// Algorithm: Cornacchia → 6 candidates → eliminate via multiple point tests
// Complexity: O(√p + log³ p)
//
// g++ -O3 -march=native -std=c++17 -o cm_engine.exe cm_engine.cpp
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
#include <random>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

// Forward declaration
i64 count_ap(i64 D, i64 p);

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

// Tonelli-Shanks sqrt
i64 sqrtmod(i64 n, i64 p) {
    n = ((n % p) + p) % p;
    if (n == 0) return 0;
    if (powmod(n, (p - 1) / 2, p) != 1) return -1; // not QR
    if (p % 4 == 3) return powmod(n, (p + 1) / 4, p);
    i64 q = p - 1, s = 0;
    while (q % 2 == 0) { q /= 2; s++; }
    i64 z = 2;
    while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
    i64 M = s, c = powmod(z, q, p);
    i64 t = powmod(n, q, p), R = powmod(n, (q + 1) / 2, p);
    while (t != 1) {
        i64 i = 1, tmp = (i64)(((i128)t * t) % p);
        while (tmp != 1) { tmp = (i64)(((i128)tmp * tmp) % p); i++; }
        i64 b = c;
        for (i64 j = 0; j < M - i - 1; j++) b = (i64)(((i128)b * b) % p);
        M = i; c = (i64)(((i128)b * b) % p);
        t = (i64)(((i128)t * c) % p);
        R = (i64)(((i128)R * b) % p);
    }
    return R;
}

// ═══════════════════════════════════════════════════════
// CORNACCHIA (Euclidean) — O(log² p) instead of O(√p)
//
// For p ≡ 1 mod 3, decompose p = A² - AB + B² in Z[ω]
// via 4p = u² + 3v² using the Euclidean algorithm.
//
// Steps:
//   1. Find cube root of unity ω mod p:  g^{(p-1)/3}
//   2. √(-3) mod p = 2ω + 1
//   3. Euclidean reduction on (2p, r), stop at r² < 4p
//   4. Recover (A, B) from u = 2A-B, v = B
//   5. Normalize to primary: A ≡ 2, B ≡ 0 (mod 3)
// ═══════════════════════════════════════════════════════

struct EisInt { i64 A, B; };

EisInt cornacchia_primary(i64 p) {
    if (p % 3 != 1) return {0, 0};

    // Step 1: Find a primitive cube root of unity mod p
    // Try small bases g until g^{(p-1)/3} ≠ 1
    i64 exp = (p - 1) / 3;
    i64 omega = 0;
    for (i64 g = 2; g < p; g++) {
        i64 w = powmod(g, exp, p);
        if (w != 1) { omega = w; break; }
    }
    if (omega == 0) return {0, 0};

    // Step 2: √(-3) mod p = 2ω + 1
    // Since ω² + ω + 1 ≡ 0, (2ω+1)² = 4ω²+4ω+1 = 4(-1) +1 = -3
    i64 r = (i64)(((i128)2 * omega + 1) % p);
    // Ensure r is odd (for 4p = u² + 3v², u and v same parity)
    if (r % 2 == 0) r = p - r;

    // Step 3: Euclidean algorithm on (2p, r)
    // Stop when remainder² < 4p
    i64 a = 2 * p, b = r;
    while ((i128)b * b >= (i128)4 * p) {
        i64 t = a % b;
        a = b;
        b = t;
    }

    // Step 4: u = b, v² = (4p - u²) / 3
    i64 u = b;
    i64 rem = (i64)((i128)4 * p - (i128)u * u);
    if (rem % 3 != 0) return {0, 0}; // shouldn't happen
    i64 v2 = rem / 3;
    i64 v = (i64)round(sqrt((double)v2));
    // Adjust for floating-point imprecision
    while (v > 0 && v * v > v2) v--;
    while ((i64)((i128)(v + 1) * (v + 1)) <= v2) v++;
    if (v * v != v2) return {0, 0};

    // Step 5: Recover Eisenstein coords
    // u = 2A - B, v = B → A = (u + v)/2, B = v
    // u + v is always even (same parity, proven by mod-4 analysis)
    i64 A = (u + v) / 2, B = v;

    // Verify norm
    if (A * A - A * B + B * B != p) return {0, 0};

    // Step 6: Normalize to primary (A ≡ 2, B ≡ 0 mod 3)
    EisInt assocs[6] = {
        {A, B}, {-A, -B},
        {-B, A - B}, {B, B - A},
        {B - A, -A}, {A - B, A}
    };
    for (auto& a : assocs) {
        i64 am = ((a.A % 3) + 3) % 3, bm = ((a.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return a;
    }
    return {0, 0};
}

// ═══════════════════════════════════════════════════════
// ELLIPTIC CURVE ARITHMETIC (projective Jacobian)
// For y²=x³+b (a=0): faster doubling
// ═══════════════════════════════════════════════════════

struct JPoint { i64 X, Y, Z; }; // Jacobian: (X:Y:Z) → affine (X/Z², Y/Z³)

JPoint jac_dbl(JPoint P, i64 b, i64 p) {
    if (P.Z == 0) return P;
    // For a=0: S = 4·X·Y²
    i64 YY = (i64)(((i128)P.Y * P.Y) % p);
    i64 S = (i64)((4 * (i128)P.X % p * YY) % p);
    // M = 3·X²  (since a=0)
    i64 M = (i64)((3 * (i128)P.X % p * P.X) % p);
    // X3 = M² - 2S
    i64 X3 = (i64)(((i128)M * M - 2 * S) % p);
    if (X3 < 0) X3 += p;
    // Y3 = M(S - X3) - 8Y⁴
    i64 YYYY = (i64)(((i128)YY * YY) % p);
    i64 Y3 = (i64)(((i128)M * ((S - X3 + p) % p) - 8 * YYYY % p) % p);
    if (Y3 < 0) Y3 += p;
    // Z3 = 2YZ
    i64 Z3 = (i64)((2 * (i128)P.Y % p * P.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_add(JPoint P, JPoint Q, i64 b, i64 p) {
    if (P.Z == 0) return Q;
    if (Q.Z == 0) return P;
    i64 Z1Z1 = (i64)(((i128)P.Z * P.Z) % p);
    i64 Z2Z2 = (i64)(((i128)Q.Z * Q.Z) % p);
    i64 U1 = (i64)(((i128)P.X * Z2Z2) % p);
    i64 U2 = (i64)(((i128)Q.X * Z1Z1) % p);
    i64 S1 = (i64)(((i128)P.Y * Q.Z % p * Z2Z2) % p);
    i64 S2 = (i64)(((i128)Q.Y * P.Z % p * Z1Z1) % p);
    i64 H = (U2 - U1 + p) % p;
    i64 R = (S2 - S1 + p) % p;
    if (H == 0) { return (R == 0) ? jac_dbl(P, b, p) : JPoint{1, 1, 0}; }
    i64 HH = (i64)(((i128)H * H) % p);
    i64 HHH = (i64)(((i128)HH * H) % p);
    i64 V = (i64)(((i128)U1 * HH) % p);
    i64 X3 = (i64)(((i128)R * R - HHH - 2 * V % p) % p);
    if (X3 < 0) X3 += p;
    i64 Y3 = (i64)(((i128)R * ((V - X3 + p) % p) - (i128)S1 * HHH % p) % p);
    if (Y3 < 0) Y3 += p;
    i64 Z3 = (i64)(((i128)H * P.Z % p * Q.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_mul(i64 n, JPoint P, i64 b, i64 p) {
    if (n == 0) return {1, 1, 0};
    if (n < 0) { P.Y = (p - P.Y) % p; n = -n; }
    JPoint R = {1, 1, 0};
    while (n > 0) {
        if (n & 1) R = jac_add(R, P, b, p);
        P = jac_dbl(P, b, p);
        n >>= 1;
    }
    return R;
}

bool jac_is_inf(JPoint P) { return P.Z == 0; }

// ═══════════════════════════════════════════════════════
// CM ENGINE
// ═══════════════════════════════════════════════════════

i64 cm_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0;

    EisInt pi = cornacchia_primary(p);
    if (pi.A == 0 && pi.B == 0) return 0;

    i64 A = pi.A, B = pi.B;
    // 3 absolute trace values, each with ±
    i64 traces[3] = { 2*A - B, A + B, 2*B - A };
    // candidates: ±trace[i]
    vector<i64> cands;
    i64 hasse = 2 * (i64)ceil(sqrt((double)p));
    for (int i = 0; i < 3; i++) {
        if (abs(traces[i]) <= hasse) {
            bool d1 = false, d2 = false;
            for (i64 c : cands) { if (c == traces[i]) d1 = true; if (c == -traces[i]) d2 = true; }
            if (!d1) cands.push_back(traces[i]);
            if (!d2) cands.push_back(-traces[i]);
        }
    }

    if (cands.size() == 1) return cands[0];
    if (cands.empty()) return 0;

    // ── Phase 1: Legendre mod-3 filter ──────────────────
    // For y²=x³+D with p ≡ 1 mod 3:
    //   a₁ = Leg(D,p) + 3K  (since x→x³ is 3-to-1 on Fp*)
    //   a_p = -a₁ ≡ -Leg(D,p) mod 3
    // This eliminates half the candidates (all ±c pairs resolved)
    {
        i64 Dmod = ((D % p) + p) % p;
        i64 leg = powmod(Dmod, (p - 1) / 2, p);
        // leg is 1 or p-1 (=-1)
        i64 target_mod3;
        if (leg == 1)  target_mod3 = 2; // -1 mod 3 = 2
        else           target_mod3 = 1; // -(-1) mod 3 = 1

        vector<i64> filtered;
        for (i64 c : cands) {
            i64 cmod3 = ((c % 3) + 3) % 3;
            if (cmod3 == target_mod3) filtered.push_back(c);
        }
        if (!filtered.empty()) cands = filtered;
    }

    if (cands.size() == 1) return cands[0];

    // ── Phase 2: Point elimination ──────────────────────
    i64 Dmod = ((D % p) + p) % p;
    const int MAX_POINTS = 8;
    mt19937_64 rng(p ^ (D * 31));

    for (int pt = 0; pt < MAX_POINTS && cands.size() > 1; pt++) {
        JPoint P = {1, 1, 0};
        for (int tries = 0; tries < 100; tries++) {
            i64 x;
            if (pt == 0 && tries == 0) x = 1;
            else x = (i64)(rng() % (p - 1)) + 1;
            i64 rhs = (i64)(((i128)x * x % p * x + Dmod) % p);
            if (rhs == 0) continue;
            i64 y = sqrtmod(rhs, p);
            if (y < 0) continue;
            P = {x, y, 1};
            break;
        }
        if (jac_is_inf(P)) continue;

        vector<i64> survivors;
        for (i64 c : cands) {
            i64 N = p + 1 - c;
            JPoint R = jac_mul(N, P, Dmod, p);
            if (jac_is_inf(R)) survivors.push_back(c);
        }
        if (!survivors.empty()) cands = survivors;
    }

    return cands[0];
}

// ═══════════════════════════════════════════════════════
// BRUTE-FORCE (ground truth)
// ═══════════════════════════════════════════════════════

i64 count_ap(i64 D, i64 p) {
    i64 N = 1;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
        if (rhs == 0) N++; else if (powmod(rhs, (p - 1) / 2, p) == 1) N += 2;
    }
    return p + 1 - N;
}

int main(int argc, char** argv) {
    i64 MAX_P = 100000;
    if (argc > 1) MAX_P = atoll(argv[1]);

    struct Profile { const char* name; i64 D; };
    Profile curves[] = {
        {"secp256k1 (D=7)", 7},
        {"y²=x³+1 (D=1)",  1},
        {"y²=x³+2 (D=2)",  2},
    };

    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  CM ENGINE: Cornacchia + Multipoint Elimination                ║\n");
    printf("║  y²=x³+D (disc=-3): O(√p + log³ p)                          ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    for (auto& curve : curves) {
        printf("── %s ── (MAX_P=%lld)\n", curve.name, MAX_P);
        auto T0 = chrono::high_resolution_clock::now();
        i64 ok = 0, fail = 0, total = 0, skip = 0;
        double cm_ms = 0, brute_ms = 0;

        for (i64 p = 5; p <= MAX_P; p++) {
            if (!isp[p] || p == 3) continue;
            if ((27 * curve.D * curve.D) % p == 0) continue;
            if (p % 3 == 2) { skip++; continue; }

            auto t0 = chrono::high_resolution_clock::now();
            i64 ap_cm = cm_ap(curve.D, p);
            auto t1 = chrono::high_resolution_clock::now();
            i64 ap_real = count_ap(curve.D, p);
            auto t2 = chrono::high_resolution_clock::now();

            cm_ms += chrono::duration<double, milli>(t1 - t0).count();
            brute_ms += chrono::duration<double, milli>(t2 - t1).count();
            total++;

            if (ap_cm == ap_real) ok++;
            else {
                fail++;
                if (fail <= 5) printf("  ✗ p=%lld: cm=%lld real=%lld\n", p, ap_cm, ap_real);
            }
            if (total % 1000 == 0)
                fprintf(stderr, "  %s: %lld tested (%lld ok, %lld fail)\n",
                        curve.name, total, ok, fail);
        }

        auto T1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(T1 - T0).count();
        printf("  Resultado: %lld/%lld ✓  (%lld auto-zero)\n", ok, total, skip);
        if (fail > 0) printf("  ✗ %lld FALHAS\n", fail);
        else printf("  ✓ ZERO falhas\n");
        printf("  Tempo: %.2fs (cm: %.4fms avg, brute: %.4fms avg)\n",
               elapsed, total ? cm_ms/total : 0, total ? brute_ms/total : 0);
        if (total > 0 && cm_ms > 0)
            printf("  Speedup: %.0f× vs brute-force\n", brute_ms / cm_ms);
        printf("\n");
    }
    return 0;
}
