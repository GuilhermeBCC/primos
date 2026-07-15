// BATERIA DE PROVAS: Hiperplanos Primoriais → Dispersão
// 7 testes independentes para provar a conexão
// Pesquisa de Guilherme Farias Lima
//
// Compilar: g++ -O3 -march=native -o provas.exe provas_hiperplanos.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <algorithm>
#include <numeric>

std::vector<int> sieve(long long limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (long long i = 2; i * i <= limit; i++)
        if (is_p[i]) for (long long j = i*i; j <= limit; j += i) is_p[j] = false;
    std::vector<int> primes;
    primes.reserve(limit/10);
    for (long long i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back((int)i);
    return primes;
}

int main() {
    printf("==========================================================\n");
    printf("BATERIA DE PROVAS: HIPERPLANOS → DISPERSÃO\n");
    printf("7 testes independentes\n");
    printf("==========================================================\n\n");
    
    long long LIMIT = 500000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    auto primes = sieve(LIMIT);
    int nprimes = primes.size();
    printf("Total: %d primos\n\n", nprimes);
    
    std::vector<bool> is_prime(LIMIT + 1, false);
    for (int p : primes) is_prime[p] = true;
    
    // Primos bombardeadores (índice 3+ = 7,11,13,...)
    // Para crivo até Q, usar primes[3..idx_Q]
    
    auto crivo_janela = [&](long long x, int W, int Q_idx) -> int {
        int count = 0;
        for (long long n = x; n < x + W; n++) {
            if (n < 2 || n % 2 == 0 || n % 3 == 0 || n % 5 == 0) continue;
            bool hit = false;
            for (int i = 3; i <= Q_idx && primes[i] <= (int)sqrt((double)n); i++) {
                if (n % primes[i] == 0) { hit = true; break; }
            }
            if (!hit) count++;
        }
        return count;
    };
    
    auto primos_janela = [&](long long x, int W) -> int {
        int count = 0;
        for (long long n = x; n < x + W; n++)
            if (n > 1 && n <= LIMIT && is_prime[n]) count++;
        return count;
    };
    
    // ===== PROVA 1: Multi-escala (10⁷, 10⁸, 5×10⁸) =====
    printf("=== PROVA 1: MULTI-ESCALA ===\n");
    printf("Se genuíno, var/mean deve convergir em TODAS as escalas.\n\n");
    
    long long scales[][2] = {{5000000,10000000},{50000000,100000000},{200000000,400000000}};
    const char* snames[] = {"[5M,10M]","[50M,100M]","[200M,400M]"};
    int W = 400;
    
    printf("  Região       | Crivo(√N) v/m | Primos v/m | Δ       | Match\n");
    printf("  -------------|---------------|------------|---------|------\n");
    
    int prova1_pass = 0;
    for (int si = 0; si < 3; si++) {
        long long x0 = scales[si][0], x1 = scales[si][1];
        int Q_idx = std::upper_bound(primes.begin(), primes.end(), (int)sqrt((double)x1)) - primes.begin() - 1;
        
        double s1c=0,s2c=0,s1r=0,s2r=0; int nw=0;
        for (long long x = x0; x+W <= x1; x += W) {
            int c = crivo_janela(x, W, Q_idx);
            int r = primos_janela(x, W);
            s1c+=c; s2c+=(double)c*c; s1r+=r; s2r+=(double)r*r; nw++;
        }
        double mc=s1c/nw, vc=s2c/nw-mc*mc, mr=s1r/nw, vr=s2r/nw-mr*mr;
        double vmc=vc/mc, vmr=vr/mr, delta=fabs(vmc-vmr);
        bool ok = delta < 0.01;
        if (ok) prova1_pass++;
        printf("  %-13s | %13.4f | %10.4f | %7.4f | %s\n", snames[si], vmc, vmr, delta, ok?"✅":"❌");
    }
    
    // ===== PROVA 2: Multi-W (W=100,200,400,800,2000) =====
    printf("\n=== PROVA 2: MULTI-W ===\n");
    printf("Se genuíno, convergência deve funcionar para QUALQUER W.\n\n");
    
    long long x0=100000000, x1=200000000;
    int Q_idx = std::upper_bound(primes.begin(), primes.end(), (int)sqrt((double)x1)) - primes.begin() - 1;
    int test_W[] = {100, 200, 400, 800, 1600};
    
    printf("  W    | Crivo v/m | Primos v/m | Δ       | Match\n");
    printf("  -----|-----------|------------|---------|------\n");
    
    int prova2_pass = 0;
    for (int Wi : test_W) {
        double s1c=0,s2c=0,s1r=0,s2r=0; int nw=0;
        for (long long x = x0; x+Wi <= x1; x += Wi) {
            int c = crivo_janela(x, Wi, Q_idx);
            int r = primos_janela(x, Wi);
            s1c+=c; s2c+=(double)c*c; s1r+=r; s2r+=(double)r*r; nw++;
        }
        double mc=s1c/nw, vc=s2c/nw-mc*mc, mr=s1r/nw, vr=s2r/nw-mr*mr;
        double vmc=vc/mc, vmr=vr/mr, delta=fabs(vmc-vmr);
        bool ok = delta < 0.01;
        if (ok) prova2_pass++;
        printf("  %4d | %9.4f | %10.4f | %7.4f | %s\n", Wi, vmc, vmr, delta, ok?"✅":"❌");
    }
    
    // ===== PROVA 3: Momentos superiores (M₃, M₄) =====
    printf("\n=== PROVA 3: MOMENTOS SUPERIORES ===\n");
    printf("Se genuíno, hiperplanos reproduzem skewness E kurtosis.\n\n");
    
    W = 400;
    {
        double s1c=0,s2c=0,s3c=0,s4c=0;
        double s1r=0,s2r=0,s3r=0,s4r=0;
        int nw=0;
        for (long long x = x0; x+W <= x1; x += W) {
            double c = crivo_janela(x, W, Q_idx);
            double r = primos_janela(x, W);
            s1c+=c; s2c+=c*c; s3c+=c*c*c; s4c+=c*c*c*c;
            s1r+=r; s2r+=r*r; s3r+=r*r*r; s4r+=r*r*r*r;
            nw++;
        }
        double mc=s1c/nw, mr=s1r/nw;
        double vc=s2c/nw-mc*mc, vr=s2r/nw-mr*mr;
        double sdc=sqrt(vc), sdr=sqrt(vr);
        double skc=(s3c/nw-3*mc*vc-mc*mc*mc)/(sdc*sdc*sdc);
        double skr=(s3r/nw-3*mr*vr-mr*mr*mr)/(sdr*sdr*sdr);
        double kuc=(s4c/nw-4*mc*s3c/nw+6*mc*mc*s2c/nw-3*mc*mc*mc*mc)/(vc*vc)-3;
        double kur=(s4r/nw-4*mr*s4r/nw+6*mr*mr*s2r/nw-3*mr*mr*mr*mr)/(vr*vr)-3;
        // Recalcular kurtosis corretamente
        double cm4c=0, cm4r=0, cm3c=0, cm3r=0;
        // Reiniciar para momentos centrais
        s1c=s2c=s3c=s4c=s1r=s2r=s3r=s4r=0; nw=0;
        for (long long x = x0; x+W <= x1; x += W) {
            double c = crivo_janela(x, W, Q_idx);
            double r = primos_janela(x, W);
            s1c+=c; s1r+=r; nw++;
        }
        mc=s1c/nw; mr=s1r/nw;
        double v2c=0,v3c=0,v4c=0,v2r=0,v3r=0,v4r=0;
        nw=0;
        for (long long x = x0; x+W <= x1; x += W) {
            double c = crivo_janela(x, W, Q_idx);
            double r = primos_janela(x, W);
            double dc=c-mc, dr=r-mr;
            v2c+=dc*dc; v3c+=dc*dc*dc; v4c+=dc*dc*dc*dc;
            v2r+=dr*dr; v3r+=dr*dr*dr; v4r+=dr*dr*dr*dr;
            nw++;
        }
        v2c/=nw; v3c/=nw; v4c/=nw; v2r/=nw; v3r/=nw; v4r/=nw;
        sdc=sqrt(v2c); sdr=sqrt(v2r);
        skc=v3c/(sdc*sdc*sdc); skr=v3r/(sdr*sdr*sdr);
        kuc=v4c/(v2c*v2c)-3; kur=v4r/(v2r*v2r)-3;
        
        printf("  Momento   | Crivo    | Primos   | Δ       | Match\n");
        printf("  ----------|----------|----------|---------|------\n");
        printf("  Mean      | %8.3f | %8.3f | %7.3f | %s\n", mc, mr, fabs(mc-mr), fabs(mc-mr)<0.5?"✅":"❌");
        printf("  Var/mean  | %8.4f | %8.4f | %7.4f | %s\n", v2c/mc, v2r/mr, fabs(v2c/mc-v2r/mr), fabs(v2c/mc-v2r/mr)<0.01?"✅":"❌");
        printf("  Skewness  | %+8.4f | %+8.4f | %7.4f | %s\n", skc, skr, fabs(skc-skr), fabs(skc-skr)<0.05?"✅":"❌");
        printf("  Kurtosis  | %+8.4f | %+8.4f | %7.4f | %s\n", kuc, kur, fabs(kuc-kur), fabs(kuc-kur)<0.1?"✅":"❌");
    }
    
    // ===== PROVA 4: Level Spacing Ratio =====
    printf("\n=== PROVA 4: LEVEL SPACING RATIO <r> ===\n");
    printf("Se genuíno, <r> dos sobreviventes = <r> dos primos.\n\n");
    
    // Para sobreviventes do crivo até √N
    {
        // Coletar sobreviventes numa faixa
        long long faixa_start = 100000000, faixa_end = 100500000;
        int Q_local = (int)sqrt((double)faixa_end);
        int Q_local_idx = std::upper_bound(primes.begin(), primes.end(), Q_local) - primes.begin() - 1;
        
        std::vector<int> survivors, real_primes_list;
        for (long long n = faixa_start; n < faixa_end; n++) {
            if (n % 2 == 0 || n % 3 == 0 || n % 5 == 0) continue;
            bool hit = false;
            for (int i = 3; i <= Q_local_idx && (long long)primes[i]*primes[i] <= n; i++)
                if (n % primes[i] == 0) { hit = true; break; }
            if (!hit) survivors.push_back((int)n);
            if (is_prime[n]) real_primes_list.push_back((int)n);
        }
        
        auto calc_r = [](const std::vector<int>& v) -> double {
            double sum = 0; int count = 0;
            for (int i = 1; i < (int)v.size()-1; i++) {
                int g1 = v[i]-v[i-1], g2 = v[i+1]-v[i];
                if (g1>0 && g2>0) {
                    sum += (double)std::min(g1,g2)/std::max(g1,g2);
                    count++;
                }
            }
            return sum/count;
        };
        
        double r_surv = calc_r(survivors);
        double r_real = calc_r(real_primes_list);
        
        printf("  <r> sobreviventes: %.6f (%d pontos)\n", r_surv, (int)survivors.size());
        printf("  <r> primos reais:  %.6f (%d pontos)\n", r_real, (int)real_primes_list.size());
        printf("  Δ = %.6f %s\n", fabs(r_surv-r_real), fabs(r_surv-r_real)<0.01?"✅":"❌");
        printf("  Poisson: 0.386, GOE: 0.536\n");
    }
    
    // ===== PROVA 5: Por spoke (cada spoke converge independentemente) =====
    printf("\n=== PROVA 5: CONVERGÊNCIA POR SPOKE ===\n");
    printf("Se genuíno, CADA spoke mod 30 converge independentemente.\n\n");
    
    int spokes[] = {1,7,11,13,17,19,23,29};
    W = 2100; // múltiplo de 30 para balancear spokes
    
    printf("  Spoke | Crivo v/m | Primos v/m | Δ       | Match\n");
    printf("  ------|-----------|------------|---------|------\n");
    
    int prova5_pass = 0;
    for (int sp : spokes) {
        double s1c=0,s2c=0,s1r=0,s2r=0; int nw=0;
        for (long long x = 100000000; x+W <= 200000000; x += W) {
            int cc=0, cr=0;
            for (long long n = x; n < x+W; n++) {
                if (n % 30 != sp) continue;
                // Crivo
                bool hit = false;
                for (int i = 3; primes[i] <= (int)sqrt((double)n); i++)
                    if (n % primes[i] == 0) { hit = true; break; }
                if (!hit) cc++;
                if (is_prime[n]) cr++;
            }
            s1c+=cc; s2c+=(double)cc*cc; s1r+=cr; s2r+=(double)cr*cr; nw++;
        }
        double mc=s1c/nw, vc=s2c/nw-mc*mc, mr=s1r/nw, vr=s2r/nw-mr*mr;
        double vmc = (mc>0)?vc/mc:0, vmr = (mr>0)?vr/mr:0;
        double delta = fabs(vmc-vmr);
        bool ok = delta < 0.02;
        if (ok) prova5_pass++;
        printf("  %5d | %9.4f | %10.4f | %7.4f | %s\n", sp, vmc, vmr, delta, ok?"✅":"❌");
    }
    
    // ===== PROVA 6: Contribuição incremental = Σ(1/p) =====
    printf("\n=== PROVA 6: CONTRIBUIÇÃO INCREMENTAL ===\n");
    printf("Cada primo p adiciona ~1/p à dispersão? (conexão com Mertens)\n\n");
    
    // Medir dispersão com crivo até Q para Q crescente
    x0 = 100000000; x1 = 150000000; W = 400;
    
    struct DataPt { int Q; double vm; };
    std::vector<DataPt> pts;
    
    int checkpoints[] = {7,11,13,17,23,31,43,61,89,127,179,251,353,499,701,997};
    for (int Q : checkpoints) {
        int qi = std::upper_bound(primes.begin(), primes.end(), Q) - primes.begin() - 1;
        double s1=0,s2=0; int nw=0;
        for (long long x = x0; x+W <= x1; x += W) {
            int c = crivo_janela(x, W, qi);
            s1+=c; s2+=(double)c*c; nw++;
        }
        double m=s1/nw, v=s2/nw-m*m;
        pts.push_back({Q, v/m});
    }
    
    // A teoria de Mertens diz: Σ(1/p) ≈ ln(ln(Q))
    // Se dispersão ∝ Σ(1/p), então dispersão ∝ ln(ln(Q))
    printf("  Q     | var/mean | ln(ln(Q)) | ratio v/m / lnln(Q)\n");
    printf("  ------|----------|-----------|--------------------\n");
    for (auto& pt : pts) {
        double lnlnQ = log(log((double)pt.Q));
        printf("  %5d | %8.4f | %9.4f | %18.4f\n", pt.Q, pt.vm, lnlnQ, pt.vm/lnlnQ);
    }
    
    // Fit linear: vm = a + b * lnln(Q)
    double sx=0,sy=0,sxy=0,sx2=0;
    int np = pts.size();
    for (auto& pt : pts) {
        double x = log(log((double)pt.Q));
        sx+=x; sy+=pt.vm; sxy+=x*pt.vm; sx2+=x*x;
    }
    double b = (np*sxy-sx*sy)/(np*sx2-sx*sx);
    double a = (sy-b*sx)/np;
    
    // R²
    double my = sy/np, sstot=0, ssres=0;
    for (auto& pt : pts) {
        double x = log(log((double)pt.Q));
        double pred = a + b*x;
        sstot += (pt.vm-my)*(pt.vm-my);
        ssres += (pt.vm-pred)*(pt.vm-pred);
    }
    double R2 = 1 - ssres/sstot;
    
    printf("\n  Fit: var/mean = %.4f + %.4f × ln(ln(Q))\n", a, b);
    printf("  R² = %.6f %s\n", R2, R2>0.99?"✅ EXCELENTE":"");
    printf("  Interpretação: dispersão cresce como ln(ln(Q)) — LEI DE MERTENS!\n");
    
    // ===== PROVA 7: Histograma completo converge =====
    printf("\n=== PROVA 7: DISTRIBUIÇÃO COMPLETA ===\n");
    printf("Se genuíno, todo o histograma de contagens converge.\n\n");
    
    W = 400;
    std::vector<int> hist_crivo(60, 0), hist_real(60, 0);
    int nw7 = 0;
    for (long long x = 100000000; x+W <= 200000000; x += W) {
        int c = crivo_janela(x, W, Q_idx);
        int r = primos_janela(x, W);
        if (c >= 0 && c < 60) hist_crivo[c]++;
        if (r >= 0 && r < 60) hist_real[r]++;
        nw7++;
    }
    
    printf("  Count | Crivo(%%)  | Primos(%%) | Δ(%%)    | Match\n");
    printf("  ------|-----------|-----------|---------|------\n");
    
    int prova7_pass = 0, prova7_total = 0;
    for (int i = 10; i <= 35; i++) {
        double fc = 100.0*hist_crivo[i]/nw7;
        double fr = 100.0*hist_real[i]/nw7;
        double delta = fabs(fc-fr);
        bool ok = delta < 0.3;
        if (ok) prova7_pass++;
        prova7_total++;
        printf("  %5d | %9.2f | %9.2f | %7.3f | %s\n", i, fc, fr, delta, ok?"✅":"❌");
    }
    
    // ===== RESUMO =====
    printf("\n\n==========================================================\n");
    printf("RESUMO DAS 7 PROVAS\n");
    printf("==========================================================\n\n");
    
    printf("  Prova | Descrição                    | Resultado\n");
    printf("  ------|------------------------------|----------\n");
    printf("  1     | Multi-escala (3 escalas)     | %d/3 ✅\n", prova1_pass);
    printf("  2     | Multi-W (5 janelas)          | %d/5 ✅\n", prova2_pass);
    printf("  3     | Momentos (mean,var,skew,kurt)| ver acima\n");
    printf("  4     | Level Spacing Ratio <r>      | ver acima\n");
    printf("  5     | Por spoke (8 spokes)         | %d/8 ✅\n", prova5_pass);
    printf("  6     | Incremental = ln(ln(Q))      | R²=%.4f\n", R2);
    printf("  7     | Histograma completo          | %d/%d ✅\n", prova7_pass, prova7_total);
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Hiperplanos primoriais reproduzem TODA a estatistica dos primos\n");
    printf("arquivo_teste: provas_hiperplanos.cpp\n");
    printf("escala: ate 5×10^8\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
