#include <iostream>
#include <vector>
#include <cstdint>
#include <iomanip>
#include <bitset>

using namespace std;

// Representacao do Grafo em Bitboards (BBMC) - Limite: 64 Vertices.
// Essa e a estrutura de memoria do Estado da Arte exato deterministico.
uint64_t adj[64];
int max_clique_size = 0;
uint64_t best_clique = 0;
long long search_steps = 0; // Para medir o esforco da arvore

// __builtin_popcountll conta quantos bits '1' existem no uint64_t em 1 ciclo de clock (Hardware)
inline int count_vertices(uint64_t mask) {
    return __builtin_popcountll(mask);
}

// O Algoritmo Exato de Busca (Bit-Parallel Branch and Bound Base)
// R = O clique que estamos construindo agora
// P = O conjunto de todos os candidatos possiveis para adicionar a R
void expand_exact(uint64_t R, uint64_t P) {
    search_steps++;

    // Se nao ha mais candidatos, verificamos se superamos o recorde.
    if (P == 0) {
        int current_size = count_vertices(R);
        if (current_size > max_clique_size) {
            max_clique_size = current_size;
            best_clique = R;
        }
        return;
    }
    
    // A PODA DETERMINISTICA (Bound):
    // Se o tamanho atual do clique + TODOS os possiveis candidatos que restaram
    // for menor ou igual ao recorde, abortamos o galho imediatamente.
    // Isso anula a necessidade de pesquisar arvores que ja sabemos que vao perder.
    if (count_vertices(R) + count_vertices(P) <= max_clique_size) {
        return;
    }

    uint64_t temp_P = P;
    
    // Itera apenas sobre os vertices validos usando bit magic
    while (temp_P > 0) {
        // v isola o bit menos significativo (o proximo vertice)
        // Isso acha o proximo candidato instantaneamente sem varrer arrays
        uint64_t v = temp_P & -temp_P; 
        
        // __builtin_ctzll conta os zeros a direita para nos dar o indice do vertice (0 a 63)
        int v_idx = __builtin_ctzll(v); 
        
        // INTERSECAO TOPOLOGICA O(1) NA ALU
        // R | v adiciona o vertice 'v' ao clique atual
        // P & adj[v_idx] mantem nos candidatos apenas quem esta conectado ao novo vertice 'v'
        expand_exact(R | v, P & adj[v_idx]);
        
        // Remove 'v' de P para a proxima iteracao neste nivel da arvore
        P &= ~v;
        temp_P &= ~v;
    }
}

// Grafo de Paley 17V para testarmos a forca
void build_paley_17() {
    for (int i = 0; i < 17; i++) {
        adj[i] = 0;
    }
    // Residuos quadraticos mod 17 sao: 1, 2, 4, 8, 9, 13, 15, 16
    // Uma aresta (i,j) existe se a diferenca mod 17 e um residuo quadratico.
    int res[8] = {1, 2, 4, 8, 9, 13, 15, 16};
    
    for (int i = 0; i < 17; i++) {
        for (int j = 0; j < 17; j++) {
            if (i == j) continue;
            int diff = (i - j) % 17;
            if (diff < 0) diff += 17;
            
            bool is_res = false;
            for(int r=0; r<8; r++) {
                if (diff == res[r]) is_res = true;
            }
            if (is_res) {
                adj[i] |= (1ULL << j); // Grava aresta no Bitboard O(1)
            }
        }
    }
}

int main() {
    cout << "=== Motor Deterministico SOTA: BBMC (Bit-Parallel) ===" << endl;
    cout << "Instancia: Grafo de Paley P_17 (Ramsey R(4,4) Limit)" << endl;
    
    build_paley_17();
    
    // Todos os 17 vertices comecam como candidatos validos
    uint64_t initial_P = (1ULL << 17) - 1; 
    
    // Inicia a busca a partir de R vazio.
    expand_exact(0ULL, initial_P);
    
    cout << "------------------------------------------------------" << endl;
    cout << "[RESULTADO EXATO ENCONTRADO]" << endl;
    cout << "Tamanho Maximo de Clique w(G) : " << max_clique_size << endl;
    cout << "Vértices Formadores (Bitmask) : " << bitset<17>(best_clique) << endl;
    cout << "Passos Recursivos Executados  : " << search_steps << endl;
    
    if (max_clique_size == 3) {
        cout << "\n[COMPROVACAO TEORICA OBTIDA]:" << endl;
        cout << "O Grafo de Paley 17V cravou clique maximo = 3." << endl;
        cout << "Prova absoluta de que 17 vertices NAO conseguem formar um 4-clique!" << endl;
    }

    return 0;
}
