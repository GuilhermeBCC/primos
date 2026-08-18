// cubic_diagnose2.cpp — Comprehensive: test BOTH prime ideals above p
// g++ -O3 -march=native -std=c++17 -o cubic_diagnose2.exe cubic_diagnose2.cpp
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

// Find ALL primary elements of norm p (one per ideal)
void find_primaries(i64 p, EisInt out[2], int& count) {
    count = 0;
    i64 lim = (i64)ceil(sqrt((double)p * 4.0 / 3.0));
    for (i64 s = 0; s <= lim && count < 2; s++) {
        i64 disc = 4 * p - 3 * s * s;
        if (disc < 0) break;
        i64 sd = (i64)round(sqrt((double)disc));
        if (sd * sd != disc) continue;
        if ((-s + sd) % 2 != 0) continue;
        i64 t = (-s + sd) / 2;
        if (t < 0) continue;
        if (s * s + s * t + t * t != p) continue;

        // Raw π = (s+t) + t·ω
        i64 rawA = s + t, rawB = t;
        // Find primary among 6 associates
        EisInt assocs[6] = {
            {rawA, rawB}, {-rawA, -rawB},
            {-rawB, rawA - rawB}, {rawB, rawB - rawA},
            {rawB - rawA, -rawA}, {rawA - rawB, rawA}
        };
        for (auto& a : assocs) {
            i64 am = ((a.A % 3) + 3) % 3, bm = ((a.B % 3) + 3) % 3;
            if (am == 2 && bm == 0) {
                // Check not duplicate
                bool dup = false;
                for (int i = 0; i < count; i++)
                    if (out[i].A == a.A && out[i].B == a.B) { dup = true; break; }
                if (!dup && count < 2) out[count++] = a;
                break;
            }
        }

        // Also try conjugate: s - tω = s + t(-1-ω) = (s-t) + (-t)ω... wait
        // Conjugate of (s+t)+tω is (s+t)+tω̄ = (s+t)+t(-1-ω) = s + (-t)ω = s-tω
        // This has rawA = s, rawB = -t
        rawA = s; rawB = -t;
        EisInt assocs2[6] = {
            {rawA, rawB}, {-rawA, -rawB},
            {-rawB, rawA - rawB}, {rawB, rawB - rawA},
            {rawB - rawA, -rawA}, {rawA - rawB, rawA}
        };
        for (auto& a : assocs2) {
            i64 am = ((a.A % 3) + 3) % 3, bm = ((a.B % 3) + 3) % 3;
            if (am == 2 && bm == 0) {
                bool dup = false;
                for (int i = 0; i < count; i++)
                    if (out[i].A == a.A && out[i].B == a.B) { dup = true; break; }
                if (!dup && count < 2) out[count++] = a;
                break;
            }
        }
    }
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
    i64 D = 7;
    i64 MAX_P = 3000;

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    // For each of the 2 primaries × 6 formulas = 12 combinations,
    // count how many times each gives correct a_p
    // Formula i (for primary A,B):
    //   0: -(2A-B)  1: (A+B)  2: -(2B-A)  = -Tr(ω^k π), k=0,1,2
    //   3: (2A-B)   4: -(A+B) 5: (2B-A)   = +Tr(ω^k π), k=0,1,2

    int counters[2][6] = {}; // [ideal][formula]
    int total = 0;

    // Also track: for each (ideal, cubic_residue_k) → which formula index
    int detailed[2][3][6] = {}; // [ideal][k][formula]

    for (i64 p = 7; p <= MAX_P; p++) {
        if (!isp[p] || p % 3 != 1) continue;
        if ((27 * D * D) % p == 0) continue;

        i64 ap = count_ap(D, p);
        EisInt prims[2]; int nprims;
        find_primaries(p, prims, nprims);
        if (nprims < 2) continue;

        i64 r = powmod(((D % p) + p) % p, (p - 1) / 3, p);
        total++;

        for (int id = 0; id < 2; id++) {
            i64 A = prims[id].A, B = prims[id].B;
            i64 vals[6] = {
                B - 2*A,      // 0: -Tr(π)         = -(2A-B)
                A + B,        // 1: -Tr(ωπ)        = A+B
                A - 2*B,      // 2: -Tr(ω²π)       = A-2B
                2*A - B,      // 3: +Tr(π)          = 2A-B
                -(A + B),     // 4: +Tr(ωπ)        = -(A+B)
                2*B - A       // 5: +Tr(ω²π)       = 2B-A
            };

            // Determine k from ω_p
            i64 Bmod = ((B % p) + p) % p, Amod = ((A % p) + p) % p;
            i64 omega_p = (i64)(((p - Amod) % p * modinv(Bmod, p)) % p);
            i64 omega_p2 = (i64)(((i128)omega_p * omega_p) % p);
            int k = -1;
            if (r == 1) k = 0;
            else if (r == omega_p) k = 1;
            else if (r == omega_p2) k = 2;

            for (int f = 0; f < 6; f++) {
                if (vals[f] == ap) {
                    counters[id][f]++;
                    if (k >= 0) detailed[id][k][f]++;
                }
            }
        }
    }

    printf("═══ RESULTS (D=%lld, %d primes, MAX_P=%lld) ═══\n\n", D, total, MAX_P);

    const char* fnames[6] = {"B-2A (-Tr)", "A+B (-Trω)", "A-2B (-Trω²)",
                              "2A-B (+Tr)", "-(A+B) (+Trω)", "2B-A (+Trω²)"};

    for (int id = 0; id < 2; id++) {
        printf("── Primary ideal %d ──\n", id);
        for (int f = 0; f < 6; f++)
            printf("  Formula %d [%s]: %d/%d (%.1f%%)\n",
                   f, fnames[f], counters[id][f], total, 100.0*counters[id][f]/total);
        printf("\n  Breakdown by cubic residue k:\n");
        for (int k = 0; k < 3; k++) {
            printf("    k=%d: ", k);
            for (int f = 0; f < 6; f++)
                if (detailed[id][k][f] > 0) printf("f%d=%d ", f, detailed[id][k][f]);
            printf("\n");
        }
        printf("\n");
    }

    // THE KEY TEST: for each (ideal, k), is there ONE formula that always works?
    printf("═══ CONSISTENCY CHECK ═══\n");
    for (int id = 0; id < 2; id++) {
        for (int k = 0; k < 3; k++) {
            int best = 0, bestF = -1, kTotal = 0;
            for (int f = 0; f < 6; f++) {
                kTotal += detailed[id][k][f];
                if (detailed[id][k][f] > best) { best = detailed[id][k][f]; bestF = f; }
            }
            kTotal /= 6; // each prime is counted 6 times? No, once per matching formula
            // Actually each prime matches exactly 1 formula, so kTotal = total for that k
            printf("  Ideal %d, k=%d: best formula=%d [%s] with %d hits\n",
                   id, k, bestF, bestF >= 0 ? fnames[bestF] : "?", best);
        }
    }

    return 0;
}
