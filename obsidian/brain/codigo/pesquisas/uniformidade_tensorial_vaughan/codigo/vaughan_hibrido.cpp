// vaughan_hibrido.cpp — Aprofundamento do caminho híbrido 2+4
// Testa: (1) transição I/II vs U/V, (2) bound Bonami-Beckner no Tipo I
// (3) "grau efetivo" de cada componente no grupo CRT
// Compile: g++ -O3 -march=native -o vh vaughan_hibrido.cpp -lm
#include <cstdio>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <algorithm>
using cd = std::complex<double>;
const double PI = acos(-1.0);
const int PRIMES[] = {2,3,5,7,11,13,17};
const int K_MAX = 7;

void compute_mu_lambda(int N, std::vector<int>& mu, std::vector<double>& lam) {
    mu.assign(N+1, 1); lam.assign(N+1, 0);
    std::vector<int> spf(N+1, 0);
    for (int i = 2; i <= N; i++)
        if (!spf[i]) for (int j = i; j <= N; j += i)
            if (!spf[j]) spf[j] = i;
    for (int i = 2; i <= N; i++) {
        int n = i, cnt = 0; bool sqf = true;
        while (n > 1) {
            int p = spf[n]; int e = 0;
            while (n%p==0) { n/=p; e++; }
            if (e > 1) { sqf = false; break; }
            cnt++;
        }
        mu[i] = sqf ? ((cnt%2==0)?1:-1) : 0;
        int p = spf[i], t = i; while(t%p==0) t/=p;
        if (t == 1) lam[i] = log((double)p);
    }
}

void decompose(int N, int U, int V, const std::vector<int>& mu,
               const std::vector<double>& lam,
               std::vector<double>& tI, std::vector<double>& tII) {
    tI.assign(N+1, 0); tII.assign(N+1, 0);
    // Type I_a
    for (int d = 1; d <= U; d++) {
        if (mu[d] == 0) continue;
        for (int n = d; n <= N; n += d)
            tI[n] += mu[d] * log((double)(n/d));
    }
    // Type I_b + Type II
    for (int d = U+1; d <= N; d++) {
        if (mu[d] == 0) continue;
        for (int e = 2; (long long)d*e <= N; e++) {
            if (lam[e] == 0.0) continue;
            double c = mu[d] * lam[e];
            long long de = (long long)d*e;
            bool small = (e <= V);
            for (long long f = 1; de*f <= N; f++) {
                if (small) tI[(int)(de*f)] += c;
                else       tII[(int)(de*f)] += c;
            }
        }
    }
}

int find_gen(int p) {
    if (p==2) return 1;
    int phi=p-1; std::vector<int> fs;
    int n=phi;
    for (int d=2;d*d<=n;d++) if(n%d==0){fs.push_back(d);while(n%d==0)n/=d;}
    if(n>1) fs.push_back(n);
    for (int g=2;g<p;g++){
        bool ok=true;
        for(int f:fs){long long pw=1;for(int i=0;i<phi/f;i++)pw=pw*g%p;if(pw==1){ok=false;break;}}
        if(ok) return g;
    }
    return -1;
}

double compute_Ck_for(int k, int dims[], long long strides[],
                      std::vector<int> dlogs[], std::vector<std::vector<cd>>& ct,
                      const std::vector<double>& weights, int N, long long phi_pk) {
    std::vector<cd> arr(phi_pk, 0);
    for (int n = 2; n <= N; n++) {
        if (weights[n] == 0.0) continue;
        bool cop = true; long long idx = 0;
        for (int i = 0; i < k; i++) {
            int r = n % PRIMES[i];
            if (r == 0) { cop = false; break; }
            idx += dlogs[i][r] * strides[i];
        }
        if (!cop) continue;
        arr[idx] += cd(weights[n], 0);
    }
    // DFT
    for (int dim = 0; dim < k; dim++) {
        int d = dims[dim]; long long stride = strides[dim], block = stride*d;
        for (long long base = 0; base < phi_pk; base++) {
            if ((base%block)/stride != 0) continue;
            long long fs = base - (base%block) + (base%stride);
            std::vector<cd> fiber(d);
            for (int j=0;j<d;j++) fiber[j] = arr[fs+j*stride];
            for (int j=0;j<d;j++){
                cd s(0,0);
                for (int r=0;r<d;r++) s += fiber[r]*ct[dim][j*d+r];
                arr[fs+j*stride] = s;
            }
        }
    }
    double mx=0,sm=0; long long cnt=0;
    for (long long i=1;i<phi_pk;i++){double sq=std::norm(arr[i]);sm+=sq;cnt++;if(sq>mx)mx=sq;}
    return (sm > 0) ? mx/(sm/cnt) : 0;
}

int main() {
    const int N = 50000;
    printf("=== CAMINHO HIBRIDO 2+4: Analise Aprofundada ===\n\n");
    
    std::vector<int> mu; std::vector<double> lam;
    compute_mu_lambda(N, mu, lam);
    
    // Setup character tables
    int dims[K_MAX]; std::vector<int> dlogs[K_MAX];
    std::vector<std::vector<cd>> ct(K_MAX);
    for (int i=0;i<K_MAX;i++){
        int p=PRIMES[i]; dims[i]=p-1;
        int g=find_gen(p);
        dlogs[i].assign(p,-1);
        if(p==2){dlogs[i][1]=0;}
        else{long long pw=1;for(int j=0;j<p-1;j++){dlogs[i][(int)pw]=j;pw=pw*g%p;}}
        int d=dims[i]; ct[i].resize(d*d);
        for(int j=0;j<d;j++) for(int r=0;r<d;r++)
            ct[i][j*d+r]=std::polar(1.0,2*PI*j*r/d);
    }
    
    // === TESTE 1: Transição I/II vs U para k=7 fixo ===
    printf("TESTE 1: Ratio Energia(I)/Energia(II) vs U/V para k=7\n");
    printf("| U=V  | E_I/E_II | C_k(I) | C_k(II) | C_k(Full) |\n");
    printf("|------|----------|--------|---------|----------|\n");
    
    int k7 = 7;
    long long phi7 = 1, strides7[K_MAX];
    for(int i=0;i<k7;i++) phi7*=dims[i];
    strides7[0]=1; for(int i=1;i<k7;i++) strides7[i]=strides7[i-1]*dims[i-1];
    
    int Us[] = {10, 15, 20, 30, 50, 75, 100, 150, 223};
    for (int U : Us) {
        std::vector<double> tI, tII;
        decompose(N, U, U, mu, lam, tI, tII);
        
        double eI=0, eII=0;
        for(int n=2;n<=N;n++){eI+=tI[n]*tI[n];eII+=tII[n]*tII[n];}
        
        double CkI = compute_Ck_for(k7,dims,strides7,dlogs,ct,tI,N,phi7);
        double CkII = (eII > 0) ? compute_Ck_for(k7,dims,strides7,dlogs,ct,tII,N,phi7) : 0;
        double CkF = compute_Ck_for(k7,dims,strides7,dlogs,ct,lam,N,phi7);
        
        printf("| %4d | %8.2f | %6.2f | %7.2f | %8.4f |\n",
               U, (eII>0)?eI/eII:999, CkI, CkII, CkF);
    }
    
    // === TESTE 2: C_k(TypeI) vs k — testar bound Bonami-Beckner ===
    printf("\nTESTE 2: C_k(TypeI) vs k — Bonami-Beckner preve C <= 9 para grau 1\n");
    printf("| k | C_k(Full) | C_k(I) U=N^1/3 | C_k(I) U=N^1/4 | BB bound |\n");
    printf("|---|-----------|-----------------|-----------------|----------|\n");
    
    int U3 = (int)cbrt((double)N);
    int U4 = (int)pow((double)N, 0.25);
    
    for (int k = 3; k <= K_MAX; k++) {
        long long phi_pk=1, str[K_MAX];
        for(int i=0;i<k;i++) phi_pk*=dims[i];
        str[0]=1; for(int i=1;i<k;i++) str[i]=str[i-1]*dims[i-1];
        
        std::vector<double> tI3, tII3, tI4, tII4;
        decompose(N, U3, U3, mu, lam, tI3, tII3);
        decompose(N, U4, U4, mu, lam, tI4, tII4);
        
        double CkF = compute_Ck_for(k,dims,str,dlogs,ct,lam,N,phi_pk);
        double CkI3 = compute_Ck_for(k,dims,str,dlogs,ct,tI3,N,phi_pk);
        double CkI4 = compute_Ck_for(k,dims,str,dlogs,ct,tI4,N,phi_pk);
        
        printf("| %d |   %7.4f |         %7.4f |         %7.4f |     9.00 |\n",
               k, CkF, CkI3, CkI4);
    }
    
    // === TESTE 3: Variância por dimensão CRT ===
    printf("\nTESTE 3: Contribuicao de cada dimensao CRT para C_7\n");
    printf("(Mede quanto cada primo p_i contribui para a concentracao)\n\n");
    
    // For k=7, measure the "marginal" C_k when projecting onto each dimension
    std::vector<double> tI_best, tII_best;
    decompose(N, U3, U3, mu, lam, tI_best, tII_best);
    
    printf("| Dim i | p_i | phi(p_i) | max|S_i|^2/avg  | Contribuicao |\n");
    printf("|-------|-----|----------|------------------|-------------|\n");
    
    for (int dim = 0; dim < k7; dim++) {
        int p = PRIMES[dim], d = dims[dim];
        std::vector<cd> proj(d, 0);
        for (int n = 2; n <= N; n++) {
            if (lam[n] == 0.0) continue;
            int r = n % p;
            if (r == 0) continue;
            proj[dlogs[dim][r]] += cd(lam[n], 0);
        }
        // 1D DFT
        std::vector<cd> spec(d);
        for (int j = 0; j < d; j++) {
            cd s(0,0);
            for (int r = 0; r < d; r++)
                s += proj[r] * ct[dim][j*d+r];
            spec[j] = s;
        }
        double mx=0, sm=0; int cnt=0;
        for (int j = 1; j < d; j++) { // skip trivial
            double sq = std::norm(spec[j]);
            sm += sq; cnt++;
            if (sq > mx) mx = sq;
        }
        double Ci = (cnt>0 && sm>0) ? mx/(sm/cnt) : 0;
        printf("|   %d   |  %2d |    %4d  |      %10.4f  |   %6.2f%%   |\n",
               dim, p, d, Ci, 100.0*Ci/d);
    }
    
    printf("\nCONCLUSAO:\n");
    printf("Se C_k(TypeI) <= 9 para todo k: Bonami-Beckner de grau 1 aplicavel.\n");
    printf("Se contribuicao por dimensao ~ 1/phi(p): independencia CRT confirmada.\n");
    
    return 0;
}
