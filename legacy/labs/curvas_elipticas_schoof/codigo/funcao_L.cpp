/**
 * FUNÇÃO-L EM ESCALA: Motor C++ para a_p + L(E,s) + Zeros
 * 
 * Curva: y² = x³ + 7 (secp256k1, CM disc -3)
 * Algoritmo V9: Eisenstein + scalar mul → O(√p + log²p) por primo
 * 
 * Compilar: g++ -O3 -o funcao_L funcao_L.cpp -lm
 */
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <cstring>
#include <algorithm>

using namespace std;

const long long D = 7; // Curva y² = x³ + 7
const int MAX_P = 1000000;

// ── Crivo de primos ──
vector<bool> is_prime_sieve;
vector<int> primes;

void sieve(int limit) {
    is_prime_sieve.assign(limit + 1, true);
    is_prime_sieve[0] = is_prime_sieve[1] = false;
    for (int i = 2; (long long)i * i <= limit; i++) {
        if (is_prime_sieve[i])
            for (int j = i * i; j <= limit; j += i)
                is_prime_sieve[j] = false;
    }
    for (int i = 2; i <= limit; i++)
        if (is_prime_sieve[i]) primes.push_back(i);
}

// ── Aritmética modular ──
long long mulmod(long long a, long long b, long long m) {
    return (__int128)a * b % m;
}

long long powmod(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    if (base < 0) base += mod;
    while (exp > 0) {
        if (exp & 1) result = mulmod(result, base, mod);
        base = mulmod(base, base, mod);
        exp >>= 1;
    }
    return result;
}

long long modinv(long long a, long long m) {
    return powmod(a, m - 2, m);
}

// ── Decomposição de Eisenstein: p = s² + st + t² ──
bool eisenstein(int p, int &s_out, int &t_out) {
    for (int s = 0; (long long)s * s <= p; s++) {
        long long disc = 4LL * p - 3LL * s * s;
        if (disc < 0) break;
        int sd = (int)round(sqrt((double)disc));
        if ((long long)sd * sd == disc && (-s + sd) % 2 == 0) {
            int t = (-s + sd) / 2;
            if (t >= s && (long long)s*s + (long long)s*t + (long long)t*t == p) {
                s_out = s; t_out = t;
                return true;
            }
        }
    }
    return false;
}

// ── Raiz quadrada modular (Tonelli-Shanks) ──
long long sqrt_mod(long long n, long long p) {
    n = ((n % p) + p) % p;
    if (n == 0) return 0;
    if (powmod(n, (p - 1) / 2, p) != 1) return -1;
    if (p % 4 == 3) return powmod(n, (p + 1) / 4, p);
    
    long long q = p - 1, s = 0;
    while (q % 2 == 0) { q /= 2; s++; }
    long long z = 2;
    while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
    long long M = s, c = powmod(z, q, p);
    long long t = powmod(n, q, p), R = powmod(n, (q + 1) / 2, p);
    while (true) {
        if (t == 1) return R;
        long long i = 1; long long tmp = mulmod(t, t, p);
        while (tmp != 1) { tmp = mulmod(tmp, tmp, p); i++; }
        long long b = c;
        for (long long j = 0; j < M - i - 1; j++) b = mulmod(b, b, p);
        M = i; c = mulmod(b, b, p);
        t = mulmod(t, c, p); R = mulmod(R, b, p);
    }
}

// ── Aritmética de curva elíptica: y² = x³ + D ──
struct Point {
    long long x, y;
    bool inf; // ponto no infinito
};

Point INF = {0, 0, true};

Point point_add(Point P, Point Q, long long p) {
    if (P.inf) return Q;
    if (Q.inf) return P;
    
    long long lam, num, den;
    if (P.x == Q.x) {
        if (P.y == Q.y) {
            if (P.y == 0) return INF;
            num = mulmod(3, mulmod(P.x, P.x, p), p);
            den = mulmod(2, P.y, p);
        } else {
            return INF;
        }
    } else {
        num = ((Q.y - P.y) % p + p) % p;
        den = ((Q.x - P.x) % p + p) % p;
    }
    
    lam = mulmod(num, modinv(den, p), p);
    long long rx = ((mulmod(lam, lam, p) - P.x - Q.x) % p + p) % p;
    long long ry = ((mulmod(lam, (P.x - rx + p) % p, p) - P.y) % p + p) % p;
    return {rx, ry, false};
}

Point scalar_mul(long long k, Point P, long long p) {
    if (k == 0 || P.inf) return INF;
    if (k < 0) {
        P.y = (p - P.y) % p;
        k = -k;
    }
    Point result = INF;
    Point temp = P;
    while (k > 0) {
        if (k & 1) result = point_add(result, temp, p);
        temp = point_add(temp, temp, p);
        k >>= 1;
    }
    return result;
}

// ── Encontrar ponto na curva y² = x³ + D mod p ──
Point find_point(long long D, long long p) {
    for (long long x = 0; x < p; x++) {
        long long rhs = ((mulmod(mulmod(x, x, p), x, p) + D) % p + p) % p;
        if (rhs == 0) continue; // ponto de ordem 2, evitar
        if (powmod(rhs, (p - 1) / 2, p) == 1) {
            long long y = sqrt_mod(rhs, p);
            if (y >= 0 && mulmod(y, y, p) == rhs)
                return {x, y, false};
        }
    }
    return INF;
}

// ── V9: Calcular a_p sem contar pontos ──
int compute_ap(int p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0; // p inerte em Z[ω]
    if ((27LL * D * D) % p == 0) return 0; // má redução
    
    int s, t;
    if (!eisenstein(p, s, t)) return 0;
    
    // 6 candidatos para a_p
    int cands[6] = {
        2*s + t, -(2*s + t),
        s + 2*t, -(s + 2*t),
        t - s, -(t - s)
    };
    
    // Remover duplicatas e zeros
    int unique_cands[6];
    int n_cands = 0;
    for (int i = 0; i < 6; i++) {
        bool dup = false;
        for (int j = 0; j < n_cands; j++)
            if (unique_cands[j] == cands[i]) { dup = true; break; }
        if (!dup && cands[i] != 0)
            unique_cands[n_cands++] = cands[i];
    }
    
    Point P = find_point(D, p);
    if (P.inf) return 0;
    
    // Testar cada candidato
    int results[6]; int n_results = 0;
    for (int i = 0; i < n_cands; i++) {
        long long N = (long long)p + 1 - unique_cands[i];
        Point Q = scalar_mul(N, P, p);
        if (Q.inf) results[n_results++] = unique_cands[i];
    }
    
    if (n_results == 1) return results[0];
    
    // Desambiguar com outro ponto
    if (n_results > 1) {
        for (long long x = P.x + 1; x < p; x++) {
            long long rhs = ((mulmod(mulmod(x, x, (long long)p), x, (long long)p) + D) % p + p) % p;
            if (rhs == 0) continue;
            if (powmod(rhs, (p - 1) / 2, p) != 1) continue;
            long long y = sqrt_mod(rhs, p);
            if (y < 0 || mulmod(y, y, p) != rhs) continue;
            Point P2 = {x, y, false};
            int filtered[6]; int nf = 0;
            for (int i = 0; i < n_results; i++) {
                long long N = (long long)p + 1 - results[i];
                Point Q = scalar_mul(N, P2, p);
                if (Q.inf) filtered[nf++] = results[i];
            }
            if (nf == 1) return filtered[0];
            if (nf > 0 && nf < n_results) {
                memcpy(results, filtered, nf * sizeof(int));
                n_results = nf;
            }
        }
        return results[0]; // fallback
    }
    
    return 0;
}

// ── Função-L: L(E, s) para s real ──
double L_real(const vector<int> &ap, double s) {
    double logL = 0;
    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        double ps = pow((double)p, -s);
        double factor = 1.0 - ap[i] * ps + p * ps * ps;
        if (factor > 0) logL -= log(factor);
        else logL -= log(fabs(factor));
    }
    return exp(logL);
}

// ── Função-L para s complexo: L(E, σ + it) ──
// Retorna (Re, Im) do log L
void L_complex(const vector<int> &ap, double sigma, double t,
               double &reL, double &imL) {
    // L(E,s) = Π (1 - a_p p^{-s} + p^{1-2s})^{-1}
    // log L = -Σ log(1 - a_p p^{-s} + p^{1-2s})
    // p^{-s} = p^{-σ} (cos(t log p) - i sin(t log p))
    
    double re_sum = 0, im_sum = 0;
    
    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        double logp = log((double)p);
        double p_neg_sigma = pow((double)p, -sigma);
        double p_1_2sigma = pow((double)p, 1.0 - 2.0 * sigma);
        
        // p^{-s} = p^{-σ} · e^{-it·logp}
        double cos_tlogp = cos(t * logp);
        double sin_tlogp = sin(t * logp);
        
        double re_ps = p_neg_sigma * cos_tlogp;
        double im_ps = -p_neg_sigma * sin_tlogp;
        
        // p^{1-2s} = p^{1-2σ} · e^{-2it·logp}
        double re_p12s = p_1_2sigma * cos(2 * t * logp);
        double im_p12s = -p_1_2sigma * sin(2 * t * logp);
        
        // factor = 1 - a_p · p^{-s} + p^{1-2s}
        double re_f = 1.0 - ap[i] * re_ps + re_p12s;
        double im_f = -ap[i] * im_ps + im_p12s;
        
        // log(factor) = log|factor| + i·arg(factor)
        double abs_f = sqrt(re_f * re_f + im_f * im_f);
        if (abs_f < 1e-15) continue;
        
        re_sum -= log(abs_f);
        im_sum -= atan2(im_f, re_f);
    }
    
    // L = exp(re_sum + i·im_sum)
    double magnitude = exp(re_sum);
    reL = magnitude * cos(im_sum);
    imL = magnitude * sin(im_sum);
}

int main() {
    fprintf(stderr, "Crivando primos até %d...\n", MAX_P);
    sieve(MAX_P);
    fprintf(stderr, "Total: %d primos\n", (int)primes.size());
    
    // ── PARTE 1: Calcular todos os a_p ──
    fprintf(stderr, "Calculando a_p via V9...\n");
    vector<int> ap(primes.size());
    int count_split = 0, count_inert = 0, count_bad = 0;
    
    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        ap[i] = compute_ap(p);
        if (p % 3 == 1) count_split++;
        else if (p % 3 == 2) count_inert++;
        else count_bad++;
        
        if ((i + 1) % 10000 == 0)
            fprintf(stderr, "  %d/%d primos processados\n", i + 1, (int)primes.size());
    }
    fprintf(stderr, "Pronto! Split: %d, Inert: %d, Bad: %d\n",
            count_split, count_inert, count_bad);
    
    // ── PARTE 2: L(E,s) para s real ──
    printf("═══════════════════════════════════════════════════\n");
    printf("FUNÇÃO-L de y² = x³ + 7 (secp256k1, CM disc -3)\n");
    printf("Produto de Euler com %d primos (até p = %d)\n", (int)primes.size(), MAX_P);
    printf("═══════════════════════════════════════════════════\n\n");
    
    // Convergência de L(E,1)
    printf("Convergência de L(E, s=1):\n");
    printf("Primos até\tL(E,1)\t\tΔ relativo\n");
    double prevL = 0;
    int limits[] = {100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000};
    for (int lim : limits) {
        // Calcular L parcial com primos até lim
        double logL = 0;
        for (int i = 0; i < (int)primes.size() && primes[i] <= lim; i++) {
            int p = primes[i];
            double ps = 1.0 / p;
            double factor = 1.0 - ap[i] * ps + p * ps * ps;
            if (factor > 0) logL -= log(factor);
            else logL -= log(fabs(factor));
        }
        double L = exp(logL);
        double delta = prevL > 0 ? fabs(L - prevL) / prevL * 100 : 0;
        printf("%d\t\t%.8f\t%.4f%%\n", lim, L, delta);
        prevL = L;
    }
    
    // L(E,s) para vários s
    printf("\nL(E,s) para vários valores de s:\n");
    printf("s\tL(E,s)\n");
    for (double s = 0.5; s <= 3.0; s += 0.25) {
        double L = L_real(ap, s);
        printf("%.2f\t%.8f\n", s, L);
    }
    
    // ── PARTE 3: Busca de zeros na linha crítica ──
    printf("\n═══════════════════════════════════════════════════\n");
    printf("ZEROS DE L(E, 1 + it) na linha crítica Re(s) = 1\n");
    printf("═══════════════════════════════════════════════════\n\n");
    
    printf("Varrendo t de 0 a 50 com passo 0.01...\n");
    printf("t\t\tRe(L)\t\tIm(L)\t\t|L|\n");
    
    double prev_re = 0, prev_im = 0;
    vector<double> zeros_t;
    
    for (double t = 0.01; t <= 50.0; t += 0.01) {
        double reL, imL;
        L_complex(ap, 1.0, t, reL, imL);
        double absL = sqrt(reL * reL + imL * imL);
        
        // Detectar mudança de sinal em Re(L) ou mínimo de |L|
        if (t > 0.02 && prev_re * reL < 0) {
            // Zero potencial: refinar por bisseção
            double lo = t - 0.01, hi = t;
            for (int iter = 0; iter < 50; iter++) {
                double mid = (lo + hi) / 2;
                double re_mid, im_mid;
                L_complex(ap, 1.0, mid, re_mid, im_mid);
                if (prev_re * re_mid < 0) hi = mid;
                else { lo = mid; prev_re = re_mid; }
            }
            double t_zero = (lo + hi) / 2;
            double re_z, im_z;
            L_complex(ap, 1.0, t_zero, re_z, im_z);
            double abs_z = sqrt(re_z * re_z + im_z * im_z);
            printf("%.6f\t%.2e\t%.2e\t%.2e", t_zero, re_z, im_z, abs_z);
            if (abs_z < 0.5) {
                printf("\t← ZERO CANDIDATO");
                zeros_t.push_back(t_zero);
            }
            printf("\n");
        }
        
        prev_re = reL;
        prev_im = imL;
    }
    
    printf("\n%d zeros candidatos encontrados em [0, 50]\n", (int)zeros_t.size());
    
    // Verificação: L(E,s) para CM é L(χ,s)·L(χ̄,s) onde χ é Hecke character
    // Os zeros devem coincidir com zeros de L(χ,s) (Dirichlet L-function mod 3·7²?)
    
    // ── PARTE 4: Estatísticas dos a_p ──
    printf("\n═══════════════════════════════════════════════════\n");
    printf("ESTATÍSTICAS DOS a_p\n");
    printf("═══════════════════════════════════════════════════\n\n");
    
    // Distribuição de a_p / (2√p) — deve seguir semicírculo (Sato-Tate) ou uniforme (CM)
    int hist[21] = {};
    int n_split = 0;
    for (int i = 0; i < (int)primes.size(); i++) {
        if (primes[i] % 3 != 1) continue;
        if (ap[i] == 0) continue;
        double normalized = ap[i] / (2.0 * sqrt(primes[i]));
        int bin = (int)((normalized + 1.0) * 10);
        if (bin < 0) bin = 0;
        if (bin > 20) bin = 20;
        hist[bin]++;
        n_split++;
    }
    
    printf("Distribuição de a_p/(2√p) para primos split (p ≡ 1 mod 3):\n");
    printf("Bin\t\tContagem\tDensidade\n");
    for (int i = 0; i <= 20; i++) {
        double lo = -1.0 + i * 0.1, hi = lo + 0.1;
        double density = (double)hist[i] / n_split / 0.1;
        printf("[%.1f,%.1f)\t%d\t\t%.4f\n", lo, hi, hist[i], density);
    }
    
    // Salvar a_p em arquivo para análise posterior
    FILE *f = fopen("ap_data_1M.csv", "w");
    fprintf(f, "p,ap,p_mod3\n");
    for (int i = 0; i < (int)primes.size(); i++) {
        fprintf(f, "%d,%d,%d\n", primes[i], ap[i], primes[i] % 3);
    }
    fclose(f);
    fprintf(stderr, "Dados salvos em ap_data_1M.csv\n");
    
    return 0;
}
