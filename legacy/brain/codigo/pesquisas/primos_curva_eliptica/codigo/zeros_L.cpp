/**
 * ZEROS VERDADEIROS DE L(E,s) via Série de Dirichlet Suavizada
 * 
 * O produto de Euler NÃO converge bem em Re(s)=1.
 * Usamos: L(s) ≈ Σ a_n/n^s · exp(-n/X) com X grande.
 * 
 * Compilar: g++ -O3 -o zeros_L zeros_L.cpp -lm
 */
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstring>
using namespace std;

const int PRIME_LIMIT = 1000000;
const int AN_LIMIT = 500000;  // a_n para n até 500K

vector<bool> sieve_arr;
vector<int> primes;
vector<int> ap_table; // a_p indexado por índice do primo
int ap_by_prime[PRIME_LIMIT + 1]; // a_p indexado por p

void sieve() {
    sieve_arr.assign(PRIME_LIMIT + 1, true);
    sieve_arr[0] = sieve_arr[1] = false;
    for (int i = 2; (long long)i*i <= PRIME_LIMIT; i++)
        if (sieve_arr[i])
            for (int j = i*i; j <= PRIME_LIMIT; j += i)
                sieve_arr[j] = false;
    for (int i = 2; i <= PRIME_LIMIT; i++)
        if (sieve_arr[i]) primes.push_back(i);
}

long long mulmod(long long a, long long b, long long m) {
    return (__int128)a * b % m;
}
long long powmod(long long b, long long e, long long m) {
    long long r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e&1) r = mulmod(r,b,m); b = mulmod(b,b,m); e >>= 1; }
    return r;
}
long long sqrt_mod(long long n, long long p) {
    n = ((n%p)+p)%p;
    if (n == 0) return 0;
    if (powmod(n,(p-1)/2,p) != 1) return -1;
    if (p%4 == 3) return powmod(n,(p+1)/4,p);
    long long q=p-1, s=0;
    while (q%2==0) { q/=2; s++; }
    long long z=2;
    while (powmod(z,(p-1)/2,p) != p-1) z++;
    long long M=s, c=powmod(z,q,p), t=powmod(n,q,p), R=powmod(n,(q+1)/2,p);
    while (true) {
        if (t==1) return R;
        long long i=1; long long tmp=mulmod(t,t,p);
        while (tmp!=1) { tmp=mulmod(tmp,tmp,p); i++; }
        long long b=c;
        for (long long j=0; j<M-i-1; j++) b=mulmod(b,b,p);
        M=i; c=mulmod(b,b,p); t=mulmod(t,c,p); R=mulmod(R,b,p);
    }
}

bool eisenstein(int p, int &s, int &t) {
    for (s = 0; (long long)s*s <= p; s++) {
        long long disc = 4LL*p - 3LL*s*s;
        if (disc < 0) break;
        int sd = (int)round(sqrt((double)disc));
        if ((long long)sd*sd == disc && (-s+sd)%2 == 0) {
            t = (-s+sd)/2;
            if (t >= s && (long long)s*s + (long long)s*t + (long long)t*t == p)
                return true;
        }
    }
    return false;
}

struct Pt { long long x,y; bool inf; };
Pt INF_PT = {0,0,true};

Pt padd(Pt P, Pt Q, long long p) {
    if (P.inf) return Q; if (Q.inf) return P;
    long long num, den;
    if (P.x == Q.x) {
        if (P.y == Q.y) { if (P.y==0) return INF_PT; num=mulmod(3,mulmod(P.x,P.x,p),p); den=mulmod(2,P.y,p); }
        else return INF_PT;
    } else { num=((Q.y-P.y)%p+p)%p; den=((Q.x-P.x)%p+p)%p; }
    long long lam = mulmod(num, powmod(den,p-2,p), p);
    long long rx = ((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p;
    long long ry = ((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return {rx,ry,false};
}
Pt smul(long long k, Pt P, long long p) {
    if (k==0||P.inf) return INF_PT;
    if (k<0) { P.y=(p-P.y)%p; k=-k; }
    Pt r=INF_PT, t=P;
    while (k>0) { if (k&1) r=padd(r,t,p); t=padd(t,t,p); k>>=1; }
    return r;
}

int compute_ap(int p) {
    if (p<=3) return 0;
    if (p%3==2) return 0;
    if ((27LL*49)%p==0) return 0;
    int s,t;
    if (!eisenstein(p,s,t)) return 0;
    int cands[] = {2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    // Find point
    Pt P = INF_PT;
    for (long long x=0; x<p; x++) {
        long long rhs = ((mulmod(mulmod(x,x,p),x,p)+7)%p+p)%p;
        if (rhs==0) continue;
        if (powmod(rhs,(p-1)/2,p)==1) {
            long long y = sqrt_mod(rhs,p);
            if (y>=0 && mulmod(y,y,p)==rhs) { P={x,y,false}; break; }
        }
    }
    if (P.inf) return 0;
    int results[6]; int nr=0;
    for (int i=0; i<6; i++) {
        if (cands[i]==0) continue;
        bool dup=false;
        for (int j=0; j<i; j++) if (cands[j]==cands[i]) { dup=true; break; }
        if (dup) continue;
        long long N = (long long)p+1-cands[i];
        Pt Q = smul(N,P,p);
        if (Q.inf) results[nr++] = cands[i];
    }
    if (nr==1) return results[0];
    if (nr>1) {
        for (long long x=P.x+1; x<p && nr>1; x++) {
            long long rhs=((mulmod(mulmod(x,x,p),x,p)+7)%p+p)%p;
            if (rhs==0||powmod(rhs,(p-1)/2,p)!=1) continue;
            long long y=sqrt_mod(rhs,p);
            if (y<0||mulmod(y,y,p)!=rhs) continue;
            Pt P2={x,y,false};
            int f[6]; int nf=0;
            for (int i=0;i<nr;i++) {
                Pt Q=smul((long long)p+1-results[i],P2,p);
                if (Q.inf) f[nf++]=results[i];
            }
            if (nf>=1&&nf<nr) { for(int i=0;i<nf;i++) results[i]=f[i]; nr=nf; }
        }
        return results[0];
    }
    return 0;
}

// ── Computar a_n multiplicativamente ──
double an[AN_LIMIT + 1];

void compute_an() {
    for (int i = 0; i <= AN_LIMIT; i++) an[i] = 0;
    an[1] = 1.0;
    
    // Para cada primo, preencher a_{p^k}
    for (int p : primes) {
        if (p > AN_LIMIT) break;
        double a_p = ap_by_prime[p];
        // a_{p} = a_p
        // a_{p^k} = a_p · a_{p^{k-1}} - p · a_{p^{k-2}}
        double prev2 = 1.0; // a_{p^0}
        double prev1 = a_p; // a_{p^1}
        long long pk = p;
        for (int k = 1; pk <= AN_LIMIT; k++) {
            // Armazenar a_{p^k} temporariamente no array como marcador
            // Usaremos sieve multiplicativo depois
            if (k == 1) an[pk] = a_p;
            else {
                double val = a_p * prev1 - p * prev2;
                an[pk] = val;
                prev2 = prev1;
                prev1 = val;
            }
            if (pk > AN_LIMIT / p) break;
            prev2 = prev1;
            prev1 = an[pk];
            pk *= p;
        }
    }
    
    // Agora propagar multiplicatividade: a_{mn} = a_m · a_n para gcd(m,n)=1
    // Usamos fatoração em primos via smallest prime factor
    vector<int> spf(AN_LIMIT + 1, 0);
    for (int i = 2; i <= AN_LIMIT; i++) if (spf[i] == 0)
        for (int j = i; j <= AN_LIMIT; j += i) if (spf[j] == 0) spf[j] = i;
    
    for (int n = 2; n <= AN_LIMIT; n++) {
        if (sieve_arr[n] || an[n] != 0) continue; // primo ou potência já calculada
        // Fatorar n = p^a · m com p = spf[n], gcd(p,m) = 1
        int p = spf[n];
        int pa = 1; int temp = n;
        while (temp % p == 0) { pa *= p; temp /= p; }
        // n = pa * temp, gcd(pa, temp) = 1
        if (temp == 1) continue; // n é potência de primo, já calculado
        an[n] = an[pa] * an[temp];
    }
}

// ── L(E, σ+it) via série de Dirichlet suavizada ──
void L_dirichlet(double sigma, double t, int N, double &reL, double &imL) {
    reL = 0; imL = 0;
    double X = (double)N;
    for (int n = 1; n <= N; n++) {
        if (an[n] == 0) continue;
        double logn = log((double)n);
        double n_neg_sigma = pow((double)n, -sigma);
        double smooth = exp(-(double)n / X); // suavização exponencial
        double cos_t = cos(t * logn);
        double sin_t = sin(t * logn);
        // a_n / n^{σ+it} = a_n · n^{-σ} · (cos(t·logn) - i·sin(t·logn))
        double re_term = an[n] * n_neg_sigma * cos_t * smooth;
        double im_term = -an[n] * n_neg_sigma * sin_t * smooth;
        reL += re_term;
        imL += im_term;
    }
}

int main() {
    fprintf(stderr, "Crivando primos...\n");
    sieve();
    fprintf(stderr, "%d primos até %d\n", (int)primes.size(), PRIME_LIMIT);
    
    // Calcular a_p para todos os primos
    fprintf(stderr, "Calculando a_p via V9...\n");
    memset(ap_by_prime, 0, sizeof(ap_by_prime));
    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        ap_by_prime[p] = compute_ap(p);
        if ((i+1) % 10000 == 0)
            fprintf(stderr, "  %d/%d\n", i+1, (int)primes.size());
    }
    fprintf(stderr, "a_p pronto.\n");
    
    // Calcular a_n multiplicativamente
    fprintf(stderr, "Calculando a_n multiplicativamente (n <= %d)...\n", AN_LIMIT);
    compute_an();
    
    // Verificar: Σ|a_n|² / n deveria ~log(N)
    double sum_check = 0;
    int nonzero = 0;
    for (int n = 1; n <= AN_LIMIT; n++) {
        if (an[n] != 0) { sum_check += an[n]*an[n]/(double)n; nonzero++; }
    }
    fprintf(stderr, "a_n: %d não-zero de %d. Σ|a_n|²/n = %.2f\n", nonzero, AN_LIMIT, sum_check);
    
    printf("═══════════════════════════════════════════════════════\n");
    printf("ZEROS DE L(E,s) para y² = x³ + 7 (secp256k1)\n");
    printf("Série de Dirichlet suavizada, %d termos\n", AN_LIMIT);
    printf("═══════════════════════════════════════════════════════\n\n");
    
    // Varrer L(E, 1+it) com série de Dirichlet
    printf("Busca de zeros em L(E, 1+it) para t ∈ [0, 100]\n\n");
    printf("t\t\tRe(L)\t\tIm(L)\t\t|L|\n");
    printf("─────────────────────────────────────────────────\n");
    
    double prev_re = 0, prev_im = 0, prev_abs = 1e10;
    double prev_t = 0;
    vector<double> zeros_t;
    
    double step = 0.05;
    for (double t = 0.1; t <= 100.0; t += step) {
        double reL, imL;
        L_dirichlet(1.0, t, AN_LIMIT, reL, imL);
        double absL = sqrt(reL*reL + imL*imL);
        
        // Detectar mínimos locais de |L| (zeros verdadeiros)
        if (prev_abs < absL && prev_abs < 0.3 && prev_t > 0.2) {
            // Refinar por busca ternária
            double lo = prev_t - step, hi = t;
            for (int iter = 0; iter < 40; iter++) {
                double m1 = lo + (hi-lo)/3, m2 = hi - (hi-lo)/3;
                double r1,i1,r2,i2;
                L_dirichlet(1.0, m1, AN_LIMIT, r1, i1);
                L_dirichlet(1.0, m2, AN_LIMIT, r2, i2);
                if (r1*r1+i1*i1 < r2*r2+i2*i2) hi = m2;
                else lo = m1;
            }
            double t_min = (lo+hi)/2;
            double re_min, im_min;
            L_dirichlet(1.0, t_min, AN_LIMIT, re_min, im_min);
            double abs_min = sqrt(re_min*re_min + im_min*im_min);
            
            printf("%.6f\t%.6e\t%.6e\t%.6e", t_min, re_min, im_min, abs_min);
            if (abs_min < 0.05) {
                printf("\t★ ZERO");
                zeros_t.push_back(t_min);
            } else if (abs_min < 0.15) {
                printf("\t◆ quase-zero");
                zeros_t.push_back(t_min);
            }
            printf("\n");
        }
        
        prev_re = reL; prev_im = imL; prev_abs = absL; prev_t = t;
    }
    
    printf("\n%d zeros/quase-zeros encontrados em [0, 100]\n", (int)zeros_t.size());
    
    // Agora verificar off-critical-line: testar σ ≠ 1
    printf("\n═══════════════════════════════════════════════════════\n");
    printf("VERIFICAÇÃO GRH: L(E, σ+it) para σ ≠ 1\n");
    printf("Se |L| é menor fora de σ=1, GRH pode estar violada.\n");
    printf("═══════════════════════════════════════════════════════\n\n");
    
    if (!zeros_t.empty()) {
        printf("Para cada zero candidato, verificar |L| em σ = 0.8, 0.9, 1.0, 1.1, 1.2:\n\n");
        printf("t\t\tσ=0.8\t\tσ=0.9\t\tσ=1.0\t\tσ=1.1\t\tσ=1.2\n");
        
        for (double t : zeros_t) {
            if (zeros_t.size() > 20 && t > zeros_t[19]) break;
            printf("%.4f\t", t);
            for (double sigma : {0.8, 0.9, 1.0, 1.1, 1.2}) {
                double r, im;
                L_dirichlet(sigma, t, AN_LIMIT, r, im);
                printf("%.4e\t", sqrt(r*r+im*im));
            }
            printf("\n");
        }
    }
    
    // Espaçamento médio dos zeros vs previsão teórica
    if (zeros_t.size() >= 2) {
        printf("\nEspaçamento entre zeros consecutivos:\n");
        double sum_gap = 0;
        for (int i = 1; i < (int)zeros_t.size(); i++) {
            double gap = zeros_t[i] - zeros_t[i-1];
            sum_gap += gap;
            if (i <= 20) printf("  Δt_%d = %.4f\n", i, gap);
        }
        printf("Espaçamento médio: %.4f\n", sum_gap / (zeros_t.size()-1));
        // Previsão: 2π / log(N·t²/(4π²)) para condutor N
        // Usando N ≈ 5765 (estimativa), t ≈ 30:
        // gap ≈ 2π / log(5765·900/39.5) ≈ 6.28 / log(131000) ≈ 6.28/11.8 ≈ 0.53
        printf("Previsão teórica (N≈5765): Δt ≈ 2π/log(Nt²/4π²) ≈ 0.5\n");
    }
    
    return 0;
}
