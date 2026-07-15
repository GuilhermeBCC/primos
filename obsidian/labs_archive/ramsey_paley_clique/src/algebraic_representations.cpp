/**
 * REPRESENTACOES ALGEBRICAS DE GRAFOS
 *
 * Como arranjar duplas e triplas para extrair dados via formulas.
 * Demonstrado em P_13 (V=13, d=6, omega=3)
 *
 * 3 arranjos principais:
 *   1. MATRIZ (duplas → grid V×V) → potencias de A
 *   2. VETOR (duplas → vetor em R^m) → produto interno
 *   3. POLINOMIO (duplas → variaveis) → soma de produtos
 */

#include <iostream>
#include <cmath>
#include <vector>
#include <iomanip>
#include <algorithm>

using namespace std;

const int V = 13;
int A[V][V];

int legendre(int a, int p) {
    a = ((a%p)+p)%p; if(!a) return 0;
    long long b=a,r=1,m=p; int e=(p-1)/2;
    while(e>0){if(e&1)r=(r*b)%m;e>>=1;b=(b*b)%m;} return r==1?1:-1;
}

void build_paley() {
    for(int i=0;i<V;i++) for(int j=0;j<V;j++)
        A[i][j] = (i!=j && legendre(i-j,V)==1) ? 1 : 0;
}

// Numerar todas as duplas: par (i,j) com i<j → indice e
int pair_to_idx(int i, int j) {
    if (i > j) swap(i, j);
    return i * V - i * (i + 1) / 2 + (j - i - 1);
}
pair<int,int> idx_to_pair(int e) {
    int i = 0;
    while (e >= V - i - 1) { e -= V - i - 1; i++; }
    return {i, i + 1 + e};
}

int main() {
    build_paley();
    int M = V * (V-1) / 2; // total de duplas

    cout << "================================================================" << endl;
    cout << " REPRESENTACOES ALGEBRICAS: DUPLAS E TRIPLAS" << endl;
    cout << " Grafo: Paley(13), V=13, d=6" << endl;
    cout << "================================================================" << endl;

    // ================================================================
    // ARRANJO 1: DUPLAS COMO MATRIZ (V×V)
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " ARRANJO 1: DUPLAS → MATRIZ V×V" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Cada dupla (i,j) vira uma CELULA A[i][j] da matriz:" << endl;
    cout << "  A[i][j] = 1 se i e j estao conectados, 0 caso contrario" << endl;
    cout << endl;

    cout << "Matriz de Adjacencia A de P_13:" << endl;
    cout << "    ";
    for (int j = 0; j < V; j++) cout << setw(2) << j;
    cout << endl << "   ";
    for (int j = 0; j < V; j++) cout << "--";
    cout << endl;
    for (int i = 0; i < V; i++) {
        cout << setw(2) << i << " |";
        for (int j = 0; j < V; j++) {
            if (i == j) cout << " .";
            else cout << " " << A[i][j];
        }
        cout << endl;
    }

    // A² = caminhos de comprimento 2
    int A2[V][V] = {};
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            for (int k = 0; k < V; k++)
                A2[i][j] += A[i][k] * A[k][j];

    // A³ = caminhos de comprimento 3
    int A3[V][V] = {};
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            for (int k = 0; k < V; k++)
                A3[i][j] += A2[i][k] * A[k][j];

    cout << endl << "FORMULA 1: tr(A) = " ;
    int tr1 = 0; for (int i = 0; i < V; i++) tr1 += A[i][i];
    cout << tr1 << "  (soma da diagonal = 0, sem self-loops)" << endl;

    int tr2 = 0; for (int i = 0; i < V; i++) tr2 += A2[i][i];
    int edges = tr2 / 2;
    cout << "FORMULA 2: tr(A²) = " << tr2 << " = 2×|E| → |E| = " << edges << " arestas" << endl;

    int tr3 = 0; for (int i = 0; i < V; i++) tr3 += A3[i][i];
    int triangles = tr3 / 6;
    cout << "FORMULA 3: tr(A³) = " << tr3 << " = 6×T  → T  = " << triangles << " triangulos" << endl;

    cout << endl << "POR QUE FUNCIONA:" << endl;
    cout << "  A²[i][j] = sum_k A[i][k]*A[k][j]" << endl;
    cout << "           = # vizinhos comuns de i e j" << endl;
    cout << endl;
    cout << "  A²[i][i] = sum_k A[i][k]*A[k][i] = sum_k A[i][k]²" << endl;
    cout << "           = grau de i (cada vizinho contribui 1)" << endl;
    cout << endl;
    cout << "  A³[i][i] = sum_{j,k} A[i][j]*A[j][k]*A[k][i]" << endl;
    cout << "           = # caminhos i→j→k→i de comprimento 3" << endl;
    cout << "           = 2× (triangulos passando por i)" << endl;
    cout << "  Logo tr(A³)/6 = triangulos totais." << endl;

    // Mostrar A²[i][j] para um vertice
    cout << endl << "Exemplo: A²[0][j] (vizinhos comuns com vertice 0):" << endl;
    cout << "  j:";
    for (int j = 0; j < V; j++) cout << setw(3) << j;
    cout << endl << "  N:";
    for (int j = 0; j < V; j++) cout << setw(3) << A2[0][j];
    cout << endl;
    cout << "  A[0][j] = 1 E A²[0][j] = c → vertice 0 e j formam c triangulos" << endl;

    // ================================================================
    // ARRANJO 2: DUPLAS COMO VETOR (vetor de arestas)
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " ARRANJO 2: DUPLAS → VETOR em R^" << M << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Numerar TODAS as " << M << " duplas possiveis:" << endl;
    cout << "  e=0: (0,1), e=1: (0,2), ..., e=" << M-1 << ": (" << V-2 << "," << V-1 << ")" << endl;
    cout << endl;

    // Vetor de arestas: x[e] = 1 se aresta existe
    vector<int> x(M);
    for (int i = 0; i < V; i++)
        for (int j = i+1; j < V; j++)
            x[pair_to_idx(i,j)] = A[i][j];

    cout << "Vetor x ∈ {0,1}^" << M << ":" << endl;
    cout << "  x = [";
    for (int e = 0; e < M; e++) {
        cout << x[e];
        if (e < M-1) cout << ",";
        if (e % 26 == 25) cout << endl << "       ";
    }
    cout << "]" << endl;

    int sum_x = 0; for (int e = 0; e < M; e++) sum_x += x[e];
    cout << endl << "FORMULA 4: sum(x) = " << sum_x << " = |E| (contagem direta)" << endl;

    // Produto interno de vizinhanças
    cout << endl << "FORMULA 5: Produto interno de vizinhancas" << endl;
    cout << "  Para cada vertice i, definir vetor a_i = linha i de A" << endl;
    cout << "  <a_i, a_j> = sum_k A[i][k]*A[j][k] = vizinhos comuns = A²[i][j]" << endl;
    cout << endl;

    // ================================================================
    // ARRANJO 3: TRIPLAS → DETECCAO DE CLIQUES
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " ARRANJO 3: TRIPLAS → PRODUTO DE ARESTAS" << endl;
    cout << "================================================================" << endl;
    cout << endl;

    int N3 = V * (V-1) * (V-2) / 6;
    cout << "Total de triplas possiveis: C(" << V << ",3) = " << N3 << endl;
    cout << endl;
    cout << "FORMULA-CHAVE: Uma tripla (i,j,k) e triangulo sse:" << endl;
    cout << "  A[i][j] × A[j][k] × A[i][k] = 1" << endl;
    cout << endl;
    cout << "Ou equivalente, usando o vetor de arestas x:" << endl;
    cout << "  x[e_ij] × x[e_jk] × x[e_ik] = 1" << endl;
    cout << endl;
    cout << "Total de triangulos = SUM sobre todas as triplas do PRODUTO:" << endl;
    cout << "  T = sum_{i<j<k} x[e_ij] × x[e_jk] × x[e_ik]" << endl;
    cout << endl;

    // Verificar
    int T_check = 0;
    cout << "Primeiras 10 triplas que sao triangulos:" << endl;
    cout << "  (i,j,k) | e_ij | e_jk | e_ik | produto" << endl;
    cout << "  --------|------|------|------|--------" << endl;
    int shown = 0;
    for (int i = 0; i < V && shown < 10; i++)
        for (int j = i+1; j < V && shown < 10; j++)
            for (int k = j+1; k < V && shown < 10; k++) {
                int prod = A[i][j] * A[j][k] * A[i][k];
                if (prod == 1) {
                    cout << "  (" << i << "," << j << "," << k << ") | "
                         << setw(4) << pair_to_idx(i,j) << " | "
                         << setw(4) << pair_to_idx(j,k) << " | "
                         << setw(4) << pair_to_idx(i,k) << " | "
                         << prod << endl;
                    shown++;
                }
                T_check += prod;
            }
    cout << "  ..." << endl;
    cout << "  Total: T = " << T_check << " (= tr(A³)/6 = " << tr3/6 << ") ✓" << endl;

    // ================================================================
    // GENERALIZACAO: k-CLIQUE = PRODUTO DE C(k,2) ARESTAS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " GENERALIZACAO: k-CLIQUE = PRODUTO DE C(k,2) ARESTAS" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Para detectar se {v1,v2,...,vk} e um k-clique:" << endl;
    cout << endl;
    cout << "  CLIQUE(v1,...,vk) = PRODUTO de A[va][vb] para todos a<b" << endl;
    cout << "                   = PRODUTO de C(k,2) termos" << endl;
    cout << "                   = 1 sse TODOS os pares estao conectados" << endl;
    cout << endl;

    cout << "  k=2: A[i][j]                              (1 termo)" << endl;
    cout << "  k=3: A[i][j] * A[j][k] * A[i][k]          (3 termos)" << endl;
    cout << "  k=4: prod de 6 termos                      (6 termos)" << endl;
    cout << "  k=5: prod de 10 termos                     (10 termos)" << endl;
    cout << endl;

    // Contar K4
    int K4 = 0;
    for (int a=0;a<V;a++) for(int b=a+1;b<V;b++) if(A[a][b])
        for(int c=b+1;c<V;c++) if(A[a][c]&&A[b][c])
            for(int d=c+1;d<V;d++)
                K4 += A[a][d]*A[b][d]*A[c][d];
    
    int K5 = 0;
    for(int a=0;a<V;a++) for(int b=a+1;b<V;b++) if(A[a][b])
        for(int c=b+1;c<V;c++) if(A[a][c]&&A[b][c])
            for(int d=c+1;d<V;d++) if(A[a][d]&&A[b][d]&&A[c][d])
                for(int e=d+1;e<V;e++)
                    K5 += A[a][e]*A[b][e]*A[c][e]*A[d][e];

    cout << "Contagens em P_13:" << endl;
    cout << "  K1 (vertices):  C(13,1) = 13   candidatos → " << V << " existem" << endl;
    cout << "  K2 (arestas):   C(13,2) = 78   candidatos → " << edges << " existem" << endl;
    cout << "  K3 (triangulos):C(13,3) = 286  candidatos → " << triangles << " existem" << endl;
    cout << "  K4 (tetraedros):C(13,4) = 715  candidatos → " << K4 << " existem" << endl;
    cout << "  K5 (pentatopos):C(13,5) = 1287 candidatos → " << K5 << " existem" << endl;

    // ================================================================
    // A FORMULA UNIFICADA: POLINOMIO DE CLIQUES
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " FORMULA UNIFICADA: O POLINOMIO DE CLIQUES" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "O POLINOMIO DE CLIQUES de um grafo G:" << endl;
    cout << endl;
    cout << "  C(t) = 1 + V*t + |E|*t² + T*t³ + K4*t⁴ + K5*t⁵ + ..." << endl;
    cout << endl;
    cout << "Para P_13:" << endl;
    cout << "  C(t) = 1 + 13t + 39t² + 26t³ + 0t⁴ + 0t⁵" << endl;
    cout << "       = 1 + 13t + 39t² + 26t³" << endl;
    cout << endl;
    cout << "O GRAU deste polinomio = omega(G) = clique maximo = 3" << endl;
    cout << endl;
    cout << "O coeficiente de t^k = numero de k-cliques = C(V,k) × densidade_k" << endl;
    cout << endl;

    // Relação com a zeta de Ihara
    cout << "CONEXAO COM IHARA:" << endl;
    cout << "  O polinomio de cliques C(t) codifica a ESTRUTURA LOCAL" << endl;
    cout << "  A zeta de Ihara zeta_G(u) codifica a ESTRUTURA GLOBAL (ciclos)" << endl;
    cout << "  Ambos sao determinados pela mesma matriz A" << endl;
    cout << endl;
    cout << "  C(t): dados de A via PRODUTOS de entradas" << endl;
    cout << "  zeta: dados de A via POTENCIAS da matriz" << endl;

    // ================================================================
    // A CHAVE: COMO AS DUPLAS SE CONECTAM ÀS TRIPLAS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " COMO DUPLAS SE CONECTAM A TRIPLAS" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Cada TRIPLA (triangulo) e composta por 3 DUPLAS (arestas)." << endl;
    cout << "Podemos criar uma MATRIZ DE INCIDENCIA tripla×dupla:" << endl;
    cout << endl;
    cout << "  B[t][e] = 1 se o triangulo t usa a aresta e" << endl;
    cout << "  Dimensao: " << triangles << " × " << M << " = " << triangles << " × " << M << endl;
    cout << endl;

    // Construir e mostrar parte da matriz B
    struct Triangle { int i,j,k; };
    vector<Triangle> tris;
    for(int i=0;i<V;i++) for(int j=i+1;j<V;j++) for(int k=j+1;k<V;k++)
        if(A[i][j]&&A[j][k]&&A[i][k]) tris.push_back({i,j,k});

    cout << "Primeiros 5 triangulos e suas 3 arestas:" << endl;
    cout << "  tri | (i,j,k) | aresta 1 | aresta 2 | aresta 3" << endl;
    cout << "  ----|---------|----------|----------|--------" << endl;
    for (int t = 0; t < min(5,(int)tris.size()); t++) {
        auto& T = tris[t];
        cout << "  " << setw(3) << t << " | (" << T.i << "," << T.j << "," << T.k << ")  | "
             << "e" << setw(2) << pair_to_idx(T.i,T.j) << "=(" << T.i << "," << T.j << ") | "
             << "e" << setw(2) << pair_to_idx(T.j,T.k) << "=(" << T.j << "," << T.k << ") | "
             << "e" << setw(2) << pair_to_idx(T.i,T.k) << "=(" << T.i << "," << T.k << ")" << endl;
    }

    cout << endl << "PROPRIEDADE-CHAVE:" << endl;
    cout << "  B^T × B = matriz " << M << "×" << M << " onde:" << endl;
    cout << "  (B^T B)[e1][e2] = # triangulos que compartilham arestas e1 E e2" << endl;
    cout << endl;
    cout << "  Se e1 = e2: (B^T B)[e][e] = # triangulos passando pela aresta e" << endl;
    cout << "  Se e1 ≠ e2 e compartilham um vertice:" << endl;
    cout << "    (B^T B)[e1][e2] = 1 se e1,e2 formam triangulo com a 3a aresta" << endl;
    cout << endl;

    // Contar triângulos por aresta
    cout << "Triangulos por aresta (diagonal de B^T B):" << endl;
    int tri_per_edge[78] = {};
    for (auto& T : tris) {
        tri_per_edge[pair_to_idx(T.i,T.j)]++;
        tri_per_edge[pair_to_idx(T.j,T.k)]++;
        tri_per_edge[pair_to_idx(T.i,T.k)]++;
    }
    cout << "  aresta | (i,j) | triangulos" << endl;
    cout << "  -------|-------|----------" << endl;
    for (int e = 0; e < min(10,M); e++) {
        if (x[e] == 0) continue;
        auto [i,j] = idx_to_pair(e);
        cout << "  e" << setw(4) << e << " | (" << i << "," << j << ") | " << tri_per_edge[e] << endl;
    }

    // ================================================================
    // RESUMO: 3 ARRANJOS, 3 FORMULAS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " RESUMO: 3 ARRANJOS → 3 FAMILIAS DE FORMULAS" << endl;
    cout << "================================================================" << endl;
    cout << R"(
  ARRANJO 1: MATRIZ A (V×V)
  ─────────────────────────
  Dupla (i,j) → celula A[i][j]
  
  Formulas:
    |E| = tr(A²)/2        (arestas)
    T   = tr(A³)/6        (triangulos)
    Walks_k = tr(A^k)     (caminhos fechados)
    Eigenvalues → Hoffman bound, PNT topologico
  
  ARRANJO 2: VETOR x ∈ {0,1}^m
  ─────────────────────────────
  Dupla e=(i,j) → componente x[e]
  
  Formulas:
    |E|  = sum(x)                        (contagem)
    T    = sum_{tripla} x[e1]*x[e2]*x[e3] (produto)
    K_k  = sum_{k-subconj} prod de C(k,2) x's
  
  ARRANJO 3: INCIDENCIA B (triplas × duplas)
  ───────────────────────────────────────────
  B[t][e] = 1 se triangulo t contem aresta e
  
  Formulas:
    B^T × B = compartilhamento de arestas entre triangulos
    Diag(B^T B) = triangulos por aresta
    Rank(B) = dimensao do espaco de triangulos

  FORMULA UNIVERSAL PARA k-CLIQUES:
  ─────────────────────────────────
    K_k = sum_{S ⊂ V, |S|=k}  PROD_{(i,j) ∈ C(S,2)}  A[i][j]
        = sum sobre C(V,k) subconjuntos
          do produto de C(k,2) entradas de A

  O clique e um MONÔMIO DE GRAU C(k,2) nas variaveis de aresta.
)" << endl;

    return 0;
}
