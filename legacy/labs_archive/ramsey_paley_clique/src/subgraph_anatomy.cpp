/**
 * CONTAGEM DE K4 E RESTRICOES DE 4o MOMENTO
 *
 * Para K5-free, o numero de K4's e limitado.
 * Cada K4 contribui para tr(A^4) via closed walks.
 * Isso da uma restricao adicional sobre o espectro.
 *
 * Tambem: verificacao DIRETA em Paley P_41 (V=41, omega=4)
 * como caso-teste: se a analise prever corretamente que P_41
 * tem omega<=4, a metodologia esta validada.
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

// Contar subgrafos por forca bruta
long long count_triangles(int V) {
    long long c = 0;
    for (int i = 0; i < V; i++)
        for (int j = i+1; j < V; j++)
            if (has_edge(i,j))
                for (int k = j+1; k < V; k++)
                    if (has_edge(i,k) && has_edge(j,k)) c++;
    return c;
}

long long count_K4(int V) {
    long long c = 0;
    for (int i = 0; i < V; i++)
        for (int j = i+1; j < V; j++) if (has_edge(i,j))
            for (int k = j+1; k < V; k++) if (has_edge(i,k) && has_edge(j,k))
                for (int l = k+1; l < V; l++)
                    if (has_edge(i,l) && has_edge(j,l) && has_edge(k,l)) c++;
    return c;
}

long long count_K5(int V) {
    long long c = 0;
    for (int i = 0; i < V; i++)
        for (int j = i+1; j < V; j++) if (has_edge(i,j))
            for (int k = j+1; k < V; k++) if (has_edge(i,k) && has_edge(j,k))
                for (int l = k+1; l < V; l++) if (has_edge(i,l) && has_edge(j,l) && has_edge(k,l))
                    for (int m = l+1; m < V; m++)
                        if (has_edge(i,m) && has_edge(j,m) && has_edge(k,m) && has_edge(l,m)) c++;
    return c;
}

// Jacobi eigenvalues
vector<double> jacobi_eigenvalues(int V) {
    vector<vector<double>> A(V, vector<double>(V, 0));
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (i != j && has_edge(i, j)) A[i][j] = 1.0;

    int max_iter = 100 * V * V;
    for (int iter = 0; iter < max_iter; iter++) {
        int p = 0, q = 1;
        double max_val = 0;
        for (int i = 0; i < V; i++)
            for (int j = i + 1; j < V; j++)
                if (fabs(A[i][j]) > max_val) {
                    max_val = fabs(A[i][j]);
                    p = i; q = j;
                }
        if (max_val < 1e-10) break;

        double app = A[p][p], aqq = A[q][q], apq = A[p][q];
        double theta = 0.5 * atan2(2.0 * apq, app - aqq);
        double c = cos(theta), s = sin(theta);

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

int main() {
    cout << "================================================================" << endl;
    cout << " ANATOMIA COMPLETA: Subgrafos × Momentos × Espectro" << endl;
    cout << "================================================================" << endl;

    int test_primes[] = {13, 17, 29, 41, 53};
    int known_omega[] = {3, 3, 4, 4, 4};

    for (int idx = 0; idx < 5; idx++) {
        int p = test_primes[idx];
        int omega = known_omega[idx];
        build_paley(p);

        int d = (p - 1) / 2;

        // Contar subgrafos
        long long T = count_triangles(p);
        long long K4 = count_K4(p);
        long long K5_count = (omega >= 5) ? -1 : count_K5(p);

        // Eigenvalues
        auto eigs = jacobi_eigenvalues(p);

        // Momentos dos autovalores nao-triviais
        double M1 = 0, M2 = 0, M3 = 0, M4 = 0;
        for (int i = 1; i < p; i++) {
            M1 += eigs[i];
            M2 += eigs[i] * eigs[i];
            M3 += eigs[i] * eigs[i] * eigs[i];
            M4 += eigs[i] * eigs[i] * eigs[i] * eigs[i];
        }

        // Verificar consistencia: M3 deve = 6T
        double M3_from_T = 6.0 * T;
        // tr(A^3) = sum ALL eigenvalues^3 = d^3 + M3
        double trA3 = pow(d, 3) + M3;

        double hoff = (double)p * (-eigs[p-1]) / (-eigs[p-1] + d);

        cout << endl << "=== Paley(" << p << ") | d=" << d << " | omega=" << omega
             << " | Hoffman=" << fixed << setprecision(2) << hoff << " ===" << endl;

        cout << "  Subgrafos: T=" << T << ", K4=" << K4;
        if (K5_count >= 0) cout << ", K5=" << K5_count;
        cout << endl;

        cout << "  Momentos NT: M1=" << setprecision(1) << M1
             << " M2=" << M2 << " M3=" << M3 << " M4=" << setprecision(0) << M4 << endl;

        cout << "  Verificacao: tr(A^3)=" << setprecision(1) << trA3
             << " vs 6T=" << M3_from_T
             << " (erro=" << scientific << setprecision(1) << fabs(trA3 - M3_from_T) << ")" << endl;

        // Ratios relevantes
        cout << "  Densidades:" << endl;
        double edge_density = (double)d / (p - 1);
        double tri_density = (double)T / (p*(p-1)*(p-2)/6.0);
        double k4_density = (double)K4 / (p*(p-1)*(p-2)*(p-3)/24.0);
        cout << "    edges: " << fixed << setprecision(4) << edge_density
             << "  triangles: " << tri_density
             << "  K4: " << k4_density << endl;

        // Para Paley: edge density = 0.5, tri density = (p-5)/(4(p-2)) ~ 0.25
        cout << "    Paley teo: edge=0.5, tri~" << setprecision(4) << (double)(p-5)/(4.0*(p-2)) << endl;
    }

    // ================================================================
    // EXTRAPOLACAO PARA V=42
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " EXTRAPOLACAO: O que um R(5,5)-extremal V=42 deve satisfazer" << endl;
    cout << "================================================================" << endl;

    int V = 42;
    cout << endl;
    cout << "Usando Paley como referencia (50% density, K5-free para p<=53):" << endl;
    cout << endl;

    // P_41 é o benchmark: V=41, d=20, omega=4, K5=0
    // Se existisse P_42... não existe (42 não é primo)
    // Mas podemos extrapolar as densidades

    cout << "  Benchmark P_41: V=41, d=20, omega=4" << endl;

    build_paley(41);
    long long T41 = count_triangles(41);
    long long K4_41 = count_K4(41);
    long long K5_41 = count_K5(41);
    auto eigs41 = jacobi_eigenvalues(41);

    double M1_41=0, M2_41=0, M3_41=0, M4_41=0;
    for (int i = 1; i < 41; i++) {
        M1_41 += eigs41[i];
        M2_41 += eigs41[i]*eigs41[i];
        M3_41 += eigs41[i]*eigs41[i]*eigs41[i];
        M4_41 += eigs41[i]*eigs41[i]*eigs41[i]*eigs41[i];
    }

    cout << "    T=" << T41 << ", K4=" << K4_41 << ", K5=" << K5_41 << endl;
    cout << "    M1=" << fixed << setprecision(1) << M1_41
         << " M2=" << M2_41 << " M3=" << M3_41 << " M4=" << setprecision(0) << M4_41 << endl;

    cout << endl;
    cout << "  Alvo R(5,5) V=42: d~20, omega<=4, K5=0" << endl;
    cout << "  Restricoes necessarias:" << endl;
    cout << "    M1 = -20" << endl;
    cout << "    M2 = 440" << endl;
    cout << "    M3 in [0, 11172] (triangulos)" << endl;
    cout << "    K5 = 0 (K5-free)" << endl;
    cout << "    alpha <= 4 (complemento K5-free)" << endl;

    // Escalar P_41 para V=42
    double scale = 42.0 / 41.0;
    cout << endl;
    cout << "  Se escalarmos P_41 para V=42 (heuristicamente):" << endl;
    cout << "    T ~ " << (long long)(T41 * scale * scale * scale) << endl;
    cout << "    K4 ~ " << (long long)(K4_41 * pow(scale, 4)) << endl;
    cout << "    M3 ~ " << setprecision(0) << M3_41 * pow(scale, 3) << endl;

    double hoff41 = 41.0 * (-eigs41[40]) / (-eigs41[40] + 20);
    cout << endl;
    cout << "  Hoffman P_41 = " << setprecision(2) << hoff41
         << " (omega=4 <= " << hoff41 << " OK)" << endl;
    cout << "  lmax_NT = " << setprecision(3) << eigs41[1] << endl;
    cout << "  lmin = " << eigs41[40] << endl;

    return 0;
}
