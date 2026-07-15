// COORDENADAS MULTIPLICATIVAS: Ratios, log-space, e resíduos
//
// Perspectiva 3 do diagnóstico: "a pesquisa inteira opera em coordenadas
// aditivas, mas os primos são os átomos da multiplicação"
//
// Hipótese: Em coordenadas multiplicativas (ratios, log-space), a
//   distribuição de primos tem estrutura invisível em coord. aditivas.
// Predição: log(p_{n+1}/p_n) - 1/ln(p_n) tem distribuição mais estruturada
//   que g_n - 1/ln(p_n) (versão aditiva).
// Critério de sucesso: I.M. ou correlação significativa em log-space.
// Critério de morte: Nenhuma estrutura nova (coord. multiplicativas ≡ aditivas
//   após transformação trivial).
// Nível de rigor: R1
//
// g++ -O3 -march=native -std=c++17 coord_multiplicativas.cpp -o coord_mult.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <map>
#include <chrono>
using namespace std;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  COORDENADAS MULTIPLICATIVAS\n");
    printf("  Perspectiva 3 do diagnóstico — última não testada\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const int LIMIT = 100000000; // 10⁸
    vector<bool> is_p(LIMIT+1, true); is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=LIMIT;p++) if(is_p[p]) for(int m=p*p;m<=LIMIT;m+=p) is_p[m]=false;
    vector<int> primes;
    for(int p=2;p<=LIMIT;p++) if(is_p[p]) primes.push_back(p);
    int N = primes.size();
    printf("  Primos: %d até %d\n\n", N, LIMIT);

    // ═══════════════════════════════════════
    // PARTE 1: Ratios r_n = p_{n+1}/p_n
    // ═══════════════════════════════════════
    printf("── PARTE 1: Ratios r_n = p_{n+1}/p_n ──\n\n");

    vector<double> ratios(N-1);
    vector<double> log_ratios(N-1);
    for (int i = 0; i < N-1; i++) {
        ratios[i] = (double)primes[i+1] / primes[i];
        log_ratios[i] = log(ratios[i]);
    }

    // Estatísticas
    double sr = 0, sr2 = 0;
    for (auto r : ratios) { sr += r; sr2 += r*r; }
    double mean_r = sr / (N-1);
    double var_r = sr2/(N-1) - mean_r*mean_r;
    printf("  ⟨r⟩ = %.8f (1 + 1/ln(p) → 1)\n", mean_r);
    printf("  var(r) = %.2e\n", var_r);

    // Estatísticas de log(r)
    double slr = 0, slr2 = 0;
    for (auto lr : log_ratios) { slr += lr; slr2 += lr*lr; }
    double mean_lr = slr / (N-1);
    double var_lr = slr2/(N-1) - mean_lr*mean_lr;
    printf("  ⟨ln r⟩ = %.8f (≈ 1/ln(p) ≈ %.6f)\n", mean_lr, 1.0/log((double)LIMIT/2));
    printf("  var(ln r) = %.2e\n\n", var_lr);

    // ═══════════════════════════════════════
    // PARTE 2: Resíduos em log-space
    // ═══════════════════════════════════════
    printf("── PARTE 2: Resíduos log-multiplicativos ──\n\n");

    // ln(p_{n+1}) - ln(p_n) ≈ 1/density ≈ ln(p_n)
    // Resíduo: ε_n = ln(p_{n+1}) - ln(p_n) - ln(p_n)^{-1} · ... hmm
    // Mais limpo: ε_n = ln(r_n) - E[ln(r_n) | p_n]
    // onde E[ln(r_n) | p_n] ≈ 1/π(p_n) · ... ou simplesmente ln(p_n)/p_n...
    // Na verdade PNT diz: E[p_{n+1} - p_n] ≈ ln(p_n)
    // Logo E[r_n] ≈ 1 + ln(p_n)/p_n
    // E[ln(r_n)] ≈ ln(p_n)/p_n ≈ 1/n (por PNT, p_n ≈ n·ln(n))

    // Resíduo multiplicativo
    vector<double> res_mult(N-1);
    for (int i = 0; i < N-1; i++) {
        double expected_lr = log((double)primes[i]) / primes[i]; // ≈ ln(p)/p
        // Mais prático: usar 1/ln(p) como escala esperada para o gap normalizado
        double expected_gap_norm = 1.0; // gap/ln(p) ~ 1 em média
        double actual_gap_norm = (double)(primes[i+1] - primes[i]) / log((double)primes[i]);
        res_mult[i] = log(actual_gap_norm); // log do gap normalizado
    }

    // Autocorrelação dos resíduos multiplicativos
    auto autocorr = [](const vector<double>& x, int lag) -> double {
        int n = x.size() - lag;
        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int i=0;i<n;i++){
            sx+=x[i];sy+=x[i+lag];sxx+=x[i]*x[i];syy+=x[i+lag]*x[i+lag];sxy+=x[i]*x[i+lag];
        }
        double num = n*sxy - sx*sy;
        double den = sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));
        return den > 0 ? num/den : 0;
    };

    printf("  Autocorrelação dos resíduos log(g_n/ln(p_n)):\n\n");
    printf("  %-8s %12s %12s\n", "Lag", "Aditivo", "Multiplicativo");

    // Comparar com resíduos aditivos
    vector<double> res_add(N-1);
    for (int i = 0; i < N-1; i++)
        res_add[i] = (double)(primes[i+1] - primes[i]) / log((double)primes[i]) - 1.0;

    for (int lag = 1; lag <= 10; lag++) {
        double ac_add = autocorr(res_add, lag);
        double ac_mult = autocorr(res_mult, lag);
        printf("  %-8d %+12.6f %+12.6f %s\n", lag, ac_add, ac_mult,
               fabs(ac_mult) > fabs(ac_add) * 1.5 ? "★" : "");
    }

    // ═══════════════════════════════════════
    // PARTE 3: Informação Mútua: multiplicativa vs aditiva
    // ═══════════════════════════════════════
    printf("\n── PARTE 3: I.M. lag-1 (mult vs add) ──\n\n");

    auto compute_MI = [](const vector<double>& x, const vector<double>& y, int nbins) -> double {
        int n = min(x.size(), y.size());
        double xmin=1e30,xmax=-1e30,ymin=1e30,ymax=-1e30;
        for(int i=0;i<n;i++){
            if(x[i]<xmin)xmin=x[i]; if(x[i]>xmax)xmax=x[i];
            if(y[i]<ymin)ymin=y[i]; if(y[i]>ymax)ymax=y[i];
        }
        double xbw=(xmax-xmin)/nbins, ybw=(ymax-ymin)/nbins;
        vector<vector<int>> joint(nbins, vector<int>(nbins,0));
        vector<int> mx(nbins,0), my(nbins,0);
        for(int i=0;i<n;i++){
            int bx=min(nbins-1,max(0,(int)((x[i]-xmin)/xbw)));
            int by=min(nbins-1,max(0,(int)((y[i]-ymin)/ybw)));
            joint[bx][by]++; mx[bx]++; my[by]++;
        }
        double hx=0,hy=0,hxy=0;
        for(int i=0;i<nbins;i++){
            double p=(double)mx[i]/n; if(p>0)hx-=p*log2(p);
            p=(double)my[i]/n; if(p>0)hy-=p*log2(p);
            for(int j=0;j<nbins;j++){
                p=(double)joint[i][j]/n; if(p>0)hxy-=p*log2(p);
            }
        }
        return hx+hy-hxy;
    };

    // I.M. lag-1 aditiva
    vector<double> ra1(res_add.begin(), res_add.end()-1);
    vector<double> ra2(res_add.begin()+1, res_add.end());
    double mi_add = compute_MI(ra1, ra2, 30);

    // I.M. lag-1 multiplicativa
    vector<double> rm1(res_mult.begin(), res_mult.end()-1);
    vector<double> rm2(res_mult.begin()+1, res_mult.end());
    double mi_mult = compute_MI(rm1, rm2, 30);

    printf("  I.M. aditiva (lag-1):        %.6f bits\n", mi_add);
    printf("  I.M. multiplicativa (lag-1):  %.6f bits\n", mi_mult);
    printf("  Ratio mult/add:              %.4f\n\n", mi_mult / mi_add);

    if (fabs(mi_mult - mi_add) / mi_add < 0.1)
        printf("  ❌ Coord. multiplicativas ≡ aditivas (diferença < 10%%)\n");
    else if (mi_mult > mi_add * 1.2)
        printf("  ✅ Coord. multiplicativas REVELAM mais estrutura\n");
    else
        printf("  ⚠️ Diferença marginal\n");

    // ═══════════════════════════════════════
    // PARTE 4: Distribuição dos resíduos
    // ═══════════════════════════════════════
    printf("\n── PARTE 4: Forma da distribuição ──\n\n");

    // Momentos dos resíduos multiplicativos
    double sm=0,sm2=0,sm3=0,sm4=0;
    for(auto r:res_mult){sm+=r;sm2+=r*r;sm3+=r*r*r;sm4+=r*r*r*r;}
    double mm=sm/(N-1), vm=sm2/(N-1)-mm*mm, stdm=sqrt(vm);
    double skew=(sm3/(N-1)-3*mm*vm-mm*mm*mm)/(stdm*stdm*stdm);
    double kurt=(sm4/(N-1)-4*mm*sm3/(N-1)+6*mm*mm*sm2/(N-1)-3*mm*mm*mm*mm)/(vm*vm)-3;

    printf("  Resíduos multiplicativos log(g/ln p):\n");
    printf("    Média:    %.6f\n", mm);
    printf("    σ:        %.4f\n", stdm);
    printf("    Skewness: %+.4f (Gauss: 0)\n", skew);
    printf("    Curtose:  %+.4f (Gauss: 0)\n\n", kurt);

    // Mesma coisa para aditivos
    double sa=0,sa2=0,sa3=0,sa4=0;
    for(auto r:res_add){sa+=r;sa2+=r*r;sa3+=r*r*r;sa4+=r*r*r*r;}
    double ma=sa/(N-1), va=sa2/(N-1)-ma*ma, stda=sqrt(va);
    double skewa=(sa3/(N-1)-3*ma*va-ma*ma*ma)/(stda*stda*stda);
    double kurta=(sa4/(N-1)-4*ma*sa3/(N-1)+6*ma*ma*sa2/(N-1)-3*ma*ma*ma*ma)/(va*va)-3;

    printf("  Resíduos aditivos (g/ln p - 1):\n");
    printf("    Média:    %.6f\n", ma);
    printf("    σ:        %.4f\n", stda);
    printf("    Skewness: %+.4f\n", skewa);
    printf("    Curtose:  %+.4f\n\n", kurta);

    printf("  Comparação de formas:\n");
    printf("    |Skew_mult - Skew_add| = %.4f\n", fabs(skew - skewa));
    printf("    |Kurt_mult - Kurt_add| = %.4f\n", fabs(kurt - kurta));

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
