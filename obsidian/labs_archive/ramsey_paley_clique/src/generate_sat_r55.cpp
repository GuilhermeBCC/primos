/**
 * ============================================================================
 * [DEPRECATED] GERADOR DE REDUÇÃO SAT FORMAL PARA R(5,5) - CAMINHO B
 * ============================================================================
 * AVISO: Este arquivo foi SUPERSEDIDO por generate_sat_generic.cpp, que inclui:
 *   - Parametrizacao generica para qualquer R(k,k)
 *   - Sequential Counter para restricoes de cardinalidade de grau
 *   - Fixacao de grau do vertice 0 (divisao de casos)
 * Mantido apenas como referencia historica.
 * ============================================================================

#include <iostream>
#include <vector>
#include <fstream>

using namespace std;

// Funcao auxiliar para converter (u,v) em um ID de variavel (1 a V*(V-1)/2)
int get_edge_id(int u, int v, int V) {
    if (u > v) swap(u, v);
    // Formula de indice triangular
    int idx = u * V - (u * (u + 1)) / 2 + (v - u) - 1;
    return idx + 1; // 1-based para DIMACS CNF
}

void generate_cnf(int V, const string& filename) {
    int num_vars = V * (V - 1) / 2;
    vector<vector<int>> clauses;
    
    // Iterar sobre todos os 5-tuplos de vertices possiveis
    // C(V, 5) combinacoes.
    for (int a = 0; a < V - 4; a++) {
        for (int b = a + 1; b < V - 3; b++) {
            for (int c = b + 1; c < V - 2; c++) {
                for (int d = c + 1; d < V - 1; d++) {
                    for (int e = d + 1; e < V; e++) {
                        
                        // As 10 arestas deste subgrafo de 5 vertices
                        int edges[10] = {
                            get_edge_id(a,b,V), get_edge_id(a,c,V), get_edge_id(a,d,V), get_edge_id(a,e,V),
                            get_edge_id(b,c,V), get_edge_id(b,d,V), get_edge_id(b,e,V),
                            get_edge_id(c,d,V), get_edge_id(c,e,V),
                            get_edge_id(d,e,V)
                        };
                        
                        // Restricao 1: Sem K_5 em G
                        // Pelo menos uma destas 10 arestas DEVE SER FALSA (Ausente)
                        vector<int> clause_no_k5;
                        for (int i = 0; i < 10; i++) {
                            clause_no_k5.push_back(-edges[i]);
                        }
                        clauses.push_back(clause_no_k5);
                        
                        // Restricao 2: Sem K_5 no Complemento (~G)
                        // Pelo menos uma destas 10 arestas DEVE SER VERDADEIRA (Presente)
                        vector<int> clause_no_comp_k5;
                        for (int i = 0; i < 10; i++) {
                            clause_no_comp_k5.push_back(edges[i]);
                        }
                        clauses.push_back(clause_no_comp_k5);
                    }
                }
            }
        }
    }
    
    // [OPCIONAL] Adicionar Quebra de Simetria (Symmetry Breaking) Lexicografica
    // para podar a arvore de busca para o solver, mas mantendo a formula 100% integra.
    // Isso reduz o 43! do espaco de automorfismos.
    
    // Escrever arquivo
    ofstream out(filename);
    out << "c Arquivo de Reducao Formal SAT para Ramsey R(5,5) no limite V=" << V << endl;
    out << "c Gerado pelo framework OP-016/OP-017." << endl;
    out << "p cnf " << num_vars << " " << clauses.size() << endl;
    
    for (const auto& clause : clauses) {
        for (int lit : clause) {
            out << lit << " ";
        }
        out << "0\n";
    }
    out.close();
    
    cout << "Formula DIMACS CNF gerada com sucesso: " << filename << endl;
    cout << "  Variaveis (Arestas): " << num_vars << endl;
    cout << "  Clausulas (Restricoes): " << clauses.size() << endl;
}

int main() {
    cout << ">>> GERADOR DE REDUCAO SAT R(5,5) <<<" << endl;
    
    // Gerar formula formal para V=43
    generate_cnf(43, "ramsey_5_5_v43.cnf");
    
    return 0;
}
