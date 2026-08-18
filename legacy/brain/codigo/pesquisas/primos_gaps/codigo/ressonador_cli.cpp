#include <iostream>
#include <vector>
#include <random>
#include <cmath>
#include <algorithm>
#include <string>

using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main(int argc, char* argv[]) {
    if (argc != 4) {
        cerr << "Uso: " << argv[0] << " <K> <max_prime> <seed>" << endl;
        return 1;
    }
    
    int K = stoi(argv[1]);
    int max_prime = stoi(argv[2]);
    unsigned int seed = stoul(argv[3]);
    
    vector<int> primes;
    for (int i = 2; i <= max_prime; i++) {
        if (isPrime(i)) primes.push_back(i);
    }
    int N = primes.size();
    
    mt19937 rng(seed);
    vector<int> phases(N);
    vector<int> coverage(K, 0);
    int current_holes = K;
    
    for (int i = 0; i < N; i++) {
        uniform_int_distribution<int> dist(0, primes[i] - 1);
        phases[i] = dist(rng);
        for (int x = phases[i]; x < K; x += primes[i]) {
            if (coverage[x] == 0) current_holes--;
            coverage[x]++;
        }
    }
    
    int best_holes = current_holes;
    vector<int> best_phases = phases;
    
    double T = 5.0;
    double cooling_rate = 0.999995;
    long long iter = 0;
    long long max_iter = 5000000; // Limite fixo em 5 milhoes para fluir rapido na matriz
    
    while (current_holes > 0 && iter < max_iter) {
        int p_idx, old_phase, new_phase;
        int p_val;
        
        uniform_real_distribution<double> strategy_dist(0.0, 1.0);
        if (strategy_dist(rng) < 0.8 && current_holes > 0) {
            vector<int> holes_list;
            for(int x = 0; x < K; x++) {
                if(coverage[x] == 0) holes_list.push_back(x);
            }
            uniform_int_distribution<int> h_dist(0, holes_list.size() - 1);
            int target_hole = holes_list[h_dist(rng)];
            
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            new_phase = target_hole % p_val;
        } else {
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            uniform_int_distribution<int> phase_dist(0, p_val - 1);
            new_phase = phase_dist(rng);
        }
        
        if (new_phase == old_phase) continue;
        
        int test_holes = current_holes;
        for (int x = old_phase; x < K; x += p_val) {
            coverage[x]--;
            if (coverage[x] == 0) test_holes++;
        }
        for (int x = new_phase; x < K; x += p_val) {
            if (coverage[x] == 0) test_holes--;
            coverage[x]++;
        }
        
        int holes_delta = test_holes - current_holes;
        bool accept = false;
        
        if (holes_delta <= 0) accept = true;
        else {
            uniform_real_distribution<double> real_dist(0.0, 1.0);
            if (real_dist(rng) < exp(-holes_delta / T)) accept = true;
        }
        
        if (accept) {
            current_holes = test_holes;
            phases[p_idx] = new_phase;
            if (current_holes < best_holes) {
                best_holes = current_holes;
                best_phases = phases;
            }
        } else {
            for (int x = new_phase; x < K; x += p_val) coverage[x]--;
            for (int x = old_phase; x < K; x += p_val) coverage[x]++;
        }
        
        T *= cooling_rate;
        iter++;
        if (iter % 500000 == 0 && T < 0.1) T = 2.0; // Reheat
    }
    
    if (best_holes == 0) {
        cout << "SUCCESS" << endl;
        for (int i = 0; i < N; i++) {
            int a_i = (primes[i] - best_phases[i]) % primes[i];
            cout << primes[i] << ":" << a_i << endl;
        }
    } else {
        cout << "FAILURE:" << best_holes << endl;
    }
    
    return 0;
}
