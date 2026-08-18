#include <iostream>
#include <vector>
#include <numeric> // para std::gcd
#include <cstdint>

using namespace std;

// Os primeiros 15 primos para mapear os vertices 0 a 14.
// Para um uint64_t o limite do produto e o vertice 14.
const uint64_t PRIMES[15] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47};

// Traduz uma lista de vertices para o Hashing de Godel (Produto Primorial)
uint64_t encode_subgraph(const vector<int>& vertices) {
    uint64_t hash = 1;
    for (int v : vertices) {
        hash *= PRIMES[v];
    }
    return hash;
}

// Verifica se um subgrafo (ex: aresta) pertence a um clique maior
bool is_contained(uint64_t clique_hash, uint64_t edge_hash) {
    return clique_hash % edge_hash == 0;
}

// Retorna o hash dos vertices que estao na intersecao de dois subgrafos
uint64_t intersect_graphs(uint64_t g1, uint64_t g2) {
    return std::gcd(g1, g2);
}

// Retorna o hash da uniao topologica de dois subgrafos
uint64_t union_graphs(uint64_t g1, uint64_t g2) {
    // MMC = (A / MDC) * B
    return (g1 / std::gcd(g1, g2)) * g2;
}

int main() {
    cout << "=== Motor Topologico: Numeracao de Godel (Primorial) ===" << endl << endl;

    // Cenarios baseados no rascunho
    uint64_t clique_012 = encode_subgraph({0, 1, 2}); // 2 * 3 * 5 = 30
    uint64_t aresta_01 = encode_subgraph({0, 1});     // 2 * 3 = 6
    uint64_t aresta_13 = encode_subgraph({1, 3});     // 3 * 7 = 21

    cout << "Hash do Clique {0, 1, 2} : " << clique_012 << endl;
    cout << "Hash da Aresta {0, 1}    : " << aresta_01 << endl;
    cout << "Hash da Aresta {1, 3}    : " << aresta_13 << endl;
    cout << "------------------------------------------" << endl;

    // 1. O teste O(1) de divisibilidade (Substituindo ponteiros)
    cout << "Operacao: Aresta {0,1} pertence ao Clique {0,1,2}?" << endl;
    if (is_contained(clique_012, aresta_01)) {
        cout << "[SUCESSO] Sim, pois 30 % 6 == 0." << endl;
    } else {
        cout << "[FALHA] Nao." << endl;
    }

    cout << "Operacao: Aresta {1,3} pertence ao Clique {0,1,2}?" << endl;
    if (is_contained(clique_012, aresta_13)) {
        cout << "[FALHA] Sim." << endl;
    } else {
        cout << "[SUCESSO] Nao, pois 30 % 21 != 0." << endl;
    }
    cout << "------------------------------------------" << endl;

    // 2. Intersecao e Uniao sem varrer listas
    uint64_t clique_123 = encode_subgraph({1, 2, 3}); // 3 * 5 * 7 = 105
    
    cout << "Hash do Clique {1, 2, 3} : " << clique_123 << endl;
    
    uint64_t intersecao = intersect_graphs(clique_012, clique_123);
    cout << "Intersecao de {0,1,2} com {1,2,3} (MDC) = " << intersecao << " (Que e o subgrafo {1,2})" << endl;
    
    uint64_t uniao = union_graphs(clique_012, clique_123);
    cout << "Uniao de {0,1,2} com {1,2,3} (MMC) = " << uniao << " (Que e o subgrafo {0,1,2,3} = " << (2*3*5*7) << ")" << endl;

    return 0;
}
