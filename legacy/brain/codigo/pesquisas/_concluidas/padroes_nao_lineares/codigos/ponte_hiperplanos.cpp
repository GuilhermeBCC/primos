// PONTE: Dispersão via Hiperplanos Primoriais vs Hardy-Littlewood
// Pesquisa de Guilherme Farias Lima
//
// A pesquisa de contadores mostra: compostos = ⋃ de hiperplanos lineares mod p.
// A pesquisa de padrões não-lineares mostra: var/mean ≈ 0.6.
// A pesquisa de Hardy-Littlewood mostra: c_HL ≈ 0.6 via S₂(d).
//
// PERGUNTA: Podemos derivar var/mean DIRETAMENTE dos hiperplanos,
// sem passar por Hardy-Littlewood? Se sim, os contadores primoriais
// são a explicação FUNDAMENTAL, e Hardy-Littlewood é consequência.
//
// MÉTODO:
//   1. Construir hiperplanos H_p para primos p até Q (bombardeadores)
//   2. Contar colisões entre hiperplanos em janelas de tamanho W
//   3. Calcular var/mean das contagens de sobreviventes
//   4. Comparar com var/mean medido nos primos reais
//
// Compilar: g++ -O3 -march=native -o ponte_hiper.exe ponte_hiperplanos.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <algorithm>

std::vector<int> sieve_primes(int limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (int i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (int j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    for (int i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back(i);
    return primes;
}

int main() {
    printf("==========================================================\n");
    printf("PONTE: HIPERPLANOS PRIMORIAIS → DISPERSÃO\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    long long LIMIT = 100000000LL;
    auto all_primes = sieve_primes(LIMIT);
    printf("Primos até %lld: %d\n\n", LIMIT, (int)all_primes.size());
    
    // Bitmap de primos reais
    std::vector<bool> is_prime(LIMIT + 1, false);
    for (int p : all_primes) is_prime[p] = true;
    
    // Bitmap de coprimos a 30 (roda base)
    std::vector<bool> coprime30(LIMIT + 1, false);
    for (long long n = 1; n <= LIMIT; n++)
        if (n % 2 != 0 && n % 3 != 0 && n % 5 != 0) coprime30[n] = true;
    
    printf("===== CONSTRUÇÃO DOS HIPERPLANOS =====\n\n");
    
    // Primos bombardeadores: 7, 11, 13, ..., Q
    // Cada primo p remove 1/p dos coprimos a 30 (nas posições do spoke)
    // 
    // Na roda 30, a posição morta do primo p no spoke s, giro g é:
    //   30·g + s ≡ 0 (mod p)  ⟺  g ≡ g₀(s,p) (mod p)
    //   onde g₀(s,p) = -s·30⁻¹ mod p
    //
    // Para reconstruir: ao invés de marcar múltiplos,
    // para cada janela [X, X+W], contar quantos coprimos a 30
    // NÃO são atingidos por NENHUM hiperplano de primos ≤ Q.
    
    // Testar para vários Q (cutoff de bombardeadores)
    int Q_values[] = {7, 11, 13, 17, 19, 23, 29, 37, 47, 67, 97, 127, 197, 293};
    int num_Q = sizeof(Q_values) / sizeof(Q_values[0]);
    
    long long X_start = 100000000LL - 50000000LL; // 5×10⁷
    long long X_end = 100000000LL; // 10⁸
    int W = 400;
    
    printf("  Região: [%lld, %lld], W=%d\n\n", X_start, X_end, W);
    printf("  Q     | #primos_Q | mean_surv | var/mean_surv | mean_real | var/mean_real | Match?\n");
    printf("  ------|-----------|-----------|---------------|-----------|---------------|-------\n");
    
    for (int qi = 0; qi < num_Q; qi++) {
        int Q = Q_values[qi];
        
        // Primos bombardeadores: entre 7 e Q
        std::vector<int> bombers;
        for (int p : all_primes)
            if (p >= 7 && p <= Q) bombers.push_back(p);
        
        // Para cada janela, contar sobreviventes do crivo até Q
        // E contar primos reais
        int nw = 0;
        double s1_surv = 0, s2_surv = 0;
        double s1_real = 0, s2_real = 0;
        
        for (long long x = X_start; x + W <= X_end; x += W) {
            // Sobreviventes do crivo até Q na janela [x, x+W)
            int survivors = 0;
            int real_primes_count = 0;
            
            for (long long n = x; n < x + W; n++) {
                if (!coprime30[n]) continue;
                
                // Testar se n é atingido por algum hiperplano até Q
                bool hit = false;
                for (int p : bombers) {
                    if (n % p == 0) { hit = true; break; }
                }
                if (!hit) survivors++;
                
                // Contar primos reais
                if (is_prime[n]) real_primes_count++;
            }
            
            s1_surv += survivors;
            s2_surv += (double)survivors * survivors;
            s1_real += real_primes_count;
            s2_real += (double)real_primes_count * real_primes_count;
            nw++;
        }
        
        double mean_surv = s1_surv / nw;
        double var_surv = s2_surv / nw - mean_surv * mean_surv;
        double vm_surv = var_surv / mean_surv;
        
        double mean_real = s1_real / nw;
        double var_real = s2_real / nw - mean_real * mean_real;
        double vm_real = var_real / mean_real;
        
        bool match = (fabs(vm_surv - vm_real) < 0.05);
        
        printf("  %5d | %9d | %9.2f | %13.4f | %9.2f | %13.4f | %s\n",
               Q, (int)bombers.size(), mean_surv, vm_surv, mean_real, vm_real,
               match ? "✅" : "");
    }
    
    // ===== ANÁLISE DETALHADA: Como cada nível de Q afeta dispersão =====
    printf("\n\n===== COMO CADA PRIMO BOMBARDEADOR AFETA A DISPERSÃO =====\n\n");
    
    // Medir dispersão incremental: ao adicionar cada primo bombardeador,
    // quanto a dispersão muda?
    
    printf("  Primo adicionado | mean    | var/mean | Δ(var/mean) | (p-1)/p · prev\n");
    printf("  -----------------|---------|----------|-------------|---------------\n");
    
    // Começar com coprimos a 30 (nenhum bombardeador)
    {
        int nw = 0;
        double s1 = 0, s2 = 0;
        for (long long x = X_start; x + W <= X_end; x += W) {
            int count = 0;
            for (long long n = x; n < x + W; n++)
                if (coprime30[n]) count++;
            s1 += count; s2 += (double)count * count; nw++;
        }
        double mean = s1 / nw;
        double var = s2 / nw - mean * mean;
        printf("  (roda 30 pura)   | %7.2f | %8.4f |     —       | —\n", mean, var / mean);
    }
    
    // Agora adicionar cada primo bombardeador incrementalmente
    std::vector<int> bombers_inc;
    double prev_vm = -1;
    
    for (int p : all_primes) {
        if (p < 7) continue;
        if (p > 300) break;
        
        bombers_inc.push_back(p);
        
        // Só medir a cada poucos primos para não demorar demais
        if (p > 50 && p % 10 != 1 && p != 97 && p != 127 && p != 197 && p != 293) continue;
        
        int nw = 0;
        double s1 = 0, s2 = 0;
        
        for (long long x = X_start; x + W <= X_end; x += W) {
            int count = 0;
            for (long long n = x; n < x + W; n++) {
                if (!coprime30[n]) continue;
                bool hit = false;
                for (int q : bombers_inc) {
                    if (n % q == 0) { hit = true; break; }
                }
                if (!hit) count++;
            }
            s1 += count; s2 += (double)count * count; nw++;
        }
        
        double mean = s1 / nw;
        double var = s2 / nw - mean * mean;
        double vm = var / mean;
        double delta = (prev_vm >= 0) ? vm - prev_vm : 0;
        
        // Previsão teórica: se adicionar primo p, dispersão deveria ser
        // (p-1)/p × dispersão anterior (se fórmula multiplicativa)
        double predicted = (prev_vm >= 0) ? prev_vm * (double)(p-1)/p : -1;
        
        printf("  %5d (total=%3d) | %7.2f | %8.4f | %+11.4f | %13.4f\n",
               p, (int)bombers_inc.size(), mean, vm, delta,
               predicted);
        
        prev_vm = vm;
    }
    
    // ===== COMPARAÇÃO FINAL =====
    printf("\n\n===== COMPARAÇÃO: CONVERGÊNCIA DOS HIPERPLANOS → PRIMOS =====\n\n");
    
    // À medida que Q → √N, os sobreviventes dos hiperplanos
    // convergem para os primos reais. A dispersão converge para c ≈ 0.6?
    
    // Medir para Q = √(X_end) ≈ 10000
    int Q_final = (int)sqrt((double)X_end);
    
    printf("Q_final = %d (≈ √X_end)\n\n", Q_final);
    
    int nw = 0;
    double s1_surv_final = 0, s2_surv_final = 0;
    double s1_real_final = 0, s2_real_final = 0;
    
    for (long long x = X_start; x + W <= X_end; x += W) {
        int surv = 0, real_count = 0;
        for (long long n = x; n < x + W; n++) {
            if (!coprime30[n]) continue;
            
            // Crivo até Q_final
            bool hit = false;
            for (int i = 3; i < (int)all_primes.size() && all_primes[i] <= Q_final; i++) {
                if (n % all_primes[i] == 0) { hit = true; break; }
            }
            if (!hit && n > 1) surv++;
            
            if (is_prime[n]) real_count++;
        }
        
        s1_surv_final += surv; s2_surv_final += (double)surv * surv;
        s1_real_final += real_count; s2_real_final += (double)real_count * real_count;
        nw++;
    }
    
    double m_surv = s1_surv_final / nw, m_real = s1_real_final / nw;
    double v_surv = s2_surv_final / nw - m_surv * m_surv;
    double v_real = s2_real_final / nw - m_real * m_real;
    
    printf("  Crivo até Q=%d:\n", Q_final);
    printf("    Sobreviventes: mean=%.2f, var/mean=%.4f\n", m_surv, v_surv / m_surv);
    printf("    Primos reais:  mean=%.2f, var/mean=%.4f\n", m_real, v_real / m_real);
    printf("    Diferença:     mean=%.2f, Δ(var/mean)=%.4f\n", m_surv - m_real, v_surv/m_surv - v_real/m_real);
    
    if (fabs(m_surv - m_real) < 1.0)
        printf("\n  >>> CONVERGIU: sobreviventes ≈ primos reais! <<<\n");
    
    if (fabs(v_surv/m_surv - v_real/m_real) < 0.01)
        printf("  >>> DISPERSÃO CONVERGE: hiperplanos reproduzem c ≈ 0.6! <<<\n");
    
    printf("\n\n[VALIDACAO]\n");
    printf("hipotese: Dispersão 0.6 vem dos hiperplanos primoriais\n");
    printf("arquivo_teste: ponte_hiperplanos.cpp\n");
    printf("escala: 5×10^7 a 10^8, W=400\n");
    printf("nivel_rigor: R2\n");
    
    return 0;
}
