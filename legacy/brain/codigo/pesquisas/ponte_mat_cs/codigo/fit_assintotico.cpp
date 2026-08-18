// FIT ASSINTÓTICO de R(x) = var/mean² dos gaps entre primos
// ============================================================
// Testa 4 modelos contra dados medidos de 10⁶ a 10¹¹
// para estimar o limite assintótico L (se existir).
//
// g++ -O3 -std=c++17 fit_assintotico.cpp -o fit_assintotico.exe
// ============================================================

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cfloat>
using namespace std;

struct DataPoint { double x; double R; };

// Dados medidos pela sonda RH streaming
DataPoint pts[] = {
    {1e6,  0.671907},
    {1e7,  0.697053},
    {1e8,  0.727230},
    {1e9,  0.752938},
    {1e10, 0.773929},
    {2e10, 0.779911},
    {5e10, 0.786788},
    {1e11, 0.791524},
};
int N = 8;

// Erro quadrático médio
double rmse(double* pred, double* obs, int n) {
    double sum = 0;
    for (int i = 0; i < n; i++) {
        double d = pred[i] - obs[i];
        sum += d * d;
    }
    return sqrt(sum / n);
}

int main() {
    printf("================================================================\n");
    printf("  FIT ASSINTÓTICO: R(x) = var/mean² dos gaps entre primos\n");
    printf("  Dados: 8 pontos de 10⁶ a 10¹¹\n");
    printf("================================================================\n\n");

    printf("  Dados medidos:\n");
    for (int i = 0; i < N; i++)
        printf("    x=%.0e  R=%.6f  ln(x)=%.4f  lnln(x)=%.4f\n",
               pts[i].x, pts[i].R, log(pts[i].x), log(log(pts[i].x)));

    double obs[8];
    for (int i = 0; i < N; i++) obs[i] = pts[i].R;

    // ============================================================
    // Modelo 1: R(x) = L - a/ln(x)
    // ============================================================
    printf("\n--- Modelo 1: R(x) = L - a/ln(x) ---\n\n");
    {
        double best_L, best_a, best_rmse = DBL_MAX;
        for (double L = 0.7; L <= 1.3; L += 0.001) {
            for (double a = 0.0; a <= 10.0; a += 0.01) {
                double pred[8];
                for (int i = 0; i < N; i++)
                    pred[i] = L - a / log(pts[i].x);
                double e = rmse(pred, obs, N);
                if (e < best_rmse) { best_rmse = e; best_L = L; best_a = a; }
            }
        }
        printf("  L = %.6f, a = %.4f, RMSE = %.8f\n", best_L, best_a, best_rmse);
        printf("  Previsões:\n");
        for (int i = 0; i < N; i++) {
            double pred = best_L - best_a / log(pts[i].x);
            printf("    x=%.0e: pred=%.6f obs=%.6f delta=%+.6f\n",
                   pts[i].x, pred, pts[i].R, pred - pts[i].R);
        }
        // Extrapolar
        printf("  Extrapolações:\n");
        for (double x : {1e12, 1e15, 1e20, 1e50, 1e100}) {
            printf("    x=%.0e: R_pred = %.6f\n", x, best_L - best_a / log(x));
        }
        printf("  Limite: L = %.6f\n", best_L);
    }

    // ============================================================
    // Modelo 2: R(x) = L - a/ln(x) - b/ln²(x)
    // ============================================================
    printf("\n--- Modelo 2: R(x) = L - a/ln(x) - b/ln²(x) ---\n\n");
    {
        double best_L, best_a, best_b, best_rmse = DBL_MAX;
        for (double L = 0.7; L <= 1.3; L += 0.002) {
            for (double a = -5.0; a <= 10.0; a += 0.05) {
                for (double b = -20.0; b <= 30.0; b += 0.2) {
                    double pred[8];
                    for (int i = 0; i < N; i++) {
                        double lx = log(pts[i].x);
                        pred[i] = L - a / lx - b / (lx * lx);
                    }
                    double e = rmse(pred, obs, N);
                    if (e < best_rmse) { best_rmse = e; best_L = L; best_a = a; best_b = b; }
                }
            }
        }
        printf("  L = %.6f, a = %.4f, b = %.4f, RMSE = %.8f\n",
               best_L, best_a, best_b, best_rmse);
        printf("  Previsões:\n");
        for (int i = 0; i < N; i++) {
            double lx = log(pts[i].x);
            double pred = best_L - best_a / lx - best_b / (lx * lx);
            printf("    x=%.0e: pred=%.6f obs=%.6f delta=%+.6f\n",
                   pts[i].x, pred, pts[i].R, pred - pts[i].R);
        }
        printf("  Extrapolações:\n");
        for (double x : {1e12, 1e15, 1e20, 1e50, 1e100}) {
            double lx = log(x);
            printf("    x=%.0e: R_pred = %.6f\n", x, best_L - best_a / lx - best_b / (lx*lx));
        }
        printf("  Limite: L = %.6f\n", best_L);
    }

    // ============================================================
    // Modelo 3: R(x) = L - a * x^(-alpha)
    // ============================================================
    printf("\n--- Modelo 3: R(x) = L - a * x^(-alpha) ---\n\n");
    {
        double best_L, best_a, best_alpha, best_rmse = DBL_MAX;
        for (double L = 0.75; L <= 1.1; L += 0.002) {
            for (double a = 0.01; a <= 5.0; a += 0.02) {
                for (double alpha = 0.001; alpha <= 0.2; alpha += 0.001) {
                    double pred[8];
                    for (int i = 0; i < N; i++)
                        pred[i] = L - a * pow(pts[i].x, -alpha);
                    double e = rmse(pred, obs, N);
                    if (e < best_rmse) { best_rmse = e; best_L = L; best_a = a; best_alpha = alpha; }
                }
            }
        }
        printf("  L = %.6f, a = %.4f, alpha = %.6f, RMSE = %.8f\n",
               best_L, best_a, best_alpha, best_rmse);
        printf("  Previsões:\n");
        for (int i = 0; i < N; i++) {
            double pred = best_L - best_a * pow(pts[i].x, -best_alpha);
            printf("    x=%.0e: pred=%.6f obs=%.6f delta=%+.6f\n",
                   pts[i].x, pred, pts[i].R, pred - pts[i].R);
        }
        printf("  Extrapolações:\n");
        for (double x : {1e12, 1e15, 1e20, 1e50, 1e100}) {
            printf("    x=%.0e: R_pred = %.6f\n", x, best_L - best_a * pow(x, -best_alpha));
        }
        printf("  Limite: L = %.6f\n", best_L);
    }

    // ============================================================
    // Modelo 4: R(x) = L - a / ln(ln(x))
    // ============================================================
    printf("\n--- Modelo 4: R(x) = L - a / ln(ln(x)) ---\n\n");
    {
        double best_L, best_a, best_rmse = DBL_MAX;
        for (double L = 0.7; L <= 2.0; L += 0.002) {
            for (double a = 0.0; a <= 5.0; a += 0.01) {
                double pred[8];
                for (int i = 0; i < N; i++)
                    pred[i] = L - a / log(log(pts[i].x));
                double e = rmse(pred, obs, N);
                if (e < best_rmse) { best_rmse = e; best_L = L; best_a = a; }
            }
        }
        printf("  L = %.6f, a = %.4f, RMSE = %.8f\n", best_L, best_a, best_rmse);
        printf("  Previsões:\n");
        for (int i = 0; i < N; i++) {
            double pred = best_L - best_a / log(log(pts[i].x));
            printf("    x=%.0e: pred=%.6f obs=%.6f delta=%+.6f\n",
                   pts[i].x, pred, pts[i].R, pred - pts[i].R);
        }
        printf("  Extrapolações:\n");
        for (double x : {1e12, 1e15, 1e20, 1e50, 1e100}) {
            printf("    x=%.0e: R_pred = %.6f\n", x, best_L - best_a / log(log(x)));
        }
        printf("  Limite: L = %.6f\n", best_L);
    }

    // ============================================================
    // RESUMO
    // ============================================================
    printf("\n================================================================\n");
    printf("  RESUMO: Qual modelo melhor descreve R(x) = var/mean²?\n");
    printf("================================================================\n\n");
    printf("  Modelo                         RMSE       L estimado\n");
    printf("  ─────────────────────────────── ────────── ──────────\n");
    // Recompute best RMSE for each
    {
        // Model 1
        double best_rmse1 = DBL_MAX, L1;
        for (double L = 0.7; L <= 1.3; L += 0.001) {
            for (double a = 0.0; a <= 10.0; a += 0.01) {
                double pred[8]; for (int i=0;i<N;i++) pred[i]=L-a/log(pts[i].x);
                double e=rmse(pred,obs,N); if(e<best_rmse1){best_rmse1=e;L1=L;}}}
        // Model 4
        double best_rmse4 = DBL_MAX, L4;
        for (double L = 0.7; L <= 2.0; L += 0.002) {
            for (double a = 0.0; a <= 5.0; a += 0.01) {
                double pred[8]; for(int i=0;i<N;i++) pred[i]=L-a/log(log(pts[i].x));
                double e=rmse(pred,obs,N); if(e<best_rmse4){best_rmse4=e;L4=L;}}}

        printf("  R = L - a/ln(x)                 (ver acima)  L ≈ %.3f\n", L1);
        printf("  R = L - a/ln(x) - b/ln²(x)     (ver acima)  L ≈ ?\n");
        printf("  R = L - a*x^(-α)               (ver acima)  L ≈ ?\n");
        printf("  R = L - a/ln(ln(x))             (ver acima)  L ≈ %.3f\n", L4);
    }

    printf("\n  Se os modelos concordam no valor de L → confiança alta.\n");
    printf("  Se discordam → o limite ainda é incerto.\n");
    printf("\n  Interpretação correta: possível saturação assintótica,\n");
    printf("  não convergência confirmada.\n");

    return 0;
}
