#include <iostream>
#include <vector>
#include <cstdint>
#include <bitset>
#include <chrono>

using namespace std;
using namespace std::chrono;

uint64_t adj[64];
int max_clique_size = 0;
long long search_steps = 0;
long long pruned_by_decay = 0;

// Pascal's Triangle
long long C[65][65];
void init_pascal() {
    for (int i = 0; i <= 64; i++) {
        C[i][0] = 1;
        for (int j = 1; j <= i; j++) {
            C[i][j] = C[i-1][j-1] + C[i-1][j];
        }
    }
}

inline int count_vertices(uint64_t mask) {
    return __builtin_popcountll(mask);
}

// Construtor dinamico de Grafos de Paley (ate 61 vertices)
void build_paley(int p) {
    for (int i = 0; i < p; i++) adj[i] = 0;
    
    // Determinar residuos quadraticos
    vector<bool> is_res(p, false);
    for (int i = 1; i < p; i++) {
        is_res[(i * i) % p] = true;
    }
    
    // Conectar arestas se a diferenca for residuo quadratico
    for (int i = 0; i < p; i++) {
        for (int j = 0; j < p; j++) {
            if (i == j) continue;
            int diff = (i - j) % p;
            if (diff < 0) diff += p;
            if (is_res[diff]) {
                adj[i] |= (1ULL << j);
            }
        }
    }
}

// --------------------------------------------------------------------
// MOTOR 1: BBMC CLASSICO (SOTA DETERMINISTICO)
// --------------------------------------------------------------------
void expand_classic(uint64_t R, uint64_t P) {
    search_steps++;

    if (P == 0) {
        int current_size = count_vertices(R);
        if (current_size > max_clique_size) {
            max_clique_size = current_size;
        }
        return;
    }
    
    // Poda Classica
    if (count_vertices(R) + count_vertices(P) <= max_clique_size) return;

    uint64_t temp_P = P;
    while (temp_P > 0) {
        uint64_t v = temp_P & -temp_P; 
        int v_idx = __builtin_ctzll(v); 
        
        expand_classic(R | v, P & adj[v_idx]);
        
        P &= ~v;
        temp_P &= ~v;
    }
}

// --------------------------------------------------------------------
// MOTOR 2: BBMC + PODA DE DECAIMENTO FRACIONARIO
// --------------------------------------------------------------------
bool decay_prune(uint64_t P, int target_k) {
    int N = count_vertices(P);
    if (N < target_k) return true; 
    
    int missing_edges = 0;
    uint64_t temp_P = P;
    while (temp_P > 0) {
        uint64_t v = temp_P & -temp_P;
        int v_idx = __builtin_ctzll(v);
        uint64_t missing_neighbors = P & ~adj[v_idx];
        missing_neighbors &= (~0ULL << (v_idx + 1));
        missing_edges += count_vertices(missing_neighbors);
        temp_P &= ~v;
    }
    
    if (missing_edges == 0) return false;

    // Limite de Turan (adaptado para a cinetica do lab)
    double r = target_k - 1;
    if (r <= 0) return false;
    double max_edges_turan = ((r - 1.0) / (2.0 * r)) * (N * N);
    double current_edges = (N * (N - 1) / 2.0) - missing_edges;
    
    if (current_edges <= max_edges_turan) {
        return true; 
    }
    
    return false;
}

void expand_decay(uint64_t R, uint64_t P) {
    search_steps++;

    if (P == 0) {
        int current_size = count_vertices(R);
        if (current_size > max_clique_size) {
            max_clique_size = current_size;
        }
        return;
    }
    
    int size_R = count_vertices(R);
    if (size_R + count_vertices(P) <= max_clique_size) return;
    
    // Nova poda introduzida
    int target_k = max_clique_size - size_R + 1;
    if (decay_prune(P, target_k)) {
        pruned_by_decay++;
        return; 
    }

    uint64_t temp_P = P;
    while (temp_P > 0) {
        uint64_t v = temp_P & -temp_P; 
        int v_idx = __builtin_ctzll(v); 
        
        expand_decay(R | v, P & adj[v_idx]);
        
        P &= ~v;
        temp_P &= ~v;
    }
}

// --------------------------------------------------------------------
// CONTROLADOR DO BENCHMARK
// --------------------------------------------------------------------
void run_benchmark(int p) {
    cout << "\n=======================================================" << endl;
    cout << "GRAFO DE PALEY P_" << p << endl;
    build_paley(p);
    uint64_t initial_P = (1ULL << p) - 1; 

    // Teste 1: Classico
    max_clique_size = 0;
    search_steps = 0;
    auto start = high_resolution_clock::now();
    expand_classic(0ULL, initial_P);
    auto end = high_resolution_clock::now();
    auto duration_classic = duration_cast<milliseconds>(end - start).count();
    
    long long steps_classic = search_steps;
    int clique_classic = max_clique_size;

    // Teste 2: Hibrido (Decaimento)
    max_clique_size = 0;
    search_steps = 0;
    pruned_by_decay = 0;
    start = high_resolution_clock::now();
    expand_decay(0ULL, initial_P);
    end = high_resolution_clock::now();
    auto duration_decay = duration_cast<milliseconds>(end - start).count();

    cout << "Clique Maximo (w(G)) Encontrado : " << clique_classic << endl;
    cout << "-------------------------------------------------------" << endl;
    cout << "MOTOR CLASSICO (SOTA) " << endl;
    cout << "  Passos Recursivos             : " << steps_classic << endl;
    cout << "  Tempo de CPU                  : " << duration_classic << " ms" << endl;
    cout << "-------------------------------------------------------" << endl;
    cout << "MOTOR DECAIMENTO FRACIONARIO " << endl;
    cout << "  Passos Recursivos             : " << search_steps << endl;
    cout << "  Arvores Podadas Pela Formula  : " << pruned_by_decay << endl;
    cout << "  Tempo de CPU                  : " << duration_decay << " ms" << endl;
    
    double reduction = 100.0 * (1.0 - (double)search_steps / (double)steps_classic);
    cout << "\n>>> REDUCAO DE ESPACO NP: " << reduction << " % <<<" << endl;
    cout << "=======================================================" << endl;
}

int main() {
    init_pascal();
    cout << "INICIANDO TESTE DE PRESSAO BITBOARD (Lim: 64 Bits)" << endl;
    
    vector<int> paley_primes = {13, 17, 29, 37, 41, 53, 61};
    
    for (int p : paley_primes) {
        run_benchmark(p);
    }
    
    return 0;
}
