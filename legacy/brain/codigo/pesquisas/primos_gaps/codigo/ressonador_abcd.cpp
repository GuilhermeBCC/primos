#include <iostream>
#include <vector>
#include <random>
#include <cmath>
#include <algorithm>
#include <string>

using namespace std;

// Compute d_min: distance from window border to nearest uncovered lateral position
// Scans left from M-1 and right from M+K, returns min distance
int compute_dmin(const vector<int>& coverage, int M, int K) {
    int d_left = M; // default: no hole found on left
    for (int x = M - 1; x >= 0; x--) {
        if (coverage[x] == 0) { d_left = M - x; break; }
    }
    int d_right = M; // default: no hole found on right
    int total = (int)coverage.size();
    for (int x = M + K; x < total; x++) {
        if (coverage[x] == 0) { d_right = x - (M + K) + 1; break; }
    }
    return min(d_left, d_right);
}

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
    if (argc < 5 || argc > 6) {
        cerr << "Uso: " << argv[0] << " <K> <max_prime> <seed> <mode> [M]" << endl;
        return 1;
    }
    
    int K = stoi(argv[1]);
    int max_prime = stoi(argv[2]);
    unsigned int seed = stoul(argv[3]);
    int mode = stoi(argv[4]);
    
    int M = (argc > 5) ? stoi(argv[5]) : K;
    int total_K = 2 * M + K;
    
    vector<int> primes;
    for (int i = 2; i <= max_prime; i++) {
        if (isPrime(i)) primes.push_back(i);
    }
    int N = primes.size();
    
    mt19937 rng(seed);
    vector<int> phases(N);
    vector<int> coverage(total_K, 0);
    
    // Precompute proximity weights for mode 4: w(x) = 1/(1+d)
    // where d = distance from x to nearest edge of [M, M+K)
    vector<double> weight(total_K, 0.0);
    for (int x = 0; x < total_K; x++) {
        if (x < M) {
            int d = M - x;  // distance to left edge
            weight[x] = 1.0 / (1.0 + d);
        } else if (x >= M + K) {
            int d = x - (M + K) + 1;  // distance to right edge
            weight[x] = 1.0 / (1.0 + d);
        }
        // weight[x] = 0 for x inside [M, M+K) — not used for side energy
    }
    
    int current_holes_K = K;
    int current_holes_side = 2 * M;
    double current_weighted_side = 0.0;
    int current_fragile_K = 0;
    
    // Inicialização: fases aleatórias
    for (int i = 0; i < N; i++) {
        uniform_int_distribution<int> dist(0, primes[i] - 1);
        phases[i] = dist(rng);
        
        int p = primes[i];
        // A fase phase_i significa: posição t coberta quando t ≡ phase_i (mod p)
        // No array de tamanho total_K com offset M, o índice é x = t + M
        // Portanto x ≡ phase_i + M (mod p)
        int first_x = (phases[i] + M) % p;
        // Mas first_x precisa ser >= 0 e < p, e depois iteramos
        // Na verdade: queremos o menor x >= 0 tal que (x - M) ≡ phases[i] (mod p)
        // x = phases[i] + M + k*p para algum k >= 0
        // O menor x >= 0: se phases[i] + M >= 0 (sempre verdade pois ambos >= 0)
        // first_x = (phases[i] + M) % p  -- mas isso pode dar 0 até p-1
        // Não! Queremos o menor x >= 0 tal que x ≡ (phases[i] + M) (mod p)
        // first_x = (phases[i] + M) % p  está correto
        
        for (int x = first_x; x < total_K; x += p) {
            bool in_K = (x >= M && x < M + K);
            if (coverage[x] == 0) {
                if (in_K) current_holes_K--;
                else { current_holes_side--; current_weighted_side -= weight[x]; }
            }
            coverage[x]++;
        }
    }
    
    for (int x = M; x < M + K; x++) {
        if (coverage[x] == 1) current_fragile_K++;
    }
    
    // Init weighted_side: sum weights of all uncovered side positions
    for (int x = 0; x < total_K; x++) {
        if ((x < M || x >= M + K) && coverage[x] == 0) {
            current_weighted_side += weight[x];
        }
    }
    
    int best_holes_K = current_holes_K;
    double best_weighted_side = current_weighted_side;
    int current_dmin = compute_dmin(coverage, M, K);
    
    int best_metric;
    if (mode == 5) best_metric = M - current_dmin; // minimize (M - dmin) = maximize dmin
    else if (mode == 4) best_metric = (int)(current_weighted_side * 1000);
    else if (mode == 3) best_metric = current_holes_side;
    else best_metric = current_fragile_K;
    vector<int> best_phases = phases;
    
    double T = 5.0;
    double cooling_rate = 0.999995;
    long long iter = 0;
    long long max_iter = 5000000;
    long long valid_iters = 0; 
    
    while (iter < max_iter) {
        if (mode == 2 && current_holes_K == 0) break;
        if ((mode == 0 || mode == 3 || mode == 4 || mode == 5) && best_holes_K == 0) {
            valid_iters++;
            if (valid_iters > 100000) break;
        }

        int p_idx, old_phase, new_phase, p_val;
        uniform_real_distribution<double> strategy_dist(0.0, 1.0);
        
        if (strategy_dist(rng) < 0.8 && current_holes_K > 0) {
            // Estratégia de buraco: escolhe um buraco na janela central e tenta cobri-lo
            vector<int> holes_list;
            for(int x = M; x < M + K; x++) if(coverage[x] == 0) holes_list.push_back(x);
            uniform_int_distribution<int> h_dist(0, holes_list.size() - 1);
            int target_hole_x = holes_list[h_dist(rng)];
            
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            // target_hole_x corresponde a t = target_hole_x - M
            // Queremos nova fase tal que t ≡ new_phase (mod p)
            int target_t = target_hole_x - M;
            new_phase = target_t % p_val;
            if (new_phase < 0) new_phase += p_val;
        } else {
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            uniform_int_distribution<int> phase_dist(0, p_val - 1);
            new_phase = phase_dist(rng);
        }
        
        if (new_phase == old_phase) { iter++; continue; }
        
        // Calcular efeito da mudança (aplica in-place, reverte se rejeitar)
        int test_holes_K = current_holes_K;
        int test_holes_side = current_holes_side;
        double test_weighted_side = current_weighted_side;
        int test_fragile_K = current_fragile_K;
        
        // Remover fase antiga
        int first_x_old = (old_phase + M) % p_val;
        for (int x = first_x_old; x < total_K; x += p_val) {
            bool in_K = (x >= M && x < M + K);
            if (in_K) {
                if (coverage[x] == 1) test_fragile_K--;
                else if (coverage[x] == 2) test_fragile_K++;
            }
            coverage[x]--;
            if (coverage[x] == 0) {
                if (in_K) test_holes_K++;
                else { test_holes_side++; test_weighted_side += weight[x]; }
            }
        }
        
        // Adicionar fase nova
        int first_x_new = (new_phase + M) % p_val;
        for (int x = first_x_new; x < total_K; x += p_val) {
            bool in_K = (x >= M && x < M + K);
            if (coverage[x] == 0) {
                if (in_K) test_holes_K--;
                else { test_holes_side--; test_weighted_side -= weight[x]; }
            }
            coverage[x]++;
            if (in_K) {
                if (coverage[x] == 1) test_fragile_K++;
                else if (coverage[x] == 2) test_fragile_K--;
            }
        }
        
        double old_E, new_E;
        if (mode == 5) {
            // Mode 5 (D3): maximize d_min (distance of nearest lateral hole)
            int test_dmin = compute_dmin(coverage, M, K);
            old_E = current_holes_K * 10000.0 + (M - current_dmin);
            new_E = test_holes_K * 10000.0 + (M - test_dmin);
        } else if (mode == 4) {
            // Mode 4 (D2): proximity-weighted lateral holes
            old_E = current_holes_K * 10000.0 + current_weighted_side;
            new_E = test_holes_K * 10000.0 + test_weighted_side;
        } else if (mode == 3) {
            old_E = current_holes_K * 10000.0 + current_holes_side;
            new_E = test_holes_K * 10000.0 + test_holes_side;
        } else {
            old_E = current_holes_K * 10000.0 + current_fragile_K;
            new_E = test_holes_K * 10000.0 + test_fragile_K;
        }
        
        double delta_E = new_E - old_E;
        
        bool accept = false;
        if (delta_E <= 0) accept = true;
        else {
            uniform_real_distribution<double> real_dist(0.0, 1.0);
            if (real_dist(rng) < exp(-delta_E / T)) accept = true;
        }
        
        if (accept) {
            current_holes_K = test_holes_K;
            current_holes_side = test_holes_side;
            current_weighted_side = test_weighted_side;
            current_fragile_K = test_fragile_K;
            phases[p_idx] = new_phase;
            
            if (mode == 5) current_dmin = compute_dmin(coverage, M, K);
            
            int current_metric;
            if (mode == 5) current_metric = M - current_dmin;
            else if (mode == 4) current_metric = (int)(current_weighted_side * 1000);
            else if (mode == 3) current_metric = current_holes_side;
            else current_metric = current_fragile_K;
            
            if (current_holes_K < best_holes_K || (current_holes_K == best_holes_K && current_metric < best_metric)) {
                best_holes_K = current_holes_K;
                best_metric = current_metric;
                best_weighted_side = current_weighted_side;
                best_phases = phases;
            }
        } else {
            // Rollback
            for (int x = first_x_new; x < total_K; x += p_val) coverage[x]--;
            for (int x = first_x_old; x < total_K; x += p_val) coverage[x]++;
        }
        
        T *= cooling_rate;
        iter++;
    }
    
    // VERIFICAÇÃO INTERNA: recalcular cobertura a partir de best_phases
    vector<int> verify_cov(K, 0);
    for (int i = 0; i < N; i++) {
        int p = primes[i];
        int ph = best_phases[i];
        // posições t cobertas: t ≡ ph (mod p), t em [0, K-1]
        for (int t = ph % p; t < K; t += p) {
            verify_cov[t]++;
        }
    }
    int real_holes = 0;
    for (int t = 0; t < K; t++) {
        if (verify_cov[t] == 0) real_holes++;
    }
    
    if (real_holes > 0 && best_holes_K == 0) {
        // Bug detectado - reportar como falha
        cerr << "BUG: best_holes_K=0 mas verificacao encontrou " << real_holes << " buracos" << endl;
    }
    
    if (best_holes_K == 0 && real_holes == 0) {
        cout << "SUCCESS:" << iter << ":" << best_metric << endl;
        for (int i = 0; i < N; i++) {
            // Emitir a_i tal que X ≡ a_i (mod p) e p | (X + phase_i)
            // Se phase_i é a posição coberta, então X + phase_i ≡ 0 (mod p)
            // Portanto X ≡ -phase_i ≡ (p - phase_i) mod p
            int a_i = (primes[i] - best_phases[i] % primes[i]) % primes[i];
            cout << primes[i] << ":" << a_i << endl;
        }
    } else {
        cout << "FAILURE:" << (real_holes > 0 ? real_holes : best_holes_K) << ":" << iter << endl;
    }
    
    return 0;
}
