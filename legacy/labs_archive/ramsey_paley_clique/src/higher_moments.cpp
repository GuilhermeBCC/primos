/**
 * RESTRIÇÕES DE MOMENTOS SUPERIORES PARA R(5,5)
 *
 * Hoffman usa 2 momentos: sum(lam), sum(lam^2).
 * Provamos que isso NÃO basta.
 *
 * Agora usamos 4 momentos:
 *   M1 = sum(lam_i) = -d            (trace)
 *   M2 = sum(lam_i^2) = d(V-d)      (edges)
 *   M3 = sum(lam_i^3) = 6T          (triangulos)
 *   M4 = sum(lam_i^4) = ?           (walks de comprimento 4)
 *
 * Restricoes combinatorias de K5-free:
 *   - Cada N(v) é K4-free => T(v) <= Turan(d,3)
 *   - Sum T(v) = 3T => T <= V*Turan(d,3)/3
 *   - Numero de K4 <= V * Turan(d,3) * ... (restricted)
 *
 * Para o complemento (independent-set-5-free):
 *   - Mesmas restrições com d_bar = V-1-d
 *
 * Pergunta: existe distribuicao de autovalores satisfazendo
 * M1, M2, M3, M4 simultaneamente?
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <algorithm>

using namespace std;

int turan(int n, int r) {
    int edges = 0;
    vector<int> parts(r);
    for (int i = 0; i < n; i++) parts[i % r]++;
    for (int i = 0; i < r; i++)
        for (int j = i + 1; j < r; j++)
            edges += parts[i] * parts[j];
    return edges;
}

// tr(A^4) para grafo d-regular:
// tr(A^4) = sum_i (A^4)_{ii} = numero de closed walks de comprimento 4
// = sum_i sum_j (A^2)_{ij}^2
// Para d-regular: cada (A^2)_{ii} = d (grau)
// (A^2)_{ij} = numero de caminhos de comprimento 2 de i a j = c(i,j) (codegree)
// tr(A^4) = sum_{i,j} c(i,j)^2
//
// Para d-regular: sum_j c(i,j) = sum_j (A^2)_{ij} = (A^2 * 1)_i = d^2 (pois A*1 = d*1)
// Mas cuidado: sum_j c(i,j) inclui j=i, onde c(i,i) = d.
// sum_{j!=i} c(i,j) = d^2 - d = d(d-1)
//
// Lower bound de tr(A^4) por Cauchy-Schwarz:
// sum_j c(i,j)^2 >= (sum_j c(i,j))^2 / V = d^4/V (por vertice)
// tr(A^4) >= V * d^4/V ... nao, precisa ser mais cuidadoso.
//
// Na verdade: tr(A^4) = sum_i lambda_i^4

int main() {
    cout << "================================================================" << endl;
    cout << " RESTRICOES DE MOMENTOS SUPERIORES PARA R(5,5)" << endl;
    cout << "================================================================" << endl;

    int V = 42;

    cout << endl << "--- Restricoes Combinatorias por grau ---" << endl;
    cout << endl;
    cout << "  d  | M1=-d | M2=d(V-d) | T_min | T_max | M3_min | M3_max" << endl;
    cout << "-----|-------|-----------|-------|-------|--------|-------" << endl;

    for (int d = 18; d <= 23; d++) {
        int dbar = V - 1 - d;

        double M1 = -d;
        double M2 = (double)d * (V - d);

        // Triangulos: cada vertice v tem d vizinhos.
        // G[N(v)] é K4-free => max edges in N(v) = Turan(d, 3)
        // Numero de triangulos contendo v = edges em G[N(v)]
        // T(v) <= Turan(d, 3)
        int turan_d = turan(d, 3);
        int T_max = V * turan_d / 3; // cada triangulo contado 3 vezes

        // Lower bound: por contagem dupla
        // Cada aresta (u,v) participa de c(u,v) triângulos
        // sum_{edges} c(u,v) = 3T
        // Também: para d-regular, sum_{j~i} c(i,j) = T(i) (triangulos em i)
        // sum_i T(i) = 3T
        // sum_i sum_{j~i} c(i,j) = 3T
        // E: sum_{j~i} c(i,j) >= d * (2d - V) por counting
        // Porque cada vizinho j de i tem d vizinhos, e i também,
        // então |N(i) ∩ N(j)| >= d + d - V = 2d - V (se >= 0)
        int codeg_min = max(0, 2 * d - (V - 1)); // = max(0, 2d - 41)
        int T_min = V * d * codeg_min / 6;

        double M3_min = 6.0 * T_min;
        double M3_max = 6.0 * T_max;

        cout << setw(4) << d
             << " | " << setw(5) << (int)M1
             << " | " << setw(9) << (int)M2
             << " | " << setw(5) << T_min
             << " | " << setw(5) << T_max
             << " | " << setw(6) << (int)M3_min
             << " | " << setw(6) << (int)M3_max
             << endl;
    }

    // ================================================================
    // TESTE DE SATISFAZIBILIDADE COM 4 MOMENTOS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " TESTE: Espectro com 4 momentos para d=20" << endl;
    cout << "================================================================" << endl;

    int d = 20;
    double M1 = -20.0;
    double M2 = 20.0 * 22; // = 440
    int T_max = V * turan(d, 3) / 3;
    int T_min = V * d * max(0, 2*d - (V-1)) / 6;
    double M3_min_val = 6.0 * T_min;
    double M3_max_val = 6.0 * T_max;

    cout << "d=20, V=42:" << endl;
    cout << "  M1 = " << M1 << endl;
    cout << "  M2 = " << M2 << endl;
    cout << "  M3 in [" << M3_min_val << ", " << M3_max_val << "]" << endl;
    cout << "  T in [" << T_min << ", " << T_max << "]" << endl;

    // tr(A^4) para d-regular K5-free
    // Cada vertice v: sum_{j~v} c(v,j)^2 contribui para tr(A^4)
    // Mas tambem: tr(A^4) inclui os walks (v→j→v→j→v) = d^2
    // e walks (v→j→k→j→v) = sum_j d_N(j) onde d_N(j) é o grau de j em N(v)
    //
    // Simplificação: para d-regular:
    // tr(A^4) = sum_i (sum_j A^2_{ij})^2 ... nao, isso é outra coisa.
    // tr(A^4) = sum_i (A^4)_{ii} = sum_i sum_j (A^2)_{ij}^2
    //         = ||A^2||_F^2 (Frobenius norm squared)
    //
    // A^2_{ij} = c(i,j) (codegree, including i=j where c(i,i)=d)
    // tr(A^4) = sum_{i,j} c(i,j)^2
    //
    // Diagonal: sum_i c(i,i)^2 = sum_i d^2 = V*d^2 = 42*400 = 16800
    // Off-diagonal: sum_{i!=j} c(i,j)^2
    //
    // Lower bound (Cauchy-Schwarz on each row):
    // sum_j c(i,j)^2 >= (sum_j c(i,j))^2 / V = d^4 / V
    // tr(A^4) >= V * d^4/V = d^4 = 160000
    // Mas tambem tr(A^4) = sum lam^4, e com M1=-20, M2=440:
    // sum lam^4 >= (sum lam^2)^2 / 41 = 440^2/41 = 4722 (Jensen)

    double M4_lower_jensen = M2 * M2 / 41.0;
    double M4_lower_cs = pow(d, 4); // d^4 by Cauchy-Schwarz on A^2

    cout << endl << "  M4 bounds:" << endl;
    cout << "    Jensen (sum l^4 >= (sum l^2)^2/n): " << M4_lower_jensen << endl;
    cout << "    Cauchy-Schwarz (tr(A^4) >= d^4): " << M4_lower_cs << endl;

    // Upper bound de tr(A^4) para K5-free:
    // Cada vertice v: os vizinhos formam um K4-free subgraph
    // Isso limita os codegrees
    // Se G[N(v)] tem max T(d,3) edges, por Kruskal-Katona/Turan:
    // sum_{j~v, k~v, j!=k} c(j,k in N(v)) <= ...
    // Na verdade, codeg(j,k) para j,k ~ v pode ser no max d-2 (todos vizinhos comuns)
    // Mas em K4-free: codeg de qualquer aresta em N(v) é <= d (trivial)

    // ================================================================
    // SCAN: espectros 3-valor satisfazendo 3 momentos
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " SCAN: Espectros 3-valor com 3 momentos (d=20)" << endl;
    cout << "================================================================" << endl;

    // Para espectro {a, b, c} com multiplicidades {f1, f2, f3}:
    // f1+f2+f3 = 41
    // f1*a + f2*b + f3*c = -20      (M1)
    // f1*a^2 + f2*b^2 + f3*c^2 = 440 (M2)
    // f1*a^3 + f2*b^3 + f3*c^3 = M3  (deve estar em [M3_min, M3_max])

    struct Spectrum {
        int f1, f2, f3;
        double a, b, c;
        double M3, M4;
        double hoff_g, hoff_gbar;
    };

    vector<Spectrum> results;

    for (int f1 = 1; f1 <= 30; f1++) {
        for (int f2 = 1; f2 <= 40 - f1; f2++) {
            int f3 = 41 - f1 - f2;
            if (f3 < 1) continue;

            for (double a = 1.0; a <= 5.0; a += 0.25) {
                double R1 = M1 - f1 * a;
                double R2 = M2 - f1 * a * a;
                if (R2 < 0) continue;

                double AA = (double)f3 * (f3 + f2);
                double BB = -2.0 * R1 * f3;
                double CC = R1 * R1 - R2 * f2;

                double disc = BB * BB - 4 * AA * CC;
                if (disc < 0) continue;

                double sq = sqrt(disc);
                for (int sign = -1; sign <= 1; sign += 2) {
                    double c_val = (-BB + sign * sq) / (2 * AA);
                    double b_val = (R1 - f3 * c_val) / f2;

                    double vals[3] = {a, b_val, c_val};
                    sort(vals, vals + 3, greater<double>());

                    if (vals[0] <= vals[1] + 0.01 || vals[1] <= vals[2] + 0.01) continue;
                    if (vals[2] >= 0) continue;

                    double m3 = f1*pow(vals[0],3) + f2*pow(vals[1],3) + f3*pow(vals[2],3);
                    // Precisa recomputar com as multiplicidades corretas após sort...
                    // Na verdade, como estamos iterando sobre a=vals[0] (o maior),
                    // e computando b,c, a questão é que as multiplicidades podem não
                    // corresponder após o sort. Vou usar o approach direto:
                    // a está fixo (iterado), b_val e c_val são computados.
                    // Então: M3 = f1*a^3 + f2*b_val^3 + f3*c_val^3
                    m3 = f1*a*a*a + f2*b_val*b_val*b_val + f3*c_val*c_val*c_val;

                    // Checar se M3 está no range permitido
                    if (m3 < M3_min_val || m3 > M3_max_val) continue;

                    double m4 = f1*pow(a,4) + f2*pow(b_val,4) + f3*pow(c_val,4);

                    double lmin = min({a, b_val, c_val});
                    double lmax_nt = max({a, b_val, c_val});

                    double hoff_g = (double)V * (-lmin) / (-lmin + d);
                    double hoff_gbar = (double)V * (1+lmax_nt) / (1+lmax_nt + V-1-d);

                    Spectrum sp;
                    sp.f1 = f1; sp.f2 = f2; sp.f3 = f3;
                    sp.a = a; sp.b = b_val; sp.c = c_val;
                    sp.M3 = m3; sp.M4 = m4;
                    sp.hoff_g = hoff_g; sp.hoff_gbar = hoff_gbar;
                    results.push_back(sp);
                }
            }
        }
    }

    // Ordenar por max(hoff_g, hoff_gbar)
    sort(results.begin(), results.end(), [](const Spectrum& a, const Spectrum& b) {
        return max(a.hoff_g, a.hoff_gbar) < max(b.hoff_g, b.hoff_gbar);
    });

    // Dedup
    vector<Spectrum> unique;
    for (auto& sp : results) {
        bool dup = false;
        for (auto& u : unique) {
            if (fabs(sp.a-u.a)<0.1 && fabs(sp.b-u.b)<0.1 && fabs(sp.c-u.c)<0.1
                && sp.f1==u.f1 && sp.f2==u.f2) {
                dup = true; break;
            }
        }
        if (!dup) unique.push_back(sp);
        if (unique.size() >= 25) break;
    }

    cout << endl;
    cout << "Encontrados " << results.size() << " espectros satisfazendo M1,M2,M3." << endl;
    cout << "Top 25 (por Hoffman mais apertado):" << endl;
    cout << "  f1  f2  f3 |   a      b       c     | M3     | M4     | Hoff_G | Hoff_Gb | T" << endl;
    cout << "-------------|-------------------------|--------|--------|--------|---------|------" << endl;

    for (auto& sp : unique) {
        int T = (int)(sp.M3 / 6.0 + 0.5);
        cout << setw(4) << sp.f1 << setw(4) << sp.f2 << setw(4) << sp.f3
             << " | " << fixed << setprecision(2) << setw(5) << sp.a
             << "  " << setw(6) << sp.b
             << "  " << setw(7) << sp.c
             << " | " << setw(6) << setprecision(0) << sp.M3
             << " | " << setw(6) << sp.M4
             << " | " << setprecision(1) << setw(6) << sp.hoff_g
             << " | " << setw(7) << sp.hoff_gbar
             << " | " << setw(5) << T
             << endl;
    }

    // ================================================================
    // ANALISE: O 3o MOMENTO COMO FILTRO
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " PODER DE FILTRAGEM DO 3o MOMENTO" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Espectros satisfazendo apenas M1,M2: infinitos (qualquer lam em R)" << endl;
    cout << "Espectros satisfazendo M1,M2,M3:     " << results.size()
         << " (filtrados por triang.)" << endl;

    if (!unique.empty()) {
        double best_hoff = max(unique[0].hoff_g, unique[0].hoff_gbar);
        cout << endl;
        cout << "Melhor Hoffman com 3 momentos: " << fixed << setprecision(2) << best_hoff << endl;
        cout << "Melhor Hoffman com 2 momentos: ~6.5 (sessao anterior)" << endl;

        if (best_hoff < 6.0) {
            cout << ">>> O 3o MOMENTO APERTOU O BOUND! <<<" << endl;
        } else {
            cout << "O 3o momento nao melhorou significativamente o Hoffman." << endl;
        }

        if (best_hoff <= 4.5) {
            cout << ">>> MUITO PROXIMO DE 4! Possivel prova de R(5,5)<=43! <<<" << endl;
        }
    }

    return 0;
}
