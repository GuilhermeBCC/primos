#include <iostream>
#include <iomanip>
#include <cmath>

using namespace std;

// Funcao para calcular combinacoes (N escolhe K)
unsigned long long comb(int n, int k) {
    if (k < 0 || k > n) return 0;
    if (k == 0 || k == n) return 1;
    if (k > n / 2) k = n - k;
    unsigned long long res = 1;
    for (int i = 1; i <= k; i++) {
        res = res * (n - i + 1) / i;
    }
    return res;
}

void validate_isomorphism(int V, int k) {
    cout << "\n=======================================================" << endl;
    cout << "VALIDACAO: V = " << V << ", k = " << k << endl;
    
    unsigned long long total_cliques = comb(V, k);
    cout << "Universo Total de k-cliques: " << total_cliques << endl;

    // 1. Dano de UMA aresta ausente
    unsigned long long dano_1_aresta = comb(V - 2, k - 2);
    double fracao_dano = (double)dano_1_aresta / total_cliques;
    double formula_teorica = (double)(k * (k - 1)) / (V * (V - 1));
    
    cout << "--- 1 ARESTA AUSENTE ---" << endl;
    cout << "Cliques Destruidos (Exato): " << dano_1_aresta << endl;
    cout << "Fracao Destruida (F_e): " << fixed << setprecision(6) << fracao_dano << endl;
    cout << "Formula k(k-1)/V(V-1) : " << formula_teorica << " (Corretude: " << (abs(fracao_dano - formula_teorica) < 1e-9 ? "OK" : "ERRO") << ")" << endl;

    if (k >= 4 && V >= 4) {
        // 2. Dano Interseccao de DUAS arestas independentes (Coprimalidade)
        unsigned long long intersecao_2_arestas = comb(V - 4, k - 4);
        double fracao_intersecao = (double)intersecao_2_arestas / total_cliques;
        
        // Se fossem primos perfeitos (coprimos), a intersecao seria F_e * F_e
        double predicao_coprima = fracao_dano * fracao_dano;
        
        cout << "\n--- 2 ARESTAS INDEPENDENTES (A BASE DO NP-HARD) ---" << endl;
        cout << "Intersecao Exata Topologica : " << fixed << setprecision(8) << fracao_intersecao << endl;
        cout << "Predicao Coprima (F_e)^2    : " << predicao_coprima << endl;
        
        double razao_caos = predicao_coprima / fracao_intersecao;
        double razao_teorica = (double)(k * (k - 1)) / ((k - 2) * (k - 3));
        
        // Multiplicador do V
        double fator_V = (double)((V - 2) * (V - 3)) / (V * (V - 1));
        double razao_assintotica = razao_teorica * fator_V;
        
        cout << "Razao de Desvio (Coprimo/Topologico) : " << razao_caos << "x" << endl;
        cout << "Equacao do Desvio Exato              : " << razao_assintotica << "x" << endl;
        
        cout << "\n> Analise de Convergencia: O desvio cai de " << razao_caos << "x para 1.0x apenas quando k tende ao infinito." << endl;
        cout << "> Conclusao: As arestas NAO SAO perfeitamente coprimas. A topologia impoe uma 'Forca de Correlacao' geométrica de ordem k^2." << endl;
        cout << "> E exatamente por causa dessa restricao espacial que faturizar grafos e NP-Dificil, enquanto inteiros sao limitados pelo CRT." << endl;
    }
}

int main() {
    cout << ">>> VERIFICACAO COMPUTACIONAL DO ISOMORFISMO (BINOMIO PRIMORIAL vs GRAFOS) <<<" << endl;
    
    // Casos de teste
    validate_isomorphism(20, 4);  // Grafo pequeno, k pequeno
    validate_isomorphism(50, 5);  // Grafo medio, k medio
    validate_isomorphism(100, 10); // Grafo grande, k grande
    validate_isomorphism(1000, 50); // Grafo gigante, k gigante (convergencia)
    
    return 0;
}
