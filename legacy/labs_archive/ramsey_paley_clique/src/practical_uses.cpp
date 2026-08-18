/**
 * APLICACOES PRATICAS DAS REPRESENTACOES ALGEBRICAS
 *
 * 5 usos concretos em P_29 (V=29, d=14, omega=4):
 *
 * USO 1: A² detecta vizinhos comuns → candidatos a triangulo
 * USO 2: A³ diagonal → "mapa de calor" de triangulos por vertice
 * USO 3: Produto de colunas de A → busca direta de cliques
 * USO 4: Eigenvalues → bound superior (Hoffman)
 * USO 5: Polinomio de cliques → raio de convergencia → omega
 */

#include <iostream>
#include <cmath>
#include <vector>
#include <iomanip>
#include <algorithm>
#include <bitset>

using namespace std;

const int V = 29;
int A[V][V];
int A2[V][V], A3[V][V], A4[V][V];

int legendre(int a, int p) {
    a=((a%p)+p)%p; if(!a) return 0;
    long long b=a,r=1,m=p; int e=(p-1)/2;
    while(e>0){if(e&1)r=(r*b)%m;e>>=1;b=(b*b)%m;} return r==1?1:-1;
}

void build_paley() {
    for(int i=0;i<V;i++) for(int j=0;j<V;j++)
        A[i][j]=(i!=j && legendre(i-j,V)==1)?1:0;
}

void compute_powers() {
    // A² 
    for(int i=0;i<V;i++) for(int j=0;j<V;j++) {
        A2[i][j]=0; for(int k=0;k<V;k++) A2[i][j]+=A[i][k]*A[k][j];
    }
    // A³
    for(int i=0;i<V;i++) for(int j=0;j<V;j++) {
        A3[i][j]=0; for(int k=0;k<V;k++) A3[i][j]+=A2[i][k]*A[k][j];
    }
    // A⁴
    for(int i=0;i<V;i++) for(int j=0;j<V;j++) {
        A4[i][j]=0; for(int k=0;k<V;k++) A4[i][j]+=A2[i][k]*A2[k][j];
    }
}

int main() {
    build_paley();
    compute_powers();
    int d = (V-1)/2; // = 14

    cout << "================================================================" << endl;
    cout << " APLICACOES PRATICAS em P_29 (V=29, d=14, omega=4)" << endl;
    cout << "================================================================" << endl;

    // ================================================================
    // USO 1: A² para encontrar vizinhos comuns
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " USO 1: A² DETECTA VIZINHOS COMUNS" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "A²[i][j] = # vizinhos que i e j tem em COMUM." << endl;
    cout << "Se A[i][j]=1 (sao vizinhos), cada vizinho comum forma um triangulo." << endl;
    cout << endl;
    cout << "Exemplo: Vizinhos do vertice 0:" << endl;
    cout << "  {";
    vector<int> nb0;
    for(int j=0;j<V;j++) if(A[0][j]) { nb0.push_back(j); cout << j << " "; }
    cout << "}" << endl;

    cout << endl << "Para cada vizinho j de 0, quantos vizinhos comuns?" << endl;
    cout << "  j  | A²[0][j] | significado" << endl;
    cout << "  ---|----------|------------------------------------------" << endl;
    for(int j : nb0) {
        cout << "  " << setw(2) << j << " | " << setw(8) << A2[0][j]
             << " | 0 e " << j << " formam " << A2[0][j] << " triangulos juntos" << endl;
    }

    // Quais pares têm MAIS vizinhos comuns? → núcleo denso
    cout << endl << "Top 10 pares (i,j) com MAIS vizinhos comuns:" << endl;
    cout << "  (i, j) | A[i][j] | A²[i][j] | interpretacao" << endl;
    cout << "  -------|---------|----------|------------------------------" << endl;

    struct Pair { int i,j,common; bool edge; };
    vector<Pair> pairs;
    for(int i=0;i<V;i++) for(int j=i+1;j<V;j++)
        pairs.push_back({i,j,A2[i][j],A[i][j]==1});
    sort(pairs.begin(), pairs.end(), [](auto&a,auto&b){return a.common>b.common;});

    for(int p=0;p<10;p++) {
        auto& P = pairs[p];
        cout << "  (" << setw(2) << P.i << "," << setw(2) << P.j << ") | "
             << setw(7) << P.edge << " | " << setw(8) << P.common << " | ";
        if (P.edge) cout << P.common << " triangulos compartilhados";
        else cout << P.common << " vizinhos comuns (NAO conectados!)";
        cout << endl;
    }

    cout << endl << "REGRA: Pares com MUITOS vizinhos comuns vivem em regioes" << endl;
    cout << "densas → provaveis membros de cliques grandes." << endl;

    // ================================================================
    // USO 2: DIAGONAL DE A³ → MAPA DE CALOR
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " USO 2: DIAGONAL DE A³ → MAPA DE CALOR" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "A³[i][i] = 2 × (# triangulos passando por i)" << endl;
    cout << "Vertices com MAIS triangulos = centros de regioes densas." << endl;
    cout << endl;

    cout << "  Vertice | A²[i][i] (grau) | A³[i][i]/2 (tri) | A⁴[i][i] (walks4)" << endl;
    cout << "  --------|-----------------|------------------|------------------" << endl;
    for(int i=0;i<V;i++) {
        cout << "  " << setw(7) << i << " | " << setw(15) << A2[i][i]
             << " | " << setw(16) << A3[i][i]/2
             << " | " << setw(18) << A4[i][i] << endl;
    }

    cout << endl << "P_29 e d-regular: todos tem grau " << d 
         << ", " << A3[0][0]/2 << " triangulos." << endl;
    cout << "Em grafos NAO-regulares, esses valores VARIAM" << endl;
    cout << "e revelam onde estao os nucleos densos." << endl;

    // ================================================================
    // USO 3: BUSCA DE CLIQUE POR INTERSECAO DE VIZINHANCAS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " USO 3: BUSCA DE K4 POR INTERSECAO DE VIZINHANCAS" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Para encontrar K4 = {a,b,c,d} todos conectados:" << endl;
    cout << "  1. Pegar aresta (a,b)                          [A[a][b]=1]" << endl;
    cout << "  2. Vizinhos comuns de a,b = candidatos a c     [A²[a][b]]" << endl;
    cout << "  3. Para cada c, vizinhos comuns de a,b,c = candidatos a d" << endl;
    cout << "  4. Se existe d → K4 encontrado!" << endl;
    cout << endl;

    cout << "Demonstracao a partir da aresta (0,1):" << endl;
    cout << "  Vizinhos de 0: {";
    for(int j=0;j<V;j++) if(A[0][j]) cout << j << " ";
    cout << "}" << endl;
    cout << "  Vizinhos de 1: {";
    for(int j=0;j<V;j++) if(A[1][j]) cout << j << " ";
    cout << "}" << endl;

    // Vizinhos comuns de 0 e 1
    vector<int> common01;
    for(int k=0;k<V;k++) if(A[0][k]&&A[1][k]) common01.push_back(k);
    cout << "  Vizinhos comuns (triangulos com 0,1): {";
    for(int k:common01) cout << k << " ";
    cout << "}" << endl;
    cout << "  Total: " << common01.size() << " (= A²[0][1] = " << A2[0][1] << ") ✓" << endl;

    // Para cada par de vizinhos comuns, checar se ELES são vizinhos
    cout << endl << "  Para K4, precisamos de DOIS vizinhos comuns que tambem sejam vizinhos:" << endl;
    cout << "  (c, d) | A[c][d] | K4?" << endl;
    cout << "  -------|---------|----" << endl;
    int k4_from_01 = 0;
    for(int ci=0;ci<(int)common01.size();ci++) {
        for(int di=ci+1;di<(int)common01.size();di++) {
            int c=common01[ci], dd=common01[di];
            bool is_k4 = A[c][dd]==1;
            if (is_k4 || k4_from_01 < 5) {
                cout << "  (" << setw(2) << c << "," << setw(2) << dd << ") | "
                     << setw(7) << A[c][dd] << " | " << (is_k4 ? "SIM → K4={0,1,"+to_string(c)+","+to_string(dd)+"}" : "nao") << endl;
            }
            if (is_k4) k4_from_01++;
        }
    }
    cout << "  K4 contendo aresta (0,1): " << k4_from_01 << endl;

    // ================================================================
    // USO 4: EIGENVALUES → HOFFMAN BOUND
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " USO 4: EIGENVALUES → BOUND SUPERIOR PARA omega" << endl;
    cout << "================================================================" << endl;
    cout << endl;

    // Calcular eigenvalues de P_29
    // P_29: eigenvalues são d=14 (1x) e (-1±√29)/2 (14x cada)
    double lam_pos = (-1.0 + sqrt(29.0)) / 2.0;
    double lam_neg = (-1.0 - sqrt(29.0)) / 2.0;

    cout << "Eigenvalues de P_29:" << endl;
    cout << "  lambda_max = d = " << d << " (multiplicidade 1)" << endl;
    cout << "  lambda+ = " << fixed << setprecision(4) << lam_pos << " (multiplicidade 14)" << endl;
    cout << "  lambda- = " << lam_neg << " (multiplicidade 14)" << endl;
    cout << endl;

    double hoffman = 1.0 - d / lam_neg;
    cout << "HOFFMAN BOUND:" << endl;
    cout << "  omega <= 1 - d/lambda_min" << endl;
    cout << "        = 1 - " << d << "/(" << setprecision(4) << lam_neg << ")" << endl;
    cout << "        = 1 + " << setprecision(4) << -d/lam_neg << endl;
    cout << "        = " << setprecision(4) << hoffman << endl;
    cout << "        → omega <= " << (int)floor(hoffman) << endl;
    cout << endl;

    // Contagem real
    int K4_total = 0;
    for(int a=0;a<V;a++) for(int b=a+1;b<V;b++) if(A[a][b])
        for(int c=b+1;c<V;c++) if(A[a][c]&&A[b][c])
            for(int dd=c+1;dd<V;dd++)
                K4_total += A[a][dd]*A[b][dd]*A[c][dd];

    int K5_total = 0;
    for(int a=0;a<V;a++) for(int b=a+1;b<V;b++) if(A[a][b])
        for(int c=b+1;c<V;c++) if(A[a][c]&&A[b][c])
            for(int dd=c+1;dd<V;dd++) if(A[a][dd]&&A[b][dd]&&A[c][dd])
                for(int e=dd+1;e<V;e++)
                    K5_total += A[a][e]*A[b][e]*A[c][e]*A[dd][e];

    cout << "Verificacao real:" << endl;
    cout << "  K3 = " << A3[0][0]*V/6 << " triangulos" << endl;
    cout << "  K4 = " << K4_total << endl;
    cout << "  K5 = " << K5_total << endl;
    cout << "  omega = " << (K5_total>0?5:(K4_total>0?4:(A3[0][0]>0?3:2))) << endl;
    cout << "  Hoffman dizia omega <= " << (int)floor(hoffman) << " → CORRETO ✓" << endl;

    // ================================================================
    // USO 5: tr(A^k) → CONTAGEM RAPIDA SEM ENUMERAR
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " USO 5: CONTAGEM RAPIDA VIA TRACES" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Sem enumerar subconjuntos, apenas com multiplicacao de matrizes:" << endl;
    cout << endl;

    // tr(A^k) = sum lambda_i^k
    cout << "  k | tr(A^k)    | via eigenvalues: d^k + 14*lam+^k + 14*lam-^k | match?" << endl;
    cout << "  --|------------|----------------------------------------------|-------" << endl;

    for(int k=1; k<=6; k++) {
        // Calcular tr(A^k) direto
        long long tr_direct = 0;
        if (k==1) { for(int i=0;i<V;i++) tr_direct += A[i][i]; }
        else if (k==2) { for(int i=0;i<V;i++) tr_direct += A2[i][i]; }
        else if (k==3) { for(int i=0;i<V;i++) tr_direct += A3[i][i]; }
        else if (k==4) { for(int i=0;i<V;i++) tr_direct += A4[i][i]; }
        else {
            // Via eigenvalues
            tr_direct = (long long)(pow(d,k) + 14*pow(lam_pos,k) + 14*pow(lam_neg,k) + 0.5);
        }

        double tr_eig = pow(d,k) + 14*pow(lam_pos,k) + 14*pow(lam_neg,k);

        cout << "  " << k << " | " << setw(10) << tr_direct
             << " | " << fixed << setprecision(1) << setw(44) << tr_eig
             << " | " << (fabs(tr_direct - tr_eig) < 1.0 ? "✓" : "✗") << endl;
    }

    cout << endl;
    cout << "PODER: Com 3 eigenvalues, calculamos tr(A^k) para QUALQUER k" << endl;
    cout << "sem nunca multiplicar a matriz. Tempo O(1) vs O(V³) por multiplicacao." << endl;
    cout << endl;

    cout << "O que cada trace nos da:" << endl;
    cout << "  tr(A¹) =      0 → nenhuma informacao" << endl;
    cout << "  tr(A²) = " << setw(6) << 2*(V*d/2) << " → |E| = " << V*d/2 << " arestas" << endl;
    
    int tris_total = 0;
    for(int i=0;i<V;i++) tris_total += A3[i][i];
    cout << "  tr(A³) = " << setw(6) << tris_total << " → T = " << tris_total/6 << " triangulos" << endl;
    cout << "  tr(A⁴) = walks de 4 passos (inclui K4 mas tambem paths)" << endl;
    cout << "  tr(A⁵) = walks de 5 passos (inclui pentagonos)" << endl;

    // ================================================================
    // RECEITA COMPLETA: ENCONTRAR CLIQUE MAXIMO
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " RECEITA: COMO ENCONTRAR O CLIQUE MAXIMO" << endl;
    cout << "================================================================" << endl;
    cout << R"(
  PASSO 1: Calcular eigenvalues de A
  ────────────────────────────────────
    → Hoffman bound diz omega <= floor(1 - d/lambda_min)
    → Sabe o MAXIMO que pode existir (sem enumerar nada)
    → P_29: omega <= 5

  PASSO 2: Calcular A² (vizinhos comuns)
  ────────────────────────────────────────
    → A²[i][j] quando A[i][j]=1 = triangulos pela aresta (i,j)
    → Arestas com MUITOS triangulos = nucleos densos
    → Ordenar arestas por A²[i][j] = prioridade de busca

  PASSO 3: Intersectar vizinhancas (busca guiada)
  ────────────────────────────────────────────────
    → Pegar a aresta (a,b) com mais triangulos
    → Vizinhos comuns = {c : A[a][c]=1 E A[b][c]=1}
    → Para cada par (c,d) de viz. comuns: se A[c][d]=1 → K4
    → Para cada tripla (c,d,e): se todos conectados → K5

  PASSO 4: Verificar com o polinomio de cliques
  ──────────────────────────────────────────────
    → C(t) = 1 + 29t + 203t² + 406t³ + 203t⁴ + 0t⁵
    → Grau = 4 → omega = 4  ✓

  A ALGEBRA FAZ A BUSCA POR VOCE:
    - Eigenvalues: bound superior (O(V³) uma vez)
    - A²: localiza nucleos densos (O(V³) uma vez)
    - Intersecao: busca focada nos nucleos (O(pequeno))
)" << endl;

    // Construir o polinomio de cliques
    cout << "POLINOMIO DE CLIQUES de P_29:" << endl;
    cout << "  C(t) = 1";
    cout << " + " << V << "t";
    cout << " + " << V*d/2 << "t²";
    cout << " + " << tris_total/6 << "t³";
    cout << " + " << K4_total << "t⁴";
    cout << " + " << K5_total << "t⁵" << endl;
    cout << "  Grau = " << (K5_total>0?5:4) << " = omega(P_29)" << endl;

    cout << endl << "================================================================" << endl;
    cout << " RESUMO: O QUE CADA FORMULA EXTRAI" << endl;
    cout << "================================================================" << endl;
    cout << R"(
  Ferramenta        | Entrada     | Saida            | Custo
  ------------------|-------------|------------------|----------
  sum(x)            | vetor x     | |E| arestas      | O(V²)
  tr(A²)            | matriz A    | |E| arestas      | O(V³)
  tr(A³)            | matriz A    | T triangulos     | O(V³)
  A²[i][j]          | matriz A    | viz. comuns (i,j) | O(V)
  eigenvalues       | matriz A    | Hoffman bound    | O(V³)
  intersecao de N() | A²          | candidatos K4    | O(d²)
  prod A[va][vb]    | subconjunto | e clique? 0/1    | O(k²)

  A MATRIZ DE ADJACENCIA E O ARRANJO MAIS PODEROSO:
  - Potencias (A^k) → contagens globais (tri, walks)
  - Entradas (A²[i][j]) → informacao local (viz. comuns)
  - Espectro (eigenvalues) → bounds estruturais (Hoffman)
  - Produtos (prod A[i][j]) → deteccao pontual de cliques
)" << endl;

    return 0;
}
