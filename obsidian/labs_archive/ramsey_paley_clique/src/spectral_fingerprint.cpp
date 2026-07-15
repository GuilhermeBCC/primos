/**
 * IMPRESSÃO DIGITAL ESPECTRAL DE GRAFOS RAMSEY-EXTREMAIS
 *
 * Estratégia: usar a Ihara Zeta "ao contrário".
 * 
 * 1. Para P_17 (R(4,4)-extremal, omega=alpha=3):
 *    - Computar espectro completo, Ihara Zeta, ciclos primos
 *    - Estabelecer o "fingerprint" de um grafo Ramsey-extremal
 *
 * 2. Para um hipotético R(5,5)-extremal em V=42:
 *    - Derivar restrições espectrais obrigatórias
 *    - Computar o que o PNT topológico prediz
 *    - Verificar se as restrições são satisfazíveis
 *
 * Se o fingerprint espectral for incompatível com omega(G)<=4
 * E omega(complement)<=4, temos uma prova espectral de R(5,5)<=43.
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <algorithm>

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

// ========== Eigenvalues via QR iteration (Jacobi) ==========
// Para matrizes simetricas pequenas (V <= 128)

void mat_copy(const vector<vector<double>>& src, vector<vector<double>>& dst, int n) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            dst[i][j] = src[i][j];
}

// Jacobi eigenvalue algorithm para matrizes simetricas
vector<double> jacobi_eigenvalues(int V) {
    vector<vector<double>> A(V, vector<double>(V, 0));
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (i != j && has_edge(i, j)) A[i][j] = 1.0;

    int max_iter = 100 * V * V;
    for (int iter = 0; iter < max_iter; iter++) {
        // Encontrar maior elemento off-diagonal
        int p = 0, q = 1;
        double max_val = 0;
        for (int i = 0; i < V; i++)
            for (int j = i + 1; j < V; j++)
                if (fabs(A[i][j]) > max_val) {
                    max_val = fabs(A[i][j]);
                    p = i; q = j;
                }
        if (max_val < 1e-10) break;

        // Rotacao de Jacobi
        double app = A[p][p], aqq = A[q][q], apq = A[p][q];
        double theta = 0.5 * atan2(2.0 * apq, app - aqq);
        double c = cos(theta), s = sin(theta);

        // Atualizar A
        vector<double> rowp(V), rowq(V);
        for (int j = 0; j < V; j++) {
            rowp[j] = c * A[p][j] + s * A[q][j];
            rowq[j] = -s * A[p][j] + c * A[q][j];
        }
        for (int j = 0; j < V; j++) {
            A[p][j] = rowp[j]; A[j][p] = rowp[j];
            A[q][j] = rowq[j]; A[j][q] = rowq[j];
        }
        A[p][p] = c*c*app + 2*c*s*apq + s*s*aqq;
        A[q][q] = s*s*app - 2*c*s*apq + c*c*aqq;
        A[p][q] = A[q][p] = 0;
    }

    vector<double> eigs(V);
    for (int i = 0; i < V; i++) eigs[i] = A[i][i];
    sort(eigs.begin(), eigs.end(), greater<double>());
    return eigs;
}

// Mobius
int mobius(int n) {
    if (n == 1) return 1;
    int f = 0;
    for (int p = 2; p * p <= n; p++) {
        if (n % p == 0) { if (n % (p*p) == 0) return 0; n /= p; f++; }
    }
    if (n > 1) f++;
    return (f % 2 == 0) ? 1 : -1;
}

vector<int> divisors(int n) {
    vector<int> d;
    for (int i = 1; i*i <= n; i++) {
        if (n % i == 0) { d.push_back(i); if (i != n/i) d.push_back(n/i); }
    }
    return d;
}

// tr(A^L) via autovalores
double trace_power(const vector<double>& eigs, int L) {
    double sum = 0;
    for (double e : eigs) sum += pow(e, L);
    return sum;
}

// pi_G(L) via Mobius
double pi_graph(const vector<double>& eigs, int L) {
    double sum = 0;
    for (int d : divisors(L)) {
        int mu = mobius(L / d);
        if (mu != 0) sum += mu * trace_power(eigs, d);
    }
    return sum / L;
}

// Hoffman bound
double hoffman(int V, double lmax, double lmin) {
    return (double)V * (-lmin) / (-lmin + lmax);
}

int main() {
    cout << "================================================================" << endl;
    cout << " FINGERPRINT ESPECTRAL DE GRAFOS RAMSEY-EXTREMAIS" << endl;
    cout << "================================================================" << endl;

    // === CASO DE REFERENCIA: P_17 (R(4,4)-extremal) ===
    cout << endl << "=== P_17: O GRAFO R(4,4)-EXTREMAL ===" << endl;
    cout << "Propriedades: V=17, omega=3, alpha=3, d=8" << endl;
    cout << "Este é o UNICO grafo (a menos de isomorfismo) com V=17," << endl;
    cout << "sem K_4, e sem conjunto independente de tamanho 4." << endl;
    
    build_paley(17);
    vector<double> eigs17 = jacobi_eigenvalues(17);

    cout << endl << "Espectro completo de P_17:" << endl;
    for (int i = 0; i < 17; i++) {
        cout << "  lambda_" << i << " = " << fixed << setprecision(4) << eigs17[i];
        if (i == 0) cout << "  (grau)";
        if (i == 1) cout << "  (2o maior)";
        if (i == 16) cout << "  (menor)";
        cout << endl;
    }

    double lmax17 = eigs17[0], lmin17 = eigs17[16];
    double hb17 = hoffman(17, lmax17, lmin17);
    cout << endl << "Hoffman bound: omega <= " << setprecision(2) << hb17 << endl;
    cout << "omega real: 3 (< " << hb17 << " OK)" << endl;

    // Contagem de ciclos primos
    cout << endl << "Ciclos primos (PNT topologico):" << endl;
    cout << "  L | pi_G(L) | d^L/L   | ratio" << endl;
    cout << "----|---------|---------|------" << endl;
    for (int L = 3; L <= 8; L++) {
        double pi = pi_graph(eigs17, L);
        double pnt = pow(8.0, L) / L;
        cout << setw(3) << L << " | " << setw(7) << setprecision(0) << pi
             << " | " << setw(7) << pnt
             << " | " << setprecision(4) << pi / pnt << endl;
    }

    // === RESTRICOES ESPECTRAIS PARA R(5,5)-EXTREMAL ===
    cout << endl << "================================================================" << endl;
    cout << " RESTRICOES PARA UM HIPOTETICO R(5,5)-EXTREMAL (V=42)" << endl;
    cout << "================================================================" << endl;

    int V = 42;
    // Restrição 1: grau d tal que R(4,5)=25 force 18 <= d <= 23
    // Restrição 2: Hoffman bound => omega(G) <= 4
    //   V * (-lmin) / (-lmin + d) <= 4
    //   42 * (-lmin) / (-lmin + d) <= 4
    //   42 * (-lmin) <= 4 * (-lmin + d)
    //   42 * (-lmin) <= -4*lmin + 4d
    //   -42*lmin <= -4*lmin + 4d
    //   -38*lmin <= 4d
    //   lmin >= -4d/38 = -2d/19
    //
    // Mas também omega(complement) <= 4, e complement tem grau V-1-d = 41-d
    // Com lambda_max(comp) = 41-d, lambda_min(comp) = -1 - lambda_min (de A) ??? 
    // Actually for complement: eigenvalues are (V-1-d) for the all-ones eigenvector,
    // and (-1-lambda_i) for the other eigenvectors.

    cout << endl << "Se G é d-regular em V=42 vertices:" << endl;
    cout << "  omega(G) <= 4 e omega(complement) <= 4" << endl;
    cout << endl;

    cout << "  d  | lmin_max (Hoffman G) | lmin_max (Hoffman Gbar) | Janela lmin" << endl;
    cout << "-----|---------------------|------------------------|-----------" << endl;

    for (int d = 18; d <= 23; d++) {
        // Hoffman para G: 42*(-lmin)/(-lmin+d) <= 4
        // => lmin >= -4d/(42-4) = -4d/38 = -2d/19
        double lmin_lower = -2.0 * d / 19.0;

        // Complemento: grau = 41-d, autovalores não-triviais = -1 - lambda_i
        // Hoffman para Gbar: 42*(1+lmax_NT)/((1+lmax_NT)+(41-d)) <= 4
        // onde lmax_NT é o segundo maior autovalor de G
        // Mas podemos usar: omega(Gbar) <= 42*(-lmin_comp)/(-lmin_comp + dbar)
        // lmin_comp = -1 - lmax_NT(G)
        // Para Hoffman Gbar <= 4:
        //   42*(1+lmax_NT)/((1+lmax_NT)+(41-d)) <= 4
        //   42*(1+lmax_NT) <= 4*(42-d+lmax_NT)
        //   42 + 42*lmax_NT <= 168 - 4d + 4*lmax_NT
        //   38*lmax_NT <= 126 - 4d
        //   lmax_NT <= (126-4d)/38 = (63-2d)/19

        double lmax_NT_upper = (63.0 - 2.0*d) / 19.0;

        // Ramanujan bound
        double ramanujan = 2.0 * sqrt(d - 1.0);

        cout << setw(4) << d
             << " | lmin >= " << setprecision(3) << setw(7) << lmin_lower
             << "       | lmax_NT <= " << setprecision(3) << setw(6) << lmax_NT_upper
             << "          | [" << lmin_lower << ", " << -lmax_NT_upper << "]?"
             << "  Ram=" << setprecision(2) << ramanujan
             << endl;
    }

    // === COMPARACAO: P_17 vs R(5,5) hipotetico ===
    cout << endl << "=== COMPARACAO DE FINGERPRINTS ===" << endl;
    cout << endl;

    cout << "               | P_17 (R(4,4))       | Hipotetico R(5,5) d=20" << endl;
    cout << "---------------|---------------------|----------------------" << endl;
    cout << "V              | 17                  | 42" << endl;
    cout << "Grau d         | 8                   | 20" << endl;
    cout << "omega          | 3                   | <= 4" << endl;
    cout << "alpha          | 3                   | <= 4" << endl;
    cout << "lambda_max     | 8.00                | 20.00" << endl;

    double lmin_req = -2.0 * 20 / 19.0;
    double lmax_NT_req = (63.0 - 40.0) / 19.0;
    cout << "lambda_min     | " << setprecision(2) << lmin17
         << "               | >= " << lmin_req << " (Hoffman)" << endl;
    cout << "lmax_NT        | " << eigs17[1]
         << "               | <= " << setprecision(3) << lmax_NT_req << " (Hoffman Gbar)" << endl;

    double ram17 = 2 * sqrt(7.0);
    double ram42 = 2 * sqrt(19.0);
    cout << "Ramanujan      | 2*sqrt(7)=" << setprecision(2) << ram17
         << "       | 2*sqrt(19)=" << ram42 << endl;

    bool p17_ram = (fabs(eigs17[1]) <= ram17 + 0.01) && (fabs(eigs17[16]) <= ram17 + 0.01);
    cout << "É Ramanujan?   | " << (p17_ram ? "SIM" : "NAO")
         << "                | ???" << endl;

    // PNT predicao para V=42, d=20
    cout << endl << "Predicao PNT para R(5,5)-extremal (d=20):" << endl;
    cout << "  L | pi_G(L) ~ d^L/L   | ciclos esperados" << endl;
    cout << "----|-------------------|------------------" << endl;
    for (int L = 3; L <= 8; L++) {
        double pnt = pow(20.0, L) / L;
        cout << setw(3) << L << " | " << scientific << setprecision(2) << setw(17) << pnt
             << " | ";
        if (L == 3) cout << "~2667 triangulos (contavel)";
        if (L == 4) cout << "~40000 quadrilateros";
        if (L == 5) cout << "~640000 pentagonos";
        if (L >= 6) cout << "explosao exponencial";
        cout << endl;
    }

    // === TESTE CRITICO: eigenvalue gap ===
    cout << endl << "=== TESTE CRITICO: EIGENVALUE GAP ===" << endl;
    cout << endl;
    cout << "Para omega(G)<=4 E omega(Gbar)<=4 com d=20, V=42:" << endl;
    cout << "  Hoffman G:    lmin >= " << setprecision(4) << (-2.0*20/19) << endl;
    cout << "  Hoffman Gbar: lmax_NT <= " << (63.0-40)/19 << endl;
    cout << endl;
    cout << "  O espectro nao-trivial deve caber em:" << endl;
    cout << "    [" << (-2.0*20/19) << ", " << (63.0-40)/19 << "]" << endl;
    cout << endl;
    cout << "  Largura da janela: " << (63.0-40)/19 - (-2.0*20/19) << endl;
    double janela = (63.0-40)/19 + 2.0*20/19;
    cout << "  = " << setprecision(4) << janela << endl;
    cout << endl;
    cout << "  Ramanujan bound: 2*sqrt(19) = " << setprecision(4) << 2*sqrt(19.0) << endl;
    cout << "  A janela (" << janela << ") e " 
         << (janela < 2*sqrt(19.0) ? "MENOR" : "MAIOR")
         << " que Ramanujan (" << 2*sqrt(19.0) << ")" << endl;

    if (janela < 2*sqrt(19.0)) {
        cout << endl << "  >>> A JANELA E MAIS APERTADA QUE RAMANUJAN! <<<" << endl;
        cout << "  Grafos Ramanujan genericos NAO satisfazem." << endl;
        cout << "  Um R(5,5)-extremal d=20 teria restricoes mais fortes que Ramanujan." << endl;
    }

    return 0;
}
