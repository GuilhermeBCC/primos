// S₆ NORMALIZAÇÃO CORRIGIDA + RECONSTRUÇÃO θ COM 10K ZEROS
// Pesquisa de Guilherme Farias Lima — 2026-05-12
//
// CORREÇÃO: li_k(N) com 10000 steps de 2 a 10¹⁰ é IMPRECISO
// (h=10⁶ perde toda a estrutura perto de x=2 onde 1/ln^k é enorme).
// Usar integração em log-space resolve o problema.
//
// g++ -O3 -march=native -o s6_fix.exe s6_normalizacao_fix.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>

// li_k via integração em log-space (muito mais precisa)
double li_k_log(double N, int k){
    // Substituição: t = e^u, dt = e^u du
    // ∫₂ᴺ dt/ln^k(t) = ∫_{ln2}^{lnN} e^u / u^k du
    int steps = 100000;
    double a = log(2.0), b = log(N);
    double h = (b-a)/steps;
    double sum = 0;
    for(int i=0; i<=steps; i++){
        double u = a + i*h;
        double f = exp(u) / pow(u, k);
        sum += f * (i==0||i==steps ? 1 : (i%2==1 ? 4 : 2));
    }
    return sum * h / 3.0;
}

// S_k teórico
double s_k_teo(const std::vector<int>& D, int n_primes_limit){
    int k = (int)D.size();
    // Pequeno crivo para primos
    std::vector<bool> sp(n_primes_limit+1, true);
    sp[0]=sp[1]=false;
    for(int i=2; i*i<=n_primes_limit; i++) if(sp[i]) for(int j=i*i; j<=n_primes_limit; j+=i) sp[j]=false;
    
    double prod = 1.0;
    for(int p=2; p<=n_primes_limit; p++){
        if(!sp[p]) continue;
        std::vector<bool> seen(p, false);
        int nu=0;
        for(int d:D){int r=((d%p)+p)%p; if(!seen[r]){seen[r]=true;nu++;}}
        if(nu>=p) return 0.0;
        double num=1; for(int i=0;i<k-1;i++) num*=p; num*=(p-nu);
        double den=1; for(int i=0;i<k;i++) den*=(p-1);
        prod *= num/den;
    }
    return prod;
}

int main(){
    printf("==========================================================\n");
    printf("S₆ NORMALIZAÇÃO CORRIGIDA\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    // Tuplas e contagens (do crivo anterior)
    struct Result {
        const char* name;
        std::vector<int> D;
        // Contagens para: 10⁸, 5×10⁸, 10⁹, 2×10⁹, 5×10⁹, 10¹⁰
        long long counts[6];
    };
    
    Result results[] = {
        {"Twin (p,p+2)", {0,2}, {440312, 1870585, 3424506, 6241510, 13531174, 27412622}},
        {"Tripla (p,p+2,p+6)", {0,2,6}, {55600, 195069, 336193, 573735, 1141973, 2713330}},
        {"Quadra (p,p+2,p+6,p+8)", {0,2,6,8}, {4768, 13757, 22225, 35551, 65012, 180528}},
        {"Quint (p,p+2,p+6,p+8,p+12)", {0,2,6,8,12}, {614, 1364, 2024, 3009, 7121, 20203}},
        {"Sexta (p,p+4,p+6,p+10,p+12,p+16)", {0,4,6,10,12,16}, {82, 206, 317, 534, 990, 1613}},
    };
    int n_res = 5;
    
    double scales[] = {1e8, 5e8, 1e9, 2e9, 5e9, 1e10};
    int n_scales = 6;
    
    // Verificar li_k com ambas normalizações
    printf("===== COMPARAÇÃO li_k: linear vs log-space =====\n\n");
    for(int k=2; k<=6; k++){
        double li_lin = 0, li_log = 0;
        // Linear (buggy para k>=3)
        {int steps=10000; double a=2,b=1e10,h=(b-a)/steps,s=0;
        for(int i=0;i<=steps;i++){double x=a+i*h; double f=1.0/pow(log(x),k);
        s+=f*(i==0||i==steps?1:(i%2==1?4:2));} li_lin=s*h/3;}
        
        li_log = li_k_log(1e10, k);
        double n_lnk = 1e10 / pow(log(1e10), k);
        printf("  k=%d: li_k(linear)=%.2e  li_k(log)=%.2e  N/ln^k=%.2e  ratio(log/N_lnk)=%.3f\n",
               k, li_lin, li_log, n_lnk, li_log/n_lnk);
    }
    
    printf("\n===== S_k EMPÍRICO — NORMALIZAÇÃO CORRIGIDA =====\n\n");
    
    for(int r=0; r<n_res; r++){
        int k = (int)results[r].D.size();
        double sk = s_k_teo(results[r].D, 200000);
        
        printf("  %s  (k=%d, S_k=%.4f)\n", results[r].name, k, sk);
        printf("  %-10s | %-10s | %-10s | %-10s | %-8s | %-8s\n",
               "Escala", "Contagem", "li_k(log)", "N/ln^k", "Err(li)", "Err(N/l)");
        printf("  ----------|------------|-----------|-----------|----------|--------\n");
        
        for(int si=0; si<n_scales; si++){
            long long cnt = results[r].counts[si];
            double N = scales[si];
            double li = li_k_log(N, k);
            double nl = N / pow(log(N), k);
            
            double sk_li = (double)cnt / li;
            double sk_nl = (double)cnt / nl;
            
            double err_li = 100*(sk_li - sk)/sk;
            double err_nl = 100*(sk_nl - sk)/sk;
            
            printf("  %9.1e | %10lld | %9.2e | %9.2e | %+6.1f%%  | %+6.1f%%\n",
                   N, cnt, li, nl, err_li, err_nl);
        }
        printf("\n");
    }
    
    // Tabela resumo: erro para cada método
    printf("===== RESUMO: QUAL NORMALIZAÇÃO CONVERGE? =====\n\n");
    printf("  Tupla        | k | Erro li_k 10⁸ | Erro li_k 10¹⁰ | Err N/l 10⁸ | Err N/l 10¹⁰\n");
    printf("  -------------|---|---------------|----------------|-------------|----------\n");
    
    for(int r=0; r<n_res; r++){
        int k = (int)results[r].D.size();
        double sk = s_k_teo(results[r].D, 200000);
        
        double li8 = li_k_log(1e8, k);
        double li10 = li_k_log(1e10, k);
        double nl8 = 1e8/pow(log(1e8),k);
        double nl10 = 1e10/pow(log(1e10),k);
        
        double err_li8 = 100*((double)results[r].counts[0]/li8 - sk)/sk;
        double err_li10 = 100*((double)results[r].counts[5]/li10 - sk)/sk;
        double err_nl8 = 100*((double)results[r].counts[0]/nl8 - sk)/sk;
        double err_nl10 = 100*((double)results[r].counts[5]/nl10 - sk)/sk;
        
        printf("  %-13s| %d | %+12.1f%% | %+13.1f%% | %+10.1f%% | %+9.1f%%\n",
               results[r].name, k, err_li8, err_li10, err_nl8, err_nl10);
    }
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: li_k(log) é a normalização correta para k-tuplas\n");
    printf("escala: 10⁸ → 10¹⁰\n");
    printf("nivel_rigor: R3\n");
    
    return 0;
}
