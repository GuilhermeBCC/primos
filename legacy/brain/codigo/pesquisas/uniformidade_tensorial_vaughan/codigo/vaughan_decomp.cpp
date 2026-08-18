// vaughan_decomp.cpp — Decompõe S(chi) em Tipo I + Tipo II via Vaughan
// Verifica se termos Tipo I dominam (validaria caminho híbrido 2+4)
// Compile: g++ -O3 -march=native -o vaughan vaughan_decomp.cpp -lm
#include <cstdio>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <chrono>
using cd = std::complex<double>;
const double PI = acos(-1.0);
const int PRIMES[] = {2,3,5,7,11,13,17};
const int K_MAX = 7;

int main() {
    const int N = 50000;
    const int U = (int)cbrt((double)N); // ~37 (N^{1/3})
    const int V = U;
    
    printf("=== DECOMPOSICAO DE VAUGHAN: Tipo I vs Tipo II ===\n");
    printf("N=%d, U=V=%d\n\n", N, U);
    
    // 1. Compute mu(n) and Lambda(n)
    std::vector<int> mu(N+1, 1);
    std::vector<double> lambda(N+1, 0.0);
    std::vector<int> smallest_pf(N+1, 0);
    
    // Sieve for smallest prime factor
    for (int i = 2; i <= N; i++) {
        if (smallest_pf[i] == 0) {
            for (int j = i; j <= N; j += i)
                if (smallest_pf[j] == 0) smallest_pf[j] = i;
        }
    }
    // Compute mu
    for (int i = 2; i <= N; i++) {
        int n = i, cnt = 0;
        bool sqfree = true;
        while (n > 1) {
            int p = smallest_pf[n];
            int e = 0;
            while (n % p == 0) { n /= p; e++; }
            if (e > 1) { sqfree = false; break; }
            cnt++;
        }
        mu[i] = sqfree ? ((cnt % 2 == 0) ? 1 : -1) : 0;
    }
    // Compute Lambda
    for (int i = 2; i <= N; i++) {
        int p = smallest_pf[i], temp = i;
        while (temp % p == 0) temp /= p;
        if (temp == 1) lambda[i] = log((double)p);
    }
    
    // 2. Decompose: typeI[n] + typeII[n] = Lambda(n)
    // typeI_a[n] = sum_{d|n, d<=U} mu(d) * log(n/d)
    // typeI_b[n] = sum_{d|n, d>U} mu(d) * sum_{e|(n/d), e<=V} Lambda(e)  
    // typeII[n]  = sum_{d|n, d>U} mu(d) * sum_{e|(n/d), e>V} Lambda(e)
    
    std::vector<double> typeI(N+1, 0.0), typeII(N+1, 0.0);
    
    // typeI_a: for each d <= U with mu(d) != 0
    for (int d = 1; d <= U; d++) {
        if (mu[d] == 0) continue;
        for (int n = d; n <= N; n += d)
            typeI[n] += mu[d] * log((double)(n/d));
    }
    
    // typeI_b and typeII: for each d > U with mu(d) != 0
    // and each e with Lambda(e) > 0
    for (int d = U+1; d <= N; d++) {
        if (mu[d] == 0) continue;
        for (int e = 2; (long long)d*e <= N; e++) {
            if (lambda[e] == 0.0) continue;
            double contrib = mu[d] * lambda[e];
            long long de = (long long)d * e;
            bool eSmall = (e <= V);
            for (long long f = 1; de*f <= N; f++) {
                int idx = (int)(de * f);
                if (eSmall) typeI[idx] += contrib;
                else        typeII[idx] += contrib;
            }
        }
    }
    
    // Verify: typeI[n] + typeII[n] should equal Lambda(n)
    double maxerr = 0;
    for (int n = 2; n <= N; n++) {
        double err = fabs(typeI[n] + typeII[n] - lambda[n]);
        if (err > maxerr) maxerr = err;
    }
    printf("Verificacao: max|typeI+typeII - Lambda| = %.2e %s\n\n", 
           maxerr, maxerr < 1e-8 ? "(OK)" : "(ERRO!)");
    
    // 3. Energy analysis (without DFT, just norms)
    double E_total = 0, E_I = 0, E_II = 0;
    for (int n = 2; n <= N; n++) {
        E_total += lambda[n] * lambda[n];
        E_I += typeI[n] * typeI[n];
        E_II += typeII[n] * typeII[n];
    }
    printf("Energia L2 (soma dos quadrados dos pesos):\n");
    printf("  ||Lambda||^2  = %.1f\n", E_total);
    printf("  ||TypeI||^2   = %.1f  (%.1f%%)\n", E_I, 100*E_I/E_total);
    printf("  ||TypeII||^2  = %.1f  (%.1f%%)\n\n", E_II, 100*E_II/E_total);
    
    // 4. DFT-based C_k measurement for each component
    // Build character tables and dlog for k=3..7
    auto find_gen = [](int p) -> int {
        if (p == 2) return 1;
        int phi = p-1;
        std::vector<int> facs;
        int n = phi;
        for (int d = 2; d*d <= n; d++)
            if (n%d==0) { facs.push_back(d); while(n%d==0) n/=d; }
        if (n>1) facs.push_back(n);
        for (int g = 2; g < p; g++) {
            bool ok = true;
            for (int f : facs) {
                long long pw = 1;
                for (int i = 0; i < phi/f; i++) pw = pw*g%p;
                if (pw == 1) { ok = false; break; }
            }
            if (ok) return g;
        }
        return -1;
    };
    
    int dims[K_MAX];
    std::vector<int> dlogs[K_MAX];
    std::vector<std::vector<cd>> ctables(K_MAX);
    for (int i = 0; i < K_MAX; i++) {
        int p = PRIMES[i];
        dims[i] = p - 1;
        int g = find_gen(p);
        dlogs[i].assign(p, -1);
        if (p == 2) { dlogs[i][1] = 0; }
        else {
            long long pw = 1;
            for (int j = 0; j < p-1; j++) {
                dlogs[i][(int)pw] = j;
                pw = pw*g%p;
            }
        }
        int d = dims[i];
        ctables[i].resize(d*d);
        for (int j = 0; j < d; j++)
            for (int r = 0; r < d; r++)
                ctables[i][j*d+r] = std::polar(1.0, 2*PI*j*r/d);
    }
    
    printf("| k | C_k(Lambda) | C_k(TypeI) | C_k(TypeII) | Ratio I/II | Dominante |\n");
    printf("|---|-------------|------------|-------------|------------|----------|\n");
    
    for (int k = 3; k <= K_MAX; k++) {
        long long phi_pk = 1;
        for (int i = 0; i < k; i++) phi_pk *= dims[i];
        
        long long strides[K_MAX];
        strides[0] = 1;
        for (int i = 1; i < k; i++) strides[i] = strides[i-1]*dims[i-1];
        
        // Build 3 arrays: full Lambda, TypeI, TypeII
        std::vector<cd> arr_full(phi_pk, 0), arr_I(phi_pk, 0), arr_II(phi_pk, 0);
        
        for (int n = 2; n <= N; n++) {
            if (lambda[n] == 0.0 && typeI[n] == 0.0 && typeII[n] == 0.0) continue;
            bool coprime = true;
            long long idx = 0;
            for (int i = 0; i < k; i++) {
                int rem = n % PRIMES[i];
                if (rem == 0) { coprime = false; break; }
                idx += dlogs[i][rem] * strides[i];
            }
            if (!coprime) continue;
            arr_full[idx] += cd(lambda[n], 0);
            arr_I[idx] += cd(typeI[n], 0);
            arr_II[idx] += cd(typeII[n], 0);
        }
        
        // DFT each array
        auto do_dft = [&](std::vector<cd>& arr) {
            for (int dim = 0; dim < k; dim++) {
                int d = dims[dim];
                long long stride = strides[dim];
                long long block = stride * d;
                for (long long base = 0; base < phi_pk; base++) {
                    if ((base % block) / stride != 0) continue;
                    long long fs = base - (base % block) + (base % stride);
                    std::vector<cd> fiber(d);
                    for (int j = 0; j < d; j++) fiber[j] = arr[fs + j*stride];
                    for (int j = 0; j < d; j++) {
                        cd s(0,0);
                        for (int r = 0; r < d; r++)
                            s += fiber[r] * ctables[dim][j*d+r];
                        arr[fs + j*stride] = s;
                    }
                }
            }
        };
        
        do_dft(arr_full);
        do_dft(arr_I);
        do_dft(arr_II);
        
        // Compute C_k for each (excluding trivial chi)
        auto compute_Ck = [&](std::vector<cd>& arr) -> double {
            double mx = 0, sm = 0; long long cnt = 0;
            for (long long i = 1; i < phi_pk; i++) {
                double sq = std::norm(arr[i]);
                sm += sq; cnt++;
                if (sq > mx) mx = sq;
            }
            return mx / (sm / cnt);
        };
        
        double Ck_full = compute_Ck(arr_full);
        double Ck_I = compute_Ck(arr_I);
        double Ck_II = compute_Ck(arr_II);
        
        // Also compute energy ratio at the CHARACTER level
        double E_I_spec = 0, E_II_spec = 0;
        for (long long i = 1; i < phi_pk; i++) {
            E_I_spec += std::norm(arr_I[i]);
            E_II_spec += std::norm(arr_II[i]);
        }
        
        const char* dom = (E_I_spec > E_II_spec) ? "TIPO I" : "TIPO II";
        printf("| %d |    %7.4f  |   %7.4f  |    %7.4f  |   %6.2f    | %s |\n",
               k, Ck_full, Ck_I, Ck_II, E_I_spec/E_II_spec, dom);
    }
    
    auto t1 = std::chrono::high_resolution_clock::now();
    printf("\nInterpretacao:\n");
    printf("- Se C_k(TypeI) ~ C_k(Lambda): Tipo I domina → Bonami-Beckner aplicavel\n");
    printf("- Se C_k(TypeII) ~ C_k(Lambda): Tipo II domina → precisa Large Sieve\n");
    printf("- Se Ratio I/II >> 1: energia espectral concentrada no Tipo I\n");
    return 0;
}
