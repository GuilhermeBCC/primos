// cancelamento_full.cpp — Cancelamento cruzado com DFT COMPLETA (slicing correto)
// Integra o mecanismo de slicing do ck_k11_v2.cpp com a análise de Vaughan
// Compile: g++ -O3 -march=native -o cf cancelamento_full.cpp -lm
#include <cstdio>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <chrono>
using cd = std::complex<double>;
const double PI = acos(-1.0);
const int PRIMES[] = {2,3,5,7,11,13,17,19,23};
const int K_TEST = 9;
const long long MAX_INNER = 2000000LL;

void build_lambda(int N, std::vector<double>& lam) {
    lam.assign(N+1, 0.0);
    std::vector<int> mp(N+1, 0);
    for (int i=2;(long long)i*i<=N;i++) if(!mp[i]) for(int j=i*i;j<=N;j+=i) if(!mp[j]) mp[j]=i;
    for (int i=2;i<=N;i++){if(!mp[i])mp[i]=i;int t=i,p=mp[i];while(t%p==0)t/=p;if(t==1)lam[i]=log((double)p);}
}

void compute_mu(int N, std::vector<int>& mu) {
    mu.assign(N+1, 1);
    std::vector<int> spf(N+1, 0);
    for(int i=2;i<=N;i++) if(!spf[i]) for(int j=i;j<=N;j+=i) if(!spf[j]) spf[j]=i;
    for(int i=2;i<=N;i++){
        int n=i,cnt=0;bool sqf=true;
        while(n>1){int p=spf[n];int e=0;while(n%p==0){n/=p;e++;}if(e>1){sqf=false;break;}cnt++;}
        mu[i]=sqf?((cnt%2==0)?1:-1):0;
    }
}

void decompose(int N, int U, const std::vector<int>& mu,
               const std::vector<double>& lam,
               std::vector<double>& tI, std::vector<double>& tII) {
    tI.assign(N+1,0); tII.assign(N+1,0);
    for(int d=1;d<=U;d++){if(!mu[d])continue;for(int n=d;n<=N;n+=d)tI[n]+=mu[d]*log((double)(n/d));}
    for(int d=U+1;d<=N;d++){if(!mu[d])continue;
        for(int e=2;(long long)d*e<=N;e++){if(lam[e]==0)continue;
            double c=mu[d]*lam[e];long long de=(long long)d*e;
            for(long long f=1;de*f<=N;f++){if(e<=U)tI[(int)(de*f)]+=c;else tII[(int)(de*f)]+=c;}}}
}

int find_gen(int p){
    if(p==2) return 1; int phi=p-1; std::vector<int> fs; int n=phi;
    for(int d=2;d*d<=n;d++) if(n%d==0){fs.push_back(d);while(n%d==0)n/=d;}
    if(n>1) fs.push_back(n);
    for(int g=2;g<p;g++){bool ok=true;
        for(int f:fs){long long pw=1;for(int i=0;i<phi/f;i++)pw=pw*g%p;if(pw==1){ok=false;break;}}
        if(ok) return g;} return -1;
}

int main() {
    auto t0 = std::chrono::high_resolution_clock::now();
    const int N = 50000;
    int U = (int)pow((double)N, 0.25);
    
    printf("=== CANCELAMENTO CRUZADO — DFT COMPLETA k=3..%d ===\n", K_TEST);
    printf("N=%d, U=V=%d (N^{1/4})\n\n", N, U);
    
    std::vector<double> lam; build_lambda(N, lam);
    std::vector<int> mu; compute_mu(N, mu);
    std::vector<double> tI, tII;
    decompose(N, U, mu, lam, tI, tII);
    
    // Verify
    double err=0; for(int n=2;n<=N;n++){double e=fabs(tI[n]+tII[n]-lam[n]);if(e>err)err=e;}
    printf("Verificacao: max|I+II-Lambda| = %.1e\n\n", err);
    
    // Setup
    int dims[K_TEST]; std::vector<int> dlogs[K_TEST]; std::vector<std::vector<cd>> ct(K_TEST);
    for(int i=0;i<K_TEST;i++){
        int p=PRIMES[i];dims[i]=p-1;int g=find_gen(p);
        dlogs[i].assign(p,-1);
        if(p==2){dlogs[i][1]=0;}
        else{long long pw=1;for(int j=0;j<p-1;j++){dlogs[i][(int)pw]=j;pw=pw*g%p;}}
        int d=dims[i];ct[i].resize(d*d);
        for(int j=0;j<d;j++) for(int r=0;r<d;r++) ct[i][j*d+r]=std::polar(1.0,2*PI*j*r/d);
    }
    
    struct NData { int idx[K_TEST]; double w_lam, w_I, w_II; };
    
    printf("| k | rho(I,II) | r=E_I/E_II | C_k(F) | C_k(I) | C_k(II) | %%150-180 | tempo |\n");
    printf("|---|-----------|------------|--------|--------|---------|----------|-------|\n");
    
    for (int k = 3; k <= K_TEST; k++) {
        auto tk0 = std::chrono::high_resolution_clock::now();
        
        long long phi_pk = 1;
        for(int i=0;i<k;i++) phi_pk *= dims[i];
        
        // Build ndata
        std::vector<NData> ndata;
        for(int n=2;n<=N;n++){
            if(lam[n]==0 && tI[n]==0 && tII[n]==0) continue;
            bool cop=true; NData nd;
            nd.w_lam=lam[n]; nd.w_I=tI[n]; nd.w_II=tII[n];
            for(int i=0;i<k;i++){int r=n%PRIMES[i];if(r==0){cop=false;break;}nd.idx[i]=dlogs[i][r];if(nd.idx[i]<0){cop=false;break;}}
            if(cop) ndata.push_back(nd);
        }
        
        // Determine inner/outer split (same as ck_k11_v2)
        int inner_k = k;
        long long inner_size = phi_pk;
        while(inner_size > MAX_INNER && inner_k > 1){inner_k--;inner_size=1;for(int i=0;i<inner_k;i++)inner_size*=dims[i];}
        int outer_k = k - inner_k;
        long long outer_size = 1;
        for(int i=inner_k;i<k;i++) outer_size *= dims[i];
        
        std::vector<long long> strides(inner_k);
        if(inner_k>0){strides[0]=1;for(int i=1;i<inner_k;i++)strides[i]=strides[i-1]*dims[i-1];}
        
        // Accumulators
        double max_F=0, max_I=0, max_II=0, sum_F=0, sum_I=0, sum_II=0;
        cd sum_cross(0,0); long long cnt=0;
        int angle_bins[6] = {}; int n_sig = 0;
        
        std::vector<cd> aF(inner_size), aI(inner_size), aII(inner_size);
        
        for(long long oidx = 0; oidx < outer_size; oidx++) {
            int outer_j[K_TEST];
            {long long tmp=oidx;for(int oi=0;oi<outer_k;oi++){outer_j[oi]=tmp%dims[inner_k+oi];tmp/=dims[inner_k+oi];}}
            
            memset(aF.data(), 0, inner_size*sizeof(cd));
            memset(aI.data(), 0, inner_size*sizeof(cd));
            memset(aII.data(), 0, inner_size*sizeof(cd));
            
            for(size_t ni=0;ni<ndata.size();ni++){
                const auto& nd = ndata[ni];
                cd phase(1,0);
                for(int oi=0;oi<outer_k;oi++){
                    int di=inner_k+oi, d=dims[di];
                    phase *= ct[di][outer_j[oi]*d+nd.idx[di]];
                }
                long long ii=0;
                for(int i=0;i<inner_k;i++) ii+=nd.idx[i]*strides[i];
                aF[ii] += cd(nd.w_lam,0) * phase;
                aI[ii] += cd(nd.w_I,0) * phase;
                aII[ii] += cd(nd.w_II,0) * phase;
            }
            
            // DFT inner dims
            auto do_dft=[&](std::vector<cd>& a){
                for(int dim=0;dim<inner_k;dim++){int d=dims[dim];long long s=strides[dim],b=s*d;
                    for(long long base=0;base<inner_size;base++){
                        if((base%b)/s!=0)continue;
                        long long fs=base-(base%b)+(base%s);
                        std::vector<cd> fiber(d);
                        for(int j=0;j<d;j++) fiber[j]=a[fs+j*s];
                        for(int j=0;j<d;j++){cd ss(0,0);for(int r=0;r<d;r++)ss+=fiber[r]*ct[dim][j*d+r];a[fs+j*s]=ss;}
                    }
                }
            };
            do_dft(aF); do_dft(aI); do_dft(aII);
            
            bool outer_triv=true;
            for(int oi=0;oi<outer_k;oi++) if(outer_j[oi]!=0){outer_triv=false;break;}
            
            for(long long i=0;i<inner_size;i++){
                if(outer_triv && i==0) continue; // skip chi_0
                double sqF=std::norm(aF[i]), sqI=std::norm(aI[i]), sqII=std::norm(aII[i]);
                sum_F+=sqF; sum_I+=sqI; sum_II+=sqII;
                sum_cross += aI[i]*std::conj(aII[i]);
                if(sqF>max_F) max_F=sqF;
                if(sqI>max_I) max_I=sqI;
                if(sqII>max_II) max_II=sqII;
                cnt++;
                if(std::abs(aI[i])>1 && std::abs(aII[i])>1){
                    double a=fabs(std::arg(aI[i])-std::arg(aII[i]));
                    if(a>PI) a=2*PI-a;
                    int bin=std::min((int)(a*6/PI),5);
                    angle_bins[bin]++; n_sig++;
                }
            }
            
            if(outer_size>100 && (oidx+1)%(outer_size/20)==0)
                fprintf(stderr,"\r  k=%d: %lld/%lld (%.0f%%)",k,oidx+1,outer_size,100.0*(oidx+1)/outer_size);
        }
        if(outer_size>100) fprintf(stderr,"\r                                    \r");
        
        double rho = sum_cross.real()/sqrt(sum_I*sum_II);
        double r = sum_I/sum_II;
        double Ck_F = max_F/(sum_F/cnt);
        double Ck_I = max_I/(sum_I/cnt);
        double Ck_II = (sum_II>0) ? max_II/(sum_II/cnt) : 0;
        double pct_dest = (n_sig>0) ? 100.0*angle_bins[5]/n_sig : 0;
        
        auto tk1 = std::chrono::high_resolution_clock::now();
        double dt = std::chrono::duration<double>(tk1-tk0).count();
        
        printf("| %d | %9.4f | %10.2f | %6.4f | %6.4f | %7.4f | %6.1f%%  | %5.1fs |\n",
               k, rho, r, Ck_F, Ck_I, Ck_II, pct_dest, dt);
        fflush(stdout);
    }
    
    auto t1 = std::chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f s\n", std::chrono::duration<double>(t1-t0).count());
    return 0;
}
