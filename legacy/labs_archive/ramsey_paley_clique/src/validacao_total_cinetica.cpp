#include <iostream>
#include <iomanip>
#include <cmath>
#include <algorithm>

using namespace std;

// Funcao segura para calcular combinacoes N escolhe K
double comb_double(int n, int k) {
    if (k < 0 || k > n) return 0;
    if (k == 0 || k == n) return 1.0;
    if (k > n / 2) k = n - k;
    double res = 1.0;
    for (int i = 1; i <= k; i++) {
        res = res * (n - i + 1) / i;
    }
    return res;
}

// 1. Inclusao-Exclusao Exata (M arestas ausentes independentes)
double exact_survival_inclusion_exclusion(int V, int k, int M) {
    double total = 0;
    for (int j = 0; j <= M; j++) {
        double term = comb_double(M, j) * comb_double(V - 2 * j, k - 2 * j);
        if (j % 2 == 1) total -= term;
        else total += term;
    }
    return total;
}

// 2. Prova Geometrica Construtiva (M arestas ausentes independentes)
double exact_survival_constructive(int V, int k, int M) {
    double total = 0;
    int limit = min(k, M);
    for (int i = 0; i <= limit; i++) {
        total += comb_double(M, i) * pow(2.0, i) * comb_double(V - 2 * M, k - i);
    }
    return total;
}

// 3. Sobrevivencia se as M arestas forem dependentes (Estrela em 1 vertice)
double exact_survival_star(int V, int k, int M) {
    // Se o vertice central esta no clique, escolhemos (k-1) dos vertices nao afetados
    double with_center = comb_double(V - M - 1, k - 1);
    // Se o vertice central NAO esta no clique, escolhemos k dos (V-1) restantes
    double without_center = comb_double(V - 1, k);
    return with_center + without_center;
}

void validate_all(int V, int k, int M) {
    cout << "\n=======================================================" << endl;
    cout << "CENARIO: V=" << V << " vertices, Clique Alvo k=" << k << " | Faltam M=" << M << " arestas" << endl;
    
    double total_cliques = comb_double(V, k);
    double fraction_1_edge = (k * (k - 1.0)) / (V * (V - 1.0));
    double primorial_prediction = total_cliques * pow(1.0 - fraction_1_edge, M);
    
    double surv_inc_exc = exact_survival_inclusion_exclusion(V, k, M);
    double surv_const = exact_survival_constructive(V, k, M);
    double surv_star = exact_survival_star(V, k, M);
    
    cout << fixed << setprecision(2);
    cout << "Universo Total de k-cliques : " << total_cliques << endl;
    cout << "Predicao Binomio Primorial  : " << primorial_prediction << " cliques sobreviventes" << endl;
    
    cout << "\n--- VALIDACOES MATEMATICAS ---" << endl;
    cout << "1. Sobrevivencia Inclusao-Exclusao (Arestas Disjuntas) : " << surv_inc_exc << endl;
    cout << "2. Sobrevivencia Analise Construtiva (Prova Direta)    : " << surv_const << endl;
    cout << "   -> Diferenca (Erro Teorico): " << abs(surv_inc_exc - surv_const) << " (0 = Validadado)" << endl;
    
    cout << "\n--- TOPOLOGIA DA DESTRUICAO (ESTRELA vs MATCHING) ---" << endl;
    cout << "Cliques sobreviventes se M arestas sao CONCENTRADAS (Estrela)  : " << surv_star << endl;
    cout << "Cliques sobreviventes se M arestas sao INDEPENDENTES (Matching): " << surv_const << endl;
    
    if (surv_const < surv_star) {
        cout << "   -> VALIDADADO: Arestas independentes destroem MAIS cliques (" 
             << (1.0 - surv_const/surv_star)*100.0 << "% de dano extra)." << endl;
    }
    
    cout << "\n--- DESVIO COPRIMO (PRIMORIAL vs GRAFOS) ---" << endl;
    if (surv_const > 0) {
        cout << "Razao (Predicao Primorial / Realidade Topologica) = " << (primorial_prediction / surv_const) << "x" << endl;
    }
}

int main() {
    cout << ">>> VALIDACAO MASSIVA (INCLUSAO-EXCLUSAO, TOPOLOGIA E BINOMIO) <<<" << endl;
    
    // 1. Grafo medio, 10 arestas ausentes
    validate_all(100, 5, 10);
    
    // 2. Grafo maior, k grande, muita aresta ausente (Stress Test da Coprimalidade)
    validate_all(500, 20, 50);
    
    // 3. Teste rumo ao infinito (Provando que a topologia vira teoria dos numeros)
    validate_all(5000, 250, 100);
    
    return 0;
}
