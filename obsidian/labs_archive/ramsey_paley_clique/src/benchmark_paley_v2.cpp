#include <iostream>
#include <vector>
#include <cstdint>
#include <chrono>
#include <algorithm>

using namespace std;
using namespace std::chrono;

// ========================================================================
// ESTRUTURA V2: MULTI-WORD BITBOARD (Ate 256 Vertices)
// ========================================================================
struct BigBitset {
    uint64_t words[4];
    
    BigBitset() { words[0] = words[1] = words[2] = words[3] = 0; }
    
    void set(int v) { words[v / 64] |= (1ULL << (v % 64)); }
    bool test(int v) const { return (words[v / 64] & (1ULL << (v % 64))) != 0; }
    void clear(int v) { words[v / 64] &= ~(1ULL << (v % 64)); }
    
    int popcount() const {
        return __builtin_popcountll(words[0]) + __builtin_popcountll(words[1]) + 
               __builtin_popcountll(words[2]) + __builtin_popcountll(words[3]);
    }
    
    bool is_zero() const {
        return (words[0] == 0 && words[1] == 0 && words[2] == 0 && words[3] == 0);
    }
    
    BigBitset operator&(const BigBitset& other) const {
        BigBitset res;
        for(int i=0; i<4; i++) res.words[i] = words[i] & other.words[i];
        return res;
    }
    BigBitset operator|(const BigBitset& other) const {
        BigBitset res;
        for(int i=0; i<4; i++) res.words[i] = words[i] | other.words[i];
        return res;
    }
    BigBitset operator&=(const BigBitset& other) {
        for(int i=0; i<4; i++) words[i] &= other.words[i];
        return *this;
    }
    BigBitset operator~() const {
        BigBitset res;
        for(int i=0; i<4; i++) res.words[i] = ~words[i];
        return res;
    }
    
    // Retorna o indice do primeiro bit 1 e o limpa. O(1) por word.
    int get_first_bit_and_clear() {
        for(int i=0; i<4; i++) {
            if (words[i] > 0) {
                uint64_t v = words[i] & -words[i];
                int idx = __builtin_ctzll(v) + (i * 64);
                words[i] &= ~v;
                return idx;
            }
        }
        return -1;
    }
};

BigBitset adj[256];
int current_max_clique = 0;
long long search_steps = 0;

void build_paley_v2(int p) {
    for (int i = 0; i < p; i++) {
        for (int w = 0; w < 4; w++) adj[i].words[w] = 0;
    }
    vector<bool> is_res(p, false);
    for (int i = 1; i < p; i++) is_res[(i * i) % p] = true;
    for (int i = 0; i < p; i++) {
        for (int j = 0; j < p; j++) {
            if (i == j) continue;
            int diff = (i - j) % p;
            if (diff < 0) diff += p;
            if (is_res[diff]) adj[i].set(j);
        }
    }
}

// ========================================================================
// ALGORITMO 1: BBMC CLASSICO (Apenas poda por tamanho)
// ========================================================================
void expand_classic(BigBitset R, BigBitset P) {
    search_steps++;
    if (P.is_zero()) {
        int r_size = R.popcount();
        if (r_size > current_max_clique) current_max_clique = r_size;
        return;
    }
    if (R.popcount() + P.popcount() <= current_max_clique) return;

    BigBitset temp_P = P;
    while (!temp_P.is_zero()) {
        int v_idx = temp_P.get_first_bit_and_clear();
        BigBitset new_R = R;
        new_R.set(v_idx);
        expand_classic(new_R, P & adj[v_idx]);
        P.clear(v_idx);
    }
}

// ========================================================================
// ALGORITMO 2: SOTA MCQD (Poda por Coloração Gulosa)
// O verdadeiro padrao ouro academico.
// ========================================================================
void expand_coloring(BigBitset R, BigBitset P) {
    search_steps++;
    if (P.is_zero()) {
        int r_size = R.popcount();
        if (r_size > current_max_clique) current_max_clique = r_size;
        return;
    }
    
    int size_R = R.popcount();
    if (size_R + P.popcount() <= current_max_clique) return;

    // Heuristica de Coloracao Gulosa (Simulacao leve para poda SOTA)
    int colors = 0;
    BigBitset uncolored = P;
    while (!uncolored.is_zero()) {
        colors++;
        BigBitset color_class;
        BigBitset temp_u = uncolored;
        while (!temp_u.is_zero()) {
            int v = temp_u.get_first_bit_and_clear();
            color_class.set(v);
            // Remove vizinhos de v dos candidatos da mesma cor (pois precisam ser independentes)
            temp_u &= ~adj[v];
        }
        // Remove os coloridos
        uncolored &= ~color_class;
    }
    
    // Se o tamanho atual + limite de cores < recorde, PODA!
    if (size_R + colors <= current_max_clique) return;

    BigBitset temp_P = P;
    while (!temp_P.is_zero()) {
        int v_idx = temp_P.get_first_bit_and_clear();
        BigBitset new_R = R;
        new_R.set(v_idx);
        expand_coloring(new_R, P & adj[v_idx]);
        P.clear(v_idx);
    }
}

// ========================================================================
// ALGORITMO 3: MOTOR DO LAB (Cinetica de Decaimento Fracionario)
// ========================================================================
bool decay_prune(BigBitset P, int target_k) {
    int N = P.popcount();
    if (N < target_k) return true; 

    int missing_independent_edges = 0;
    BigBitset available = P;
    
    while (!available.is_zero()) {
        int u = available.get_first_bit_and_clear();
        BigBitset missing_neighbors = available & ~adj[u];
        
        if (!missing_neighbors.is_zero()) {
            int v = missing_neighbors.get_first_bit_and_clear();
            available.clear(v); 
            missing_independent_edges++;
        }
    }
    
    if (N - missing_independent_edges < target_k) {
        return true; 
    }
    
    return false;
}

void expand_decay(BigBitset R, BigBitset P) {
    search_steps++;
    if (P.is_zero()) {
        int r_size = R.popcount();
        if (r_size > current_max_clique) current_max_clique = r_size;
        return;
    }
    
    int size_R = R.popcount();
    if (size_R + P.popcount() <= current_max_clique) return;
    
    int target_k = current_max_clique - size_R + 1;
    if (decay_prune(P, target_k)) return; 

    BigBitset temp_P = P;
    while (!temp_P.is_zero()) {
        int v_idx = temp_P.get_first_bit_and_clear();
        BigBitset new_R = R;
        new_R.set(v_idx);
        expand_decay(new_R, P & adj[v_idx]);
        P.clear(v_idx);
    }
}

// ========================================================================
void run_comparison(int p) {
    cout << "\n=======================================================" << endl;
    cout << "GRAFO DE PALEY P_" << p << " (Matriz 2D/Multi-Word 256-bits)" << endl;
    build_paley_v2(p);
    BigBitset initial_P;
    for (int i = 0; i < p; i++) initial_P.set(i);

    // 1. CLASSICO
    current_max_clique = 0; search_steps = 0;
    auto start = high_resolution_clock::now();
    expand_classic(BigBitset(), initial_P);
    auto end = high_resolution_clock::now();
    long long steps_classic = search_steps;
    auto time_classic = duration_cast<milliseconds>(end - start).count();
    int clique_classic = current_max_clique;

    // 2. COLORACAO (MCQD SOTA)
    current_max_clique = 0; search_steps = 0;
    start = high_resolution_clock::now();
    expand_coloring(BigBitset(), initial_P);
    end = high_resolution_clock::now();
    long long steps_color = search_steps;
    auto time_color = duration_cast<milliseconds>(end - start).count();
    int clique_color = current_max_clique;

    // 3. DECAIMENTO (Motor do Lab)
    current_max_clique = 0; search_steps = 0;
    start = high_resolution_clock::now();
    expand_decay(BigBitset(), initial_P);
    end = high_resolution_clock::now();
    long long steps_decay = search_steps;
    auto time_decay = duration_cast<milliseconds>(end - start).count();
    int clique_decay = current_max_clique;

    cout << "-------------------------------------------------------" << endl;
    cout << "ALG 1: BBMC Classico          | Clique: " << clique_classic << " | " << steps_classic << " passos" << endl;
    cout << "ALG 2: SOTA MCQD (Coloracao)  | Clique: " << clique_color << " | " << steps_color << " passos" << endl;
    cout << "ALG 3: Cinetica Fracionaria   | Clique: " << clique_decay << " | " << steps_decay << " passos" << endl;
    cout << "-------------------------------------------------------" << endl;
    cout << "Eficiencia do Decaimento vs Classico: Reducao de " << 100.0 * (1.0 - (double)steps_decay / steps_classic) << "%" << endl;
    cout << "Eficiencia do Decaimento vs Color SOTA: Reducao de " << 100.0 * (1.0 - (double)steps_decay / steps_color) << "%" << endl;
}

int main() {
    cout << ">>> BENCHMARK OFICIAL V2: MULTI-WORD BITBOARD (Limite 256v) <<<" << endl;
    
    // Testamos os limites criptograficos (Alem dos 64 bits do uint64_t)
    // Vamos subir devagar devido a complexidade exponencial: 41, 61, 73, 89, 97
    vector<int> primes = {41, 61, 73, 89, 97};
    
    for (int p : primes) {
        run_comparison(p);
    }
    
    return 0;
}
