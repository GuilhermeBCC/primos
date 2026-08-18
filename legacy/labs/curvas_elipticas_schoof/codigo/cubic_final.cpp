// cubic_final.cpp — CM Point Counting for y²=x³+D (disc=-3)
// Algorithm: Cornacchia + point verification
// Complexity: O(√p) Cornacchia + O(log² p) point check = O(√p + log³ p)
// 
// 1. Cornacchia: p = s²+st+t² → primary (A,B) → 6 candidates for a_p
// 2. Find random point P on E(Fp)
// 3. For each candidate c: test if [p+1-c]P = O (point at infinity)
// 4. The correct c is the one that passes
//
// g++ -O3 -march=native -std=c++17 -o cubic_final.exe cubic_final.cpp
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

// ═══════════════════════════════════════════════════════
// CORNACCHIA + PRIMARY
// ═══════════════════════════════════════════════════════

struct EisInt { i64 A, B; };

EisInt cornacchia_primary(i64 p) {
    i64 lim = (i64)floor(sqrt((double)p));
    for (i64 s = 0; s <= lim; s++) {
        i64 disc = 4 * p - 3 * s * s;
        if (disc < 0) break;
        i64 sd = (i64)round(sqrt((double)disc));
        if (sd * sd == disc && (-s + sd) % 2 == 0) {
            i64 t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t == p) {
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
            }
        }
    }
    return {0, 0};
}

// ═══════════════════════════════════════════════════════
// ELLIPTIC CURVE POINT ARITHMETIC in Fp (affine)
// ═══════════════════════════════════════════════════════

struct Point { i64 x, y; bool inf; };

Point point_dbl(Point P, i64 a, i64 p) {
    if (P.inf || P.y == 0) return {0, 0, true};
    // λ = (3x² + a) / (2y)
    i64 num = (i64)(((i128)3 * P.x % p * P.x + a) % p);
    if (num < 0) num += p;
    i64 den = (i64)((2 * (i128)P.y) % p);
    if (den < 0) den += p;
    i64 lam = (i64)(((i128)num * modinv(den, p)) % p);
    // x3 = λ² - 2x
    i64 x3 = (i64)(((i128)lam * lam - 2 * P.x) % p);
    if (x3 < 0) x3 += p;
    // y3 = λ(x - x3) - y
    i64 y3 = (i64)(((i128)lam * ((P.x - x3 + p) % p) - P.y) % p);
    if (y3 < 0) y3 += p;
    return {x3, y3, false};
}

Point point_add(Point P, Point Q, i64 a, i64 p) {
    if (P.inf) return Q; if (Q.inf) return P;
    if (P.x == Q.x) {
        if (P.y == Q.y) return point_dbl(P, a, p);
        return {0, 0, true}; // P = -Q
    }
    i64 dx = (Q.x - P.x + p) % p;
    i64 dy = (Q.y - P.y + p) % p;
    i64 lam = (i64)(((i128)dy * modinv(dx, p)) % p);
    i64 x3 = (i64)(((i128)lam * lam - P.x - Q.x) % p);
    if (x3 < 0) x3 += p;
    i64 y3 = (i64)(((i128)lam * ((P.x - x3 + p) % p) - P.y) % p);
    if (y3 < 0) y3 += p;
    return {x3, y3, false};
}

Point point_mul(i64 n, Point P, i64 a, i64 p) {
    if (n == 0) return {0, 0, true};
    if (n < 0) { P.y = (p - P.y) % p; n = -n; }
    Point R = {0, 0, true};
    while (n > 0) {
        if (n & 1) R = point_add(R, P, a, p);
        P = point_dbl(P, a, p);
        n >>= 1;
    }
    return R;
}

// ═══════════════════════════════════════════════════════
// FIND A RANDOM POINT on y²=x³+D over Fp
// ═══════════════════════════════════════════════════════

Point find_point(i64 D, i64 p) {
    D = ((D % p) + p) % p;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + D) % p);
        if (rhs == 0) continue; // skip order-2 points
        if (powmod(rhs, (p - 1) / 2, p) == 1) {
            // rhs is QR, compute sqrt
            i64 y;
            if (p % 4 == 3) {
                y = powmod(rhs, (p + 1) / 4, p);
            } else {
                // Tonelli-Shanks
                i64 Q = p - 1, S = 0;
                while (Q % 2 == 0) { Q /= 2; S++; }
                i64 z = 2;
                while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
                i64 M = S, c = powmod(z, Q, p);
                i64 t = powmod(rhs, Q, p), R = powmod(rhs, (Q + 1) / 2, p);
                while (t != 1) {
                    i64 i = 1, tmp = (i64)(((i128)t * t) % p);
                    while (tmp != 1) { tmp = (i64)(((i128)tmp * tmp) % p); i++; }
                    i64 b = c;
                    for (i64 j = 0; j < M - i - 1; j++) b = (i64)(((i128)b * b) % p);
                    M = i; c = (i64)(((i128)b * b) % p);
                    t = (i64)(((i128)t * c) % p);
                    R = (i64)(((i128)R * b) % p);
                }
                y = R;
            }
            return {x, y, false};
        }
    }
    return {0, 0, true}; // shouldn't happen
}

// ═══════════════════════════════════════════════════════
// CM POINT COUNTING: O(√p + log³ p)
// ═══════════════════════════════════════════════════════

i64 cm_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0; // B1: a_p = 0

    // Cornacchia
    EisInt pi = cornacchia_primary(p);
    if (pi.A == 0 && pi.B == 0) return 0;

    i64 A = pi.A, B = pi.B;

    // 6 candidates (3 absolute values × 2 signs)
    i64 candidates[6] = {
        B - 2*A,      // -Tr(π)
        2*A - B,      // +Tr(π)
        A + B,         // -Tr(ωπ)
        -(A + B),      // +Tr(ωπ)
        A - 2*B,       // -Tr(ω²π)
        2*B - A        // +Tr(ω²π)
    };

    // Filter by Hasse bound: |a_p| ≤ 2√p
    i64 hasse = 2 * (i64)ceil(sqrt((double)p));
    vector<i64> valid;
    for (int i = 0; i < 6; i++) {
        if (abs(candidates[i]) <= hasse) {
            // Check not duplicate
            bool dup = false;
            for (i64 v : valid) if (v == candidates[i]) { dup = true; break; }
            if (!dup) valid.push_back(candidates[i]);
        }
    }

    if (valid.size() == 1) return valid[0];

    // Find a point on the curve
    Point P = find_point(D, p);
    if (P.inf) return 0;

    // Test each candidate: [p+1-c]P should be O
    vector<i64> passed;
    for (i64 c : valid) {
        i64 N = p + 1 - c;
        Point R = point_mul(N, P, 0, p); // a=0 for y²=x³+D
        if (R.inf) passed.push_back(c);
    }

    if (passed.size() == 1) return passed[0];

    // Multiple passed → use another point
    if (passed.size() > 1) {
        // Try a second point
        for (i64 x = P.x + 1; x < p; x++) {
            i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
            if (rhs == 0 || powmod(rhs, (p - 1) / 2, p) != 1) continue;
            i64 y;
            if (p % 4 == 3) y = powmod(rhs, (p + 1) / 4, p);
            else continue; // skip complex sqrt for simplicity
            Point P2 = {x, y, false};

            vector<i64> passed2;
            for (i64 c : passed) {
                Point R = point_mul(p + 1 - c, P2, 0, p);
                if (R.inf) passed2.push_back(c);
            }
            if (passed2.size() == 1) return passed2[0];
            if (passed2.size() > 0) passed = passed2;
        }
        // Fallback: return first
        return passed[0];
    }

    return 0; // shouldn't reach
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

// ═══════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════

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
    printf("║  CM POINT COUNTING: Cornacchia + Point Verification            ║\n");
    printf("║  For y²=x³+D (disc=-3): O(√p + log³ p) vs O(p) brute-force  ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
    printf("  MAX_P = %lld\n\n", MAX_P);

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    for (auto& curve : curves) {
        printf("── %s ──\n", curve.name);
        auto T0 = chrono::high_resolution_clock::now();
        i64 ok = 0, fail = 0, total = 0, skip = 0;
        double cm_ms = 0, brute_ms = 0;

        for (i64 p = 5; p <= MAX_P; p++) {
            if (!isp[p] || p == 3) continue;
            if ((27 * curve.D * curve.D) % p == 0) continue;

            if (p % 3 == 2) { skip++; continue; } // auto-zero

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

            if (total % 1000 == 0 && total > 0) {
                fprintf(stderr, "  %s: %lld tested (%lld ok, %lld fail)\n",
                        curve.name, total, ok, fail);
            }
        }

        auto T1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(T1 - T0).count();

        printf("  Resultado: %lld/%lld ✓  (%lld auto-zero p≡2 mod 3)\n", ok, total, skip);
        if (fail > 0) printf("  ✗ %lld FALHAS\n", fail);
        else printf("  ✓ ZERO falhas — CM ≡ brute-force\n");
        printf("  Tempo: %.2fs (cm: %.3fms avg, brute: %.3fms avg)\n",
               elapsed, total > 0 ? cm_ms/total : 0, total > 0 ? brute_ms/total : 0);
        if (total > 0 && cm_ms > 0)
            printf("  Speedup: %.0f× vs brute-force\n", brute_ms / cm_ms);
        printf("\n");
    }

    return 0;
}
