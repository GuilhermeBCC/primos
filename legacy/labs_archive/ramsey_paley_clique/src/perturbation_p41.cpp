/**
 * PERTURBACAO P_41 → K5-FREE
 *
 * P_41 tem V=41, d=20, omega=4, K5=205.
 * Estrategia: flipar arestas para destruir todos os K5
 * sem criar K5 no complemento (independent set de 5).
 *
 * MAPA DE CIRURGIA:
 * 1. Enumerar todos os 205 K5
 * 2. Para cada K5, quais arestas o "sustentam"?
 * 3. Cada flip de aresta destroi quantos K5?
 * 4. Cada flip cria quantos independent sets de 5?
 * 5. Busca gulosa: flipar a aresta que maximiza (K5_destruidos - IS5_criados)
 *
 * Se chegarmos a K5=0 e IS5=0, temos um grafo R(5,5)-extremal!
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <algorithm>
#include <set>

using namespace std;

const int V = 41;
bool adj[V][V];

int legendre(int a, int p) {
    a = ((a % p) + p) % p;
    if (a == 0) return 0;
    long long base = a, r = 1, mod = p;
    int exp = (p - 1) / 2;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) r = (r * base) % mod;
        exp >>= 1;
        base = (base * base) % mod;
    }
    return (r == 1) ? 1 : -1;
}

void build_paley() {
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            adj[i][j] = (i != j) && (legendre(i - j, V) == 1);
}

// Contar K5 contendo uma aresta especifica (u,v)
int count_K5_with_edge(int u, int v) {
    if (!adj[u][v]) return 0;
    // Vizinhos comuns de u e v
    vector<int> common;
    for (int w = 0; w < V; w++)
        if (w != u && w != v && adj[u][w] && adj[v][w])
            common.push_back(w);
    
    int cnt = 0;
    int nc = common.size();
    for (int i = 0; i < nc; i++)
        for (int j = i+1; j < nc; j++)
            if (adj[common[i]][common[j]])
                for (int k = j+1; k < nc; k++)
                    if (adj[common[i]][common[k]] && adj[common[j]][common[k]])
                        cnt++;
    return cnt;
}

// Contar IS5 (independent sets of size 5) contendo uma NAO-aresta (u,v)
int count_IS5_with_nonedge(int u, int v) {
    if (adj[u][v]) return 0;
    // Nao-vizinhos comuns de u e v (excluindo u e v)
    vector<int> common;
    for (int w = 0; w < V; w++)
        if (w != u && w != v && !adj[u][w] && !adj[v][w])
            common.push_back(w);
    
    int cnt = 0;
    int nc = common.size();
    for (int i = 0; i < nc; i++)
        for (int j = i+1; j < nc; j++)
            if (!adj[common[i]][common[j]])
                for (int k = j+1; k < nc; k++)
                    if (!adj[common[i]][common[k]] && !adj[common[j]][common[k]])
                        cnt++;
    return cnt;
}

int total_K5() {
    int cnt = 0;
    for (int a = 0; a < V; a++)
        for (int b = a+1; b < V; b++) if (adj[a][b])
            for (int c = b+1; c < V; c++) if (adj[a][c] && adj[b][c])
                for (int d = c+1; d < V; d++) if (adj[a][d] && adj[b][d] && adj[c][d])
                    for (int e = d+1; e < V; e++)
                        if (adj[a][e] && adj[b][e] && adj[c][e] && adj[d][e])
                            cnt++;
    return cnt;
}

int total_IS5() {
    int cnt = 0;
    for (int a = 0; a < V; a++)
        for (int b = a+1; b < V; b++) if (!adj[a][b])
            for (int c = b+1; c < V; c++) if (!adj[a][c] && !adj[b][c])
                for (int d = c+1; d < V; d++) if (!adj[a][d] && !adj[b][d] && !adj[c][d])
                    for (int e = d+1; e < V; e++)
                        if (!adj[a][e] && !adj[b][e] && !adj[c][e] && !adj[d][e])
                            cnt++;
    return cnt;
}

int degree(int v) {
    int d = 0;
    for (int i = 0; i < V; i++) if (adj[v][i]) d++;
    return d;
}

int main() {
    cout << "================================================================" << endl;
    cout << " PERTURBACAO P_41 -> K5-FREE" << endl;
    cout << "================================================================" << endl;

    build_paley();

    int K5_init = total_K5();
    int IS5_init = total_IS5();
    cout << endl << "Estado inicial P_41:" << endl;
    cout << "  K5 = " << K5_init << endl;
    cout << "  IS5 = " << IS5_init << endl;
    cout << "  Graus: todos = " << degree(0) << " (d-regular)" << endl;

    // ================================================================
    // MAPA: para cada aresta, quantos K5 ela sustenta?
    // ================================================================
    cout << endl << "--- Mapa de sustentacao de K5 por aresta ---" << endl;

    struct EdgeInfo {
        int u, v;
        int k5_sustained; // K5 destruidos se flipar esta aresta
        int is5_created;  // IS5 criados se flipar esta aresta  
        int score;        // k5_sustained - is5_created
    };

    vector<EdgeInfo> edges;
    int max_k5 = 0, total_sustain = 0;

    for (int u = 0; u < V; u++) {
        for (int v = u + 1; v < V; v++) {
            if (!adj[u][v]) continue;

            int k5 = count_K5_with_edge(u, v);
            if (k5 == 0) continue; // aresta nao sustenta nenhum K5

            // Se flipar (u,v): aresta vira nao-aresta
            // Novos IS5 criados = IS5 contendo {u,v} como nao-vizinhos
            // Simular o flip temporariamente
            adj[u][v] = adj[v][u] = false;
            int is5 = count_IS5_with_nonedge(u, v);
            adj[u][v] = adj[v][u] = true;

            edges.push_back({u, v, k5, is5, k5 - is5});
            max_k5 = max(max_k5, k5);
            total_sustain += k5;
        }
    }

    // Cada K5 tem C(5,2)=10 arestas, entao total_sustain = 10 * K5
    cout << "  Arestas sustentando K5: " << edges.size() << " de "
         << V*(V-1)/2 << " arestas totais" << endl;
    cout << "  Total sustain sum: " << total_sustain
         << " (deve ser 10 * " << K5_init << " = " << 10*K5_init << ")" << endl;
    cout << "  Max K5 por aresta: " << max_k5 << endl;

    // Ordenar por score (mais K5 destruidos, menos IS5 criados)
    sort(edges.begin(), edges.end(), [](const EdgeInfo& a, const EdgeInfo& b) {
        return a.score > b.score;
    });

    cout << endl << "Top 15 arestas para flip (score = K5_destruidos - IS5_criados):" << endl;
    cout << "  (u,v) | K5_sust | IS5_cria | score" << endl;
    cout << "--------|---------|----------|------" << endl;
    for (int i = 0; i < min(15, (int)edges.size()); i++) {
        auto& e = edges[i];
        cout << "  (" << setw(2) << e.u << "," << setw(2) << e.v << ") | "
             << setw(7) << e.k5_sustained << " | "
             << setw(8) << e.is5_created << " | "
             << setw(5) << e.score << endl;
    }

    // ================================================================
    // BUSCA GULOSA: flipar arestas iterativamente
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " BUSCA GULOSA: Flipar arestas para destruir K5" << endl;
    cout << "================================================================" << endl;

    int flips = 0;
    int cur_K5 = K5_init;
    int cur_IS5 = IS5_init;

    cout << endl;
    cout << "  flip | (u,v) flipado | K5_antes | K5_depois | IS5 | delta_K5" << endl;
    cout << "-------|---------------|----------|-----------|-----|--------" << endl;

    while (cur_K5 > 0 && flips < 30) {
        // Recalcular scores para o estado atual
        int best_u = -1, best_v = -1, best_score = -999999;
        int best_k5_kill = 0, best_is5_add = 0;

        for (int u = 0; u < V; u++) {
            for (int v = u+1; v < V; v++) {
                if (!adj[u][v]) continue;
                int k5 = count_K5_with_edge(u, v);
                if (k5 == 0) continue;

                adj[u][v] = adj[v][u] = false;
                int is5 = count_IS5_with_nonedge(u, v);
                adj[u][v] = adj[v][u] = true;

                int score = k5 - is5;
                if (score > best_score) {
                    best_score = score;
                    best_u = u; best_v = v;
                    best_k5_kill = k5; best_is5_add = is5;
                }
            }
        }

        if (best_u < 0) break;

        // Executar flip
        adj[best_u][best_v] = adj[best_v][best_u] = false;
        flips++;

        int new_K5 = total_K5();
        int new_IS5 = total_IS5();

        cout << "  " << setw(4) << flips << " | (" << setw(2) << best_u << "," << setw(2) << best_v
             << ")       | " << setw(8) << cur_K5 << " | " << setw(9) << new_K5
             << " | " << setw(3) << new_IS5 << " | " << setw(7) << (new_K5 - cur_K5) << endl;

        cur_K5 = new_K5;
        cur_IS5 = new_IS5;
    }

    cout << endl << "=== RESULTADO ===" << endl;
    cout << "Flips totais: " << flips << endl;
    cout << "K5 restantes: " << cur_K5 << endl;
    cout << "IS5 restantes: " << cur_IS5 << endl;

    // Checar regularidade
    int dmin = V, dmax = 0;
    for (int i = 0; i < V; i++) {
        int di = degree(i);
        dmin = min(dmin, di);
        dmax = max(dmax, di);
    }
    cout << "Grau: min=" << dmin << " max=" << dmax << endl;

    if (cur_K5 == 0 && cur_IS5 == 0) {
        cout << endl << ">>> GRAFO K5-FREE E IS5-FREE ENCONTRADO! <<<" << endl;
        cout << ">>> ISSO E UM CANDIDATO R(5,5)=42! <<<" << endl;
    } else if (cur_K5 == 0) {
        cout << endl << "K5-free atingido mas IS5=" << cur_IS5 << " restantes." << endl;
    } else {
        cout << endl << "Busca gulosa travou em K5=" << cur_K5 << "." << endl;
        cout << "Necessario: backtracking ou SA para escapar do minimo local." << endl;
    }

    return 0;
}
