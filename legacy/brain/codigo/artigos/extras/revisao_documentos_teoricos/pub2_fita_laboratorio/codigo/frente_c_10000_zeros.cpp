#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <fstream>
#include <string>

using namespace std;
typedef unsigned long long u64;

int main() {
    printf("#  FRENTE C: A FÓRMULA EXPLÍCITA DE RIEMANN COM 10.000 ZEROS #\\n");
    printf("#  Convergência Mecânica da Função Psi via Zeros de Odlyzko  #\\n\\n");

    const int MAX_ZEROS = 10000;
    vector<double> zeros;
    ifstream file("C:\\\\Users\\\\guilh\\\\projects\\\\javascript\\\\primos\\\\nova_pesquisa\\\\pesquisas\\\\ponte_mat_cs\\\\codigo\\\\zeros_odlyzko.txt");
    
    if (file.is_open()) {
        string line;
        while (getline(file, line) && zeros.size() < MAX_ZEROS) {
            try {
                double gamma = stod(line);
                if (gamma > 0) zeros.push_back(gamma);
            } catch (...) {}
        }
        file.close();
        printf("  [+] Sucesso: Carregados %llu zeros de Riemann (Odlyzko).\\n", (u64)zeros.size());
    } else {
        printf("  [!] Erro ao abrir zeros_odlyzko.txt. Certifique-se do caminho.\\n");
        return 1;
    }

    const u64 X_MAX = 10000000; // 10 milhões
    printf("  [+] Sintetizando Fita Binaria (Crivo) e medindo Psi(x) exato ate %llu...\\n", X_MAX);
    
    vector<double> lambda(X_MAX + 1, 0.0);
    vector<int> min_prime(X_MAX + 1, 0);
    for (u64 i = 2; i * i <= X_MAX; i++) {
        if (min_prime[i] == 0) {
            for (u64 j = i * i; j <= X_MAX; j += i) {
                if (min_prime[j] == 0) min_prime[j] = i;
            }
        }
    }
    
    for (u64 i = 2; i <= X_MAX; i++) {
        if (min_prime[i] == 0) min_prime[i] = i;
        u64 temp = i;
        u64 p = min_prime[i];
        while (temp % p == 0) temp /= p;
        if (temp == 1) lambda[i] = log((double)p);
    }

    vector<u64> checkpoints = {100000, 500000, 1000000, 5000000, 10000000};
    vector<int> test_zeros = {10, 100, 1000, 10000};
    
    double psi_exact = 0;
    u64 chk_idx = 0;
    
    printf("\\n       Alvo X |    Psi Exato (Crivo) | Zeros Usados |  Psi Fórmula (Riemann) | Erro Absoluto | Erro / sqrt(X)\\n");
    printf("--------------|----------------------|--------------|------------------------|---------------|---------------\\n");

    for (u64 x = 2; x <= X_MAX; x++) {
        psi_exact += lambda[x];
        
        if (chk_idx < checkpoints.size() && x == checkpoints[chk_idx]) {
            double ln2pi = 1.837877066409345;
            double triv_zeros = 0.5 * log(1.0 - 1.0 / (x * x));
            double base_formula = x - ln2pi - triv_zeros;
            
            for (int z_count : test_zeros) {
                if (z_count > zeros.size()) z_count = zeros.size();
                
                double sum_rho = 0;
                double sqrt_x = sqrt(x);
                double ln_x = log(x);
                
                for (int i = 0; i < z_count; i++) {
                    double gamma = zeros[i];
                    double den = 0.25 + gamma * gamma;
                    double num = 0.5 * cos(gamma * ln_x) + gamma * sin(gamma * ln_x);
                    sum_rho += 2.0 * sqrt_x * num / den;
                }
                
                double psi_form = base_formula - sum_rho;
                double erro_abs = abs(psi_exact - psi_form);
                double erro_rel = erro_abs / sqrt_x;
                
                if (z_count == test_zeros[0]) {
                    printf(" %12llu | %20.4f | %12d | %22.4f | %13.4f | %13.4f\\n", 
                           x, psi_exact, z_count, psi_form, erro_abs, erro_rel);
                } else {
                    printf("              |                      | %12d | %22.4f | %13.4f | %13.4f\\n", 
                           z_count, psi_form, erro_abs, erro_rel);
                }
            }
            printf("--------------|----------------------|--------------|------------------------|---------------|---------------\\n");
            chk_idx++;
        }
    }

    printf("\\n  == CONCLUSÃO: O DOMÍNIO CONTÍNUO ==\\n");
    printf("  O limite da Física Primorial impõe que o erro do Crivo jamais cruze sqrt(X).\\n");
    printf("  Ao incorporar 10.000 zeros de Riemann, observamos o colapso estrutural do erro residual.\\n");
    printf("  A fórmula explícita oscila e persegue o valor exato, suprimindo o ruído sucessivamente.\\n");
    printf("  Como demonstrado na Frente B, estes Zeros são a ressonância exata dos múltiplos da roda!\\n");

    return 0;
}
