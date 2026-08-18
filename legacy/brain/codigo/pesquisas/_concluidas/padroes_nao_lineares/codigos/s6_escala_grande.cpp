// S₆ EM ESCALA GRANDE — Crivo Segmentado até 10¹⁰
// Pesquisa de Guilherme Farias Lima — 2026-05-12
//
// PROBLEMA: Sêxtupla (p,p+4,p+6,p+10,p+12,p+16) deu -13% erro em 5×10⁸.
// Precisamos de mais tuplas → crivo segmentado até 10¹⁰.
//
// ESTRATÉGIA: Crivo segmentado de Eratóstenes com contagem de k-tuplas
// em cada segmento. Não armazena todos os primos — conta tuplas on-the-fly.
//
// TUPLAS TESTADAS:
//   Twin:    (p, p+2)                k=2
//   Tripla:  (p, p+2, p+6)          k=3
//   Quadra:  (p, p+2, p+6, p+8)     k=4
//   Quint:   (p, p+2, p+6, p+8, p+12) k=5 (admissível)
//   Sexta:   (p, p+4, p+6, p+10, p+12, p+16) k=6 (admissível)
//
// g++ -O3 -march=native -o s6_grande.exe s6_escala_grande.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <cstring>
#include <cstdint>

// S_k teórico via hiperplanos
double s_k_teo(const std::vector<int>& D, const std::vector<int>& small_primes){
    int k = (int)D.size();
    double prod = 1.0;
    for(int p : small_primes){
        if(p < 2) continue;
        // Contar resíduos distintos de D mod p
        std::vector<bool> seen(p, false);
        int nu = 0;
        for(int d : D){
            int r = ((d % p) + p) % p;
            if(!seen[r]){ seen[r] = true; nu++; }
        }
        if(nu >= p) return 0.0; // tupla impossível
        
        // Ratio: p^{k-1} * (p-nu) / (p-1)^k
        double num = 1.0;
        for(int i=0; i<k-1; i++) num *= p;
        num *= (p - nu);
        double den = 1.0;
        for(int i=0; i<k; i++) den *= (p-1);
        prod *= num / den;
    }
    return prod;
}

// li₂(N) = ∫₂ᴺ dt/ln²(t)
double li2(double N){
    int steps = 10000;
    double a=2, b=N, h=(b-a)/steps, sum=0;
    for(int i=0; i<=steps; i++){
        double x=a+i*h, f=1.0/(log(x)*log(x));
        sum += f*(i==0||i==steps ? 1 : (i%2==1 ? 4 : 2));
    }
    return sum*h/3.0;
}

// li_k(N) = ∫₂ᴺ dt/ln^k(t) — para k-tuplas
double li_k(double N, int k){
    int steps = 10000;
    double a=2, b=N, h=(b-a)/steps, sum=0;
    for(int i=0; i<=steps; i++){
        double x=a+i*h;
        double lx = log(x);
        double f = 1.0;
        for(int j=0; j<k; j++) f /= lx;
        sum += f*(i==0||i==steps ? 1 : (i%2==1 ? 4 : 2));
    }
    return sum*h/3.0;
}

int main(){
    printf("==========================================================\n");
    printf("S₆ EM ESCALA GRANDE — Crivo Segmentado\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    // Definir tuplas
    struct Tuple {
        const char* name;
        std::vector<int> D;
    };
    
    Tuple tuples[] = {
        {"Twin (p,p+2)", {0,2}},
        {"Cousin (p,p+4)", {0,4}},
        {"Sexy (p,p+6)", {0,6}},
        {"Tripla (p,p+2,p+6)", {0,2,6}},
        {"Tripla2 (p,p+4,p+6)", {0,4,6}},
        {"Quadra (p,p+2,p+6,p+8)", {0,2,6,8}},
        {"Quint (p,p+2,p+6,p+8,p+12)", {0,2,6,8,12}},
        {"Sexta (p,p+4,p+6,p+10,p+12,p+16)", {0,4,6,10,12,16}},
    };
    int n_tuples = 8;
    
    // Primos pequenos para S_k
    std::vector<int> small_primes;
    {
        std::vector<bool> sp(200000, true);
        sp[0]=sp[1]=false;
        for(int i=2; i*i<200000; i++) if(sp[i]) for(int j=i*i; j<200000; j+=i) sp[j]=false;
        for(int i=2; i<200000; i++) if(sp[i]) small_primes.push_back(i);
    }
    
    // Calcular S_k teórico
    printf("S_k teóricos:\n\n");
    for(int t=0; t<n_tuples; t++){
        double sk = s_k_teo(tuples[t].D, small_primes);
        printf("  %-35s k=%d  S_k = %.6f\n", tuples[t].name, (int)tuples[t].D.size(), sk);
    }
    printf("\n");
    
    // Escalas a testar
    long long scales[] = {
        100000000LL,        // 10⁸
        500000000LL,        // 5×10⁸
        1000000000LL,       // 10⁹
        2000000000LL,       // 2×10⁹
        5000000000LL,       // 5×10⁹
        10000000000LL       // 10¹⁰
    };
    int n_scales = 6;
    
    // Primos para crivo — precisamos primos até √(10¹⁰) ≈ 100000
    int sieve_limit = 100001;
    std::vector<int> sieve_primes;
    {
        std::vector<bool> sp(sieve_limit, true);
        sp[0]=sp[1]=false;
        for(int i=2; i*i<sieve_limit; i++) if(sp[i]) for(int j=i*i; j<sieve_limit; j+=i) sp[j]=false;
        for(int i=2; i<sieve_limit; i++) if(sp[i]) sieve_primes.push_back(i);
    }
    printf("Primos para crivo: %d (até %d)\n\n", (int)sieve_primes.size(), sieve_limit);
    
    // Maior offset nas tuplas
    int max_offset = 16; // sexta vai até +16
    
    // Crivo segmentado
    int seg_size = 1 << 20; // 1M por segmento
    std::vector<uint8_t> seg(seg_size + max_offset + 1);
    
    // Contadores por tupla e escala
    std::vector<std::vector<long long>> counts(n_tuples, std::vector<long long>(n_scales, 0));
    
    long long N_max = scales[n_scales-1];
    long long progress_step = N_max / 20;
    long long next_progress = progress_step;
    
    printf("Crivo segmentado até %lld (%.1e)...\n", N_max, (double)N_max);
    
    // Para cada segmento
    int scale_idx = 0;
    for(long long low = 2; low <= N_max; low += seg_size){
        long long high = low + seg_size - 1;
        if(high > N_max + max_offset) high = N_max + max_offset;
        int len = (int)(high - low + 1);
        
        // Inicializar segmento
        memset(&seg[0], 1, len);
        
        // Marcar compostos
        for(int pi = 0; pi < (int)sieve_primes.size(); pi++){
            int p = sieve_primes[pi];
            if((long long)p*p > high) break;
            
            long long start = ((low + p - 1) / p) * p;
            if(start < (long long)p*p) start = (long long)p*p;
            
            for(long long j = start; j <= high; j += p){
                seg[(int)(j - low)] = 0;
            }
        }
        
        // Se low <= 1, marcar 0 e 1 como compostos
        if(low <= 0) seg[(int)(0 - low)] = 0;
        if(low <= 1) seg[(int)(1 - low)] = 0;
        
        // Contar tuplas neste segmento
        long long seg_end = std::min(high, N_max); // não contar além de N_max
        for(long long n = low; n <= seg_end; n++){
            int idx = (int)(n - low);
            if(!seg[idx]) continue; // n não é primo
            
            // Verificar cada tupla
            for(int t = 0; t < n_tuples; t++){
                bool all_prime = true;
                for(int d : tuples[t].D){
                    if(d == 0) continue;
                    long long nd = n + d;
                    if(nd > high){all_prime = false; break;}
                    if(!seg[(int)(nd - low)]){all_prime = false; break;}
                }
                if(all_prime){
                    // Acumular para todas as escalas onde n <= scale
                    for(int si = scale_idx; si < n_scales; si++){
                        if(n <= scales[si]){
                            counts[t][si]++;
                        }
                    }
                }
            }
        }
        
        // Atualizar scale_idx (otimização: pular escalas já passadas)
        while(scale_idx < n_scales - 1 && low > scales[scale_idx]) scale_idx++;
        // Na verdade, scale_idx deve apontar para o menor scale >= low
        // Mas como acumulamos para todos os scales >= n, é seguro
        
        // Progresso
        if(high >= next_progress){
            printf("  %.1f%% (%.2e)...\n", 100.0*high/N_max, (double)high);
            next_progress += progress_step;
        }
    }
    
    printf("\nCrivo completo.\n\n");
    
    // Resultados
    printf("===== RESULTADOS: S_k EMPÍRICO VS TEÓRICO =====\n\n");
    
    // Cabeçalho
    printf("  Tupla                             | k |    S_k teo |");
    for(int si=0; si<n_scales; si++){
        if(scales[si] < 1e9) printf(" %5.0eM |", scales[si]/1e6);
        else printf(" %5.1eG |", scales[si]/1e9);
    }
    printf("\n  ----------------------------------|---|-----------|");
    for(int si=0; si<n_scales; si++) printf("--------|");
    printf("\n");
    
    for(int t=0; t<n_tuples; t++){
        int k = (int)tuples[t].D.size();
        double sk = s_k_teo(tuples[t].D, small_primes);
        
        printf("  %-35s| %d | %9.4f |", tuples[t].name, k, sk);
        
        for(int si=0; si<n_scales; si++){
            long long cnt = counts[t][si];
            if(cnt == 0){
                printf("  N/A   |");
                continue;
            }
            
            // S_k empírico = contagem / li_k(N)
            double li = li_k((double)scales[si], k);
            double sk_emp = (double)cnt / li;
            double err = 100.0 * (sk_emp - sk) / sk;
            printf(" %+5.1f%% |", err);
        }
        printf("  [%lld]\n", counts[t][n_scales-1]);
    }
    
    // Tabela detalhada para sextupla
    printf("\n===== SÊXTUPLA: CONVERGÊNCIA DETALHADA =====\n\n");
    printf("  Escala   | Sêxtuplas | li₆(N)        | S₆_emp   | S₆_teo   | Erro\n");
    printf("  ---------|-----------|---------------|----------|----------|-----\n");
    
    double sk6 = s_k_teo(tuples[7].D, small_primes);
    for(int si=0; si<n_scales; si++){
        long long cnt = counts[7][si];
        double li = li_k((double)scales[si], 6);
        double sk_emp = (cnt > 0) ? (double)cnt / li : 0;
        double err = (cnt > 0) ? 100.0*(sk_emp - sk6)/sk6 : -100;
        printf("  %8.1e | %9lld | %13.2f | %8.4f | %8.4f | %+.1f%%\n",
               (double)scales[si], cnt, li, sk_emp, sk6, err);
    }
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: S₆ converge para valor teórico com escala crescente\n");
    printf("escala: 10⁸ → 10¹⁰\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
