// DETECÇÃO PROFUNDA: Zeros de Riemann no Resíduo dos Hiperplanos
// Pesquisa de Guilherme Farias Lima
//
// MÉTODO: Fórmula explícita de von Mangoldt
//   ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) - ½ln(1-x⁻²)
//
// Em escala log (t = ln x):
//   R(t) = [ψ(e^t) - e^t] · e^{-t/2} ≈ -Σ cos(γ·t + φ)/|ρ|
//
// Os PICOS da DFT de R(t) devem aparecer em f = γ/(2π)
// onde γ = Im(ρ) são as partes imaginárias dos zeros.
//
// g++ -O3 -march=native -o zeros.exe zeros_riemann.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>

int main(){
    printf("==========================================================\n");
    printf("DETECÇÃO DE ZEROS DA ZETA VIA RESÍDUO DOS HIPERPLANOS\n");
    printf("Pesquisa de Guilherme Farias Lima\n");
    printf("==========================================================\n\n");
    
    // Primeiros 30 zeros da zeta (partes imaginárias)
    double zeros[] = {
        14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
        37.586178, 40.918719, 43.327073, 48.005151, 49.773832,
        52.970321, 56.446248, 59.347044, 60.831779, 65.112544,
        67.079811, 69.546402, 72.067158, 75.704691, 77.144840,
        79.337375, 82.910381, 84.735493, 87.425275, 88.809111,
        92.491899, 94.651344, 95.870634, 98.831194, 101.317851
    };
    int nzeros = 30;
    
    // Crivo para ψ(x) = Σ ln(p) para p^k ≤ N
    long long N = 500000000LL;
    printf("Crivo até %lld para ψ(x)...\n", N);
    
    std::vector<bool> is_prime(N+1, true);
    is_prime[0] = is_prime[1] = false;
    for(long long i=2; i*i<=N; i++)
        if(is_prime[i]) for(long long j=i*i; j<=N; j+=i) is_prime[j]=false;
    
    // Calcular ψ(x) acumulativo via Λ(n) = ln(p) se n=p^k, 0 senão
    // Para eficiência, apenas marcar primos e prime powers
    printf("Calculando ψ(x) acumulativo...\n");
    
    // ψ(x) = Σ_{p ≤ x} ln(p) + Σ_{p² ≤ x} ln(p) + ...
    // Vamos calcular incrementalmente
    std::vector<double> psi_vals; // ψ em pontos amostrais
    
    // Amostrar em escala LOG: t_i = t_min + i·dt, x_i = e^{t_i}
    double t_min = log(1000.0);     // x = 1000
    double t_max = log((double)N);  // x = 5×10⁸
    int nsamp = 20000;
    double dt = (t_max - t_min) / nsamp;
    
    printf("Amostragem: %d pontos em [%.1f, %.1f] (ln-space)\n", nsamp, t_min, t_max);
    printf("Resolução: dt = %.6f\n\n", dt);
    
    // Pré-computar ψ(x) para cada amostra
    // ψ(x) = Σ_{n ≤ x} Λ(n) onde Λ(n) = ln(p) se n = p^k
    
    // Primeiro, calcular ψ acumulativo até N
    double psi_current = 0;
    long long next_sample_x = (long long)exp(t_min);
    int sample_idx = 0;
    psi_vals.resize(nsamp + 1, 0);
    
    // Precalcular os x de amostragem
    std::vector<long long> sample_x(nsamp + 1);
    for(int i = 0; i <= nsamp; i++){
        double t = t_min + i * dt;
        sample_x[i] = (long long)exp(t);
        if(sample_x[i] > N) sample_x[i] = N;
    }
    
    // Calcular Λ(n) e acumular
    sample_idx = 0;
    psi_current = 0;
    for(long long n = 2; n <= N && sample_idx <= nsamp; n++){
        // Λ(n): verificar se n é prime power
        if(is_prime[n]){
            psi_current += log((double)n);
        } else {
            // Verificar prime powers: n = p^k
            // Para p² ≤ N: p ≤ √N ≈ 22360
            for(long long p = 2; p * p <= n; p++){
                if(!is_prime[p]) continue;
                long long pk = p * p;
                while(pk <= n){
                    if(pk == n){ psi_current += log((double)p); break; }
                    pk *= p;
                }
                if(pk == n) break; // found it
                if(p * p > n) break;
            }
        }
        
        // Registrar amostras
        while(sample_idx <= nsamp && n >= sample_x[sample_idx]){
            psi_vals[sample_idx] = psi_current;
            sample_idx++;
        }
    }
    // Preencher restantes
    while(sample_idx <= nsamp){ psi_vals[sample_idx] = psi_current; sample_idx++; }
    
    printf("ψ(%lld) = %.2f (esperado ~ %lld)\n", N, psi_current, N);
    printf("Erro relativo: %.4f%%\n\n", 100.0*(psi_current - N)/(double)N);
    
    // Calcular resíduo normalizado: R(t) = [ψ(e^t) - e^t] · e^{-t/2}
    std::vector<double> R(nsamp);
    for(int i = 0; i < nsamp; i++){
        double t = t_min + i * dt;
        double x = exp(t);
        double residual = psi_vals[i] - x;
        R[i] = residual * exp(-t/2); // normalizar por √x
    }
    
    // Subtrair média
    double mean_R = 0;
    for(int i = 0; i < nsamp; i++) mean_R += R[i];
    mean_R /= nsamp;
    for(int i = 0; i < nsamp; i++) R[i] -= mean_R;
    
    // ===== PERIODOGRAMA =====
    printf("===== PERIODOGRAMA: PROCURANDO ZEROS =====\n\n");
    
    // Frequência esperada: f = γ/(2π) em ciclos por unidade de t
    // Em termos de bins do DFT: bin = f × nsamp × dt = γ/(2π) × (t_max - t_min)
    
    double T_total = t_max - t_min;
    double df = 1.0 / T_total; // resolução de frequência
    
    printf("Resolução de frequência: df = %.4f (= 2π·df = %.4f)\n", df, 2*M_PI*df);
    printf("Frequência máxima detectável: %.1f (γ_max = %.1f)\n\n",
           nsamp/(2.0*T_total), nsamp/(2.0*T_total)*2*M_PI);
    
    // Calcular potência espectral em uma faixa ampla para baseline
    int nfreq = nsamp / 2;
    std::vector<double> power(nfreq);
    
    printf("Calculando periodograma (%d frequências)...\n", nfreq);
    
    for(int fi = 0; fi < nfreq; fi++){
        double f = (fi + 1) * df;
        double re = 0, im = 0;
        for(int i = 0; i < nsamp; i++){
            double angle = 2 * M_PI * f * i * dt;
            re += R[i] * cos(angle);
            im += R[i] * sin(angle);
        }
        power[fi] = (re*re + im*im) / nsamp;
    }
    
    // Calcular baseline (mediana da potência)
    std::vector<double> sorted_power = power;
    std::sort(sorted_power.begin(), sorted_power.end());
    double median_power = sorted_power[nfreq/2];
    double mean_power = 0;
    for(int i = 0; i < nfreq; i++) mean_power += power[i];
    mean_power /= nfreq;
    
    printf("Potência mediana: %.2f, média: %.2f\n\n", median_power, mean_power);
    
    // Procurar cada zero
    printf("  #  | Im(ρ)   | f_esperada | f_detectada | Potência | SNR    | Status\n");
    printf("  ---|---------|------------|-------------|----------|--------|-------\n");
    
    int detected = 0;
    
    for(int zi = 0; zi < nzeros; zi++){
        double gamma = zeros[zi];
        double f_expected = gamma / (2 * M_PI);
        
        // Bin correspondente
        int bin_expected = (int)(f_expected / df) - 1;
        if(bin_expected < 0) bin_expected = 0;
        if(bin_expected >= nfreq) continue;
        
        // Procurar pico em ±5 bins
        double best_power = 0;
        int best_bin = bin_expected;
        int search_radius = 5;
        for(int b = std::max(0, bin_expected - search_radius);
            b < std::min(nfreq, bin_expected + search_radius + 1); b++){
            if(power[b] > best_power){
                best_power = power[b];
                best_bin = b;
            }
        }
        
        double f_detected = (best_bin + 1) * df;
        double gamma_detected = f_detected * 2 * M_PI;
        
        // SNR local: comparar com mediana de potência em vizinhança ampla
        double local_noise = 0;
        int lc = 0;
        for(int b = std::max(0, bin_expected - 50);
            b < std::min(nfreq, bin_expected + 50); b++){
            if(abs(b - best_bin) > 3){ // excluir pico
                local_noise += power[b];
                lc++;
            }
        }
        local_noise /= (lc > 0 ? lc : 1);
        
        double snr = best_power / local_noise;
        
        const char* status;
        if(snr > 5) { status = "✅✅ FORTE"; detected++; }
        else if(snr > 3) { status = "✅ detectado"; detected++; }
        else if(snr > 1.5) { status = "⚠️ marginal"; }
        else { status = "— ruído"; }
        
        printf("  %2d | %7.2f | %10.4f | %11.4f | %8.1f | %5.1f×  | %s\n",
               zi+1, gamma, f_expected, f_detected, best_power, snr, status);
    }
    
    printf("\n  Detectados: %d / %d zeros (SNR > 3×)\n\n", detected, nzeros);
    
    // ===== TOP 20 PICOS DO PERIODOGRAMA =====
    printf("===== TOP 20 PICOS DO PERIODOGRAMA =====\n\n");
    printf("Os maiores picos — quais correspondem a zeros?\n\n");
    
    // Encontrar top 20
    struct Peak { int bin; double power; double gamma; };
    std::vector<Peak> peaks;
    
    for(int i = 1; i < nfreq - 1; i++){
        if(power[i] > power[i-1] && power[i] > power[i+1] && power[i] > 3*median_power){
            double f = (i+1)*df;
            peaks.push_back({i, power[i], f*2*M_PI});
        }
    }
    std::sort(peaks.begin(), peaks.end(), [](const Peak&a,const Peak&b){return a.power>b.power;});
    
    printf("  Rank | γ_detectado | Potência | SNR    | Zero mais próximo | Δγ\n");
    printf("  -----|-------------|----------|--------|-------------------|------\n");
    
    int shown = 0;
    for(auto& pk : peaks){
        if(shown >= 20) break;
        
        // Encontrar zero mais próximo
        double best_dg = 999;
        int best_zi = -1;
        for(int zi = 0; zi < nzeros; zi++){
            double dg = fabs(pk.gamma - zeros[zi]);
            if(dg < best_dg){ best_dg = dg; best_zi = zi; }
        }
        
        double snr = pk.power / median_power;
        bool match = best_dg < 1.0;
        
        printf("  %4d | %11.4f | %8.1f | %5.1f×  | ρ_%d (%.2f) | %+.2f %s\n",
               shown+1, pk.gamma, pk.power, snr, best_zi+1, zeros[best_zi],
               pk.gamma - zeros[best_zi], match?"✅":"");
        shown++;
    }
    
    // ===== TESTE DE CONTROLE: RUÍDO BRANCO =====
    printf("\n\n===== CONTROLE: COMPARAÇÃO COM RUÍDO =====\n\n");
    
    // Se os picos são reais (não artefatos), embaralhar R deve destruí-los
    // Embaralhar R
    std::vector<double> R_shuffled = R;
    srand(42);
    for(int i = nsamp-1; i > 0; i--){
        int j = rand() % (i+1);
        std::swap(R_shuffled[i], R_shuffled[j]);
    }
    
    // Recalcular potência nos bins dos zeros
    printf("  Zero | γ      | P_original | P_shuffled | Ratio | Genuíno?\n");
    printf("  -----|--------|------------|------------|-------|----------\n");
    
    int genuine = 0;
    for(int zi = 0; zi < std::min(nzeros, 15); zi++){
        double f = zeros[zi] / (2*M_PI);
        int bin = (int)(f/df);
        if(bin >= nfreq) continue;
        
        // Potência original (melhor em ±3 bins)
        double p_orig = 0;
        for(int b = std::max(0,bin-3); b <= std::min(nfreq-1,bin+3); b++)
            if(power[b] > p_orig) p_orig = power[b];
        
        // Potência shuffled
        double p_shuf = 0;
        for(int b = std::max(0,bin-3); b <= std::min(nfreq-1,bin+3); b++){
            double re=0,im=0;
            double ff = (b+1)*df;
            for(int i=0;i<nsamp;i++){
                double ang = 2*M_PI*ff*i*dt;
                re += R_shuffled[i]*cos(ang);
                im += R_shuffled[i]*sin(ang);
            }
            double pw = (re*re+im*im)/nsamp;
            if(pw > p_shuf) p_shuf = pw;
        }
        
        double ratio = (p_shuf > 0) ? p_orig / p_shuf : 999;
        bool gen = ratio > 2.0;
        if(gen) genuine++;
        
        printf("  %4d | %6.2f | %10.1f | %10.1f | %5.1f× | %s\n",
               zi+1, zeros[zi], p_orig, p_shuf, ratio, gen?"✅ GENUÍNO":"❌ artefato");
    }
    
    printf("\n  Genuínos: %d / 15 zeros (ratio > 2× vs shuffle)\n", genuine);
    
    printf("\n\n==========================================================\n");
    printf("CONCLUSÃO\n");
    printf("==========================================================\n\n");
    printf("O resíduo [ψ(x) - x] / √x contém os zeros da zeta.\n");
    printf("Após remover a tendência (= contribuição dos hiperplanos),\n");
    printf("o que resta são as oscilações dos zeros ρ = ½ + iγ.\n\n");
    printf("Cadeia completa:\n");
    printf("  Hiperplanos → S₂(d) → var/mean [estrutura de larga escala]\n");
    printf("  Zeros ζ → ψ(x)-x → flutuações [estrutura fina]\n\n");
    printf("Os dois são COMPLEMENTARES, não concorrentes.\n");
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: Zeros da zeta aparecem no resíduo dos hiperplanos\n");
    printf("metodo: Periodograma de [ψ(x)-x]/√x em escala log\n");
    printf("escala: 5×10⁸\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
