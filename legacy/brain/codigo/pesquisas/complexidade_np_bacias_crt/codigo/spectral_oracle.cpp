/**
 * ORÁCULO ESPECTRAL: Autovalores da Adjacência → Hoffman Bound
 * Analogia direta: Zeros de Zeta(s) → Contagem de Primos
 *
 * Para Grafos de Paley P_p:
 *   lambda_max = (p-1)/2          (polo / grau)
 *   lambda_min = (-1 - sqrt(p))/2 (primeiro zero / oscilação dominante)
 *   Hoffman:  omega <= V * (-lmin) / (-lmin + lmax) = sqrt(p)
 *
 * Traços espectrais (analogia à fórmula explícita):
 *   tr(A^3) = sum(lambda_i^3) = 6 * (numero de triangulos)
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <random>

using namespace std;

const int MAX_V = 128;
uint64_t adj_bits[MAX_V][2];

void clear_graph(int V) {
    for (int i = 0; i < V; i++) adj_bits[i][0] = adj_bits[i][1] = 0;
}

void set_edge(int u, int v) {
    adj_bits[u][v/64] |= (1ULL << (v%64));
    adj_bits[v][u/64] |= (1ULL << (u%64));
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

// y = A * x (bitboard accelerated)
void mat_vec(const double* x, double* y, int V) {
    for (int i = 0; i < V; i++) {
        double sum = 0.0;
        for (int w = 0; w < 2; w++) {
            uint64_t bits = adj_bits[i][w];
            while (bits) {
                int j = w * 64 + __builtin_ctzll(bits);
                bits &= bits - 1;
                if (j < V) sum += x[j];
            }
        }
        y[i] = sum;
    }
}

// Projeta fora o componente do vetor de uns (para grafos regulares)
void project_out_ones(double* x, int V) {
    double avg = 0;
    for (int i = 0; i < V; i++) avg += x[i];
    avg /= V;
    for (int i = 0; i < V; i++) x[i] -= avg;
}

// Power iteration para lambda_max
double find_lambda_max(int V, int iters = 500) {
    vector<double> x(V), y(V);
    mt19937 gen(42);
    uniform_real_distribution<> dist(-1.0, 1.0);
    for (int i = 0; i < V; i++) x[i] = dist(gen);
    
    double lambda = 0;
    for (int it = 0; it < iters; it++) {
        mat_vec(x.data(), y.data(), V);
        double dot = 0, xnorm = 0;
        for (int i = 0; i < V; i++) { dot += x[i]*y[i]; xnorm += x[i]*x[i]; }
        lambda = dot / xnorm;
        double norm = 0;
        for (int i = 0; i < V; i++) norm += y[i]*y[i];
        norm = sqrt(norm);
        for (int i = 0; i < V; i++) x[i] = y[i] / norm;
    }
    return lambda;
}

// Power iteration para lambda_min (via -A, projetando fora o autoespaço de lambda_max)
double find_lambda_min(int V, int iters = 500) {
    vector<double> x(V), y(V);
    mt19937 gen(123);
    uniform_real_distribution<> dist(-1.0, 1.0);
    for (int i = 0; i < V; i++) x[i] = dist(gen);
    project_out_ones(x.data(), V);
    
    double lambda = 0;
    for (int it = 0; it < iters; it++) {
        mat_vec(x.data(), y.data(), V);
        for (int i = 0; i < V; i++) y[i] = -y[i]; // -A
        project_out_ones(y.data(), V);
        
        double dot = 0, xnorm = 0;
        for (int i = 0; i < V; i++) { dot += x[i]*y[i]; xnorm += x[i]*x[i]; }
        lambda = dot / xnorm;
        double norm = 0;
        for (int i = 0; i < V; i++) norm += y[i]*y[i];
        norm = sqrt(norm);
        for (int i = 0; i < V; i++) x[i] = y[i] / norm;
    }
    return -lambda; // negar de volta: era o autovalor de -A
}

// tr(A^k) via autovalores analiticos de Paley
double trace_power_analytical(int p, int k) {
    double lmax = (p - 1.0) / 2.0;
    double l_plus = (-1.0 + sqrt((double)p)) / 2.0;
    double l_minus = (-1.0 - sqrt((double)p)) / 2.0;
    return pow(lmax, k) + ((p-1.0)/2.0) * pow(l_plus, k) + ((p-1.0)/2.0) * pow(l_minus, k);
}

// Contar triangulos por forca bruta (para validar tr(A^3)/6)
int count_triangles_brute(int V) {
    int count = 0;
    for (int i = 0; i < V; i++)
        for (int j = i+1; j < V; j++) {
            if (!(adj_bits[i][j/64] & (1ULL << (j%64)))) continue;
            uint64_t common0 = adj_bits[i][0] & adj_bits[j][0];
            uint64_t common1 = adj_bits[i][1] & adj_bits[j][1];
            // Contar bits acima de j
            for (int w = 0; w < 2; w++) {
                uint64_t bits = (w == 0) ? common0 : common1;
                while (bits) {
                    int k = w*64 + __builtin_ctzll(bits);
                    bits &= bits - 1;
                    if (k > j && k < V) count++;
                }
            }
        }
    return count;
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
    cout << "==============================================================" << endl;
    cout << " ORACULO ESPECTRAL: Autovalores -> Bounds de Clique" << endl;
    cout << " Analogia: Zeros de Zeta(s) -> Contagem de Primos pi(x)" << endl;
    cout << "==============================================================" << endl;
    
    int primes[] = {5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101};
    
    cout << fixed << setprecision(2) << endl;
    cout << "    p | lmax_num | lmax_ana | lmin_num | lmin_ana | Hoffman | omega | sqrt(p)" << endl;
    cout << "------|----------|---------|----------|---------|---------|-------|--------" << endl;
    
    for (int p : primes) {
        build_paley(p);
        
        double lmax = find_lambda_max(p);
        double lmin = find_lambda_min(p);
        double lmax_a = (p - 1.0) / 2.0;
        double lmin_a = (-1.0 - sqrt((double)p)) / 2.0;
        double hb = (double)p * (-lmin) / (-lmin + lmax);
        int omega = known_omega(p);
        
        cout << setw(5) << p << " | "
             << setw(8) << lmax << " | " << setw(7) << lmax_a << " | "
             << setw(8) << lmin << " | " << setw(7) << lmin_a << " | "
             << setw(7) << hb << " | " << setw(5) << omega << " | "
             << setw(6) << sqrt((double)p) << endl;
    }
    
    cout << endl;
    cout << "==============================================================" << endl;
    cout << " FORMULA EXPLICITA ESPECTRAL: tr(A^k) = sum(lambda_i^k)" << endl;
    cout << " Analogia: psi(x) = x - sum(x^rho / rho)" << endl;
    cout << "==============================================================" << endl << endl;
    
    cout << "    p | Triangulos(bruto) | tr(A^3)/6 (espectral) | Erro" << endl;
    cout << "------|-------------------|----------------------|------" << endl;
    
    for (int p : primes) {
        build_paley(p);
        int tri_brute = count_triangles_brute(p);
        double tri_spectral = trace_power_analytical(p, 3) / 6.0;
        double erro = fabs(tri_brute - tri_spectral);
        
        cout << setw(5) << p << " | " << setw(17) << tri_brute
             << " | " << setw(20) << tri_spectral
             << " | " << setw(4) << erro << endl;
    }
    
    cout << endl;
    cout << "==============================================================" << endl;
    cout << " INTERPRETACAO DO ISOMORFISMO" << endl;
    cout << "==============================================================" << endl;
    cout << endl;
    cout << " Crivo de Primos          <->  Crivo de Cliques" << endl;
    cout << " zeta(s)                  <->  det(I - zA) (polinomio caract.)" << endl;
    cout << " Zeros rho de zeta        <->  Autovalores lambda_i de A" << endl;
    cout << " polo em s=1              <->  lambda_max = grau (d)" << endl;
    cout << " primeiro zero (t~14.13)  <->  lambda_min (oscilacao dominante)" << endl;
    cout << " Li(x) (bound analitico)  <->  Hoffman bound (bound espectral)" << endl;
    cout << " pi(x) (valor real)       <->  omega(G) (clique real)" << endl;
    cout << " erro O(sqrt(x))          <->  sqrt(p) (barreira de Weil)" << endl;
    cout << " tr(A^k) = sum(lam^k)     <->  psi(x) = x - sum(x^rho/rho)" << endl;
    
    return 0;
}
