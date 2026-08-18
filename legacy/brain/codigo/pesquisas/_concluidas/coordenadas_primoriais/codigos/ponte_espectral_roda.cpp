#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>
#include <complex>

using namespace std;

// Retorna se n é potência de p. Se sim, retorna p. Se não, 0.
int get_prime_base(int n, const vector<int>& primes) {
    if (n < 2) return 0;
    for (int p : primes) {
        if (p * p > n) {
            if (n > 1) return n;
            return 0;
        }
        if (n % p == 0) {
            int temp = n;
            while (temp % p == 0) temp /= p;
            if (temp == 1) return p;
            return 0;
        }
    }
    return 0;
}

int main() {
    const int MAX_N = 10000000;
    const int W_PRIMES[] = {2, 3, 5}; // Roda W=30
    
    // Crivo básico para encontrar primos até sqrt(MAX_N)
    int limit = sqrt(MAX_N) + 1;
    vector<bool> is_prime(limit + 1, true);
    vector<int> primes;
    for (int p = 2; p <= limit; p++) {
        if (is_prime[p]) {
            primes.push_back(p);
            for (int i = p * p; i <= limit; i += p)
                is_prime[i] = false;
        }
    }

    cout << "Calculando Espectro do Crivo Primorial W=30 (N=" << MAX_N << ")...\n";

    // Frequências a testar
    double PI = acos(-1.0);
    struct Freq { string name; double gamma; };
    vector<Freq> test_freqs = {
        {"Hiperplano H_5", 2 * PI / log(5.0)},
        {"Hiperplano H_3", 2 * PI / log(3.0)},
        {"Hiperplano H_2", 2 * PI / log(2.0)},
        {"Riemann Zero 1", 14.134725},
        {"Riemann Zero 2", 21.022040},
        {"Riemann Zero 3", 25.010857},
        {"Harmonico H_2 (m=2)", 4 * PI / log(2.0)},
        {"Ruido Aleatorio", 12.000000}
    };

    // Computar a DFT: F(\gamma) = \sum_{n \le X, n \notin W} \frac{\Lambda(n)}{\sqrt{n}} e^{-i \gamma \ln(n)}
    cout << fixed << setprecision(4);
    cout << "\n| Frequencia | Natureza       | Amplitude |\n";
    cout << "|------------|----------------|-----------|\n";

    for (const auto& f : test_freqs) {
        complex<double> sum_full(0, 0);
        complex<double> sum_W(0, 0);

        for (int n = 2; n <= MAX_N; n++) {
            int p = get_prime_base(n, primes);
            if (p > 0) {
                double lambda = log(p);
                double term_mag = lambda / sqrt(n);
                complex<double> term = term_mag * exp(complex<double>(0, -f.gamma * log(n)));
                
                sum_full += term;
                
                // Excluir os hiperplanos de W=30
                if (p != 2 && p != 3 && p != 5) {
                    sum_W += term;
                }
            }
        }
        
        cout << "| " << setw(10) << f.gamma 
             << " | " << setw(14) << f.name 
             << " | " << setw(9) << abs(sum_W) << " |\n";
    }

    return 0;
}
