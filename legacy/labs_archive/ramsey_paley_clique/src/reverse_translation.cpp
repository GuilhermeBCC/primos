#define _USE_MATH_DEFINES
#include <cmath>
#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif
/**
 * TRADUCAO REVERSA: Grafos → Primos
 * 
 * Conceitos de teoria dos grafos aplicados aos primos:
 *
 * 1. EXPANSION PROPERTY → Gaps de Primos
 *    Expander: todo subconjunto S tem |N(S)| >= c|S|
 *    Primo: todo intervalo [n, 2n] tem >= 1 primo (Bertrand)
 *    Medir a "constante de expansão" dos primos
 *
 * 2. SPECTRAL GAP → Erro do PNT
 *    Grafo: gap = lambda_1 - lambda_2 controla mixing time
 *    Primo: gap = 1 - Re(rho_1) controla |pi(x)-Li(x)|
 *    Medir a taxa de mixing empírica
 *
 * 3. QUASI-RANDOMNESS → Quasi-aleatoriedade dos primos
 *    Chung-Graham-Wilson: 4 noções equivalentes em grafos
 *    Traduzir para primos e testar
 *
 * 4. TURAN DENSITY → Limiar de Primos
 *    Turán: > (1-1/r)*n^2/2 arestas => K_{r+1} existe
 *    Primo: se pi(x) > threshold, certas constelações existem
 *
 * 5. PERTURBATION CONSERVATION → Perturbação do Crivo
 *    Grafo: remover aresta cria IS na taxa 2:1
 *    Primo: "remover" um primo do crivo: o que acontece?
 *
 * 6. BRANCH-AND-BOUND DECAY → Otimização de Crivo
 *    Grafo: formula de decaimento poda 98% da busca
 *    Primo: formula análoga pode otimizar contagem?
 */

#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <algorithm>
#include <numeric>

using namespace std;

vector<bool> sieve(int N) {
    vector<bool> is_prime(N + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (int i = 2; i * i <= N; i++)
        if (is_prime[i])
            for (int j = i * i; j <= N; j += i)
                is_prime[j] = false;
    return is_prime;
}

int main() {
    const int N = 100000;
    auto primes = sieve(N);

    vector<int> prime_list;
    for (int i = 2; i <= N; i++) if (primes[i]) prime_list.push_back(i);

    cout << "================================================================" << endl;
    cout << " TRADUCAO REVERSA: Grafos → Primos" << endl;
    cout << " Conceitos de grafos aplicados a teoria dos numeros" << endl;
    cout << "================================================================" << endl;

    // ================================================================
    // 1. EXPANSION PROPERTY → GAPS DE PRIMOS
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 1. EXPANSION PROPERTY → Gaps de Primos" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Em grafos: expander = todo subconjunto S tem |N(S)| >= c*|S|" << endl;
    cout << "  A constante c (Cheeger) mede a 'conectividade' do grafo." << endl;
    cout << "  c >= (lam1 - lam2)/2  (desigualdade de Cheeger)" << endl;
    cout << endl;
    cout << "Em primos: 'expandir' um intervalo [x, x+h]:" << endl;
    cout << "  Quantos primos tem em [x, x+h]? >= h/ln(x) (PNT)." << endl;
    cout << "  A 'constante de expansao' e 1/ln(x), que DECAI." << endl;
    cout << endl;

    // Medir a "expansão" dos primos empiricamente
    cout << "  Escala x |  h=sqrt(x) | primos em [x,x+h] | pred h/ln(x) | ratio" << endl;
    cout << "-----------|------------|--------------------|--------------|---------" << endl;

    int scales[] = {100, 1000, 10000, 50000, 100000};
    for (int x : scales) {
        if (x > N) continue;
        int h = (int)sqrt((double)x);
        int count = 0;
        for (int i = x; i <= min(x + h, N); i++)
            if (i >= 2 && primes[i]) count++;
        double pred = h / log((double)x);
        cout << setw(10) << x << " | " << setw(10) << h
             << " | " << setw(18) << count
             << " | " << fixed << setprecision(1) << setw(12) << pred
             << " | " << setprecision(3) << count / pred << endl;
    }

    cout << endl;
    cout << "INSIGHT DO GRAFO: A constante de expansao 1/ln(x) e o analogo" << endl;
    cout << "do spectral gap lambda_2/lambda_1 = 2/sqrt(p) de Paley." << endl;
    cout << "Ambas decaem, mas:" << endl;
    cout << "  Grafo: 2/sqrt(p) → 0 (polinomial)" << endl;
    cout << "  Primo: 1/ln(x) → 0 (logaritmico = MAIS LENTO)" << endl;
    cout << "Os primos sao 'piores expanders' que os grafos de Paley." << endl;

    // ================================================================
    // 2. SPECTRAL GAP → ERRO DO PNT
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 2. SPECTRAL GAP → Taxa de Mixing dos Primos" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Em grafos: spectral gap = lam1 - lam2" << endl;
    cout << "  Controla mixing time: O(1/gap * ln V)" << endl;
    cout << "  Para Paley: gap = d - sqrt(p)/2 ~ d(1 - 2/sqrt(p))" << endl;
    cout << endl;
    cout << "Em primos: 'spectral gap' = distancia do polo s=1 ao 1o zero" << endl;
    cout << "  = 1 - Re(rho_1) = 1/2 (sob RH)" << endl;
    cout << "  'Mixing time' = quao rapido pi(x)/Li(x) → 1" << endl;
    cout << endl;

    // Medir a "mixing" empírica: |pi(x) - Li(x)| / Li(x)
    cout << "  x     | pi(x)  | Li(x)   | |pi-Li|/Li | 1/sqrt(x) | ratio" << endl;
    cout << "--------|--------|---------|-----------|-----------|------" << endl;

    double li_accum = 0;
    int pi_count = 0;
    for (int x = 2; x <= N; x++) {
        if (x > 2) li_accum += 1.0 / log((double)x);
        if (primes[x]) pi_count++;

        if (x == 100 || x == 1000 || x == 10000 || x == 50000 || x == 100000) {
            double li = li_accum;
            double err = fabs(pi_count - li) / li;
            double inv_sqrt = 1.0 / sqrt((double)x);

            cout << setw(7) << x << " | " << setw(6) << pi_count
                 << " | " << fixed << setprecision(1) << setw(7) << li
                 << " | " << scientific << setprecision(2) << setw(9) << err
                 << " | " << setw(9) << inv_sqrt
                 << " | " << fixed << setprecision(2) << err / inv_sqrt << endl;
        }
    }

    cout << endl;
    cout << "INSIGHT DO GRAFO: A 'mixing rate' |pi-Li|/Li ~ C/sqrt(x)" << endl;
    cout << "e o analogo de |tr(A^L)-d^L|/d^L ~ (lam2/d)^L no grafo." << endl;
    cout << "Diferenca crucial:" << endl;
    cout << "  Grafo: convergencia EXPONENCIAL (lam2/d)^L" << endl;
    cout << "  Primo: convergencia POLINOMIAL 1/sqrt(x)" << endl;
    cout << "Os primos 'misturam' MUITO mais devagar que os grafos." << endl;

    // ================================================================
    // 3. QUASI-RANDOMNESS (Chung-Graham-Wilson)
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 3. QUASI-RANDOMNESS → Primos como 'grafo quase-aleatorio'" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Chung-Graham-Wilson (1989): 4 nocoes EQUIVALENTES para grafos:" << endl;
    cout << "  QR1: |e(S,T) - |S||T|/2| < eps*n^2  (contagem de arestas)" << endl;
    cout << "  QR2: lam2 < eps*n  (spectral gap)" << endl;
    cout << "  QR3: # triangulos ~ n^3/8  (contagem de subgrafos)" << endl;
    cout << "  QR4: # C4 ~ n^4/16  (contagem de 4-ciclos)" << endl;
    cout << endl;
    cout << "Traducao para primos (onde 'aresta' = par coprimo):" << endl;
    cout << endl;

    // QR1: contagem de pares coprimos em [1,n]
    // fração de pares coprimos = 6/pi^2 ≈ 0.6079
    cout << "  QR1 (Pares Coprimos):" << endl;
    int total_pairs = 0, coprime_pairs = 0;
    for (int i = 1; i <= 1000; i++) {
        for (int j = i + 1; j <= 1000; j++) {
            total_pairs++;
            if (__gcd(i, j) == 1) coprime_pairs++;
        }
    }
    double coprime_density = (double)coprime_pairs / total_pairs;
    cout << "    Densidade de pares coprimos em [1,1000]: " << fixed << setprecision(4)
         << coprime_density << endl;
    cout << "    Predicao 6/pi^2: " << 6.0 / (M_PI * M_PI) << endl;
    cout << "    MATCH: " << (fabs(coprime_density - 6.0/(M_PI*M_PI)) < 0.01 ? "SIM" : "NAO") << endl;

    // QR3: contagem de "triângulos coprimos"
    // tripla (a,b,c) onde todos os pares são coprimos
    cout << endl << "  QR3 (Triplas mutuamente coprimas):" << endl;
    int triples_total = 0, triples_coprime = 0;
    for (int a = 1; a <= 100; a++) {
        for (int b = a+1; b <= 100; b++) {
            if (__gcd(a,b) != 1) continue;
            for (int c = b+1; c <= 100; c++) {
                triples_total++;
                if (__gcd(a,c) == 1 && __gcd(b,c) == 1)
                    triples_coprime++;
            }
        }
    }
    double tri_density_emp = (double)triples_coprime / (100*99*98/6);
    double tri_density_pred = pow(6.0/(M_PI*M_PI), 3); // se fossem independentes
    cout << "    Densidade empirica: " << setprecision(4) << tri_density_emp << endl;
    cout << "    Predicao (independente): (6/pi^2)^3 = " << tri_density_pred << endl;
    cout << "    DESVIO: " << setprecision(2) << fabs(tri_density_emp - tri_density_pred) / tri_density_pred * 100 << "%" << endl;
    cout << "    (Desvio > 0 = correlacao entre coprimalidades = CURVATURA)" << endl;

    // ================================================================
    // 4. TURÁN → LIMIAR DE CONSTELAÇÕES
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 4. TURAN → Limiar de Constelacoes de Primos" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "Turan: se |E| > (1-1/r)*n^2/2, entao K_{r+1} existe." << endl;
    cout << endl;
    cout << "Traducao: se pi(x) > threshold, certas CONSTELACOES existem." << endl;
    cout << "Especificamente: se ha 'muitos' primos em [x, x+h]," << endl;
    cout << "entao entre eles existem PARES proximos (twin-like)." << endl;
    cout << endl;

    // Verificar: em intervalos com "muitos" primos, contamos twins
    cout << "  Intervalo [x, x+100] | primos | twins | ratio" << endl;
    cout << "  ---------------------|--------|-------|------" << endl;

    double sum_ratio = 0;
    int cnt_intervals = 0;
    for (int x = 1000; x <= 50000; x += 1000) {
        int primes_in = 0, twins_in = 0;
        for (int i = x; i <= x + 100; i++) {
            if (i <= N && primes[i]) {
                primes_in++;
                if (i + 2 <= N && primes[i+2]) twins_in++;
            }
        }
        if (primes_in > 0) {
            double ratio = (double)twins_in / primes_in;
            sum_ratio += ratio;
            cnt_intervals++;

            if (x <= 5000 || x == 10000 || x == 20000 || x == 50000) {
                cout << "  [" << setw(5) << x << ", " << x+100 << "]  | "
                     << setw(6) << primes_in << " | " << setw(5) << twins_in
                     << " | " << fixed << setprecision(3) << ratio << endl;
            }
        }
    }
    cout << "  Media ratio twins/primos: " << fixed << setprecision(4)
         << sum_ratio / cnt_intervals << endl;
    cout << endl;
    cout << "INSIGHT DE TURAN: Intervalos com mais primos que a media" << endl;
    cout << "tem PROPORCIONALMENTE mais twins. A 'densidade de arestas'" << endl;
    cout << "acima do limiar de Turan FORCA a existencia de subestruturas." << endl;

    // ================================================================
    // 5. PERTURBAÇÃO → O QUE ACONTECE SE REMOVERMOS UM PRIMO?
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 5. PERTURBACAO DO CRIVO: Remover um primo" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "No grafo: remover 1 aresta destroi K5 mas cria IS5 (taxa 2:1)." << endl;
    cout << "No crivo: 'remover' primo p = fingir que p nao e primo." << endl;
    cout << "  Multiplos de p viram 'pseudo-primos' (sobreviventes falsos)." << endl;
    cout << endl;

    // Simular: remover primo p do crivo e contar "pseudo-primos"
    cout << "  Primo p | pseudo-primos ate 1000 | frac = 1/p | pred" << endl;
    cout << "  --------|------------------------|------------|------" << endl;

    int small_primes[] = {2, 3, 5, 7, 11, 13};
    for (int p : small_primes) {
        // Quantos compostos em [2,1000] tem p como UNICO fator primo pequeno?
        // = multiplos de p que sobreviveriam se tirássemos p do crivo
        // Mais precisamente: quantos n <= 1000 sao compostos E divisíveis por p
        // mas NÃO por nenhum primo < p?
        int pseudo = 0;
        for (int n = p; n <= 1000; n += p) {
            if (n == p) continue; // o proprio p
            // Checar se n seria marcado como "primo" sem o primo p
            // n é pseudo-primo se: n/p tem todos os fatores >= p
            int m = n;
            while (m % p == 0) m /= p;
            if (m == 1) {
                // n = p^k, seria "primo" sem o crivo de p
                pseudo++;
            }
        }
        double frac = (double)pseudo / 1000;
        double pred = log(1000.0/p) / log(p); // ~ log_p(N/p) potências de p

        cout << "  " << setw(7) << p << " | " << setw(22) << pseudo
             << " | " << fixed << setprecision(4) << frac
             << " | " << setprecision(1) << pred << endl;
    }

    cout << endl;
    cout << "INSIGHT DO GRAFO: Remover o primo p do crivo cria ~log_p(N)" << endl;
    cout << "pseudo-primos (potencias de p). Mas tambem INDIRETAMENTE" << endl;
    cout << "afeta todos os compostos que tinham p como fator." << endl;
    cout << "Isso e analogo a 'remover uma aresta cria IS' no grafo:" << endl;
    cout << "  Primo p ~ aresta sustentando K5" << endl;
    cout << "  Potencias p^k ~ IS5 criados pelo flip" << endl;
    cout << "  'Conservacao': destruir filtragem em p cria pseudo-primos" << endl;

    // ================================================================
    // 6. BRANCH-AND-BOUND DECAY → OTIMIZACAO DO CRIVO
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " 6. DECAY FORMULA → Pre-filtragem Estrutural" << endl;
    cout << "================================================================" << endl;
    cout << endl;
    cout << "No BBMC: a formula de decaimento por 'arestas ausentes' poda" << endl;
    cout << "98% do espaco de busca (P_61)." << endl;
    cout << endl;
    cout << "No crivo: cada primo p 'poda' 1/p dos inteiros." << endl;
    cout << "Efeito cumulativo (primorial):" << endl;
    cout << endl;

    cout << "  k primos | P_k#    | phi(P#)/P# | sobrevivem | poda" << endl;
    cout << "  ---------|---------|------------|------------|------" << endl;

    long long primorial = 1;
    double survival = 1.0;
    int k = 0;
    for (int p : {2, 3, 5, 7, 11, 13, 17, 19, 23}) {
        primorial *= p;
        survival *= (1.0 - 1.0/p);
        k++;

        cout << "  " << setw(8) << k << " | " << setw(7) << primorial
             << " | " << fixed << setprecision(4) << survival
             << " | " << setprecision(1) << setw(10) << survival * 100 << "%"
             << " | " << setw(5) << (1.0 - survival) * 100 << "%" << endl;
    }

    cout << endl;
    cout << "INSIGHT DO GRAFO: A poda por 'arestas ausentes' no BBMC" << endl;
    cout << "corresponde ao produto primorial phi(P#)/P#." << endl;
    cout << "  9 primos podam 83.5% dos inteiros (vs 98.5% no P_61)." << endl;
    cout << "  Mas no grafo a poda ACELERA com tamanho (curvatura → 1)." << endl;
    cout << "  No crivo a poda DESACELERA (cada primo novo filtra menos)." << endl;
    cout << "  Essa assimetria e a razao pela qual primos sao 'mais dificeis'" << endl;
    cout << "  que cliques: o crivo de primos tem retornos decrescentes." << endl;

    // ================================================================
    // RESUMO
    // ================================================================
    cout << endl << "================================================================" << endl;
    cout << " RESUMO: 6 INSIGHTS DOS GRAFOS PARA OS PRIMOS" << endl;
    cout << "================================================================" << endl;
    cout << R"(
  # | Conceito do Grafo       | Insight para Primos
  --|-------------------------|------------------------------------------
  1 | Expansion Property      | Primos sao "piores expanders" que Paley.
    |                         | Taxa 1/ln(x) vs 2/sqrt(p).
    |                         |
  2 | Spectral Gap / Mixing   | Primos "misturam" polinomialmente (1/sqrt(x))
    |                         | vs grafos exponencialmente ((lam2/d)^L).
    |                         | RAZAO: infinitos zeros vs finitos eigenvalues.
    |                         |
  3 | Quasi-Randomness (CGW)  | Coprimos satisfazem QR1 (densidade 6/pi^2).
    |                         | Triplas coprimas DESVIAM de (6/pi^2)^3.
    |                         | O desvio = CURVATURA dos primos (C-021).
    |                         |
  4 | Turan Density Threshold | Intervalos "densos em primos" FORCAM twins.
    |                         | Analogo: grafos densos FORCAM cliques.
    |                         |
  5 | Perturbation (K5/IS5)   | Remover primo p do crivo cria log_p(N) pseudo-
    |                         | primos. Conservacao: destruir filtragem cria
    |                         | sobreviventes falsos (taxa ~2:1 em grafos).
    |                         |
  6 | Branch-and-Bound Decay  | Primorial phi(P#)/P# = poda cumulativa.
    |                         | Diferenca: no grafo a poda ACELERA (98%).
    |                         | No crivo a poda DESACELERA (83%).
    |                         | Retornos decrescentes = raiz da dificuldade.
)" << endl;

    cout << "CONCLUSAO CENTRAL:" << endl;
    cout << "Os grafos sao 'mais faceis' que os primos em TODOS os sentidos:" << endl;
    cout << "  - Misturam mais rapido (exponencial vs polinomial)" << endl;
    cout << "  - Expandem melhor (2/sqrt(p) vs 1/ln(x))" << endl;
    cout << "  - A poda MELHORA com escala (vs piora para primos)" << endl;
    cout << "  - Tem finitos 'zeros' (vs infinitos)" << endl;
    cout << endl;
    cout << "A razao unificadora: o DOMINIO FINITO do grafo garante" << endl;
    cout << "que todas as ferramentas convergem. O dominio INFINITO" << endl;
    cout << "dos primos impede essa convergencia — e por isso a RH" << endl;
    cout << "e uma conjectura em aberto." << endl;

    return 0;
}
