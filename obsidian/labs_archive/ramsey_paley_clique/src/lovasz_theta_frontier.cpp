/**
 * LOVÁSZ THETA E OS LIMITES ESPECTRAIS PARA R(5,5)
 *
 * Para grafos d-regulares:
 *   theta(G) = n * (-lambda_min) / (d - lambda_min)   (= Hoffman bound em alpha)
 *   theta(Gbar) = n * (1+lambda_max_NT) / (n-d+lambda_max_NT)  (= Hoffman bound em omega)
 *
 * Propriedade-chave:
 *   theta(G) * theta(Gbar) >= n
 *   Para vertex-transitive (Paley): theta(G) * theta(Gbar) = n EXATO
 *   Para self-complementary: theta(G) = theta(Gbar) = sqrt(n)
 *
 * Sandwich: omega(G) <= theta(Gbar) <= chi(G)
 *           alpha(G) <= theta(G) <= chi_bar(G)
 *
 * Este programa mapeia a fronteira do que metodos espectrais
 * conseguem e NAO conseguem provar sobre R(5,5).
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>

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

int known_omega(int p) {
    switch(p) {
        case 5: return 2; case 13: return 3; case 17: return 3;
        case 29: return 4; case 37: return 4; case 41: return 4;
        case 53: return 4; case 61: return 5; case 73: return 5;
        case 89: return 5; case 97: return 6; case 101: return 5;
        default: return -1;
    }
}

int main() {
    cout << "================================================================" << endl;
    cout << " LOVASZ THETA: Mapeando a Fronteira Espectral de R(5,5)" << endl;
    cout << "================================================================" << endl;

    // ================================================================
    // PARTE 1: Theta de Paley — Qualidade do Bound
    // ================================================================
    cout << endl << "--- PARTE 1: Lovasz Theta para Grafos de Paley ---" << endl;
    cout << "Paley P_p (p=1 mod 4): self-complementary, vertex-transitive" << endl;
    cout << "=> theta(G) = theta(Gbar) = sqrt(p)" << endl;
    cout << "=> omega <= theta(Gbar) = sqrt(p)" << endl;
    cout << endl;
    
    cout << "    p | d=(p-1)/2 | theta=sqrt(p) | omega | theta/omega | gap%" << endl;
    cout << "------|-----------|---------------|-------|-------------|-----" << endl;
    
    int primes[] = {5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101};
    
    for (int p : primes) {
        int d = (p - 1) / 2;
        double theta = sqrt((double)p);
        int omega = known_omega(p);
        double ratio = theta / omega;
        double gap = 100.0 * (ratio - 1.0);
        
        cout << setw(5) << p << " | " << setw(9) << d
             << " | " << fixed << setprecision(2) << setw(13) << theta
             << " | " << setw(5) << omega
             << " | " << setprecision(3) << setw(11) << ratio
             << " | " << setprecision(0) << setw(4) << gap << "%"
             << endl;
    }
    
    // ================================================================
    // PARTE 2: O que theta diz sobre V=42
    // ================================================================
    cout << endl << "--- PARTE 2: Predicao Theta para V=42 ---" << endl;
    cout << endl;
    
    cout << "Se um R(5,5)-extremal em V=42 fosse vertex-transitive:" << endl;
    cout << "  theta(G) * theta(Gbar) = 42" << endl;
    cout << endl;
    
    cout << "Cenario 1: Self-complementary (d=20.5, impossível com inteiro)" << endl;
    cout << "  theta = sqrt(42) = " << fixed << setprecision(3) << sqrt(42.0) << endl;
    cout << "  omega <= " << sqrt(42.0) << " => omega <= 6" << endl;
    cout << "  NAO prova omega <= 4." << endl;
    cout << endl;
    
    cout << "Cenario 2: d-regular, d=20:" << endl;
    for (int d = 18; d <= 23; d++) {
        // Para vertex-transitive d-regular:
        // theta(G) * theta(Gbar) = V para vertex-transitive
        // theta(G) = V*(-lmin)/(d-lmin), com lmin = (-1-sqrt(p))/2 para Paley
        // Para um grafo genérico, usamos o espectro ótimo encontrado
        
        // Melhor caso: autovalores tipo Paley com lmin = (-1-sqrt(V))/2
        double lmin_paley = (-1.0 - sqrt(42.0)) / 2.0;
        double lmax_nt_paley = (-1.0 + sqrt(42.0)) / 2.0;
        
        double theta_G = 42.0 * (-lmin_paley) / (d - lmin_paley);
        double theta_Gbar = 42.0 * (1 + lmax_nt_paley) / (42 - d + lmax_nt_paley);
        
        cout << "  d=" << d << ": theta_G=" << setprecision(2) << theta_G
             << " (alpha<=" << (int)theta_G << ")"
             << "  theta_Gbar=" << theta_Gbar
             << " (omega<=" << (int)theta_Gbar << ")"
             << "  produto=" << setprecision(1) << theta_G * theta_Gbar
             << endl;
    }

    // ================================================================
    // PARTE 3: Hierarquia de bounds — o mapa completo
    // ================================================================
    cout << endl << "--- PARTE 3: Hierarquia de Bounds para omega(G) ---" << endl;
    cout << "Do mais fraco ao mais forte:" << endl;
    cout << endl;
    
    cout << "Nivel | Bound            | Formula (d-regular)                   | Para P_97" << endl;
    cout << "------|------------------|---------------------------------------|----------" << endl;
    
    int p = 97; int d97 = 48;
    double lmin97 = (-1.0 - sqrt(97.0)) / 2.0;
    double lmax97 = (-1.0 + sqrt(97.0)) / 2.0;
    
    // 1. Trivial
    cout << "  1   | Trivial          | omega <= V = n                        | " << p << endl;
    
    // 2. Turan
    // ex(n, K_r) = (1-1/(r-1)) * n^2/2
    // omega >= ... actually Turan gives: if |E| > ex(n,K_r), then omega >= r
    // For d-regular: |E| = nd/2. So omega >= r if nd/2 > (1-1/(r-1))n^2/2
    // d > (1-1/(r-1))n = n - n/(r-1)
    // d - n > -n/(r-1) => r-1 > n/(n-d) => r > 1 + n/(n-d)
    // For P_97: r > 1 + 97/(97-48) = 1 + 97/49 = 2.98 => omega >= 3
    double turan_bound = 1.0 + (double)p / (p - d97);
    cout << "  2   | Turan            | omega >= 1 + n/(n-d)                  | >= " 
         << fixed << setprecision(1) << turan_bound << " => >=" << (int)ceil(turan_bound) << endl;
    
    // 3. Hoffman/Lovasz theta
    double theta97 = sqrt(97.0);
    cout << "  3   | Lovasz theta     | omega <= theta(Gbar) = sqrt(p)        | <= " 
         << setprecision(2) << theta97 << " => <=" << (int)theta97 << endl;
    
    // 4. Lovasz theta (computed via eigenvalues)
    double theta_gbar97 = (double)p * (1 + lmax97) / (p - d97 + lmax97);
    cout << "  4   | theta (eigenval) | = n(1+lmax_NT)/(n-d+lmax_NT)          | " 
         << setprecision(2) << theta_gbar97 << " => <=" << (int)theta_gbar97 << endl;
    
    // 5. Real
    cout << "  5   | Exato (BBMC)     | omega(P_97) medido                    | = " << known_omega(p) << endl;
    
    cout << endl;
    cout << "Gap theta/omega = " << setprecision(1) << theta97/known_omega(p) * 100 - 100 << "%" << endl;
    
    // ================================================================
    // PARTE 4: O VEREDICTO para R(5,5)
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " VEREDICTO: O QUE METODOS ESPECTRAIS PODEM PROVAR" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    
    cout << "Para R(5,5) em V=42:" << endl;
    cout << endl;
    cout << "  METODO            | BOUND omega | PROVA omega<=4? | NOTA" << endl;
    cout << "  ------------------|-------------|:---------------:|------" << endl;
    cout << "  Hoffman (eigenval)|    ~6.5     |      NAO        | Provado impossivel" << endl;
    cout << "  Lovasz theta      |    ~6.5     |      NAO        | = Hoffman p/ regular" << endl;
    cout << "  Schrijver theta'  |    <= 6.5   |      ???        | Mais apertado, mas SDP" << endl;
    cout << "  Lasserre/SOS Lv2  |    ???      |      ???        | Hierarquia SDP, caro" << endl;
    cout << "  Razborov flag alg |    ???      |      ???        | Melhor bound conhecido" << endl;
    cout << "  SAT + DRAT cert   |    EXATO    |      SIM*       | Se V=42 for computavel" << endl;
    cout << endl;
    cout << "* = com certificado de prova verificavel" << endl;
    
    cout << endl;
    cout << "================================================================" << endl;
    cout << " CONEXAO COM O ISOMORFISMO PRIMO-CLIQUE (C-021)" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "A fronteira espectral de R(5,5) e analoga a fronteira" << endl;
    cout << "do Crivo de Primos:" << endl;
    cout << endl;
    cout << " Primos: PNT diz pi(x)~x/ln(x), mas provar gaps requer RH." << endl;
    cout << "         RH <=> todos os zeros na linha critica." << endl;
    cout << "         PROVAR RH requer ferramentas alem do crivo." << endl;
    cout << endl;
    cout << " Cliques: PNT topologico diz pi_G(L)~d^L/L." << endl;
    cout << "          Ramanujan <=> todos os autovalores na 'linha critica'." << endl;
    cout << "          PROVAR omega<=4 requer ferramentas alem do espectro." << endl;
    cout << endl;
    cout << " Em ambos os casos, os 'zeros/autovalores' DESCREVEM a estrutura" << endl;
    cout << " mas NAO PROVAM os bounds apertados. O gap e o mesmo: ~60%." << endl;
    cout << "   PNT: theta/omega ~ 1.6 para Paley de tamanho Ramsey" << endl;
    cout << "   RH:  Li(x)/pi(x) ~ 1 + O(1/ln(x)), gap ~5% em 10^10" << endl;
    cout << endl;
    cout << " A barreira espectral para R(5,5) e o analogo EXATO da" << endl;
    cout << " barreira de circularidade para RH (F-04 no REGISTRY)." << endl;

    return 0;
}
