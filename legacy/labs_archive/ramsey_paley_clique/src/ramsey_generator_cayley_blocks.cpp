/**
 * ============================================================================
 * MOTOR DE BUSCA RESTRITA: GERADOR DE BLOCOS CÍCLICOS (LOWER BOUNDS)
 * ============================================================================
 * Objetivo: Encontrar grafos que provem limites inferiores (ex: R(5,5) >= 43).
 * 
 * Problema do SA Puro: O espaco de busca para V=42 e 2^861 (Entropia total).
 * O recozimento simulado puro fica preso em minimos locais porque a "superficie"
 * de energia e cheia de crateras formadas pela curvatura topologica.
 * 
 * Solucao (Metodo Exoo / Mathon): Impor forte simetria algebrica previa.
 * Ao inves de flipar arestas individuais, construimos o grafo usando Matrizes
 * Circulantes em Blocos. Por exemplo, para V=42, usamos 6 blocos de Z_7.
 * O espaco de busca cai drasticamente, e a simetria forcada empurra o 
 * algoritmo por cima dos minimos locais.
 */

#include <iostream>
#include <vector>
#include <cstdint>

using namespace std;

// Parametros do Grafo em Blocos
const int NUM_BLOCKS = 6;
const int BLOCK_SIZE = 7; // V = 42
const int V = NUM_BLOCKS * BLOCK_SIZE;

#include <random>
#include <cmath>
#include <chrono>

struct BigBitset {
    uint64_t words[1];
    BigBitset() { words[0] = 0; }
    void set(int v) { words[0] |= (1ULL << v); }
    void clear(int v) { words[0] &= ~(1ULL << v); }
    bool test(int v) const { return (words[0] & (1ULL << v)) != 0; }
    int popcount() const { return __builtin_popcountll(words[0]); }
    bool is_zero() const { return words[0] == 0; }
    BigBitset operator&(const BigBitset& other) const {
        BigBitset res; res.words[0] = words[0] & other.words[0]; return res;
    }
    void clear_up_to(int v) {
        if (v >= 63) words[0] = 0;
        else words[0] &= ~((1ULL << (v + 1)) - 1);
    }
    int get_first_bit_and_clear() {
        if (words[0] > 0) {
            uint64_t v = words[0] & -words[0];
            int idx = __builtin_ctzll(v);
            words[0] &= ~v;
            return idx;
        }
        return -1;
    }
};

BigBitset adj[64];
BigBitset comp[64];

// O estado do nosso otimizador e exatamente 123 bits:
// - 18 bits para blocos internos (6 blocos * 3 pares simetricos {1,6}, {2,5}, {3,4})
// - 105 bits para inter-blocos (15 pares de blocos * 7 shifts)
int intra_shifts[NUM_BLOCKS][3]; // 0/1
int inter_shifts[NUM_BLOCKS][NUM_BLOCKS][BLOCK_SIZE]; // 0/1

void build_graph_from_blocks() {
    for (int i = 0; i < V; i++) {
        adj[i].words[0] = 0;
        comp[i].words[0] = 0;
    }
    
    for (int b1 = 0; b1 < NUM_BLOCKS; b1++) {
        for (int b2 = b1; b2 < NUM_BLOCKS; b2++) {
            if (b1 == b2) {
                // Conexoes Internas (Simetricas)
                for (int s = 0; s < 3; s++) {
                    if (intra_shifts[b1][s]) {
                        int shift_val = s + 1; // 1, 2, ou 3
                        for (int i = 0; i < BLOCK_SIZE; i++) {
                            int u = b1 * BLOCK_SIZE + i;
                            int v1 = b1 * BLOCK_SIZE + (i + shift_val) % BLOCK_SIZE;
                            int v2 = b1 * BLOCK_SIZE + (i + BLOCK_SIZE - shift_val) % BLOCK_SIZE;
                            adj[u].set(v1); adj[v1].set(u);
                            adj[u].set(v2); adj[v2].set(u);
                        }
                    }
                }
            } else {
                // Conexoes Externas (Direcionadas por shift)
                for (int s = 0; s < BLOCK_SIZE; s++) {
                    if (inter_shifts[b1][b2][s]) {
                        for (int i = 0; i < BLOCK_SIZE; i++) {
                            int u = b1 * BLOCK_SIZE + i;
                            int v = b2 * BLOCK_SIZE + (i + s) % BLOCK_SIZE;
                            adj[u].set(v); adj[v].set(u);
                        }
                    }
                }
            }
        }
    }
    
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (i != j && !adj[i].test(j)) comp[i].set(j);
        }
    }
}

int count_total_K5(const BigBitset matrix[], int size) {
    int count = 0;
    for (int i = 0; i < size; i++) {
        BigBitset P1 = matrix[i];
        P1.clear_up_to(i);
        while (!P1.is_zero()) {
            int j = P1.get_first_bit_and_clear();
            BigBitset P2 = P1 & matrix[j];
            while (!P2.is_zero()) {
                int k = P2.get_first_bit_and_clear();
                BigBitset P3 = P2 & matrix[k];
                while (!P3.is_zero()) {
                    int l = P3.get_first_bit_and_clear();
                    count += (P3 & matrix[l]).popcount();
                }
            }
        }
    }
    return count;
}

void run_tabu_search_on_blocks() {
    cout << ">>> INICIANDO BUSCA RESTRITA POR BLOCOS CIRCULANTES (V=" << V << ") <<<" << endl;
    cout << "Espaco de busca comprimido de 2^861 para 2^123 bits exatos." << endl;
    
    std::mt19937 gen(1337);
    std::uniform_int_distribution<> rand_bit(0, 1);
    std::uniform_real_distribution<> rand_prob(0.0, 1.0);
    
    // 1. Inicializacao Aleatoria
    for (int b1 = 0; b1 < NUM_BLOCKS; b1++) {
        for (int s = 0; s < 3; s++) intra_shifts[b1][s] = rand_bit(gen);
        for (int b2 = b1 + 1; b2 < NUM_BLOCKS; b2++) {
            for (int s = 0; s < BLOCK_SIZE; s++) inter_shifts[b1][b2][s] = rand_bit(gen);
        }
    }
    
    build_graph_from_blocks();
    int current_E = count_total_K5(adj, V) + count_total_K5(comp, V);
    int best_E = current_E;
    
    cout << "Energia Inicial: " << current_E << " cliques K5" << endl;
    
    double T = 10.0;
    long long iter = 0;
    
    while (T > 0.001) {
        iter++;
        
        // Sorteia um gene para mutar
        bool is_intra = (rand_prob(gen) < 0.15); // 18 de 123 sao intra
        int b1, b2, s;
        if (is_intra) {
            b1 = gen() % NUM_BLOCKS;
            s = gen() % 3;
            intra_shifts[b1][s] ^= 1;
        } else {
            b1 = gen() % (NUM_BLOCKS - 1);
            b2 = b1 + 1 + (gen() % (NUM_BLOCKS - b1 - 1));
            s = gen() % BLOCK_SIZE;
            inter_shifts[b1][b2][s] ^= 1;
        }
        
        // Avalia Energia (Como o bloco gira o grafo inteiro, o delta e massivo, recalcula tudo)
        build_graph_from_blocks();
        int new_E = count_total_K5(adj, V) + count_total_K5(comp, V);
        int delta_E = new_E - current_E;
        
        if (delta_E < 0 || exp(-delta_E / T) > rand_prob(gen)) {
            // Aceita
            current_E = new_E;
            if (current_E < best_E) {
                best_E = current_E;
                cout << "Iter: " << iter << " | Temp: " << T << " | Melhor Energia: " << best_E << endl;
                if (best_E == 0) {
                    cout << ">>> GRAFO DE EXOO ENCONTRADO! R(5,5) >= 43 PROVADO! <<<" << endl;
                    break;
                }
            }
        } else {
            // Reverte
            if (is_intra) intra_shifts[b1][s] ^= 1;
            else inter_shifts[b1][b2][s] ^= 1;
            // O grafo real nao precisa ser revertido se nao formos usar a delta, mas mantemos o estado.
        }
        
        T *= 0.99999;
    }
    
    cout << "Busca Finalizada. Melhor grafo encontrado teve " << best_E << " cliques sobreviventes." << endl;
}

int main() {
    run_tabu_search_on_blocks();
    return 0;
}
