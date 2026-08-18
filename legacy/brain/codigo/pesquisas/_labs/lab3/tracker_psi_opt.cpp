#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
#include <chrono>

using namespace std;

struct Event {
    long long x;
    long double lnp;
    bool operator<(const Event& o) const { return x < o.x; }
};

int main(int argc, char** argv) {
    long long LIMIT = 1000000000000LL; // 1 Trilhão
    if (argc > 1) LIMIT = atoll(argv[1]);
    
    auto t_start = chrono::high_resolution_clock::now();
    cout << "Gerando raizes e potencias ate " << LIMIT << "..." << endl;
    long long sqrt_limit = sqrt(LIMIT);
    vector<char> is_prime(sqrt_limit + 1, true);
    is_prime[0] = is_prime[1] = false;
    vector<long long> primes;
    for (long long p = 2; p * p <= sqrt_limit; p++) {
        if (is_prime[p]) {
            for (long long i = p * p; i <= sqrt_limit; i += p)
                is_prime[i] = false;
        }
    }
    for (long long p = 2; p <= sqrt_limit; p++) {
        if (is_prime[p]) primes.push_back(p);
    }
    
    vector<Event> powers;
    for(long long p : primes) {
        long long pk = p * p;
        long double lnp = log((long double)p);
        while(pk <= LIMIT) {
            powers.push_back({pk, lnp});
            if (LIMIT / p < pk) break;
            pk *= p;
        }
    }
    sort(powers.begin(), powers.end());
    
    const int S = 262144;
    vector<char> sieve(S);
    
    long double current_psi = 0.0;
    double max_ratio = 0.790768; // Start from previous known max
    long long max_x = 110102617;
    long double c = log(2.0 * M_PI);
    long long power_idx = 0;
    
    cout << "Iniciando varredura massiva OTIMIZADA. Focando na quebra de " << max_ratio << "x..." << endl;
    
    for (long long low = 0; low <= LIMIT; low += S) {
        fill(sieve.begin(), sieve.end(), true);
        long long high = min(low + S - 1, LIMIT);
        if (low == 0) { sieve[0] = sieve[1] = false; }
        
        for (long long p : primes) {
            long long start = max(p * p, (low + p - 1) / p * p);
            for (long long j = start; j <= high; j += p) {
                sieve[j - low] = false;
            }
        }
        
        for (long long i = 0; i < S && (low + i) <= high; i++) {
            long long x = low + i;
            if (x < 2) continue;
            
            bool is_p = sieve[i];
            bool has_power = (power_idx < powers.size() && powers[power_idx].x == x);
            
            if (is_p || has_power) {
                // Optimize: check threshold before doing expensive math
                if (x > 200) {
                    double err = abs((double)(current_psi - (x - c)));
                    double threshold = max_ratio * sqrt((double)x);
                    if (err > threshold) {
                        max_ratio = err / sqrt((double)x);
                        max_x = x;
                        cout << "NOVO RECORDE: " << max_ratio << "x no x=" << max_x << endl;
                    }
                }
                
                if (is_p) current_psi += log((long double)x);
                while (power_idx < powers.size() && powers[power_idx].x == x) {
                    current_psi += powers[power_idx].lnp;
                    power_idx++;
                }
                
                if (x > 200) {
                    double err = abs((double)(current_psi - (x - c)));
                    double threshold = max_ratio * sqrt((double)x);
                    if (err > threshold) {
                        max_ratio = err / sqrt((double)x);
                        max_x = x;
                        cout << "NOVO RECORDE: " << max_ratio << "x no x=" << max_x << endl;
                    }
                }
            }
        }
        
        if (low > 0 && low % 100000000000LL < S) {
            auto t_now = chrono::high_resolution_clock::now();
            auto diff = chrono::duration_cast<chrono::seconds>(t_now - t_start).count();
            cout << "Processado " << low / 1000000000LL << " Bilhoes... Tempo: " << diff << "s" << endl;
        }
    }
    
    cout << "--- RELATORIO FINAL ---" << endl;
    cout << "Limite Analisado: " << LIMIT << endl;
    cout << "MAIOR RATIO ENCONTRADO: " << max_ratio << " no x = " << max_x << endl;
    return 0;
}
