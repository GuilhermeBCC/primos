#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
using namespace std;
using i64=long long;
int main(){
    const i64 LIMIT=100000000LL;
    vector<bool> is_p(LIMIT+1,true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++) if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;
    
    auto disp=[&](i64 H,i64 lo,i64 hi)->double{
        int nw=min((int)((hi-lo)/H),30000);if(nw<30)return -1;
        double mean=0;vector<int>c(nw);
        for(int i=0;i<nw;i++){i64 a=lo+(i64)i*H,b=a+H;int ct=0;
            for(i64 n=max(a,(i64)2);n<b&&n<=LIMIT;n++)if(is_p[n])ct++;c[i]=ct;mean+=ct;}
        mean/=nw;if(mean<1)return -1;double v=0;for(auto x:c)v+=(x-mean)*(x-mean);v/=nw;return v/mean;};
    
    printf("TESTE DEFINITIVO: dispersão por faixa de X\n\n");
    printf("%-18s","H");
    printf("%-10s","[0,10M]");
    printf("%-10s","[10M,30M]");
    printf("%-10s","[30M,60M]");
    printf("%-10s","[60M,100M]");
    printf("%-10s\n","[0,100M]");
    
    int Hs[]={210,500,1000,2000,2310,5000,10000,30000,50000};
    for(int h:Hs){
        printf("H=%-16d",h);
        printf("%-10.4f",disp(h,0,10000000));
        printf("%-10.4f",disp(h,10000000,30000000));
        printf("%-10.4f",disp(h,30000000,60000000));
        printf("%-10.4f",disp(h,60000000,100000000));
        printf("%-10.4f\n",disp(h,0,100000000));
    }
    printf("\nSe disp<1 em TODAS as faixas individuais mas >1 na mistura,\n");
    printf("então a transição é artefato de MISTURA DE ESCALAS (Simpson).\n");
    return 0;
}
