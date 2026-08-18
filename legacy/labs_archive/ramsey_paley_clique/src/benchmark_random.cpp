#include <iostream>
#include <vector>
#include <cstdint>
#include <chrono>
#include <random>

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

void build_random_graph(int v, double density, int seed = 42) {
    for (int i = 0; i < v; i++) {
        for (int w = 0; w < 4; w++) adj[i].words[w] = 0;
    }
    mt19937 gen(seed);
    bernoulli_distribution d(density);
    
    for (int i = 0; i < v; i++) {
        for (int j = i + 1; j < v; j++) {
            if (d(gen)) {
                adj[i].set(j);
                adj[j].set(i);
            }
        }
    }
}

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
void expand_coloring(BigBitset R, BigBitset P) {
    search_steps++;
    if (P.is_zero()) {
        int r_size = R.popcount();
        if (r_size > current_max_clique) current_max_clique = r_size;
        return;
    }
    int size_R = R.popcount();
    if (size_R + P.popcount() <= current_max_clique) return;

    int colors = 0;
    BigBitset uncolored = P;
    while (!uncolored.is_zero()) {
        colors++;
        BigBitset color_class;
        BigBitset temp_u = uncolored;
        while (!temp_u.is_zero()) {
            int v = temp_u.get_first_bit_and_clear();
            color_class.set(v);
            temp_u &= ~adj[v];
        }
        uncolored &= ~color_class;
    }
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
bool decay_prune(BigBitset P, int target_k) {
    int N = P.popcount();
    if (N < target_k) return true; 

    // CINETICA FRACIONARIA EXATA (Sem Turan Reverso)
    // Se encontrarmos arestas ausentes que nao se tocam (Intersecao Minima / Independentes),
    // cada uma delas OBRIGA que pelo menos 1 vertice do par fique de fora do clique.
    // Portanto, o clique maximo possivel e exatamente N - (numero de arestas independentes ausentes).
    
    int missing_independent_edges = 0;
    BigBitset available = P;
    
    while (!available.is_zero()) {
        int u = available.get_first_bit_and_clear();
        
        // Vizinhos ausentes de 'u' que ainda estao disponiveis
        BigBitset missing_neighbors = available & ~adj[u];
        
        if (!missing_neighbors.is_zero()) {
            // Pegamos a primeira aresta ausente
            int v = missing_neighbors.get_first_bit_and_clear();
            // Retiramos 'v' do pool para garantir que as arestas sejam independentes
            available.clear(v); 
            missing_independent_edges++;
        }
    }
    
    // Prova Matematica: O Clique maximo em P e <= N - missing_independent_edges
    if (N - missing_independent_edges < target_k) {
        return true; // Poda Matematicamente Inatacavel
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
void run_time_benchmark(int v, double density) {
    cout << "\n=======================================================" << endl;
    cout << "GRAFO ALEATORIO G(n=" << v << ", p=" << density << ")" << endl;
    build_random_graph(v, density);
    BigBitset initial_P;
    for (int i = 0; i < v; i++) initial_P.set(i);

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
    cout << "ALG 1: BBMC Classico          | Clique: " << clique_classic << " | " << time_classic << " ms | (" << steps_classic << " nos)" << endl;
    cout << "ALG 2: SOTA MCQD (Coloracao)  | Clique: " << clique_color << " | " << time_color << " ms | (" << steps_color << " nos)" << endl;
    cout << "ALG 3: Cinetica Fracionaria   | Clique: " << clique_decay << " | " << time_decay << " ms | (" << steps_decay << " nos)" << endl;
    cout << "-------------------------------------------------------" << endl;
}

int main() {
    cout << ">>> BENCHMARK DE TEMPO (GRAFOS ALEATORIOS DENSOS) <<<" << endl;
    cout << ">>> Densidade 50% (Erdos-Renyi) <<<" << endl;
    
    // Escala para forcarmos tempos consideraveis em processadores modernos
    vector<int> V_sizes = {100, 120, 150};
    
    for (int v : V_sizes) {
        run_time_benchmark(v, 0.5);
    }
    
    return 0;
}
