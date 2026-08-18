// FORMULA EXPLICITA com 650+ zeros (lê de zeros_odlyzko.txt)
// g++ -O3 -march=native -std=c++17 formula_650_zeros.cpp -o formula_650_zeros.exe
#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <sstream>
using namespace std;
using u64=uint64_t;

vector<double> load_zeros(const char* path) {
    vector<double> zeros;
    ifstream f(path);
    if (!f.is_open()) { printf("ERRO: nao abriu %s\n", path); return zeros; }
    string line;
    while (getline(f, line)) {
        // Remover whitespace e tentar parsear
        size_t start = line.find_first_not_of(" \t\r\n");
        if (start == string::npos) continue;
        string trimmed = line.substr(start);
        // Verificar se começa com dígito
        if (trimmed.empty() || !(trimmed[0]>='0' && trimmed[0]<='9')) continue;
        double val = 0;
        try { val = stod(trimmed); } catch(...) { continue; }
        if (val > 10.0) zeros.push_back(val);
    }
    return zeros;
}

double psi_formula(double x, const vector<double>& zeros, int nz, double sigma) {
    double result = x;
    double x_sig = pow(x, sigma), ln_x = log(x);
    for (int n=0; n<nz && n<(int)zeros.size(); n++) {
        double g = zeros[n], phase = g*ln_x;
        double denom = sigma*sigma + g*g;
        double re = (cos(phase)*sigma + sin(phase)*g)/denom;
        result -= 2.0*x_sig*re;
    }
    result -= log(2.0*M_PI);
    if (x>1) result -= 0.5*log(1-1/(x*x));
    return result;
}

int main() {
    printf("################################################################\n");
    printf("#  FORMULA EXPLICITA — 650+ zeros de Odlyzko                  #\n");
    printf("################################################################\n\n");

    // Carregar zeros
    auto zeros = load_zeros("zeros_odlyzko.txt");
    printf("  Zeros carregados: %d\n", (int)zeros.size());
    if (zeros.size() < 10) {
        printf("  ERRO: muito poucos zeros!\n");
        return 1;
    }
    printf("  Primeiro: %.3f | Ultimo: %.3f\n\n", zeros[0], zeros.back());

    // Gerar primos para ψ exato
    const int PLIM = 10000000;
    vector<bool> is_p(PLIM+1, true); is_p[0]=is_p[1]=false;
    for(int p=2;p*p<=PLIM;p++) if(is_p[p]) for(int m=p*p;m<=PLIM;m+=p) is_p[m]=false;
    vector<int> primes;
    for(int p=2;p<=PLIM;p++) if(is_p[p]) primes.push_back(p);

    auto psi_exact = [&](double x) -> double {
        double psi = 0;
        for (int p : primes) {
            if (p>(int)x) break;
            double lnp = log((double)p);
            double pk = (double)p;
            while(pk<=x) { psi+=lnp; if(pk>x/p) break; pk*=p; }
        }
        return psi;
    };

    // 1. Convergência vs N zeros em x=10^6
    printf("== 1. Convergencia em x=10^6 vs N zeros ==\n\n");
    printf("  %-8s %14s %14s\n", "N_zeros", "residuo", "|res|/sqrt(x)");
    double pe1m = psi_exact(1e6);
    int nz_list[] = {1,5,10,20,50,100,200,300,400,500,600,(int)zeros.size()};
    for (int nz : nz_list) {
        if (nz > (int)zeros.size()) nz = (int)zeros.size();
        double pf = psi_formula(1e6, zeros, nz, 0.5);
        printf("  %-8d %+14.4f %14.6f\n", nz, pf-pe1m, fabs(pf-pe1m)/1000.0);
    }

    // 2. Multi-escala com todos os zeros
    int NZ = (int)zeros.size();
    printf("\n== 2. Residuo com %d zeros em diferentes x ==\n\n", NZ);
    printf("  %-12s %14s %14s %10s\n", "x", "psi_formula", "psi_exato", "|res|/sqrt(x)");
    for (double x : {100.0,1000.0,1e4,1e5,1e6,5e6,1e7}) {
        double pe = psi_exact(x), pf = psi_formula(x, zeros, NZ, 0.5);
        printf("  %-12.0f %14.4f %14.4f %10.6f\n", x, pf, pe, fabs(pf-pe)/sqrt(x));
    }

    // 3. Discriminação Re=0.5 vs Re=0.6 com todos os zeros
    printf("\n== 3. Discriminacao Re=0.5 vs Re=0.6 (%d zeros) ==\n\n", NZ);
    printf("  %-12s %14s %14s %10s\n", "x", "err(0.5)", "err(0.6)", "ratio");
    int wins05 = 0, total = 0;
    for (double x : {100.0,1000.0,1e4,1e5,1e6,5e6,1e7}) {
        double pe = psi_exact(x);
        double e05 = fabs(psi_formula(x,zeros,NZ,0.5)-pe);
        double e06 = fabs(psi_formula(x,zeros,NZ,0.6)-pe);
        total++;
        if (e05<e06) wins05++;
        printf("  %-12.0f %14.4f %14.4f %10.1fx %s\n",
               x, e05, e06, e06/max(e05,0.001), e05<e06?"Re=0.5":"Re=0.6!");
    }
    printf("\n  Re=0.5 venceu %d/%d (%d zeros)\n", wins05, total, NZ);

    // 4. Li Criterion com todos os zeros
    printf("\n== 4. Li Criterion com %d zeros ==\n\n", NZ);
    vector<double> phi(NZ);
    for (int k=0; k<NZ; k++) {
        double g = zeros[k];
        phi[k] = atan2(g, g*g-0.25);
    }

    printf("  %-6s %14s %14s %8s\n", "n", "lambda_n", "lambda_n/n", "status");
    int li_violations = 0;
    double min_lambda = 1e18;
    for (int n=1; n<=100; n++) {
        double lambda = 0;
        for (int k=0; k<NZ; k++) lambda += 2.0*(1.0-cos(n*phi[k]));
        if (lambda<=0) li_violations++;
        if (lambda<min_lambda) min_lambda=lambda;
        bool print = (n<=10)||(n<=50&&n%5==0)||(n%10==0);
        if (print) printf("  %-6d %14.6f %14.6f %8s\n",
                          n, lambda, lambda/n, lambda>0?"OK":"NEG!");
    }
    printf("\n  Lambda min: %.6f | Violacoes: %d | %s\n",
           min_lambda, li_violations,
           li_violations==0 ? "LI SATISFEITO" : "VIOLACOES!");

    // Convergência de lambda_1
    printf("\n  Lambda_1 vs N zeros:\n");
    for (int nz : {10,50,100,200,400,NZ}) {
        int n2 = min(nz,NZ);
        double l1=0;
        for (int k=0;k<n2;k++) l1+=2.0*(1.0-cos(phi[k]));
        printf("    %4d zeros: lambda_1 = %.6f\n", n2, l1);
    }
    printf("    exato:       lambda_1 = 0.023095...\n");

    return 0;
}
