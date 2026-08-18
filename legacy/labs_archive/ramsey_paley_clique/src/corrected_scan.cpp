/**
 * SCAN CORRIGIDO: Espectros para R(5,5) baseado em P_41
 *
 * Descoberta anterior: P_41 tem M3_NT = -620 (negativo!)
 * Os scans anteriores assumiam M3_NT >= 0 — ERRADO.
 *
 * Correcao: M3_NT (= sum lam_i^3 nao-triviais) pode ser negativo.
 * tr(A^3) = d^3 + M3_NT = 6T >= 0, entao M3_NT >= -d^3.
 *
 * Restricoes corretas para V=42, d=20:
 *   M1 = -20
 *   M2 = 440
 *   M3_NT = 6T - d^3 = 6T - 8000
 *   T in [T_min, T_max] => M3_NT in [6*T_min - 8000, 6*T_max - 8000]
 *
 * RESTRICAO EXTRA (K5-free):
 *   Num Paley, K5 = 0 quando p <= 29 (omega <= 4 E K5-free).
 *   P_41 tem K5=205 (omega=4 MAS nao K5-free).
 *   Um R(5,5) precisa de K5=0, o que reduz K4 e T.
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

int main() {
    cout << "================================================================" << endl;
    cout << " SCAN CORRIGIDO COM DADOS CALIBRADOS DE P_41" << endl;
    cout << "================================================================" << endl;

    int V = 42;
    int d = 20;
    double d3 = 8000.0;

    // Restricoes de T (triangulos) para K5-free, d-regular
    int turan_d = turan(d, 3);  // max edges in K4-free subgraph of N(v)
    int T_max = V * turan_d / 3;
    int codeg_min = max(0, 2*d - (V-1));
    int T_min = V * d * codeg_min / 6;

    double M3_min = 6.0 * T_min - d3;
    double M3_max = 6.0 * T_max - d3;

    cout << endl;
    cout << "d=" << d << ", V=" << V << ":" << endl;
    cout << "  T in [" << T_min << ", " << T_max << "]" << endl;
    cout << "  M3_NT = 6T - " << d3 << endl;
    cout << "  M3_NT in [" << M3_min << ", " << M3_max << "]" << endl;
    cout << endl;
    cout << "  Referencia P_41: T=1230, M3_NT=-620, K4=1025, K5=205" << endl;
    cout << "  P_41 como V=42: M3_NT~-666 (escalar)" << endl;

    // SCAN de espectros 3-valor
    cout << endl << "================================================================" << endl;
    cout << " SCAN: Espectros 3-valor com M1, M2, M3 CORRIGIDOS" << endl;
    cout << "================================================================" << endl;

    struct Spectrum {
        int f1, f2, f3;
        double a, b, c;
        double M3, M4;
        double hoff_g, hoff_gbar;
        int T;
    };

    vector<Spectrum> results;

    double M1 = -20.0;
    double M2 = 440.0;

    for (int f1 = 1; f1 <= 30; f1++) {
        for (int f2 = 1; f2 <= 40 - f1; f2++) {
            int f3 = 41 - f1 - f2;
            if (f3 < 1) continue;

            for (double a = 1.0; a <= 6.0; a += 0.2) {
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

                    if (c_val >= b_val || b_val >= a) {
                        // Reordenar
                        double tmp[3] = {a, b_val, c_val};
                        sort(tmp, tmp+3, greater<double>());
                        // a = tmp[0] foi fixado no loop, mas b e c podem ter trocado
                    }

                    double lmin = min({a, b_val, c_val});
                    double lmax_nt = max({a, b_val, c_val});

                    if (lmin >= 0) continue;

                    double m3 = f1*a*a*a + f2*b_val*b_val*b_val + f3*c_val*c_val*c_val;

                    // Checar M3 no range correto
                    if (m3 < M3_min || m3 > M3_max) continue;

                    double m4 = f1*pow(a,4) + f2*pow(b_val,4) + f3*pow(c_val,4);

                    double hoff_g = (double)V * (-lmin) / (-lmin + d);
                    double hoff_gbar = (double)V * (1+lmax_nt) / (1+lmax_nt + V-1-d);

                    int T_val = (int)((m3 + d3) / 6.0 + 0.5);

                    Spectrum sp;
                    sp.f1 = f1; sp.f2 = f2; sp.f3 = f3;
                    sp.a = a; sp.b = b_val; sp.c = c_val;
                    sp.M3 = m3; sp.M4 = m4;
                    sp.hoff_g = hoff_g; sp.hoff_gbar = hoff_gbar;
                    sp.T = T_val;
                    results.push_back(sp);
                }
            }
        }
    }

    sort(results.begin(), results.end(), [](const Spectrum& a, const Spectrum& b) {
        return max(a.hoff_g, a.hoff_gbar) < max(b.hoff_g, b.hoff_gbar);
    });

    vector<Spectrum> unique;
    for (auto& sp : results) {
        bool dup = false;
        for (auto& u : unique) {
            if (fabs(sp.a-u.a)<0.15 && fabs(sp.b-u.b)<0.15 && fabs(sp.c-u.c)<0.15) {
                dup = true; break;
            }
        }
        if (!dup) unique.push_back(sp);
        if (unique.size() >= 20) break;
    }

    cout << endl;
    cout << "Encontrados " << results.size() << " espectros com M1,M2,M3 corretos." << endl;
    cout << endl;
    cout << "Top 20 (Hoffman mais apertado):" << endl;
    cout << "  f1  f2  f3 |   a      b       c     |    T   | Hoff_G | Hoff_Gb | max" << endl;
    cout << "-------------|-------------------------|--------|--------|---------|------" << endl;

    for (auto& sp : unique) {
        cout << setw(4) << sp.f1 << setw(4) << sp.f2 << setw(4) << sp.f3
             << " | " << fixed << setprecision(2) << setw(5) << sp.a
             << "  " << setw(6) << sp.b
             << "  " << setw(7) << sp.c
             << " | " << setw(6) << sp.T
             << " | " << setprecision(1) << setw(6) << sp.hoff_g
             << " | " << setw(7) << sp.hoff_gbar
             << " | " << setw(5) << max(sp.hoff_g, sp.hoff_gbar)
             << endl;
    }

    // COMPARACAO COM P_41
    cout << endl << "=== REFERENCIA: P_41 (d=20, omega=4) ===" << endl;
    cout << "  Eigenvalues: " << fixed << setprecision(3)
         << (-1+sqrt(41.0))/2 << " (x20), " << (-1-sqrt(41.0))/2 << " (x20)" << endl;
    cout << "  Hoffman = 6.40" << endl;
    cout << "  M3_NT = -620" << endl;
    cout << "  T = 1230, K4 = 1025, K5 = 205" << endl;

    if (!unique.empty()) {
        cout << endl << "=== VEREDICTO ===" << endl;
        double best = max(unique[0].hoff_g, unique[0].hoff_gbar);
        cout << "Melhor max(Hoff) com 3 momentos corretos: " << setprecision(1) << best << endl;
        if (best > 4.0) {
            cout << "Hoffman CONTINUA nao provando omega<=4." << endl;
            cout << "Mas agora sabemos que espectros viaveis tem:" << endl;
            cout << "  lmax_NT ~ " << setprecision(2) << unique[0].a << " a "
                 << unique.back().a << endl;
            cout << "  lmin ~ " << min({unique[0].b, unique[0].c}) << " a "
                 << min({unique.back().b, unique.back().c}) << endl;
        }
    }

    return 0;
}
