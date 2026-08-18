/**
 * SATISFAZIBILIDADE ESPECTRAL: R(5,5)-extremal em V=42
 *
 * Pergunta: existem grafos d-regulares em V=42 com omega<=4 E alpha<=4?
 *
 * Abordagem CORRETA via condições de traço:
 *   tr(A)   = 0       => sum(lambda) = 0
 *   tr(A^2) = V*d     => sum(lambda^2) = V*d
 *   tr(A^3) = 6*T     => sum(lambda^3) = 6*T  (T = triangulos)
 *
 * Restrições combinatórias de omega(G)<=4:
 *   - Cada N(v) é K4-free => triangles(v) <= Turan(d,3)
 *   - Cada N(v) do complemento é K4-free => restricao no complemento
 *
 * Verificacao adicional: SRG(42, d, lambda, mu) existencia.
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <algorithm>

using namespace std;

// Numero de Turan: max arestas em grafo n-vertices sem K_{r+1}
int turan(int n, int r) {
    // T(n,r) = (1 - 1/r) * n^2 / 2, arredondado
    // Exato: divide n vertices em r partes o mais iguais possivel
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
    cout << " SATISFAZIBILIDADE ESPECTRAL: R(5,5) em V=42" << endl;
    cout << "================================================================" << endl;

    int V = 42;

    // ============================================================
    // PARTE 1: Restricoes de Traco para cada grau d
    // ============================================================
    cout << endl << "--- PARTE 1: Restricoes de Traco ---" << endl;
    cout << "Para V=42, d-regular, omega(G)<=4, alpha(G)<=4:" << endl;
    cout << endl;

    cout << "  d  | sum(l^2)=Vd | T_max(G) | T_max(Gbar) | tr3_max  | tr3_min  | Turan(d,3)" << endl;
    cout << "-----|-------------|----------|-------------|----------|----------|----------" << endl;

    for (int d = 18; d <= 23; d++) {
        int dbar = V - 1 - d;

        // sum(lambda^2) = V*d (sempre)
        int sum_sq = V * d;

        // Cada vertice tem d vizinhos. G[N(v)] deve ser K4-free.
        // Max arestas em K4-free graph on d vertices = Turan(d, 3)
        int turan_d = turan(d, 3);

        // Cada vertice esta em no maximo turan_d triangulos
        // Total triangulos T <= V * turan_d / 3
        int T_max = V * turan_d / 3;

        // Complemento: cada vertice tem dbar vizinhos no complemento.
        // G_bar[N_bar(v)] deve ser K4-free.
        int turan_dbar = turan(dbar, 3);
        int T_max_bar = V * turan_dbar / 3;

        // tr(A^3) = 6*T, so 0 <= tr(A^3) <= 6*T_max
        int tr3_max = 6 * T_max;

        // Minimo de triangulos: por regularidade, lower bound
        // Usando: cada aresta (u,v) tem codegree c(u,v).
        // sum c(u,v) over edges = 3T. Tambem sum c(u,v) over edges = sum d_i(d_i-1)/2... 
        // Para d-regular: sum_edges c(u,v) = (sum lambda_i^3 - ...) ... complicado.
        // Lower bound: Kruskal-Katona ou convexity argument.
        // Simplificacao: T >= V*d*(2d-V+1)/6 (para grafos regulares, contagem dupla)
        // Cada par de vizinhos de v compartilha pelo menos 2d - V + 1 vizinhos comuns
        int codeg_min = max(0, 2 * d - V + 1);
        int T_min = V * d * codeg_min / 6;

        cout << setw(4) << d << " | " << setw(11) << sum_sq
             << " | " << setw(8) << T_max
             << " | " << setw(11) << T_max_bar
             << " | " << setw(8) << tr3_max
             << " | " << setw(8) << 6 * T_min
             << " | " << setw(8) << turan_d
             << endl;
    }

    // ============================================================
    // PARTE 2: Grafos Fortemente Regulares SRG(42, d, a, c)
    // ============================================================
    cout << endl << "--- PARTE 2: Existencia de SRG(42, d, a, c) ---" << endl;
    cout << "Um R(5,5)-extremal altamente simetrico seria SRG." << endl;
    cout << endl;

    bool found_any = false;
    for (int d = 18; d <= 23; d++) {
        // SRG(42, d, a, c): d(d-1-a) = c(V-d-1) = c(41-d)
        // Eigenvalues: d, r, s where
        //   r = (a-c + sqrt(D))/2, s = (a-c - sqrt(D))/2
        //   D = (a-c)^2 + 4(d-c)
        // Multiplicities: f, g where f+g = V-1 = 41
        //   f = (V-1)/2 - (2d + (V-1)(a-c)) / (2*sqrt(D))

        cout << "d=" << d << ": ";

        bool found = false;
        for (int a = 0; a < d; a++) {
            // c = d(d-1-a) / (41-d)
            int num = d * (d - 1 - a);
            int den = 41 - d;
            if (den == 0) continue;
            if (num % den != 0) continue;
            if (num < 0) continue;
            int c = num / den;
            if (c < 0) continue;

            // Verificar discriminante
            int D = (a - c) * (a - c) + 4 * (d - c);
            if (D < 0) continue;

            double sqrtD = sqrt((double)D);
            int isqD = (int)(sqrtD + 0.5);
            bool perfect_sq = (isqD * isqD == D);

            double r_eig = ((a - c) + sqrtD) / 2.0;
            double s_eig = ((a - c) - sqrtD) / 2.0;

            // Multiplicities devem ser inteiros positivos
            double f_num = 41.0 / 2.0 - (2.0*d + 41.0*(a-c)) / (2.0*sqrtD);
            double g_num = 41.0 / 2.0 + (2.0*d + 41.0*(a-c)) / (2.0*sqrtD);

            int f = (int)(f_num + 0.5);
            int g = (int)(g_num + 0.5);

            if (f + g != 41 || f < 1 || g < 1) continue;
            if (!perfect_sq && fabs(f_num - f) > 0.01) continue;

            // Hoffman bound check
            double hb = (double)V * (-s_eig) / (-s_eig + d);
            double hb_bar = (double)V * (1 + r_eig) / (1 + r_eig + (41 - d));

            cout << "SRG(42," << d << "," << a << "," << c << ")"
                 << " eigs=(" << fixed << setprecision(2) << r_eig << "," << s_eig << ")"
                 << " mult=(" << f << "," << g << ")"
                 << " Hoff=" << hb
                 << " Hoff_bar=" << hb_bar;

            if (hb <= 4.01 && hb_bar <= 4.01) {
                cout << " *** CANDIDATO R(5,5)! ***";
            }
            cout << endl;
            found = true;
            found_any = true;
        }
        if (!found) cout << "nenhum SRG viavel" << endl;
    }

    // ============================================================
    // PARTE 3: Teste de Momento — sum(lambda^2) vs janela espectral
    // ============================================================
    cout << endl << "--- PARTE 3: Teste de Momento (CORRIGIDO) ---" << endl;
    cout << "Para d-regular em V=42, os 41 autovalores nao-triviais satisfazem:" << endl;
    cout << "  sum(l_i) = -d" << endl;
    cout << "  sum(l_i^2) = Vd - d^2 = d(V-d) = d(42-d)" << endl;
    cout << endl;
    cout << "Se omega(G)<=4, Hoffman da: lmin >= -2d/19 (necessario para Hoff<=4)" << endl;
    cout << "ATENCAO: Isso so vale se ASSUMIRMOS que o Hoffman bound e tight (<=4)." << endl;
    cout << "Na verdade, omega<=4 e compativel com Hoffman>4 (bound nao-tight)." << endl;
    cout << endl;
    cout << "O que PODEMOS verificar: dado um espectro {r com mult f, s com mult g}," << endl;
    cout << "as restricoes de traco sao satisfaziveis?" << endl;
    cout << endl;

    for (int d = 18; d <= 23; d++) {
        double sum1_target = -(double)d;
        double sum2_target = (double)d * (42 - d);

        cout << "d=" << d << ": sum(l)=" << sum1_target
             << ", sum(l^2)=" << sum2_target << endl;

        // Para um espectro com 2 valores {r, s} com multiplicidades f, g:
        // f + g = 41
        // f*r + g*s = -d
        // f*r^2 + g*s^2 = d(42-d)
        //
        // De (1) e (2): r = (-d - g*s) / f = (-d - (41-f)*s) / f
        // Substituir em (3):
        // f * ((-d-(41-f)s)/f)^2 + (41-f)*s^2 = d(42-d)
        // ((-d-(41-f)s)^2)/f + (41-f)*s^2 = d(42-d)

        cout << "  Espectros 2-valor viaveis (f cópias de r, g cópias de s):" << endl;
        bool any = false;
        for (int f = 1; f <= 40; f++) {
            int g = 41 - f;
            // f*r + g*s = -d  =>  r = (-d - g*s)/f
            // f*r^2 + g*s^2 = d(42-d)
            // Substituindo: f*((-d-g*s)/f)^2 + g*s^2 = d(42-d)
            // (d+g*s)^2/f + g*s^2 = d(42-d)
            // (d^2 + 2d*g*s + g^2*s^2)/f + g*s^2 = d(42-d)
            // d^2/f + 2d*g*s/f + g^2*s^2/f + g*s^2 = d(42-d)
            // s^2*(g^2/f + g) + s*(2d*g/f) + d^2/f - d(42-d) = 0
            // s^2 * g(g+f)/f + s * 2dg/f + d^2/f - d(42-d) = 0
            // s^2 * g*41/f + s * 2dg/f + (d^2 - d*f*(42-d))/f = 0
            // Multiply by f:
            // 41*g*s^2 + 2*d*g*s + d^2 - d*f*(42-d) = 0
            // Wait, let me redo:
            // s^2 * 41g + 2dg*s + d^2 - f*d*(42-d) = 0
            // Hmm, let me just use quadratic formula directly.
            
            double A_coef = 41.0 * g;
            double B_coef = 2.0 * d * g;
            double C_coef = (double)d*d - (double)d * (42 - d) * f;
            
            // Wait, I messed up. Let me redo carefully.
            // f*r + g*s = -d ... (i)
            // f*r^2 + g*s^2 = d(42-d) ... (ii)
            // From (i): r = (-d - g*s)/f
            // Sub into (ii): f * [(-d-gs)/f]^2 + g*s^2 = d(42-d)
            // = (-d-gs)^2/f + g*s^2 = d(42-d)
            // = (d^2 + 2dgs + g^2s^2)/f + gs^2 = d(42-d)
            // Multiply by f:
            // d^2 + 2dgs + g^2*s^2 + f*g*s^2 = f*d*(42-d)
            // d^2 + 2dgs + s^2*(g^2 + fg) = f*d*(42-d)
            // d^2 + 2dgs + s^2*g*(g+f) = f*d*(42-d)
            // d^2 + 2dgs + 41*g*s^2 = f*d*(42-d)
            // 41g*s^2 + 2dg*s + (d^2 - fd(42-d)) = 0
            
            double AA = 41.0 * g;
            double BB = 2.0 * d * g;
            double CC = (double)(d*d) - (double)f * d * (42 - d);
            
            double disc = BB*BB - 4*AA*CC;
            if (disc < 0) continue;
            
            double s1 = (-BB + sqrt(disc)) / (2*AA);
            double s2 = (-BB - sqrt(disc)) / (2*AA);
            
            for (double s : {s1, s2}) {
                double r = (-d - g * s) / f;
                if (r < s) continue; // r > s by convention
                
                // Verificar Hoffman bounds
                double hb_g = 42.0 * (-s) / (-s + d);
                double hb_gbar = 42.0 * (1+r) / (1+r + 41-d);
                
                if (hb_g <= 5.0 && hb_gbar <= 5.0 && r > -10 && s > -10) {
                    cout << "    f=" << f << " g=" << g
                         << " r=" << fixed << setprecision(3) << r
                         << " s=" << s
                         << " Hoff_G=" << setprecision(2) << hb_g
                         << " Hoff_Gbar=" << hb_gbar;
                    if (hb_g <= 4.01 && hb_gbar <= 4.01) {
                        cout << " <<< omega<=4 E alpha<=4 via Hoffman";
                    }
                    cout << endl;
                    any = true;
                }
            }
        }
        if (!any) cout << "    nenhum espectro 2-valor com Hoffman<=5" << endl;
        cout << endl;
    }

    // ============================================================
    // PARTE 4: Verificacao em P_17 (sanidade)
    // ============================================================
    cout << "--- PARTE 4: Sanidade — P_17 (R(4,4)-extremal) ---" << endl;
    {
        int v = 17, d = 8;
        double r = (-1 + sqrt(17.0)) / 2; // ~1.56
        double s = (-1 - sqrt(17.0)) / 2; // ~-2.56
        int f = 8, g = 8; // multiplicidades
        
        double hb = v * (-s) / (-s + d);
        double hb_bar = v * (1+r) / (1+r + v-1-d);
        
        cout << "P_17: r=" << fixed << setprecision(3) << r
             << " s=" << s << " f=" << f << " g=" << g << endl;
        cout << "  Hoffman G = " << setprecision(2) << hb
             << " (omega=3 <= " << hb << " OK)" << endl;
        cout << "  Hoffman Gbar = " << hb_bar
             << " (alpha=3 <= " << hb_bar << " OK)" << endl;
        cout << "  sum(l) = " << f*r + g*s << " (deve ser " << -d << ")" << endl;
        cout << "  sum(l^2) = " << f*r*r + g*s*s
             << " (deve ser " << d*(v-d) << ")" << endl;
    }

    return 0;
}
