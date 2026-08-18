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
    if (argc != 5) {
        cerr << "Uso: " << argv[0] << " <K> <max_prime> <seed> <mode (0=A/Otimizado, 2=C/Minimo)>" << endl;
        return 1;
    }
    
    int K = stoi(argv[1]);
    int max_prime = stoi(argv[2]);
    unsigned int seed = stoul(argv[3]);
    int mode = stoi(argv[4]); // 0 para Grupo A, 2 para Grupo C
    
    vector<int> primes;
    for (int i = 2; i <= max_prime; i++) {
        if (isPrime(i)) primes.push_back(i);
    }
    int N = primes.size();
    
    mt19937 rng(seed);
    vector<int> phases(N);
    vector<int> coverage(K, 0);
    int current_holes = K;
    int current_fragile = 0;
    
    for (int i = 0; i < N; i++) {
        uniform_int_distribution<int> dist(0, primes[i] - 1);
        phases[i] = dist(rng);
        for (int x = phases[i]; x < K; x += primes[i]) {
            if (coverage[x] == 0) current_holes--;
            coverage[x]++;
        }
    }
    
    for (int x = 0; x < K; x++) {
        if (coverage[x] == 1) current_fragile++;
    }
    
    int best_holes = current_holes;
    int best_fragile = current_fragile;
    vector<int> best_phases = phases;
    
    double T = 5.0;
    double cooling_rate = 0.999995;
    long long iter = 0;
    long long max_iter = 5000000;
    long long valid_iters = 0; 
    
    while (iter < max_iter) {
        // Grupo C para exatamente quando achar buraco == 0
        if (mode == 2 && current_holes == 0) break;
        // Grupo A roda mais 100.000 iteracoes validas apos achar H=0 para otimizar fragilidade
        if (mode == 0 && best_holes == 0) {
            valid_iters++;
            if (valid_iters > 100000) break;
        }

        int p_idx, old_phase, new_phase, p_val;
        uniform_real_distribution<double> strategy_dist(0.0, 1.0);
        
        // Hole-driven ainda prioritario se houver buracos
        if (strategy_dist(rng) < 0.8 && current_holes > 0) {
            vector<int> holes_list;
            for(int x = 0; x < K; x++) if(coverage[x] == 0) holes_list.push_back(x);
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
        int test_fragile = current_fragile;
        
        for (int x = old_phase; x < K; x += p_val) {
            if (coverage[x] == 1) test_fragile--;
            else if (coverage[x] == 2) test_fragile++;
            coverage[x]--;
            if (coverage[x] == 0) test_holes++;
        }
        for (int x = new_phase; x < K; x += p_val) {
            if (coverage[x] == 0) test_holes--;
            coverage[x]++;
            if (coverage[x] == 1) test_fragile++;
            else if (coverage[x] == 2) test_fragile--;
        }
        
        // Energia = 10000 * Buracos + Fragilidade
        double old_E = current_holes * 10000.0 + current_fragile;
        double new_E = test_holes * 10000.0 + test_fragile;
        double delta_E = new_E - old_E;
        
        bool accept = false;
        if (delta_E <= 0) accept = true;
        else {
            uniform_real_distribution<double> real_dist(0.0, 1.0);
            if (real_dist(rng) < exp(-delta_E / T)) accept = true;
        }
        
        if (accept) {
            current_holes = test_holes;
            current_fragile = test_fragile;
            phases[p_idx] = new_phase;
            
            if (current_holes < best_holes || (current_holes == best_holes && current_fragile < best_fragile)) {
                best_holes = current_holes;
                best_fragile = current_fragile;
                best_phases = phases;
            }
        } else {
            for (int x = new_phase; x < K; x += p_val) coverage[x]--;
            for (int x = old_phase; x < K; x += p_val) coverage[x]++;
        }
        
        T *= cooling_rate;
        iter++;
    }
    
    if (best_holes == 0) {
        cout << "SUCCESS:" << iter << ":" << best_fragile << endl;
        for (int i = 0; i < N; i++) {
            int a_i = (primes[i] - best_phases[i]) % primes[i];
            cout << primes[i] << ":" << a_i << endl;
        }
    } else {
        cout << "FAILURE:" << best_holes << ":" << iter << endl;
    }
    
    return 0;
}
