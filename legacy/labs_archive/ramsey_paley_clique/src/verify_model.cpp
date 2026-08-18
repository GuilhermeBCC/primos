#include <iostream>
#include <fstream>
#include <vector>
#include <sstream>
#include <cmath>

using namespace std;

int get_edge_id(int u, int v, int V) {
    if (u > v) swap(u, v);
    int idx = u * V - (u * (u + 1)) / 2 + (v - u) - 1;
    return idx + 1;
}

int adj[100][100];

bool check_clique(int V, int K, int k_curr, int last_v, vector<int>& clique, int edge_type) {
    if (k_curr == K) {
        cout << "Vertices: ";
        for (int v : clique) cout << v << " ";
        cout << endl;
        return true;
    }
    for (int v = last_v + 1; v < V; v++) {
        bool ok = true;
        for (int u : clique) {
            if (adj[u][v] != edge_type) {
                ok = false;
                break;
            }
        }
        if (ok) {
            clique.push_back(v);
            if (check_clique(V, K, k_curr + 1, v, clique, edge_type)) return true;
            clique.pop_back();
        }
    }
    return false;
}

int main(int argc, char** argv) {
    if (argc < 4) {
        cout << "Uso: " << argv[0] << " <arquivo.model> <V> <K>" << endl;
        return 1;
    }
    
    string filename = argv[1];
    int V = stoi(argv[2]);
    int K = stoi(argv[3]);
    
    ifstream in(filename);
    if (!in) {
        cout << "Erro ao abrir " << filename << endl;
        return 1;
    }
    
    int lit;
    while (in >> lit) {
        if (lit == 0) continue;
        bool val = (lit > 0);
        int var = abs(lit);
        
        int found_u = -1, found_v = -1;
        for (int u = 0; u < V; u++) {
            for (int v = u + 1; v < V; v++) {
                if (get_edge_id(u, v, V) == var) {
                    found_u = u; found_v = v;
                    break;
                }
            }
            if (found_u != -1) break;
        }
        
        if (found_u != -1) {
            adj[found_u][found_v] = val ? 1 : 0;
            adj[found_v][found_u] = val ? 1 : 0;
        }
    }
    
    vector<int> clique;
    bool has_K = check_clique(V, K, 0, -1, clique, 1);
    
    vector<int> indep;
    bool has_coK = check_clique(V, K, 0, -1, indep, 0);
    
    if (has_K) {
        cout << "FALHA: Encontrou K_" << K << " no grafo G." << endl;
    } else {
        cout << "OK: Nenhum K_" << K << " no grafo G." << endl;
    }
    
    if (has_coK) {
        cout << "FALHA: Encontrou Independente_" << K << " (co-K" << K << ")." << endl;
    } else {
        cout << "OK: Nenhum co-K" << K << " encontrado." << endl;
    }
    
    if (!has_K && !has_coK) {
        cout << ">>> VERIFICACAO BEM-SUCEDIDA: O modelo SAT e um Grafo Ramsey Valido! <<<" << endl;
    }
    
    return 0;
}
