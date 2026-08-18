#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <algorithm>

using namespace std;
typedef long long i64;

int main() {
    printf("=== FORMULA EXPLICITA DE RIEMANN ATE 10^8 (10K Zeros) ===\n\n");
    
    // Carregar zeros
    vector<double> zeros;
    ifstream f("C:\\Users\\guilh\\projects\\javascript\\primos\\nova_pesquisa\\pesquisas\\ponte_mat_cs\\codigo\\zeros_odlyzko.txt");
    string line;
    while (getline(f, line) && zeros.size() < 10000) {
        try { double g = stod(line); if (g > 0) zeros.push_back(g); } catch(...) {}
    }
    f.close();
    printf("[1] Carregados %lld zeros de Odlyzko.\n", (i64)zeros.size());
    
    // Crivo ate 10^8 para psi(x) exato
    const i64 X = 100000000LL;
    printf("[2] Crivo ate %lld para Lambda(n)...\n", X);
    
    // Usar crivo para encontrar menor fator primo
    vector<int> min_p(X + 1, 0);
    for (i64 i = 2; i * i <= X; i++)
        if (min_p[i] == 0) for (i64 j = i*i; j <= X; j += i) if (min_p[j] == 0) min_p[j] = i;
    
    // Calcular psi(x) acumulado nos checkpoints
    vector<i64> checks = {100000, 500000, 1000000, 5000000, 10000000, 50000000, 100000000};
    vector<int> zlevels = {10, 100, 1000, 10000};
    
    double psi = 0;
    int ci = 0;
    
    printf("[3] Computando psi(x) e formula explicita...\n\n");
    printf("         X | Psi Exato (Crivo) | Zeros |  Psi Formula  |  Erro Abs  | Erro/sqrt(X)\n");
    printf("  ---------|-------------------|-------|---------------|------------|-------------\n");
    
    for (i64 n = 2; n <= X; n++) {
        // Lambda(n) = ln(p) se n = p^k, 0 caso contrario
        if (min_p[n] == 0) min_p[n] = n; // n e primo
        i64 temp = n;
        i64 p = min_p[n];
        while (temp % p == 0) temp /= p;
        if (temp == 1) psi += log((double)p);
        
        if (ci < (int)checks.size() && n == checks[ci]) {
            double sqx = sqrt((double)n);
            double lnx = log((double)n);
            double ln2pi = 1.8378770664093454836;
            double triv = 0.5 * log(1.0 - 1.0/((double)n * n));
            double base = n - ln2pi - triv;
            
            for (int zc : zlevels) {
                int nz = min(zc, (int)zeros.size());
                double sum_rho = 0;
                for (int i = 0; i < nz; i++) {
                    double g = zeros[i];
                    double den = 0.25 + g * g;
                    double num = 0.5 * cos(g * lnx) + g * sin(g * lnx);
                    sum_rho += 2.0 * sqx * num / den;
                }
                double psi_f = base - sum_rho;
                double err = fabs(psi - psi_f);
                
                if (zc == zlevels[0])
                    printf("  %9lld | %17.2f | %5d | %13.2f | %10.2f | %11.6f\n",
                           n, psi, nz, psi_f, err, err / sqx);
                else
                    printf("            |                   | %5d | %13.2f | %10.2f | %11.6f\n",
                           nz, psi_f, err, err / sqx);
            }
            printf("  ---------|-------------------|-------|---------------|------------|-------------\n");
            fflush(stdout);
            ci++;
        }
    }
    
    return 0;
}
