#include <iostream>
#include <vector>
#include <cmath>
#include <map>
#include <algorithm>
#include <iomanip>

using namespace std;

int main() {
    long long X = 50000;
    vector<double> S_vals = {1.25, 1.50, 1.75, 1.90, 2.00};
    vector<long long> limits;
    limits.push_back(X);
    for (double s : S_vals) {
        limits.push_back((long long)pow(X, s));
    }
    long long max_N = limits.back();
    
    cout << "Calculando ate max_N = " << max_N << "..." << endl;
    
    // Find spokes
    vector<int> spokes;
    for (int i = 1; i < 210; i++) {
        if (i % 2 != 0 && i % 3 != 0 && i % 5 != 0 && i % 7 != 0) {
            spokes.push_back(i);
        }
    }
    
    // sieve
    cout << "Sieving..." << flush;
    vector<bool> is_prime;
    try {
        is_prime.assign(max_N + 1, true);
    } catch(const exception& e) {
        cout << "\nErro ao alocar memoria: " << e.what() << endl;
        return 1;
    }
    is_prime[0] = is_prime[1] = false;
    for (long long i = 2; i * i <= max_N; i++) {
        if (is_prime[i]) {
            for (long long j = i * i; j <= max_N; j += i) {
                is_prime[j] = false;
            }
        }
    }
    cout << " Concluido!" << endl;
    
    vector<vector<double>> psi(limits.size(), vector<double>(210, 0.0));
    vector<vector<long long>> pi_counts(limits.size(), vector<long long>(210, 0));
    
    cout << "Computando funcoes Psi e Pi..." << flush;
    for (long long p = 2; p <= max_N; p++) {
        if (!is_prime[p]) continue;
        double lnp = log(p);
        
        long long pk = p;
        while (true) {
            int a = pk % 210;
            // add to psi for all limits where pk <= limit
            for (size_t i = 0; i < limits.size(); i++) {
                if (pk <= limits[i]) {
                    psi[i][a] += lnp;
                }
            }
            if (pk > max_N / p) break;
            pk *= p;
        }
        
        int a_p = p % 210;
        for (size_t i = 0; i < limits.size(); i++) {
            if (p <= limits[i]) {
                pi_counts[i][a_p]++;
            }
        }
    }
    cout << " Concluido!" << endl << endl;
    
    // Analyze results
    for (size_t idx = 1; idx < limits.size(); idx++) {
        double s = S_vals[idx - 1];
        long long limit = limits[idx];
        double expected_diff = (limit - X) / 48.0;
        
        cout << "--- s = " << fixed << setprecision(2) << s << " (X = " << X << ", X^s = " << limit << ") ---" << endl;
        
        struct SpokeData {
            int a;
            double D_s;
            long long pi_diff;
            double psi_diff;
        };
        vector<SpokeData> data;
        
        double var_V = 0;
        
        for (int a : spokes) {
            double psi_jump = psi[idx][a] - psi[0][a];
            long long pi_jump = pi_counts[idx][a] - pi_counts[0][a];
            double D_s = psi_jump / expected_diff;
            data.push_back({a, D_s, pi_jump, psi_jump});
            
            double E_qs = psi_jump - expected_diff;
            var_V += E_qs * E_qs;
        }
        
        sort(data.begin(), data.end(), [](const SpokeData& a, const SpokeData& b) {
            return a.D_s > b.D_s;
        });
        
        cout << "Variancia V_{210,s}(X): " << scientific << var_V << endl;
        cout << "Top 10 Ferteis:" << endl;
        for (int i = 0; i < 10; i++) {
            cout << "  Spoke " << setw(3) << data[i].a << " | D_s: " << fixed << setprecision(5) << data[i].D_s << " | primes: " << data[i].pi_diff << endl;
        }
        
        cout << "Top 10 Pobres:" << endl;
        for (int i = 0; i < 10; i++) {
            int idx_poor = data.size() - 1 - i;
            cout << "  Spoke " << setw(3) << data[idx_poor].a << " | D_s: " << fixed << setprecision(5) << data[idx_poor].D_s << " | primes: " << data[idx_poor].pi_diff << endl;
        }
        cout << endl;
    }
    return 0;
}
