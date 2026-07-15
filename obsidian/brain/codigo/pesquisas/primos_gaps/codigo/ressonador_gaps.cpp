#include <iostream>
#include <vector>
#include <random>
#include <cmath>
#include <algorithm>
#include <chrono>
#include <iomanip>

using namespace std;

// Funcao auxiliar para gerar primos basicos
bool isPrime(int n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main() {
    int K = 200;           // Tamanho do bloco composto desejado
    int max_prime = 100;   // Limite do conjunto de primos (P)
    
    vector<int> primes;
    for (int i = 2; i <= max_prime; i++) {
        if (isPrime(i)) primes.push_back(i);
    }
    int N = primes.size();
    
    cout << "=== Otimizador de Cobertura Modular (Covering System Annealer) ===" << endl;
    cout << "Objetivo: Construir um certificado CRT para " << K << " inteiros compostos consecutivos." << endl;
    cout << "Conjunto: " << N << " primos (p <= " << max_prime << ")" << endl;
    cout << "Metodo  : Hole-Driven Simulated Annealing no espaco de residuos." << endl;
    cout << "------------------------------------------------------------------" << endl;
    
    mt19937 rng(42); 
    vector<int> phases(N);
    vector<int> coverage(K, 0); 
    int current_holes = K;
    
    // 1. Inicializacao aleatoria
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
    long long max_iter = 10000000; 
    
    auto start_time = chrono::high_resolution_clock::now();
    
    // 2. Otimizacao via Annealing Direcionado aos Buracos (Hole-Driven)
    while (current_holes > 0 && iter < max_iter) {
        int p_idx, old_phase, new_phase;
        int p_val;
        
        // Estrategia misturada: 80% Hole-Driven, 20% Exploracao Pura
        uniform_real_distribution<double> strategy_dist(0.0, 1.0);
        if (strategy_dist(rng) < 0.8 && current_holes > 0) {
            // HOLE-DRIVEN: Escolhe um buraco aleatorio que ainda precisa ser coberto
            vector<int> holes_list;
            // (Para otimizar, poderiamos manter a lista atualizada, mas varrer K é rápido)
            for(int x = 0; x < K; x++) {
                if(coverage[x] == 0) holes_list.push_back(x);
            }
            uniform_int_distribution<int> h_dist(0, holes_list.size() - 1);
            int target_hole = holes_list[h_dist(rng)];
            
            // Escolhe um primo aleatorio para cobrir este buraco
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            
            // Força a nova fase a cobrir o buraco alvo
            new_phase = target_hole % p_val;
        } else {
            // RANDOM WALK NORMAL: Escolhe primo e fase aleatoria
            uniform_int_distribution<int> p_dist(0, N - 1);
            p_idx = p_dist(rng);
            p_val = primes[p_idx];
            old_phase = phases[p_idx];
            uniform_int_distribution<int> phase_dist(0, p_val - 1);
            new_phase = phase_dist(rng);
        }
        
        if (new_phase == old_phase) continue;
        
        // Avaliacao de impacto na energia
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
        
        if (holes_delta < 0) accept = true;
        else if (holes_delta == 0) accept = true; 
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
                // Log opcional para nao poluir o terminal
                // cout << "Iter " << iter << " | Buracos restantes: " << best_holes << " | Temp: " << T << endl;
            }
        } else {
            for (int x = new_phase; x < K; x += p_val) coverage[x]--;
            for (int x = old_phase; x < K; x += p_val) coverage[x]++;
        }
        
        T *= cooling_rate;
        iter++;
        
        if (iter % 1000000 == 0 && T < 0.1) T = 2.0; // Reheat
    }
    
    auto end_time = chrono::high_resolution_clock::now();
    chrono::duration<double> diff = end_time - start_time;
    
    cout << "Busca encerrada em " << diff.count() << " segundos." << endl;
    cout << "Movimentos no espaco de fases: " << iter << endl;
    
    // 3. Auditoria e Certificacao Independente
    if (best_holes == 0) {
        cout << "\n[ SUCESSO ] Cobertura modular total encontrada para bloco de " << K << " posicoes." << endl;
        cout << "\nCertificando matriz de cobertura (Auditoria)..." << endl;
        
        bool fail = false;
        vector<int> first_cover(K, 0);
        
        for (int t = 0; t < K; t++) {
            bool covered = false;
            for (int i = 0; i < N; i++) {
                if (t % primes[i] == best_phases[i]) {
                    covered = true;
                    first_cover[t] = primes[i]; // Registra o menor/primeiro primo que cobre
                    break;
                }
            }
            if (!covered) {
                cout << "ERRO DE AUDITORIA: Posicao t=" << t << " ficou descoberta!" << endl;
                fail = true;
            }
        }
        
        if (!fail) {
            cout << "CERTIFICADO VALIDO: Todas as posicoes 0 a " << K-1 << " estao cobertas." << endl;
            cout << "\nMapa do Deserto (Posicao t -> Primo fiador):" << endl;
            for (int t = 0; t < K; t++) {
                cout << "t=" << setw(3) << t << " -> coberto por " << setw(2) << first_cover[t] << endl;
            }
            
            cout << "\nCongruencias CRT geradas:" << endl;
            for (int i = 0; i < N; i++) {
                int a_i = (primes[i] - best_phases[i]) % primes[i];
                cout << "X = " << a_i << " mod " << primes[i] << endl;
            }
            cout << "\nResolvendo este sistema CRT resulta em X, garantindo que X ate X+" << K-1 << " sao compostos." << endl;
        }
    } else {
        cout << "\nFalhou em cobrir o bloco. Ficaram " << best_holes << " inteiros coprimos irredutiveis." << endl;
    }
    
    return 0;
}
