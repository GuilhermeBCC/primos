// ===== T-249 comp-main.cpp (fragmento, concatenado por gera-copias.js; nao compila sozinho) =====
// Driver de comparacao: para todo primo p <= MAXP_VAL calcula a_p pelas cinco variantes de compute_ap
// (orig, guarda, corn, guardacorn, v2) e acumula, por variante: S2 = soma a_p/sqrt(p) (mesma ordem de
// soma dos programas independentes), mu = S2/pi, zeros em p=1 mod 3, divergencias contra v2
// (a != v2; entre elas, a != 0 = "errado nao-nulo" e a == -v2 = "sinal trocado").
// Oraculo de forca bruta (a_p = -sum_x chi(x^3+7), O(p)) nos primeiros 40 primos p<=ORC_LIM em que
// alguma variante diverge de v2: diz quem acertou. Uso: comp.exe
#include <cstring>
#include <string>
static const i64 MAX_P=MAXP_VAL;
static int ap_forca_bruta(i64 p){
    vector<bool> sq(p,false);
    for(i64 y=1;y<p;y++){ sq[(i64)((__int128)y*y%p)]=true; }
    i64 soma=0;
    for(i64 x=0;x<p;x++){
        i64 r=(mulmod(mulmod(x,x,p),x,p)+7)%p;
        if(r==0)continue;
        soma+= sq[r]?1:-1;
    }
    return (int)(-soma);
}
int main(){
    auto T0=chrono::high_resolution_clock::now();
    const char* nm[5]={"orig","guarda","corn","guardacorn","v2"};
    double S2[5]={0,0,0,0,0}; long long zeros[5]={0,0,0,0,0}, difv2[5]={0,0,0,0,0}, errnn[5]={0,0,0,0,0}, flip[5]={0,0,0,0,0};
    long long hasse[5]={0,0,0,0,0};
    long long npi=0, nsplit=0, norc=0; long long orc_certo[5]={0,0,0,0,0};
    const i64 ORC_LIM=2000000;
    vector<bool> comp(MAX_P+1,false);
    for(i64 p=2;p<=MAX_P;p++){
        if(comp[p])continue;
        for(i64 j=p*p;j<=MAX_P;j+=p)comp[j]=true;
        npi++;
        int a[5]={compute_ap_orig(p),compute_ap_guarda(p),compute_ap_corn(p),compute_ap_guardacorn(p),compute_ap_fast_v2(p)};
        bool split=(p%3==1); if(split)nsplit++;
        bool algum=false;
        for(int k=0;k<5;k++){
            S2[k]+=a[k]/sqrt((double)p);
            if(split&&a[k]==0)zeros[k]++;
            if((double)a[k]*a[k]>4.0*(double)p)hasse[k]++;
            if(k<4&&a[k]!=a[4]){ difv2[k]++; algum=true; if(a[k]!=0)errnn[k]++; if(a[k]==-a[4])flip[k]++; }
        }
        if(algum&&p<=ORC_LIM&&norc<40){
            int o=ap_forca_bruta(p); norc++;
            printf("ORC p=%lld oraculo=%d orig=%d guarda=%d corn=%d guardacorn=%d v2=%d\n",(long long)p,o,a[0],a[1],a[2],a[3],a[4]);
            for(int k=0;k<5;k++)if(a[k]==o)orc_certo[k]++;
        }
    }
    printf("GT pi(%lld)=%lld split=%lld\n",(long long)MAX_P,npi,nsplit);
    printf("COLUNAS variante mu S2 zeros_p1mod3 diverge_de_v2 errado_nao_nulo sinal_trocado hasse_violacoes\n");
    for(int k=0;k<5;k++)printf("VAR %s %.8f %.2f %lld %lld %lld %lld %lld\n",nm[k],S2[k]/npi,S2[k],zeros[k],difv2[k],errnn[k],flip[k],hasse[k]);
    printf("ORACULO divergentes_testados=%lld certos: orig=%lld guarda=%lld corn=%lld guardacorn=%lld v2=%lld\n",norc,orc_certo[0],orc_certo[1],orc_certo[2],orc_certo[3],orc_certo[4]);
    printf("Tempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
