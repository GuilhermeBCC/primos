#pragma GCC optimize("O3")
#pragma GCC target("avx2,bmi2,fma")

#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <string>

using namespace std;

// Fast modular exponentiation
long long modpow(long long base, long long exp, long long mod) {
    base = ((base % mod) + mod) % mod;
    long long result = 1;
    while (exp > 0) {
        if (exp & 1) result = (__int128)result * base % mod;
        base = (__int128)base * base % mod;
        exp >>= 1;
    }
    return result;
}

// Gaussian decomposition p = a^2 + b^2
struct Gaussian {
    int a, b, u;
};

Gaussian gaussianDecomp(int p) {
    for (int a = 1; a * a < p; a++) {
        int rem = p - a * a;
        int b = round(sqrt(rem));
        if (b * b == rem) {
            int final_a = a;
            int final_b = b;
            if (final_a % 2 == 0 && final_b % 2 == 1) swap(final_a, final_b);
            if (final_a % 2 == 0) continue;
            return { final_a, final_b, final_a * final_a - final_b * final_b };
        }
    }
    return { 0, 0, 0 };
}

int main(int argc, char* argv[]) {
    if (argc < 2) {
        cerr << "Usage: " << argv[0] << " <prime>" << endl;
        return 1;
    }
    int p = stoi(argv[1]);
    
    auto t0 = chrono::high_resolution_clock::now();
    
    // Legendre symbol table
    vector<int> chi(p, 0);
    for (int x = 1; x < p; x++) {
        long long val = modpow(x, (p - 1) / 2, p);
        chi[x] = (val == p - 1) ? -1 : 1;
    }
    
    // Find non-residue for F_{p^2}
    int nr = 2;
    while (chi[nr] != -1) nr++;
    
    // Precompute squares and sqnr
    vector<int> sq(p, 0);
    vector<int> sqnr(p, 0);
    for (int i = 0; i < p; i++) {
        sq[i] = (i * i) % p;
        sqnr[i] = (i * i * nr) % p;
    }
    
    // Genus-1 Frobenius traces
    vector<int> ax(p, 0);
    for (int x = 2; x < p; x++) {
        int sum = 0;
        for (int z = 0; z < p; z++) {
            int val = (z * (z - 1) % p) * (z - x + p) % p;
            sum += chi[val];
        }
        ax[x] = -sum;
    }
    
    // T5
    long long M2tw = 0;
    for (int x = 2; x < p; x++) {
        M2tw += chi[x] * ax[x] * ax[x];
    }
    long long T5 = M2tw + (p - 3);
    
    // 2D Precomputed lookup table for diff_chi
    // diff_chi[w0][w1] is stored such that w1 is in the second dimension (columns)
    // for fast sequential access in the inner loop.
    int diff_chi[300][300];
    for (int w0 = 0; w0 < p; w0++) {
        for (int w1 = 0; w1 < p; w1++) {
            int val = (sq[w0] - sqnr[w1] + p * p) % p;
            diff_chi[w0][w1] = chi[val];
        }
    }
    
    // Precompute w0 - 1 lookup table
    int w0_m1[300];
    for (int w0 = 0; w0 < p; w0++) {
        w0_m1[w0] = (w0 - 1 + p) % p;
    }
    
    // Candidate sums over triples
    long long S_a1 = 0;
    long long S_a2 = 0;
    long long S_chi_a1 = 0;
    long long S_chi_a2 = 0;
    long long S_edge_a1 = 0;
    long long S_edge_a2 = 0;
    long long S_vert_a1 = 0;
    long long S_vert_a2 = 0;
    long long S_chi3_a1 = 0;
    long long S_chi3_a2 = 0;
    long long S_a1a2 = 0;
    long long S_chi_a1a2 = 0;
    
    // Non-linear sums over triples
    long long S_a2_sq = 0;
    long long S_chi_a2_sq = 0;
    long long S_a1_sq_a2 = 0;
    long long S_chi_a1_sq_a2 = 0;
    long long S_a1_quad = 0;
    long long S_chi_a1_quad = 0;

    // New a1 non-linear sums
    long long S_a1_sq = 0;
    long long S_chi_a1_sq = 0;
    long long S_a1_cube = 0;
    long long S_chi_a1_cube = 0;
    
    long long tripleCount = 0;
    
    // Temporary index arrays
    int x_mw0[300];
    int y_mw0[300];
    int z_mw0[300];
    
    for (int x = 2; x < p; x++) {
        int cx = chi[x];
        for (int y = x + 1; y < p; y++) {
            int cy = chi[y];
            int cxy = chi[((x - y) % p + p) % p];
            for (int z = y + 1; z < p; z++) {
                int cz = chi[z];
                int cxz = chi[((x - z) % p + p) % p];
                int cyz = chi[((y - z) % p + p) % p];
                
                // Genus-2 trace (a1)
                int a1 = 0;
                for (int w = 0; w < p; w++) {
                    int val = (w * (w - 1) % p) * (x - w + p) % p * (y - w + p) % p * (z - w + p) % p;
                    a1 += chi[val];
                }
                a1 = -a1;
                
                // Fill lookup indices for this triple
                for (int w0 = 0; w0 < p; w0++) {
                    x_mw0[w0] = (x - w0 + p) % p;
                    y_mw0[w0] = (y - w0 + p) % p;
                    z_mw0[w0] = (z - w0 + p) % p;
                }
                
                // F_{p^2} sum_fp2 with swapped loop order for row-major cache friendliness and vectorization
                int sum_fp2 = 0;
                for (int w0 = 0; w0 < p; w0++) {
                    int w0_m1_val = w0_m1[w0];
                    int x_mw0_val = x_mw0[w0];
                    int y_mw0_val = y_mw0[w0];
                    int z_mw0_val = z_mw0[w0];
                    
                    // Inner loop over w1 is cache friendly and gets vectorized!
                    for (int w1 = 0; w1 < p; w1++) {
                        sum_fp2 += diff_chi[w0][w1] * 
                                   diff_chi[w0_m1_val][w1] * 
                                   diff_chi[x_mw0_val][w1] * 
                                   diff_chi[y_mw0_val][w1] * 
                                   diff_chi[z_mw0_val][w1];
                    }
                }
                
                int a2 = (a1 * a1 + sum_fp2) / 2;
                
                long long a1_sq = (long long)a1 * a1;
                long long a2_sq = (long long)a2 * a2;
                long long a1_quad = a1_sq * a1_sq;
                
                long long a1_cube = a1_sq * a1;

                S_a1 += a1;
                S_a2 += a2;
                S_chi_a1 += cx * a1;
                S_chi_a2 += cx * a2;
                S_edge_a1 += cxy * cxz * cyz * a1;
                S_edge_a2 += cxy * cxz * cyz * a2;
                S_vert_a1 += (cx + cy + cz) * a1;
                S_vert_a2 += (cx + cy + cz) * a2;
                S_chi3_a1 += cx * cy * cz * a1;
                S_chi3_a2 += cx * cy * cz * a2;
                S_a1a2 += a1 * a2;
                S_chi_a1a2 += cx * a1 * a2;
                
                // Accumulate non-linear terms
                S_a2_sq += a2_sq;
                S_chi_a2_sq += cx * a2_sq;
                S_a1_sq_a2 += a1_sq * a2;
                S_chi_a1_sq_a2 += cx * a1_sq * a2;
                S_a1_quad += a1_quad;
                S_chi_a1_quad += cx * a1_quad;

                // New a1 non-linear terms
                S_a1_sq += a1_sq;
                S_chi_a1_sq += cx * a1_sq;
                S_a1_cube += a1_cube;
                S_chi_a1_cube += cx * a1_cube;
                
                tripleCount++;
            }
        }
    }
    
    auto t1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration_cast<chrono::milliseconds>(t1 - t0).count() / 1000.0;
    
    Gaussian g = gaussianDecomp(p);
    
    // Output as clean JSON string
    cout << "{" << endl;
    cout << "  \"p\": " << p << "," << endl;
    cout << "  \"u\": " << g.u << "," << endl;
    cout << "  \"a\": " << g.a << "," << endl;
    cout << "  \"b\": " << g.b << "," << endl;
    cout << "  \"T5\": " << T5 << "," << endl;
    cout << "  \"M2tw\": " << M2tw << "," << endl;
    cout << "  \"S_a1\": " << S_a1 << "," << endl;
    cout << "  \"S_a2\": " << S_a2 << "," << endl;
    cout << "  \"S_chi_a1\": " << S_chi_a1 << "," << endl;
    cout << "  \"S_chi_a2\": " << S_chi_a2 << "," << endl;
    cout << "  \"S_edge_a1\": " << S_edge_a1 << "," << endl;
    cout << "  \"S_edge_a2\": " << S_edge_a2 << "," << endl;
    cout << "  \"S_vert_a1\": " << S_vert_a1 << "," << endl;
    cout << "  \"S_vert_a2\": " << S_vert_a2 << "," << endl;
    cout << "  \"S_chi3_a1\": " << S_chi3_a1 << "," << endl;
    cout << "  \"S_chi3_a2\": " << S_chi3_a2 << "," << endl;
    cout << "  \"S_a1a2\": " << S_a1a2 << "," << endl;
    cout << "  \"S_chi_a1a2\": " << S_chi_a1a2 << "," << endl;
    cout << "  \"S_a2_sq\": " << S_a2_sq << "," << endl;
    cout << "  \"S_chi_a2_sq\": " << S_chi_a2_sq << "," << endl;
    cout << "  \"S_a1_sq_a2\": " << S_a1_sq_a2 << "," << endl;
    cout << "  \"S_chi_a1_sq_a2\": " << S_chi_a1_sq_a2 << "," << endl;
    cout << "  \"S_a1_quad\": " << S_a1_quad << "," << endl;
    cout << "  \"S_chi_a1_quad\": " << S_chi_a1_quad << "," << endl;
    cout << "  \"S_a1_sq\": " << S_a1_sq << "," << endl;
    cout << "  \"S_chi_a1_sq\": " << S_chi_a1_sq << "," << endl;
    cout << "  \"S_a1_cube\": " << S_a1_cube << "," << endl;
    cout << "  \"S_chi_a1_cube\": " << S_chi_a1_cube << "," << endl;
    cout << "  \"triples\": " << tripleCount << "," << endl;
    cout << "  \"elapsed_s\": " << elapsed << endl;
    cout << "}" << endl;
    
    return 0;
}
