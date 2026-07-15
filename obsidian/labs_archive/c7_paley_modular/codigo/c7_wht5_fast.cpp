#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <chrono>
#include <cstring>
#include <string>
#include <map>
#include <iomanip>
#include <omp.h>

using namespace std;

// Modpow
long long modpow(long long base, long long exp, long long mod) {
    base = ((base % mod) + mod) % mod;
    long long result = 1;
    base = base % mod;
    while (exp > 0) {
        if (exp & 1) result = (result * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return result;
}

// Global structures for orbits
const int N = 1 << 20;
vector<int> orbitOf(N, -1);
vector<int> orbitSizes;
vector<int> orbitReps;
int numOrbits = 0;

const int EDGE_PAIRS[10][2] = {
    {0, 1}, {0, 2}, {0, 3}, {0, 4},
    {1, 2}, {1, 3}, {1, 4},
    {2, 3}, {2, 4},
    {3, 4}
};

void computeS5Orbits() {
    int pairToIdx[25];
    memset(pairToIdx, 0, sizeof(pairToIdx));
    for (int idx = 0; idx < 10; idx++) {
        int a = EDGE_PAIRS[idx][0];
        int b = EDGE_PAIRS[idx][1];
        pairToIdx[a * 5 + b] = 10 + idx;
    }

    auto computeBitMap = [&](const vector<int>& sigma) {
        vector<int> bm(20);
        for (int i = 0; i < 5; i++) {
            bm[2 * i] = 2 * sigma[i];
            bm[2 * i + 1] = 2 * sigma[i] + 1;
        }
        for (int e = 0; e < 10; e++) {
            int i = EDGE_PAIRS[e][0];
            int j = EDGE_PAIRS[e][1];
            int si = sigma[i], sj = sigma[j];
            int ni = min(si, sj), nj = max(si, sj);
            bm[10 + e] = pairToIdx[ni * 5 + nj];
        }
        return bm;
    };

    vector<int> gen1 = computeBitMap({1, 2, 3, 4, 0});
    vector<int> gen2 = computeBitMap({1, 0, 2, 3, 4});

    auto applyPerm = [&](int s, const vector<int>& bm) {
        int r = 0;
        for (int i = 0; i < 20; i++) {
            if (s & (1 << i)) r |= (1 << bm[i]);
        }
        return r;
    };

    vector<int> table1(N);
    vector<int> table2(N);
    for (int s = 0; s < N; s++) {
        table1[s] = applyPerm(s, gen1);
        table2[s] = applyPerm(s, gen2);
    }

    vector<int> queue_vec;
    queue_vec.reserve(120);

    for (int s = 0; s < N; s++) {
        if (orbitOf[s] != -1) continue;
        queue_vec.clear();
        queue_vec.push_back(s);
        orbitOf[s] = numOrbits;
        
        int front = 0;
        int minRep = s;
        while (front < (int)queue_vec.size()) {
            int cur = queue_vec[front++];
            if (cur < minRep) minRep = cur;
            int n1 = table1[cur];
            int n2 = table2[cur];
            if (orbitOf[n1] == -1) { orbitOf[n1] = numOrbits; queue_vec.push_back(n1); }
            if (orbitOf[n2] == -1) { orbitOf[n2] = numOrbits; queue_vec.push_back(n2); }
        }
        orbitSizes.push_back(queue_vec.size());
        orbitReps.push_back(minRep);
        numOrbits++;
    }
}

vector<double> computeSignatureCounts(int p) {
    // 1. Build Legendre symbol table
    vector<int> chi(p, 0);
    for (int x = 1; x < p; x++) {
        chi[x] = (modpow(x, (p - 1) / 2, p) == p - 1) ? -1 : 1;
    }

    // 2. V = {2, ..., p-1}
    vector<int> V;
    for (int i = 2; i < p; i++) V.push_back(i);
    int n = V.size();
    const int* V_ptr = V.data();

    // 3. Vertex type: 2 bits per element
    vector<uint8_t> vertexType(p, 0);
    for (int v = 2; v < p; v++) {
        vertexType[v] = (chi[v] == -1 ? 1 : 0) | ((chi[v - 1] == -1 ? 1 : 0) << 1);
    }
    const uint8_t* vertexType_ptr = vertexType.data();

    // 4. chiDiffBit
    vector<uint8_t> chiDiffBit(p * p, 0);
    for (int a = 0; a < p; a++) {
        int aOff = a * p;
        for (int b = 0; b < p; b++) {
            if (a != b) {
                chiDiffBit[aOff + b] = (chi[(a - b + p) % p] == -1 ? 1 : 0);
            }
        }
    }
    const uint8_t* chiDiffBit_ptr = chiDiffBit.data();

    vector<int> global_sigCount(N, 0);

    #pragma omp parallel
    {
        vector<int> local_sigCount(N, 0);
        int* local_sigCount_ptr = local_sigCount.data();
        
        vector<int> combinedXY(p, 0);
        int* combinedXY_ptr = combinedXY.data();
        
        vector<int> combinedXYZ(p, 0);
        int* combinedXYZ_ptr = combinedXYZ.data();

        #pragma omp for schedule(dynamic)
        for (int xi = 0; xi < n; xi++) {
            int x = V_ptr[xi];
            int xOff = x * p;
            int sig_x = vertexType_ptr[x];

            for (int yi = 0; yi < n; yi++) {
                if (yi == xi) continue;
                int y = V_ptr[yi];
                int yOff = y * p;
                int sig_xy = sig_x | (vertexType_ptr[y] << 2) | (chiDiffBit_ptr[xOff + y] << 10);

                for (int i = 0; i < n; i++) {
                    int v = V_ptr[i];
                    combinedXY_ptr[v] = (vertexType_ptr[v] << 8) | (chiDiffBit_ptr[xOff + v] << 13) | (chiDiffBit_ptr[yOff + v] << 16);
                }

                for (int zi = 0; zi < n; zi++) {
                    if (zi == xi || zi == yi) continue;
                    int z = V_ptr[zi];
                    int zOff = z * p;
                    int sig_xyz = sig_xy | (vertexType_ptr[z] << 4) | (chiDiffBit_ptr[xOff + z] << 11) | (chiDiffBit_ptr[yOff + z] << 14);

                    for (int i = 0; i < n; i++) {
                        int v = V_ptr[i];
                        combinedXYZ_ptr[v] = combinedXY_ptr[v] | (chiDiffBit_ptr[zOff + v] << 18);
                    }

                    for (int wi = 0; wi < n; wi++) {
                        if (wi == xi || wi == yi || wi == zi) continue;
                        int w = V_ptr[wi];
                        int wOff = w * p;
                        int partial = sig_xyz | (vertexType_ptr[w] << 6)
                            | (chiDiffBit_ptr[xOff + w] << 12)
                            | (chiDiffBit_ptr[yOff + w] << 15)
                            | (chiDiffBit_ptr[zOff + w] << 17);

                        for (int vi = 0; vi < n; vi++) {
                            int v = V_ptr[vi];
                            local_sigCount_ptr[partial | combinedXYZ_ptr[v] | (chiDiffBit_ptr[wOff + v] << 19)]++;
                        }

                        local_sigCount_ptr[partial | combinedXYZ_ptr[x] | (chiDiffBit_ptr[wOff + x] << 19)]--;
                        local_sigCount_ptr[partial | combinedXYZ_ptr[y] | (chiDiffBit_ptr[wOff + y] << 19)]--;
                        local_sigCount_ptr[partial | combinedXYZ_ptr[z] | (chiDiffBit_ptr[wOff + z] << 19)]--;
                        local_sigCount_ptr[partial | combinedXYZ_ptr[w] | (chiDiffBit_ptr[wOff + w] << 19)]--;
                    }
                }
            }
        }

        #pragma omp critical
        {
            for (int s = 0; s < N; s++) {
                global_sigCount[s] += local_sigCount_ptr[s];
            }
        }
    }

    // Convert to double for Walsh-Hadamard
    vector<double> global_double(N);
    for (int s = 0; s < N; s++) {
        global_double[s] = (double)global_sigCount[s];
    }
    return global_double;
}

void walshHadamardTransform(vector<double>& f) {
    for (int h = 1; h < N; h <<= 1) {
        for (int i = 0; i < N; i += h << 1) {
            for (int j = i; j < i + h; j++) {
                double x = f[j];
                double y = f[j + h];
                f[j] = x + y;
                f[j + h] = x - y;
            }
        }
    }
}

vector<double> computeOrbitSums(const vector<double>& T) {
    vector<double> sums(numOrbits, 0.0);
    for (int s = 0; s < N; s++) {
        sums[orbitOf[s]] += T[s];
    }
    return sums;
}

int main(int argc, char* argv[]) {
    if (argc < 2) {
        cerr << "Usage: " << argv[0] << " <prime_p>" << endl;
        return 1;
    }
    
    int p = stoi(argv[1]);
    
    auto t0 = chrono::high_resolution_clock::now();
    
    // Step 1: Compute S5 orbits
    computeS5Orbits();
    
    // Step 2: Compute signatures
    vector<double> sigCount = computeSignatureCounts(p);
    
    // Step 3: Walsh-Hadamard
    walshHadamardTransform(sigCount);
    
    // Step 4: Sum in orbits
    vector<double> orbSums = computeOrbitSums(sigCount);
    
    auto t1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration_cast<chrono::milliseconds>(t1 - t0).count() / 1000.0;
    
    // Print timing info to stderr to avoid messing up JSON output
    cerr << "p=" << p << " completed in " << fixed << setprecision(3) << elapsed << "s" << endl;
    
    // Output JSON to stdout
    cout << "{" << endl;
    cout << "  \"p\": " << p << "," << endl;
    cout << "  \"elapsed\": " << elapsed << "," << endl;
    cout << "  \"orbitSums\": {" << endl;
    
    bool first = true;
    for (int oi = 0; oi < numOrbits; oi++) {
        if (orbSums[oi] != 0.0) {
            if (!first) cout << "," << endl;
            // Write key format "oi_rep0xrep_szsz"
            cout << "    \"" << oi << "_rep0x" << hex << orbitReps[oi] << "_sz" << dec << orbitSizes[oi] << "\": " << fixed << setprecision(1) << orbSums[oi];
            first = false;
        }
    }
    cout << endl << "  }" << endl;
    cout << "}" << endl;
    
    return 0;
}
