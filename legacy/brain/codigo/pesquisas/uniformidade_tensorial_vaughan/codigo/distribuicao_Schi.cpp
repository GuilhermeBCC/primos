// distribuicao_Schi.cpp — Analisa a distribuição de |S(chi)|^2
// Testa: (1) normalidade das partes Re/Im, (2) fit chi-quadrado,
// (3) graus de liberdade efetivos, (4) previsão de max/avg via EVT
// Compile: g++ -O3 -march=native -o ds distribuicao_Schi.cpp -lm
#include <cstdio>
#include <cmath>
#include <cstring>
#include <complex>
#include <vector>
#include <algorithm>
#include <chrono>
using cd = std::complex<double>;
const double PI = acos(-1.0);
const int PRIMES[] = {2,3,5,7,11,13,17,19,23};
const int K_TEST = 9;
const long long MAX_INNER = 2000000LL;

void build_lambda(int N, std::vector<double>& lam) {
    lam.assign(N+1, 0.0);
    std::vector<int> mp(N+1, 0);
    for(int i=2;(long long)i*i<=N;i++) if(!mp[i]) for(int j=i*i;j<=N;j+=i) if(!mp[j]) mp[j]=i;
    for(int i=2;i<=N;i++){if(!mp[i])mp[i]=i;int t=i,p=mp[i];while(t%p==0)t/=p;if(t==1)lam[i]=log((double)p);}
}

int find_gen(int p){
    if(p==2)return 1;int phi=p-1;std::vector<int>fs;int n=phi;
    for(int d=2;d*d<=n;d++)if(n%d==0){fs.push_back(d);while(n%d==0)n/=d;}
    if(n>1)fs.push_back(n);
    for(int g=2;g<p;g++){bool ok=true;for(int f:fs){long long pw=1;for(int i=0;i<phi/f;i++)pw=pw*g%p;if(pw==1){ok=false;break;}}if(ok)return g;}return-1;
}

int main() {
    auto t0 = std::chrono::high_resolution_clock::now();
    const int N = 50000;
    printf("=== DISTRIBUICAO DE |S(chi)|^2 ===\n");
    printf("N=%d\n\n", N);
    
    std::vector<double> lam; build_lambda(N, lam);
    int dims[K_TEST]; std::vector<int> dlogs[K_TEST]; std::vector<std::vector<cd>> ct(K_TEST);
    for(int i=0;i<K_TEST;i++){
        int p=PRIMES[i];dims[i]=p-1;int g=find_gen(p);
        dlogs[i].assign(p,-1);
        if(p==2){dlogs[i][1]=0;}else{long long pw=1;for(int j=0;j<p-1;j++){dlogs[i][(int)pw]=j;pw=pw*g%p;}}
        int d=dims[i];ct[i].resize(d*d);
        for(int j=0;j<d;j++)for(int r=0;r<d;r++)ct[i][j*d+r]=std::polar(1.0,2*PI*j*r/d);
    }
    
    struct NData { int idx[K_TEST]; double w; };
    
    printf("| k | phi(q)    | nu_eff | mean   | var    | skew   | kurt   | C_k   | EVT_pred | Status    |\n");
    printf("|---|-----------|--------|--------|--------|--------|--------|-------|----------|----------|\n");
    
    for (int k = 3; k <= K_TEST; k++) {
        auto tk0 = std::chrono::high_resolution_clock::now();
        long long phi_pk = 1;
        for(int i=0;i<k;i++) phi_pk *= dims[i];
        
        std::vector<NData> ndata;
        for(int n=2;n<=N;n++){
            if(lam[n]==0)continue;bool cop=true;NData nd;nd.w=lam[n];
            for(int i=0;i<k;i++){int r=n%PRIMES[i];if(r==0){cop=false;break;}nd.idx[i]=dlogs[i][r];if(nd.idx[i]<0){cop=false;break;}}
            if(cop)ndata.push_back(nd);
        }
        
        int inner_k=k;long long inner_size=phi_pk;
        while(inner_size>MAX_INNER&&inner_k>1){inner_k--;inner_size=1;for(int i=0;i<inner_k;i++)inner_size*=dims[i];}
        int outer_k=k-inner_k;long long outer_size=1;
        for(int i=inner_k;i<k;i++)outer_size*=dims[i];
        
        std::vector<long long> strides(inner_k);
        if(inner_k>0){strides[0]=1;for(int i=1;i<inner_k;i++)strides[i]=strides[i-1]*dims[i-1];}
        
        // Collect ALL |S(chi)|^2 values
        std::vector<double> sq_values;
        sq_values.reserve(phi_pk);
        std::vector<double> re_values, im_values;
        
        std::vector<cd> arr(inner_size);
        for(long long oidx=0;oidx<outer_size;oidx++){
            int outer_j[K_TEST];
            {long long tmp=oidx;for(int oi=0;oi<outer_k;oi++){outer_j[oi]=tmp%dims[inner_k+oi];tmp/=dims[inner_k+oi];}}
            memset(arr.data(),0,inner_size*sizeof(cd));
            for(size_t ni=0;ni<ndata.size();ni++){
                const auto&nd=ndata[ni];cd phase(1,0);
                for(int oi=0;oi<outer_k;oi++){int di=inner_k+oi,d=dims[di];phase*=ct[di][outer_j[oi]*d+nd.idx[di]];}
                long long ii=0;for(int i=0;i<inner_k;i++)ii+=nd.idx[i]*strides[i];
                arr[ii]+=cd(nd.w,0)*phase;
            }
            for(int dim=0;dim<inner_k;dim++){int d=dims[dim];long long s=strides[dim],b=s*d;
                for(long long base=0;base<inner_size;base++){
                    if((base%b)/s!=0)continue;long long fs=base-(base%b)+(base%s);
                    std::vector<cd>fiber(d);for(int j=0;j<d;j++)fiber[j]=arr[fs+j*s];
                    for(int j=0;j<d;j++){cd ss(0,0);for(int r=0;r<d;r++)ss+=fiber[r]*ct[dim][j*d+r];arr[fs+j*s]=ss;}
                }
            }
            bool outer_triv=true;
            for(int oi=0;oi<outer_k;oi++)if(outer_j[oi]!=0){outer_triv=false;break;}
            for(long long i=0;i<inner_size;i++){
                if(outer_triv&&i==0)continue;
                sq_values.push_back(std::norm(arr[i]));
                re_values.push_back(arr[i].real());
                im_values.push_back(arr[i].imag());
            }
            if(outer_size>100&&(oidx+1)%(outer_size/10)==0)
                fprintf(stderr,"\r  k=%d: %lld/%lld",k,oidx+1,outer_size);
        }
        if(outer_size>100) fprintf(stderr,"\r                         \r");
        
        long long M = sq_values.size();
        
        // Compute statistics of |S|^2
        double sum1=0,sum2=0,sum3=0,sum4=0,maxval=0;
        for(auto v:sq_values){sum1+=v;if(v>maxval)maxval=v;}
        double mean=sum1/M;
        for(auto v:sq_values){double d=v-mean;sum2+=d*d;sum3+=d*d*d;sum4+=d*d*d*d;}
        double var=sum2/M;
        double skew=sum3/M/pow(var,1.5);
        double kurt=sum4/M/(var*var)-3; // excess kurtosis
        double Ck = maxval/mean;
        
        // Chi-squared with nu degrees of freedom has:
        // mean = nu*sigma^2, var = 2*nu*sigma^4
        // So: var/mean^2 = 2/nu => nu = 2*mean^2/var
        double nu_eff = 2.0 * mean * mean / var;
        
        // For chi^2(nu): skew = 2*sqrt(2/nu), kurt = 12/nu
        double chi2_skew = 2.0*sqrt(2.0/nu_eff);
        double chi2_kurt = 12.0/nu_eff;
        
        // EVT prediction: max of M iid chi^2(nu) variables
        // max ~ nu*(1 + sqrt(8*log(M)/nu) + 2*log(M)/nu)
        // C_k_pred = max/mean = 1 + sqrt(8*log(M)/nu) + 2*log(M)/nu
        double logM = log((double)M);
        double Ck_evt = 1.0 + sqrt(8.0*logM/nu_eff) + 2.0*logM/nu_eff;
        
        printf("| %d | %9lld | %6.1f | %6.0f | %.1e | %6.3f | %6.3f | %5.2f | %8.2f | ",
               k, phi_pk, nu_eff, mean, var, skew, kurt, Ck, Ck_evt);
        
        // Check if chi^2 is good fit
        bool skew_ok = fabs(skew - chi2_skew) < 0.5;
        bool kurt_ok = fabs(kurt - chi2_kurt) < 2.0;
        
        if (skew_ok && kurt_ok) printf("chi2(%.0f) ", nu_eff);
        else printf("NOT chi2 ");
        
        // Also check: is it exponential (nu=2)?
        if (fabs(nu_eff - 2.0) < 0.5) printf("~Exp");
        printf("|\n");
        
        // Print detailed distribution info for k=7
        if (k == 7) {
            printf("\n  Detalhes k=7 (M=%lld caracteres):\n", M);
            printf("  chi^2(%.1f) previsto: skew=%.3f, kurt=%.3f\n", nu_eff, chi2_skew, chi2_kurt);
            printf("  Medido:              skew=%.3f, kurt=%.3f\n", skew, kurt);
            
            // Histogram (normalized)
            int nbins = 20;
            double binw = maxval / nbins;
            std::vector<int> hist(nbins, 0);
            for(auto v:sq_values){int b=std::min((int)(v/binw),nbins-1);hist[b]++;}
            printf("  Histograma |S|^2 (normalizado):\n");
            int maxh = *std::max_element(hist.begin(), hist.end());
            for(int i=0;i<nbins;i++){
                int bar = 40 * hist[i] / maxh;
                printf("  [%6.0f-%6.0f] %6d ", i*binw, (i+1)*binw, hist[i]);
                for(int j=0;j<bar;j++) printf("#");
                printf("\n");
            }
            
            // Re/Im statistics (should be Gaussian if chi^2 applies)
            double re_m=0,im_m=0;
            for(auto v:re_values) re_m+=v;
            for(auto v:im_values) im_m+=v;
            re_m/=M; im_m/=M;
            double re_v=0,im_v=0;
            for(auto v:re_values) re_v+=(v-re_m)*(v-re_m);
            for(auto v:im_values) im_v+=(v-im_m)*(v-im_m);
            re_v/=M; im_v/=M;
            double re_s=0,im_s=0,re_k4=0,im_k4=0;
            for(auto v:re_values){double d=v-re_m;re_s+=d*d*d;re_k4+=d*d*d*d;}
            for(auto v:im_values){double d=v-im_m;im_s+=d*d*d;im_k4+=d*d*d*d;}
            re_s=re_s/M/pow(re_v,1.5); im_s=im_s/M/pow(im_v,1.5);
            re_k4=re_k4/M/(re_v*re_v)-3; im_k4=im_k4/M/(im_v*im_v)-3;
            printf("  Re(S): mean=%.1f, std=%.1f, skew=%.3f, kurt=%.3f (Gauss: 0, 0)\n",
                   re_m, sqrt(re_v), re_s, re_k4);
            printf("  Im(S): mean=%.1f, std=%.1f, skew=%.3f, kurt=%.3f (Gauss: 0, 0)\n\n",
                   im_m, sqrt(im_v), im_s, im_k4);
        }
    }
    
    printf("\nINTERPRETACAO:\n");
    printf("- Se |S(chi)|^2 ~ chi^2(nu): max/avg ~ 1 + sqrt(8*log(M)/nu) + 2*log(M)/nu\n");
    printf("- Para M = phi(q) e nu efetivo:\n");
    printf("  log(phi(q)) ~ sum log(p-1) ~ k*log(k)  [Mertens]\n");
    printf("  Se nu ~ c*k: C_k ~ 1 + sqrt(k*log(k)/k) + k*log(k)/k = O(log k)\n");
    printf("  Se nu ~ c: C_k ~ 1 + sqrt(k*log(k)) + k*log(k) = O(k*log k)\n");
    
    auto t1 = std::chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f s\n", std::chrono::duration<double>(t1-t0).count());
    return 0;
}
