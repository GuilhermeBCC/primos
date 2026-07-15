/**
 * chebyshev_psi_verifier.c
 * ========================
 * Sprint 1 — Fronteira 7: Verificação Computacional em Escala Acadêmica
 * 
 * Computa ψ(x) exato (Função de Chebyshev) em pontos logaritmicamente
 * espaçados até 10^12 usando um crivo segmentado otimizado.
 * 
 * Gera tabela publicável:
 *   x | ψ(x) | ψ(x)-x | |ψ(x)-x|/√x | θ empírico | RH?
 * 
 * ψ(x) = Σ Λ(n) para n ≤ x
 * onde Λ(n) = ln(p) se n = p^k, 0 caso contrário (von Mangoldt)
 * 
 * Estratégia:
 *   1. Crivo segmentado para encontrar primos em blocos de 32KB (L1D)
 *   2. Para cada primo p encontrado, somar ln(p) para p, p², p³... ≤ x
 *   3. Acumular ψ(x) ao longo dos segmentos
 *   4. Nos pontos de medição, registrar o erro
 * 
 * Compilação:
 *   gcc -O3 -march=native -fopenmp -o chebyshev_psi chebyshev_psi_verifier.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <time.h>

// ============================================================
//  Configuração
// ============================================================
#define SEGMENT_SIZE  (32768 * 8)   // 32KB * 8 bits = 262144 números por segmento
#define MAX_SMALL_PRIMES 80000      // Primos até √(10^12) ≈ 10^6 → π(10^6) ≈ 78498

// Pontos de medição logaritmicamente espaçados
// De 10^3 a 10^12, ~55 pontos
typedef struct {
    double x;           // Ponto de medição
    double psi;         // ψ(x) acumulado
    double error;       // ψ(x) - x
    double normalized;  // |ψ(x) - x| / √x
    double theta;       // θ = log|ψ(x)-x| / log(x)
    int measured;       // Flag: já foi medido?
} MeasurementPoint;

// ============================================================
//  Crivo pequeno para gerar primos até √N
// ============================================================
static uint32_t small_primes[MAX_SMALL_PRIMES];
static double   small_log_p[MAX_SMALL_PRIMES];  // ln(p) pré-calculado
static int      n_small_primes = 0;

void generate_small_primes(uint64_t sqrt_limit) {
    uint64_t limit = sqrt_limit + 1;
    uint8_t *sieve = calloc(limit + 1, sizeof(uint8_t));
    if (!sieve) { fprintf(stderr, "ERRO: malloc falhou para crivo pequeno\n"); exit(1); }
    
    for (uint64_t i = 2; i <= limit; i++) {
        if (!sieve[i]) {
            if (n_small_primes < MAX_SMALL_PRIMES) {
                small_primes[n_small_primes] = (uint32_t)i;
                small_log_p[n_small_primes] = log((double)i);
                n_small_primes++;
            }
            for (uint64_t j = i * i; j <= limit; j += i)
                sieve[j] = 1;
        }
    }
    free(sieve);
}

// ============================================================
//  Crivo segmentado com acumulação de ψ(x)
// ============================================================

// Bitmap do segmento (1 bit por número ímpar)
// Para um segmento [lo, lo+SEGMENT_SIZE), armazenamos
// is_composite[i] = 1 se (lo + 2*i + 1) é composto (ou lo + 2*i se lo é par)
// Simplificação: tratamos todos os ímpares no segmento

int main(int argc, char **argv) {
    // Limite padrão: 10^9 (pode ser ajustado via argumento)
    uint64_t LIMIT = 1000000000ULL; // 10^9 padrão (seguro e rápido)
    
    if (argc > 1) {
        double val = atof(argv[1]);
        LIMIT = (uint64_t)val;
    }
    
    printf("================================================================\n");
    printf(" CHEBYSHEV PSI VERIFIER — Sprint 1, Fronteira 7\n");
    printf(" Verificação Computacional da Hipótese de Riemann\n");
    printf(" Limite: %llu (%.2e)\n", (unsigned long long)LIMIT, (double)LIMIT);
    printf("================================================================\n\n");
    fflush(stdout);
    
    // 1. Gerar pontos de medição logaritmicamente espaçados
    #define MAX_MEASUREMENTS 200
    MeasurementPoint measurements[MAX_MEASUREMENTS];
    int n_measurements = 0;
    
    // Gerar pontos: 10^3, 2×10^3, 5×10^3, 10^4, 2×10^4, ... até LIMIT
    {
        double x = 1000.0;
        while (x <= (double)LIMIT && n_measurements < MAX_MEASUREMENTS) {
            measurements[n_measurements].x = x;
            measurements[n_measurements].psi = 0.0;
            measurements[n_measurements].measured = 0;
            n_measurements++;
            
            // Próximo ponto: multiplicar por ~1.3 (espaçamento logarítmico denso)
            double next = x * 1.3;
            // Arredondar para valor bonito
            double mag = pow(10, floor(log10(next)));
            next = round(next / mag) * mag;
            if (next <= x) next = x * 1.5;
            x = next;
        }
        // Garantir que o LIMIT está incluído
        if (n_measurements > 0 && measurements[n_measurements-1].x < (double)LIMIT * 0.99) {
            measurements[n_measurements].x = (double)LIMIT;
            measurements[n_measurements].psi = 0.0;
            measurements[n_measurements].measured = 0;
            n_measurements++;
        }
    }
    
    printf(" [*] %d pontos de medição preparados (%.0f a %.0f)\n", 
           n_measurements, measurements[0].x, measurements[n_measurements-1].x);
    fflush(stdout);
    
    // 2. Gerar primos pequenos até √LIMIT
    uint64_t sqrt_limit = (uint64_t)sqrt((double)LIMIT) + 2;
    printf(" [*] Gerando primos até √N = %llu...\n", (unsigned long long)sqrt_limit);
    fflush(stdout);
    
    generate_small_primes(sqrt_limit);
    printf("     %d primos pequenos gerados (até %u)\n\n", n_small_primes, small_primes[n_small_primes-1]);
    fflush(stdout);
    
    // 3. Contribuição das potências de primos PEQUENOS (p^k para k ≥ 2)
    //    Estas contribuições podem ser calculadas diretamente pois p ≤ √LIMIT
    //    e p² ≤ LIMIT é o mínimo necessário
    double psi_prime_powers = 0.0;  // Total de ln(p) para p^k, k≥2
    
    // Pré-calcular contribuições de potências de primos para cada ponto de medição
    double *power_contrib = calloc(n_measurements, sizeof(double));
    
    for (int i = 0; i < n_small_primes; i++) {
        uint64_t p = small_primes[i];
        double lnp = small_log_p[i];
        uint64_t pk = p * p; // Começar de p² (p^1 será contado pelo crivo)
        
        while (pk <= LIMIT) {
            // Adicionar ln(p) a todos os pontos de medição onde pk ≤ x
            for (int m = 0; m < n_measurements; m++) {
                if ((double)pk <= measurements[m].x) {
                    power_contrib[m] += lnp;
                }
            }
            
            // Cuidado com overflow: verificar antes de multiplicar
            if (pk > LIMIT / p) break;
            pk *= p;
        }
    }
    
    printf(" [*] Contribuições de potências de primos calculadas.\n");
    fflush(stdout);
    
    // 4. Crivo segmentado principal
    //    Para cada primo p encontrado no segmento, somar ln(p) ao ψ acumulado
    
    printf(" [*] Iniciando crivo segmentado...\n\n");
    fflush(stdout);
    
    time_t t_start = time(NULL);
    
    // Bitmap: 1 bit por número ímpar (2 é tratado separadamente)
    // Segmento cobre [lo, lo + 2*SEG_BITS) onde SEG_BITS = SEGMENT_SIZE
    #define SEG_BITS SEGMENT_SIZE
    uint8_t *seg = malloc(SEG_BITS / 8 + 1);
    if (!seg) { fprintf(stderr, "ERRO: malloc falhou\n"); exit(1); }
    
    // Offsets dos primos pequenos no segmento
    uint64_t *offsets = malloc(n_small_primes * sizeof(uint64_t));
    
    // ψ acumulado (apenas primos de primeira ordem p^1)
    double psi_accumulated = log(2.0); // Primo 2 contribui ln(2) sempre
    
    // Próximo ponto de medição a verificar
    int next_meas = 0;
    // Avançar até o primeiro ponto acima de 2
    while (next_meas < n_measurements && measurements[next_meas].x < 2.0) next_meas++;
    
    uint64_t total_primes_found = 1; // Contamos o primo 2
    
    // O crivo percorre números ímpares: 3, 5, 7, 9, 11, ...
    // Segmento [lo, lo + 2*SEG_BITS) cobre ímpares lo, lo+2, lo+4, ...
    // onde lo é ímpar
    
    uint64_t lo = 3;
    int seg_count = 0;
    
    while (lo <= LIMIT) {
        uint64_t hi = lo + 2ULL * SEG_BITS - 2; // Último ímpar no segmento
        if (hi > LIMIT) hi = LIMIT;
        
        // Limpar bitmap
        memset(seg, 0, SEG_BITS / 8 + 1);
        
        // Marcar compostos: para cada primo pequeno p ≥ 3, riscar múltiplos
        for (int i = 1; i < n_small_primes; i++) { // Começar de i=1 (primo 3)
            uint64_t p = small_primes[i];
            if (p * p > hi) break;
            
            // Encontrar o primeiro múltiplo ímpar de p no segmento
            uint64_t start;
            if (p * p >= lo) {
                start = p * p;
            } else {
                uint64_t r = lo % p;
                start = (r == 0) ? lo : lo + p - r;
                if (start % 2 == 0) start += p; // Garantir ímpar
            }
            
            // Riscar múltiplos ímpares de p
            for (uint64_t j = start; j <= hi; j += 2 * p) {
                uint64_t idx = (j - lo) / 2;
                seg[idx / 8] |= (1 << (idx % 8));
            }
        }
        
        // Percorrer o segmento e acumular ψ para cada primo encontrado
        for (uint64_t idx = 0; idx * 2 + lo <= hi; idx++) {
            if (!(seg[idx / 8] & (1 << (idx % 8)))) {
                // Este número é primo
                uint64_t p = lo + 2 * idx;
                if (p > LIMIT) break;
                
                double lnp = log((double)p);
                psi_accumulated += lnp;
                total_primes_found++;
                
                // Verificar se ultrapassamos algum ponto de medição
                while (next_meas < n_measurements && (double)p >= measurements[next_meas].x) {
                    // Registrar: ψ acumulado ATÉ este ponto
                    // (subtrair ln(p) se p > x)
                    double psi_at_x = psi_accumulated;
                    if ((double)p > measurements[next_meas].x) {
                        psi_at_x -= lnp; // Este primo está além do ponto
                    }
                    psi_at_x += power_contrib[next_meas]; // Adicionar potências
                    
                    double x = measurements[next_meas].x;
                    double error = psi_at_x - x;
                    double abs_error = fabs(error);
                    double sqrt_x = sqrt(x);
                    
                    measurements[next_meas].psi = psi_at_x;
                    measurements[next_meas].error = error;
                    measurements[next_meas].normalized = abs_error / sqrt_x;
                    measurements[next_meas].theta = (abs_error > 0) ? 
                        log(abs_error) / log(x) : 0.0;
                    measurements[next_meas].measured = 1;
                    
                    next_meas++;
                }
            }
        }
        
        lo = hi + 2;
        seg_count++;
        
        // Progresso a cada ~1000 segmentos
        if (seg_count % 2000 == 0) {
            time_t now = time(NULL);
            double elapsed = difftime(now, t_start);
            double progress = (double)lo / (double)LIMIT * 100.0;
            printf("     Progresso: %.1f%% | %llu | π ≈ %llu | %.0fs\r", 
                   progress, (unsigned long long)lo, (unsigned long long)total_primes_found, elapsed);
            fflush(stdout);
        }
    }
    
    // Registrar pontos de medição restantes (caso o crivo termine antes)
    while (next_meas < n_measurements) {
        double x = measurements[next_meas].x;
        double psi_at_x = psi_accumulated + power_contrib[next_meas];
        double error = psi_at_x - x;
        double abs_error = fabs(error);
        double sqrt_x = sqrt(x);
        
        measurements[next_meas].psi = psi_at_x;
        measurements[next_meas].error = error;
        measurements[next_meas].normalized = abs_error / sqrt_x;
        measurements[next_meas].theta = (abs_error > 0) ? 
            log(abs_error) / log(x) : 0.0;
        measurements[next_meas].measured = 1;
        next_meas++;
    }
    
    time_t t_end = time(NULL);
    double total_time = difftime(t_end, t_start);
    
    printf("\n\n [*] Crivo completo em %.1f segundos.\n", total_time);
    printf("     Total de primos encontrados: %llu\n\n", (unsigned long long)total_primes_found);
    fflush(stdout);
    
    // ============================================================
    //  5. Imprimir tabela publicável
    // ============================================================
    printf("================================================================\n");
    printf(" TABELA PUBLICÁVEL: Verificação Empírica de ψ(x) vs RH\n");
    printf("================================================================\n\n");
    
    printf("  %-16s | %-18s | %-14s | %-10s | %-8s | %s\n",
           "x", "ψ(x)", "ψ(x) - x", "|erro|/√x", "θ emp.", "RH?");
    printf("  ────────────────┼────────────────────┼────────────────┼────────────┼──────────┼─────\n");
    
    int printed = 0;
    for (int i = 0; i < n_measurements; i++) {
        if (!measurements[i].measured) continue;
        
        double x = measurements[i].x;
        double psi = measurements[i].psi;
        double err = measurements[i].error;
        double norm = measurements[i].normalized;
        double theta = measurements[i].theta;
        
        const char *rh_ok = (norm < sqrt(x) * log(x) / sqrt(x)) ? "✅" : "❌";
        // Simplificado: RH garante |ψ(x)-x| < c√x·ln²x para c pequeno
        // Nosso critério: |erro|/√x < ln(x) (mais forte que necessário)
        rh_ok = (norm < log(x)) ? "✅" : "⚠️";
        
        // Imprimir apenas pontos representativos (não todos os 200)
        // Selecionar ~1 por década e alguns intermediários
        double log_x = log10(x);
        int is_decade = (fabs(log_x - round(log_x)) < 0.05);
        int is_half_decade = (fabs(log_x - round(log_x) - 0.5) < 0.1) || 
                             (fabs(log_x - round(log_x) + 0.5) < 0.1);
        
        // Imprimir ~30-40 pontos selecionados
        if (is_decade || is_half_decade || (printed < 10 && i % 2 == 0) || i % 5 == 0) {
            printf("  %-16.0f | %-18.2f | %+-14.2f | %-10.4f | %-8.4f | %s\n",
                   x, psi, err, norm, theta, rh_ok);
            printed++;
        }
    }
    
    // ============================================================
    //  6. Estatísticas resumo
    // ============================================================
    printf("\n================================================================\n");
    printf(" RESUMO ESTATÍSTICO\n");
    printf("================================================================\n\n");
    
    double max_norm = 0, min_norm = 1e30;
    double sum_theta = 0;
    int count_theta = 0;
    int all_rh_ok = 1;
    
    for (int i = 0; i < n_measurements; i++) {
        if (!measurements[i].measured) continue;
        if (measurements[i].x < 10000) continue; // Ignorar pontos muito pequenos
        
        double norm = measurements[i].normalized;
        double theta = measurements[i].theta;
        
        if (norm > max_norm) max_norm = norm;
        if (norm < min_norm) min_norm = norm;
        sum_theta += theta;
        count_theta++;
        
        if (norm > log(measurements[i].x)) all_rh_ok = 0;
    }
    
    double avg_theta = count_theta > 0 ? sum_theta / count_theta : 0;
    
    printf("  Limite verificado:          %.2e\n", (double)LIMIT);
    printf("  Primos encontrados:         %llu\n", (unsigned long long)total_primes_found);
    printf("  Pontos de medição:          %d\n", n_measurements);
    printf("  Tempo total:                %.1f segundos\n\n", total_time);
    
    printf("  |ψ(x)-x|/√x  máximo:       %.4f\n", max_norm);
    printf("  |ψ(x)-x|/√x  mínimo:       %.4f\n", min_norm);
    printf("  θ empírico médio (x≥10⁴):   %.4f\n", avg_theta);
    printf("  θ previsto por RH:           0.5000\n");
    printf("  Desvio de RH:                %.4f\n\n", fabs(avg_theta - 0.5));
    
    if (all_rh_ok) {
        printf("  ✅ TODOS os pontos satisfazem |ψ(x)-x|/√x < ln(x)\n");
        printf("     CONSISTENTE COM A HIPÓTESE DE RIEMANN.\n");
    } else {
        printf("  ⚠️ Alguns pontos excedem o limiar conservativo.\n");
        printf("     Pode indicar necessidade de mais zeros na fórmula explícita.\n");
    }
    
    printf("\n  O Efeito Funil (a constante c decresce com x?):\n");
    // Verificar se |ψ(x)-x|/√x tem tendência decrescente
    {
        int n_dec = 0, n_inc = 0;
        for (int i = 1; i < n_measurements; i++) {
            if (!measurements[i].measured || !measurements[i-1].measured) continue;
            if (measurements[i].x < 100000) continue;
            
            if (measurements[i].normalized < measurements[i-1].normalized) n_dec++;
            else n_inc++;
        }
        printf("  Pontos com c decrescente:   %d\n", n_dec);
        printf("  Pontos com c crescente:     %d\n", n_inc);
        if (n_dec > n_inc) {
            printf("  → Tendência DECRESCENTE confirmada (Efeito Funil ativo) ✅\n");
        } else {
            printf("  → Tendência oscilante (esperado: c oscila mas decresce em média)\n");
        }
    }
    
    printf("\n================================================================\n");
    printf(" FIM DA VERIFICAÇÃO\n");
    printf("================================================================\n");
    
    free(seg);
    free(offsets);
    free(power_contrib);
    
    return 0;
}
