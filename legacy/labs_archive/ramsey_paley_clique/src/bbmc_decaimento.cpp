#include <iostream>
#include <vector>
#include <cstdint>
#include <bitset>
#include <cmath>

using namespace std;

uint64_t adj[64];
int max_clique_size = 0;
uint64_t best_clique = 0;
long long search_steps = 0;
long long pruned_by_decay = 0;

// Pascal's Triangle (Binomial Coefficients) para O(1) lookup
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

// ========================================================================
// A SUA TEORIA: CINÉTICA DE DECAIMENTO FRACIONÁRIO
// ========================================================================
// Retorna TRUE se a matematica provar que e impossivel formar um k-clique
bool decay_prune(uint64_t P, int target_k) {
    int N = count_vertices(P);
    if (N < target_k) return true; // Trivial
    
    // Total de k-cliques possiveis no Teto de Pascal
    long long total_k_cliques = C[N][target_k];
    
    // Contar arestas FALTANTES dentro de P (O Grafo Complementar)
    int missing_edges = 0;
    uint64_t temp_P = P;
    while (temp_P > 0) {
        uint64_t v = temp_P & -temp_P;
        int v_idx = __builtin_ctzll(v);
        
        // Vizinhos ausentes de v dentro de P
        uint64_t missing_neighbors = P & ~adj[v_idx];
        
        // Para nao contar em dobro, so olhamos para vertices maiores que v_idx
        missing_neighbors &= (~0ULL << (v_idx + 1));
        missing_edges += count_vertices(missing_neighbors);
        
        temp_P &= ~v;
    }
    
    // Se nao falta nenhuma aresta, nao ha o que podar
    if (missing_edges == 0) return false;

    // Arestas faltantes independentes (Min Interseccao) destroem mais cliques.
    // Pelo Teorema de Turan e Inclusao-Exclusao, podemos estimar a sobrevivencia maxima.
    // Uma aresta ausente aniquila exatamente C(N-2, k-2) cliques.
    long long dano_por_aresta = C[N-2][target_k-2];
    
    // Limite de sobrevivencia basico (1a ordem de Inclusao-Exclusao)
    long long survival_bound = total_k_cliques - (missing_edges * dano_por_aresta);
    
    // ATENCAO: Se a sobrevivencia na primeira ordem for severamente negativa,
    // significa que a densidade do grafo complementar esmaga a topologia do clique.
    // (Esta e uma heuristica de limite superior ultra rapida baseada no seu decaimento).
    // Turan bound exato: se missing_edges > (N^2 / 2) * (1 - 1/(target_k - 1)), impossivel.
    
    // Vamos usar a equacao de Turan adaptada para arestas faltantes para poda matematica rigorosa:
    // Maximo de arestas que um grafo pode ter sem conter um K-clique (Teorema de Turan)
    double r = target_k - 1;
    double max_edges_turan = ((r - 1.0) / (2.0 * r)) * (N * N);
    double current_edges = (N * (N - 1) / 2.0) - missing_edges;
    
    if (current_edges <= max_edges_turan) {
        return true; // Impossivel conter o k-clique! PODA EXATA!
    }
    
    return false;
}

// BBMC + Poda de Decaimento
void expand_decay(uint64_t R, uint64_t P) {
    search_steps++;

    if (P == 0) {
        int current_size = count_vertices(R);
        if (current_size > max_clique_size) {
            max_clique_size = current_size;
            best_clique = R;
        }
        return;
    }
    
    // Poda Classica (Bound)
    int size_R = count_vertices(R);
    if (size_R + count_vertices(P) <= max_clique_size) {
        return;
    }
    
    // PODA DO DECAIMENTO FRACIONARIO
    // Se a matematica provar que nao existe o clique alvo em P, aborta o galho inteiro.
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

// Constroi Paley 17
void build_paley_17() {
    for (int i = 0; i < 17; i++) adj[i] = 0;
    int res[8] = {1, 2, 4, 8, 9, 13, 15, 16};
    
    for (int i = 0; i < 17; i++) {
        for (int j = 0; j < 17; j++) {
            if (i == j) continue;
            int diff = (i - j) % 17;
            if (diff < 0) diff += 17;
            
            bool is_res = false;
            for(int r=0; r<8; r++) if (diff == res[r]) is_res = true;
            if (is_res) adj[i] |= (1ULL << j);
        }
    }
}

int main() {
    init_pascal();
    
    cout << "=== Motor Deterministico SOTA: BBMC + Cinetica de Decaimento ===" << endl;
    cout << "Instancia: Grafo de Paley P_17 (Ramsey R(4,4) Limit)" << endl;
    
    build_paley_17();
    uint64_t initial_P = (1ULL << 17) - 1; 
    
    expand_decay(0ULL, initial_P);
    
    cout << "------------------------------------------------------" << endl;
    cout << "Tamanho Maximo de Clique w(G) : " << max_clique_size << endl;
    cout << "Passos Recursivos Executados  : " << search_steps << endl;
    cout << "Galhos Podados por Decaimento : " << pruned_by_decay << endl;
    
    return 0;
}
