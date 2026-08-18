#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <random>

using namespace std;

const int MAX_V = 128;
uint64_t adj[MAX_V][2];

void clear_graph(int V) {
    for (int i = 0; i < V; i++) adj[i][0] = adj[i][1] = 0;
}
void set_edge(int u, int v) {
    adj[u][v/64] |= (1ULL << (v%64));
    adj[v][u/64] |= (1ULL << (u%64));
}
bool has_edge(int u, int v) {
    return (adj[u][v/64] & (1ULL << (v%64))) != 0;
}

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

void build_paley(int p) {
    clear_graph(p);
    for (int i = 0; i < p; i++)
        for (int j = i + 1; j < p; j++)
            if (legendre(i - j, p) == 1) set_edge(i, j);
}

void build_erdos_renyi(int V, double density, mt19937& gen) {
    clear_graph(V);
    uniform_real_distribution<> dist(0.0, 1.0);
    for (int i = 0; i < V; i++)
        for (int j = i + 1; j < V; j++)
            if (dist(gen) < density) set_edge(i, j);
}

vector<int> get_neighbors(int v, int V) {
    vector<int> nb;
    for (int w = 0; w < 2; w++) {
        uint64_t bits = adj[v][w];
        while (bits) {
            int j = w * 64 + __builtin_ctzll(bits);
            bits &= bits - 1;
            if (j < V) nb.push_back(j);
        }
    }
    return nb;
}

int connections_in_neighborhood(int u, const vector<int>& nb) {
    int count = 0;
    for (int w : nb) {
        if (w != u && has_edge(u, w)) count++;
    }
    return count;
}

int local_triangles(int u, const vector<int>& nb) {
    int count = 0;
    for (int i = 0; i < (int)nb.size(); i++) {
        if (nb[i] == u || !has_edge(u, nb[i])) continue;
        for (int j = i + 1; j < (int)nb.size(); j++) {
            if (nb[j] == u) continue;
            if (has_edge(u, nb[j]) && has_edge(nb[i], nb[j])) count++;
        }
    }
    return count;
}

int local_k4(int u, const vector<int>& nb) {
    int count = 0;
    for (int i = 0; i < (int)nb.size(); i++) {
        if (nb[i] == u || !has_edge(u, nb[i])) continue;
        for (int j = i+1; j < (int)nb.size(); j++) {
            if (nb[j] == u || !has_edge(u, nb[j]) || !has_edge(nb[i], nb[j])) continue;
            for (int k = j+1; k < (int)nb.size(); k++) {
                if (nb[k] == u) continue;
                if (has_edge(u, nb[k]) && has_edge(nb[i], nb[k]) && has_edge(nb[j], nb[k]))
                    count++;
            }
        }
    }
    return count;
}

struct WheelStats {
    double avg_degree;
    double level0, level1, level2, level3;
};

WheelStats compute_wheel(int V, int target_k) {
    WheelStats ws = {0,0,0,0,0};
    int min_connections = target_k - 2;
    
    for (int v = 0; v < V; v++) {
        vector<int> nb = get_neighbors(v, V);
        int d = nb.size();
        ws.avg_degree += d;
        ws.level0 += d;
        
        int s1 = 0, s2 = 0, s3 = 0;
        for (int u : nb) {
            int conn = connections_in_neighborhood(u, nb);
            if (conn >= min_connections) s1++;
            int tri = local_triangles(u, nb);
            if (tri >= 1) s2++;
            if (target_k >= 5) {
                int k4c = local_k4(u, nb);
                if (k4c >= 1) s3++;
            } else {
                s3 = s2;
            }
        }
        ws.level1 += s1; ws.level2 += s2; ws.level3 += s3;
    }
    ws.avg_degree /= V;
    ws.level0 /= V; ws.level1 /= V; ws.level2 /= V; ws.level3 /= V;
    return ws;
}

void print_wheel_row(const char* label, int V, WheelStats& ws) {
    double p1 = (ws.level0 > 0) ? 100.0 * ws.level1 / ws.level0 : 0;
    double p2 = (ws.level0 > 0) ? 100.0 * ws.level2 / ws.level0 : 0;
    double p3 = (ws.level0 > 0) ? 100.0 * ws.level3 / ws.level0 : 0;
    
    cout << setw(18) << label
         << " | " << setw(3) << V
         << " | " << setw(5) << setprecision(1) << ws.avg_degree
         << " | " << setw(5) << ws.level0
         << " | " << setw(5) << ws.level1 << " (" << setw(5) << p1 << "%)"
         << " | " << setw(5) << ws.level2 << " (" << setw(5) << p2 << "%)"
         << " | " << setw(5) << ws.level3 << " (" << setw(5) << p3 << "%)"
         << endl;
}

int main() {
    cout << "================================================================" << endl;
    cout << " RODA TOPOLOGICA: Filtragem de Vizinhancas para K_5" << endl;
    cout << "================================================================" << endl;
    
    cout << endl << "--- REFERENCIA: Roda Primorial ---" << endl;
    cout << " mod  2: sobrevivem  1/2   = 50.00%" << endl;
    cout << " mod  6: sobrevivem  2/6   = 33.33%" << endl;
    cout << " mod 30: sobrevivem  8/30  = 26.67%" << endl;
    cout << " mod210: sobrevivem 48/210 = 22.86%" << endl;
    
    cout << fixed << setprecision(1);
    
    // ============================================================
    //  ERDOS-RENYI: Densidades variadas, V = 60 e 100
    // ============================================================
    cout << endl << "--- ERDOS-RENYI G(V, p) buscando K_5 ---" << endl;
    cout << setw(18) << "Grafo"
         << " |  V  | grau  | N0    | N1(conn>=3)   | N2(tri>=1)    | N3(K4>=1)" << endl;
    cout << string(110, '-') << endl;
    
    mt19937 gen(2026);
    double densities[] = {0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90};
    
    for (int V : {60, 100}) {
        for (double d : densities) {
            build_erdos_renyi(V, d, gen);
            WheelStats ws = compute_wheel(V, 5);
            char label[64];
            snprintf(label, sizeof(label), "G(%d, %.0f%%)", V, d * 100);
            print_wheel_row(label, V, ws);
        }
        cout << string(110, '-') << endl;
    }
    
    // ============================================================
    //  PALEY: Para comparacao (quase-aleatorios com densidade 50%)
    // ============================================================
    cout << endl << "--- PALEY (quase-aleatorio, densidade ~50%) buscando K_5 ---" << endl;
    cout << setw(18) << "Grafo"
         << " |  V  | grau  | N0    | N1(conn>=3)   | N2(tri>=1)    | N3(K4>=1)" << endl;
    cout << string(110, '-') << endl;
    
    for (int p : {29, 41, 53, 61, 73, 89, 97, 101}) {
        build_paley(p);
        WheelStats ws = compute_wheel(p, 5);
        char label[64];
        snprintf(label, sizeof(label), "Paley(%d)", p);
        print_wheel_row(label, p, ws);
    }
    
    cout << endl;
    cout << "================================================================" << endl;
    cout << " INTERPRETACAO" << endl;
    cout << "================================================================" << endl;
    cout << " Em grafos ESPARSOS (10-30%), a Roda elimina quase tudo." << endl;
    cout << " Em grafos DENSOS (70-90%), quase todos sobrevivem." << endl;
    cout << " O ponto CRITICO esta na densidade ~40-50%." << endl;
    cout << endl;
    cout << " Paley (50%) vs Erdos-Renyi (50%):" << endl;
    cout << "   Paley: 100% sobrevivem (quase-aleatorio perfeito)" << endl;
    cout << "   ER:    sobrevivencia variavel (flutuacoes aleatorias)" << endl;
    cout << endl;
    cout << " Conclusao: A Roda Topologica e mais eficaz em grafos" << endl;
    cout << " ESTRUTURADOS ou ESPARSOS, onde a irregularidade cria" << endl;
    cout << " 'buracos' que os filtros locais conseguem detectar." << endl;
    cout << " Em Paley, a uniformidade dos residuos quadraticos" << endl;
    cout << " impede qualquer filtragem local — confirmando que" << endl;
    cout << " Paley e o 'pior caso' para a Roda." << endl;
    
    return 0;
}

