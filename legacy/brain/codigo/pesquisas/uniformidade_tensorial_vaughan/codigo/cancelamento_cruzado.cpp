// cancelamento_cruzado.cpp — Formalização computacional do cancelamento I-II
// Testa: (1) Padrão de interferência S_I(chi) vs S_II(chi) por caractere
//        (2) Bound rigoroso via triangle inequality ponderada
//        (3) Verificação da correlação espectral negativa
// Compile: g++ -O3 -march=native -o cc cancelamento_cruzado.cpp -lm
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
        while (n > 1) { int p=spf[n]; int e=0; while(n%p==0){n/=p;e++;} if(e>1){sqf=false;break;} cnt++; }
        mu[i] = sqf ? ((cnt%2==0)?1:-1) : 0;
        int p=spf[i],t=i; while(t%p==0) t/=p;
        if (t==1) lam[i]=log((double)p);
    }
}

void decompose(int N, int U, int V, const std::vector<int>& mu,
               const std::vector<double>& lam,
               std::vector<double>& tI, std::vector<double>& tII) {
    tI.assign(N+1, 0); tII.assign(N+1, 0);
    for (int d = 1; d <= U; d++) {
        if (!mu[d]) continue;
        for (int n = d; n <= N; n += d) tI[n] += mu[d]*log((double)(n/d));
    }
    for (int d = U+1; d <= N; d++) {
        if (!mu[d]) continue;
        for (int e = 2; (long long)d*e <= N; e++) {
            if (lam[e]==0) continue;
            double c = mu[d]*lam[e]; long long de=(long long)d*e;
            for (long long f=1; de*f<=N; f++) {
                if (e<=V) tI[(int)(de*f)]+=c; else tII[(int)(de*f)]+=c;
            }
        }
    }
}

int find_gen(int p) {
    if(p==2) return 1; int phi=p-1; std::vector<int> fs; int n=phi;
    for(int d=2;d*d<=n;d++) if(n%d==0){fs.push_back(d);while(n%d==0)n/=d;}
    if(n>1) fs.push_back(n);
    for(int g=2;g<p;g++){bool ok=true;
        for(int f:fs){long long pw=1;for(int i=0;i<phi/f;i++)pw=pw*g%p;if(pw==1){ok=false;break;}}
        if(ok) return g;} return -1;
}

int main() {
    const int N = 50000;
    printf("=== FORMALIZACAO DO CANCELAMENTO CRUZADO ===\n\n");
    
    std::vector<int> mu; std::vector<double> lam;
    compute_mu_lambda(N, mu, lam);
    
    int dims[K_MAX]; std::vector<int> dlogs[K_MAX];
    std::vector<std::vector<cd>> ct(K_MAX);
    for (int i=0;i<K_MAX;i++){
        int p=PRIMES[i]; dims[i]=p-1; int g=find_gen(p);
        dlogs[i].assign(p,-1);
        if(p==2){dlogs[i][1]=0;}
        else{long long pw=1;for(int j=0;j<p-1;j++){dlogs[i][(int)pw]=j;pw=pw*g%p;}}
        int d=dims[i]; ct[i].resize(d*d);
        for(int j=0;j<d;j++) for(int r=0;r<d;r++) ct[i][j*d+r]=std::polar(1.0,2*PI*j*r/d);
    }
    
    for (int k = 5; k <= K_MAX; k++) {
        printf("--- k = %d ---\n", k);
        long long phi_pk=1, str[K_MAX];
        for(int i=0;i<k;i++) phi_pk*=dims[i];
        str[0]=1; for(int i=1;i<k;i++) str[i]=str[i-1]*dims[i-1];
        
        int U = (int)pow((double)N, 0.25); // N^{1/4}
        std::vector<double> tI, tII;
        decompose(N, U, U, mu, lam, tI, tII);
        
        // Build spectral arrays
        std::vector<cd> sF(phi_pk,0), sI(phi_pk,0), sII(phi_pk,0);
        for (int n=2;n<=N;n++){
            bool cop=true; long long idx=0;
            for(int i=0;i<k;i++){int r=n%PRIMES[i];if(r==0){cop=false;break;}idx+=dlogs[i][r]*str[i];}
            if(!cop) continue;
            sF[idx]+=cd(lam[n],0); sI[idx]+=cd(tI[n],0); sII[idx]+=cd(tII[n],0);
        }
        // DFT
        auto do_dft=[&](std::vector<cd>& a){
            for(int dim=0;dim<k;dim++){int d=dims[dim];long long s=str[dim],b=s*d;
                for(long long base=0;base<phi_pk;base++){
                    if((base%b)/s!=0) continue;
                    long long fs=base-(base%b)+(base%s);
                    std::vector<cd> fiber(d);
                    for(int j=0;j<d;j++) fiber[j]=a[fs+j*s];
                    for(int j=0;j<d;j++){cd ss(0,0);for(int r=0;r<d;r++)ss+=fiber[r]*ct[dim][j*d+r];a[fs+j*s]=ss;}
                }
            }
        };
        do_dft(sF); do_dft(sI); do_dft(sII);
        
        // Analysis 1: Spectral correlation
        double E_F=0, E_I=0, E_II=0;
        cd cross(0,0);
        for(long long i=1;i<phi_pk;i++){
            E_F+=std::norm(sF[i]); E_I+=std::norm(sI[i]); E_II+=std::norm(sII[i]);
            cross += sI[i]*std::conj(sII[i]);
        }
        double rho = cross.real() / sqrt(E_I * E_II);
        printf("  Correlacao espectral rho(I,II) = %.4f\n", rho);
        printf("  E_I=%.0f, E_II=%.0f, Re<I,II>=%.0f\n", E_I, E_II, cross.real());
        printf("  Verificacao: E_I+E_II+2Re<I,II> = %.0f vs E_F = %.0f\n",
               E_I+E_II+2*cross.real(), E_F);
        
        // Analysis 2: Per-character interference pattern
        // Find chi* that maximizes |S_Full(chi*)|
        long long chi_max = 1;
        double max_full = 0;
        for(long long i=1;i<phi_pk;i++){
            double sq=std::norm(sF[i]);
            if(sq>max_full){max_full=sq;chi_max=i;}
        }
        
        // Angle between S_I and S_II at chi_max
        double angle_at_max = std::arg(sI[chi_max]) - std::arg(sII[chi_max]);
        angle_at_max = fmod(angle_at_max + 3*PI, 2*PI) - PI; // normalize to [-pi,pi]
        
        printf("  No chi* maximo: |S_F|=%.1f, |S_I|=%.1f, |S_II|=%.1f\n",
               sqrt(max_full), std::abs(sI[chi_max]), std::abs(sII[chi_max]));
        printf("  Angulo entre S_I e S_II em chi*: %.1f graus\n", angle_at_max*180/PI);
        
        // Analysis 3: Histogram of angles
        int bins[6] = {}; // [0-30, 30-60, 60-90, 90-120, 120-150, 150-180]
        int n_significant = 0;
        for(long long i=1;i<phi_pk;i++){
            if(std::abs(sI[i]) < 1 || std::abs(sII[i]) < 1) continue;
            double a = fabs(std::arg(sI[i]) - std::arg(sII[i]));
            if(a > PI) a = 2*PI - a;
            int bin = (int)(a * 6 / PI);
            if(bin >= 6) bin = 5;
            bins[bin]++;
            n_significant++;
        }
        printf("  Distribuicao de angulos I-II (%d caracteres significativos):\n", n_significant);
        printf("    [0-30]: %5.1f%%  [30-60]: %5.1f%%  [60-90]: %5.1f%%\n",
               100.0*bins[0]/n_significant, 100.0*bins[1]/n_significant, 100.0*bins[2]/n_significant);
        printf("    [90-120]:%5.1f%%  [120-150]:%5.1f%%  [150-180]:%5.1f%%\n",
               100.0*bins[3]/n_significant, 100.0*bins[4]/n_significant, 100.0*bins[5]/n_significant);
        
        // Analysis 4: Rigorous bound via triangle inequality
        // C_k(f+g) <= (sqrt(max|f|^2) + sqrt(max|g|^2))^2 / avg|f+g|^2
        double max_I=0, max_II=0;
        for(long long i=1;i<phi_pk;i++){
            double si=std::norm(sI[i]),sii=std::norm(sII[i]);
            if(si>max_I) max_I=si; if(sii>max_II) max_II=sii;
        }
        double bound_triangle = pow(sqrt(max_I)+sqrt(max_II), 2) / (E_F/(phi_pk-1));
        double avg_F = E_F/(phi_pk-1);
        
        // Weighted bound: C_k(f+g) <= 2(r*C_I + C_II)/(r+1) where r = E_I/E_II
        double r = E_I/E_II;
        double C_I = max_I / (E_I/(phi_pk-1));
        double C_II = (E_II>0) ? max_II/(E_II/(phi_pk-1)) : 0;
        double C_F = max_full / avg_F;
        double bound_weighted = 2*(r*C_I + C_II)/(r+1);
        
        // Destructive interference bound: uses rho < 0
        // |S_F|^2 = |S_I|^2 + |S_II|^2 + 2Re(S_I*conj(S_II))
        // max|S_F|^2 <= max|S_I|^2 + max|S_II|^2 + 2*max(Re(S_I*conj(S_II)))
        // If rho < 0 uniformly: max(Re(S_I*S_II*)) <= 0, so max|S_F|^2 <= max|S_I|^2+max|S_II|^2
        // This gives: C_k(F) <= (max_I + max_II)/avg_F
        double bound_destructive = (max_I + max_II) / avg_F;
        
        printf("\n  BOUNDS sobre C_k:\n");
        printf("    C_k medido:                %.4f\n", C_F);
        printf("    Triangle (sqrt+sqrt)^2:    %.4f\n", bound_triangle);
        printf("    Ponderado 2(rA+B)/(r+1):   %.4f  (r=%.1f)\n", bound_weighted, r);
        printf("    Se interf. destrutiva:     %.4f\n", bound_destructive);
        printf("    C_k(I)=%.2f, C_k(II)=%.2f\n\n", C_I, C_II);
    }
    
    printf("=== TEOREMA PROPOSTO ===\n");
    printf("Se f,g: G -> C com correlacao espectral rho < 0, entao:\n");
    printf("  C(f+g) <= (max|f_hat|^2 + max|g_hat|^2) / avg|f_hat+g_hat|^2\n");
    printf("         <= (C(f)*avg|f|^2 + C(g)*avg|g|^2) / (avg|f|^2+avg|g|^2+2*rho*sqrt(...))\n");
    printf("Se rho ~ -1 (forte destruicao): denominador cresce, C(f+g) cai.\n");
    
    return 0;
}
