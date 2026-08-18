#include <iostream>
#include <vector>
#include <fstream>

using namespace std;

int get_edge_id(int u, int v, int V) {
    if (u > v) swap(u, v);
    int idx = u * V - (u * (u + 1)) / 2 + (v - u) - 1;
    return idx + 1;
}

// Variavel global para gerenciar novas variaveis auxiliares
int next_aux_var;

// Retorna uma variavel auxiliar limpa
int get_new_var() {
    return next_aux_var++;
}

// Adiciona uma restricao AtMostK (no maximo K variaveis verdadeiras)
// Usando a codificacao Sequential Counter (Sinz 2005)
void add_at_most_k(const vector<int>& vars, int K, vector<vector<int>>& clauses) {
    int n = vars.size();
    if (K >= n) return; // Trivialmente verdadeiro
    if (K < 0) { // Trivialmente falso
        clauses.push_back({-vars[0]}); 
        clauses.push_back({vars[0]});
        return;
    }
    if (K == 0) { // Nenhuma variavel pode ser verdadeira
        for (int x : vars) clauses.push_back({-x});
        return;
    }
    
    // s[i][j] significa: "nos primeiros i elementos, a soma e pelo menos j"
    // indices: i de 0 a n-1, j de 1 a K
    vector<vector<int>> s(n, vector<int>(K + 1, 0));
    for (int i = 0; i < n; i++) {
        for (int j = 1; j <= K; j++) {
            s[i][j] = get_new_var();
        }
    }
    
    // Base i=0
    clauses.push_back({-vars[0], s[0][1]});
    
    for (int i = 1; i < n - 1; i++) {
        // x_i => s_{i,1}
        clauses.push_back({-vars[i], s[i][1]});
        // s_{i-1, j} => s_{i, j}
        for (int j = 1; j <= K; j++) {
            clauses.push_back({-s[i-1][j], s[i][j]});
        }
        // x_i AND s_{i-1, j-1} => s_{i, j}
        for (int j = 2; j <= K; j++) {
            clauses.push_back({-vars[i], -s[i-1][j-1], s[i][j]});
        }
        // Se s_{i-1, K} e x_i sao verdadeiros, temos K+1 verdades -> FALHA
        clauses.push_back({-vars[i], -s[i-1][K]});
    }
    
    // Ultimo elemento n-1
    clauses.push_back({-vars[n-1], -s[n-2][K]});
}

// Restricao AtLeastK (pelo menos K variaveis verdadeiras)
// Equivalente a AtMost(N-K) variaveis falsas.
void add_at_least_k(const vector<int>& vars, int K, vector<vector<int>>& clauses) {
    int n = vars.size();
    vector<int> neg_vars;
    for (int x : vars) neg_vars.push_back(-x);
    add_at_most_k(neg_vars, n - K, clauses);
}

// Funcao recursiva para gerar combinacoes de K elementos de um conjunto de N
void get_combinations(int offset, int k, int N, vector<int>& current, vector<vector<int>>& result) {
    if (k == 0) {
        result.push_back(current);
        return;
    }
    for (int i = offset; i <= N - k; ++i) {
        current.push_back(i);
        get_combinations(i + 1, k - 1, N, current, result);
        current.pop_back();
    }
}

void generate_ramsey_cnf(int V, int K, int fix_degree_0 = -1, int min_degree = -1, int max_degree = -1) {
    int num_base_vars = V * (V - 1) / 2;
    next_aux_var = num_base_vars + 1; // Iniciar contagem de auxiliares
    
    vector<vector<int>> clauses;
    
    // 1. Regras globais de Ramsey (Sem K no grafo e Sem K no complemento)
    vector<vector<int>> k_tuples;
    vector<int> current;
    get_combinations(0, K, V, current, k_tuples);
    
    for (const auto& tuple : k_tuples) {
        vector<int> edges;
        // Pega todas as arestas deste K-tuplo
        for (int i = 0; i < K; i++) {
            for (int j = i + 1; j < K; j++) {
                edges.push_back(get_edge_id(tuple[i], tuple[j], V));
            }
        }
        
        // Sem K no grafo (Pelo menos uma aresta = 0)
        vector<int> clause_no_k;
        for (int e : edges) clause_no_k.push_back(-e);
        clauses.push_back(clause_no_k);
        
        // Sem K no complemento (Pelo menos uma aresta = 1)
        vector<int> clause_no_comp_k;
        for (int e : edges) clause_no_comp_k.push_back(e);
        clauses.push_back(clause_no_comp_k);
    }
    
    string filename = "ramsey_" + to_string(K) + "_" + to_string(K) + "_v" + to_string(V);
    
    // 2. Quebra de Simetria Segura Sem Perda de Generalidade (Fase 2 / Fase 3)
    if (fix_degree_0 >= 0) {
        filename += "_d" + to_string(fix_degree_0);
        // Fixa que V0 esta conectado aos vertices 1 ate k
        for (int i = 1; i <= fix_degree_0; i++) {
            clauses.push_back({get_edge_id(0, i, V)});
        }
        // Fixa que V0 NAO esta conectado aos vertices k+1 ate V-1
        for (int i = fix_degree_0 + 1; i < V; i++) {
            clauses.push_back({-get_edge_id(0, i, V)});
        }
        
        // As restricoes induzidas N(0) sem K_{k-1} e anti-N(0) sem Independente_{k-1}
        // ja serao resolvidas automaticamente pelo propagador SAT gracas as arestas
        // forcadas acima interagindo com as clausulas globais.
    }
    
    // 3. Adicionar Restricoes Globais de Grau (Fase 1.5)
    if (min_degree >= 0 || max_degree >= 0) {
        for (int v = 0; v < V; v++) {
            vector<int> edges_of_v;
            for (int u = 0; u < V; u++) {
                if (u != v) edges_of_v.push_back(get_edge_id(u, v, V));
            }
            if (max_degree >= 0) {
                add_at_most_k(edges_of_v, max_degree, clauses);
            }
            if (min_degree >= 0) {
                add_at_least_k(edges_of_v, min_degree, clauses);
            }
        }
    }
    
    filename += ".cnf";
    
    ofstream out(filename);
    int total_vars = next_aux_var - 1;
    out << "p cnf " << total_vars << " " << clauses.size() << endl;
    for (const auto& clause : clauses) {
        for (int lit : clause) out << lit << " ";
        out << "0\n";
    }
    out.close();
    
    cout << "Gerado " << filename << " | Variaveis: " << total_vars << " (Base: " << num_base_vars << ") | Clausulas: " << clauses.size() << endl;
}

int main() {
    cout << ">>> FASE 1: VALIDACOES PEQUENAS E MEDIAS <<<" << endl;
    cout << "\n-- Validacao R(3,3)=6 --" << endl;
    generate_ramsey_cnf(5, 3); // R(3,3)=6, logo V=5 deve ser SAT
    generate_ramsey_cnf(6, 3); // V=6 deve ser UNSAT
    
    cout << "\n-- Validacao R(4,4)=18 --" << endl;
    generate_ramsey_cnf(17, 4); // V=17 deve ser SAT
    // Para V=18, sabemos que 17 - d <= 8 (d >= 9) e d <= 8. 
    // Entao min=9 e max=8 gera contradicao instantanea!
    generate_ramsey_cnf(18, 4, -1, 9, 8); // V=18 com restricoes globais (Fase 1.5)
    
    cout << "\n>>> FASE 2: R(5,5) V=43 SEPARACAO RIGOROSA POR CASOS DE GRAU (18 a 21) <<<" << endl;
    // Como R(4,5) = 25, 18 <= d(v) <= 24.
    // Usando simetria de complemento, cobrimos os casos k = 18..21
    for (int k = 18; k <= 21; k++) {
        // Geramos as CNFs fatiadas, aplicando k no vertice 0, e limite 18 a 24 globalmente.
        generate_ramsey_cnf(43, 5, k, 18, 24);
    }
    return 0;
}
