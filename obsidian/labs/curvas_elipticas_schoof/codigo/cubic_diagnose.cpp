// cubic_diagnose.cpp — Find the correct formula by brute-forcing all sign/k conventions
// g++ -O3 -march=native -std=c++17 -o cubic_diagnose.exe cubic_diagnose.cpp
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

struct Eisenstein { i64 s, t; bool ok; };
Eisenstein cornacchia_brute(i64 p) {
    i64 lim = (i64)floor(sqrt((double)p));
    for (i64 s = 0; s <= lim; s++) {
        i64 disc = 4 * p - 3 * s * s;
        if (disc < 0) break;
        i64 sd = (i64)round(sqrt((double)disc));
        if (sd * sd == disc && (-s + sd) % 2 == 0) {
            i64 t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t == p) return {s, t, true};
        }
    }
    return {0, 0, false};
}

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

i64 count_ap(i64 D, i64 p) {
    i64 N = 1;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
        if (rhs == 0) N++; else if (powmod(rhs, (p - 1) / 2, p) == 1) N += 2;
    }
    return p + 1 - N;
}

int main() {
    i64 D = 7;  // secp256k1
    i64 MAX_P = 5000;

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    // 12 formula variants:
    //   sign ∈ {+1, -1}
    //   k_map ∈ {direct, swapped}  (ω_p vs ω_p² for k=1)
    //   trace_sign ∈ {Tr, -Tr}
    // Total: 2 × 2 × ... but let me just enumerate all 6 possible outputs

    // For each prime, compute all 6 possible a_p values from (A,B)
    // and see which one matches, tracking the pattern

    // Counters for each formula variant
    // variant i: for k=0,1,2 use formulas[i][k]
    // formulas: B-2A, A-2B, A+B (the 3 trace values with different signs)
    int counters[12] = {0}; // 12 = 6 formulas × 2 (negate or not)
    int total = 0;

    printf("p\ta_p\tA\tB\tk(wp)\tk(wp2)\tmatch\n");

    for (i64 p = 7; p <= MAX_P; p++) {
        if (!isp[p] || p % 3 != 1) continue;
        if ((27 * D * D) % p == 0) continue;

        auto e = cornacchia_brute(p);
        if (!e.ok) continue;
        EisInt pi = find_primary(e.s, e.t);
        i64 A = pi.A, B = pi.B;
        i64 ap_real = count_ap(D, p);

        // Compute omega_p = -A * B^{-1} mod p
        i64 Bmod = ((B % p) + p) % p;
        i64 Amod = ((A % p) + p) % p;
        i64 omega_p = (p - Amod) % p;
        omega_p = (i64)(((i128)omega_p * modinv(Bmod, p)) % p);
        i64 omega_p2 = (i64)(((i128)omega_p * omega_p) % p);

        // Verify omega_p
        i64 chk = (i64)(((i128)omega_p * omega_p % p + omega_p + 1) % p);
        if (chk != 0) { printf("omega_p FAIL p=%lld\n", p); continue; }

        // D^{(p-1)/3} mod p
        i64 r = powmod(((D % p) + p) % p, (p - 1) / 3, p);

        // Determine k for BOTH choices of omega
        int k_wp = -1, k_wp2 = -1;
        if (r == 1)         { k_wp = 0; k_wp2 = 0; }
        else if (r == omega_p)  { k_wp = 1; k_wp2 = 2; }
        else if (r == omega_p2) { k_wp = 2; k_wp2 = 1; }

        // The 6 possible a_p values (3 magnitudes × 2 signs)
        i64 vals[6] = {
            B - 2*A,      // k=0, -Tr
            A - 2*B,      // k=1, -Tr
            A + B,         // k=2, -Tr
            2*A - B,       // k=0, +Tr
            2*B - A,       // k=1, +Tr
            -(A + B)       // k=2, +Tr
        };

        // Find which value matches
        int match = -1;
        for (int i = 0; i < 6; i++) if (vals[i] == ap_real) { match = i; break; }

        // Now check which formula variant works
        // Variant 0: k=k_wp, sign=-Tr   → vals[k_wp]
        // Variant 1: k=k_wp, sign=+Tr   → vals[k_wp+3]
        // Variant 2: k=k_wp2, sign=-Tr  → vals[k_wp2]
        // Variant 3: k=k_wp2, sign=+Tr  → vals[k_wp2+3]
        if (k_wp >= 0) {
            if (vals[k_wp] == ap_real)     counters[0]++;
            if (vals[k_wp + 3] == ap_real) counters[1]++;
            if (vals[k_wp2] == ap_real)    counters[2]++;
            if (vals[k_wp2 + 3] == ap_real) counters[3]++;
        }
        total++;

        if (total <= 30) {
            printf("%lld\t%lld\t%lld\t%lld\t%d\t%d\t%d\n",
                   p, ap_real, A, B, k_wp, k_wp2, match);
        }
    }

    printf("\n═══ RESULTS (D=%lld, %d primes p≡1 mod 3 up to %lld) ═══\n", D, total, MAX_P);
    printf("  Variant 0 (k=k_wp,  -Tr): %d/%d (%.1f%%)\n", counters[0], total, 100.0*counters[0]/total);
    printf("  Variant 1 (k=k_wp,  +Tr): %d/%d (%.1f%%)\n", counters[1], total, 100.0*counters[1]/total);
    printf("  Variant 2 (k=k_wp2, -Tr): %d/%d (%.1f%%)\n", counters[2], total, 100.0*counters[2]/total);
    printf("  Variant 3 (k=k_wp2, +Tr): %d/%d (%.1f%%)\n", counters[3], total, 100.0*counters[3]/total);

    return 0;
}
