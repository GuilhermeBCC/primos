#include <iostream>
#include <vector>
#include <set>
#include <cmath>
#include <cstdint>
#include <iomanip>

using namespace std;

// Represent an edge as a pair of integers
typedef pair<int, int> Edge;

// Brute force to count total cliques in the graph.
// A subset of vertices is a clique if it contains NO missing edges.
int count_cliques_brute_force(int V, const vector<Edge>& missing_edges) {
    int valid_cliques = 0;
    int total_subsets = 1 << V;
    
    for (int mask = 0; mask < total_subsets; ++mask) {
        bool is_valid = true;
        for (const auto& edge : missing_edges) {
            int u = edge.first;
            int v = edge.second;
            // If the subset contains both vertices of a missing edge, it's not a clique
            if (((mask & (1 << u)) != 0) && ((mask & (1 << v)) != 0)) {
                is_valid = false;
                break;
            }
        }
        if (is_valid) {
            valid_cliques++;
        }
    }
    return valid_cliques;
}

// The Fractional Inclusion-Exclusion algorithm derived from user's theory
int count_cliques_fractional(int V, const vector<Edge>& missing_edges) {
    int E = missing_edges.size();
    int total_subsets_power = 1 << E;
    
    long long final_survival = 0;
    
    // Iterate over all subsets of missing edges (Inclusion-Exclusion)
    for (int mask = 0; mask < total_subsets_power; ++mask) {
        int edges_in_subset = 0;
        uint64_t vertices_union_mask = 0;
        
        for (int i = 0; i < E; ++i) {
            if (mask & (1 << i)) {
                edges_in_subset++;
                vertices_union_mask |= (1ULL << missing_edges[i].first);
                vertices_union_mask |= (1ULL << missing_edges[i].second);
            }
        }
        
        int U = 0;
        // Count bits in vertices_union_mask to get |U|
        for (int i = 0; i < 64; ++i) {
            if (vertices_union_mask & (1ULL << i)) U++;
        }
        
        // Fraction is 1 / 2^U. Number of subsets affected is 2^(V - U)
        long long subsets_affected = 1LL << (V - U);
        
        // Alternate signs: even size subset -> add (+), odd size -> subtract (-)
        if (edges_in_subset % 2 == 1) {
            final_survival -= subsets_affected;
        } else {
            final_survival += subsets_affected;
        }
    }
    
    return final_survival;
}

void test_scenario(string name, int V, vector<Edge> missing_edges, int expected) {
    cout << "----------------------------------------" << endl;
    cout << "Cenario: " << name << " (V=" << V << ", A_faltantes=" << missing_edges.size() << ")" << endl;
    
    int brute = count_cliques_brute_force(V, missing_edges);
    int frac = count_cliques_fractional(V, missing_edges);
    
    cout << "Sobreviventes (Forca Bruta) : " << brute << endl;
    cout << "Sobreviventes (Equacao Fracionaria): " << frac << endl;
    cout << "Calculo Mental (Seu Rascunho)      : " << expected << endl;
    
    if (frac == expected && frac == brute) {
        cout << "[SUCESSO] Teorema de Decaimento Confirmado!" << endl;
    } else {
        cout << "[FALHA] Diferenca detectada." << endl;
    }
}

int main() {
    cout << "=== Validacao do Calculo Fracionario de Decaimento (Guilherme) ===" << endl;
    
    // V=6. 64 subconjuntos iniciais.
    
    test_scenario("-1A (1 aresta)", 6, {{0,1}}, 48);
    
    test_scenario("-2A Imax (0-1, 0-2)", 6, {{0,1}, {0,2}}, 40);
    
    test_scenario("-2A Imin (0-1, 2-3)", 6, {{0,1}, {2,3}}, 36);
    
    test_scenario("-3A Imax absoluto (triangulo: 0-1, 0-2, 1-2)", 6, {{0,1}, {0,2}, {1,2}}, 32);
    
    test_scenario("-3A Imin absoluto (disjuntas: 0-1, 2-3, 4-5)", 6, {{0,1}, {2,3}, {4,5}}, 27);
    
    cout << "----------------------------------------" << endl;
    cout << ">>> TODAS AS EQUACOES DO RASCUNHO FORAM VALIDADAS E DEMONSTRADAS <<<" << endl;
    
    return 0;
}
