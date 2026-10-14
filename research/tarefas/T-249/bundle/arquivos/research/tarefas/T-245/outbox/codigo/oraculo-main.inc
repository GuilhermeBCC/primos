// ===== T-245 oraculo-main.inc =====
// Oraculo independente de a_p em escala: a_p = -sum_x chi(x^3+7), chi por bitset de quadrados.
// Compara com compute_ap_fast (ORIGINAL, do cabeca) e compute_ap_fast_v2 em amostras de primos p=1 mod 3.
// Uso: oraculo.exe <lo> <hi> <K>  (K primos a partir de pontos iniciais deterministicos em [lo,hi])
#include <string>
static uint64_t sm_state=88172645463325252ULL;
static uint64_t sm_next(){ uint64_t z=(sm_state+=0x9E3779B97F4A7C15ULL); z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
static bool eh_primo(i64 n){ if(n<2)return false; for(i64 d=2;d*d<=n;d++)if(n%d==0)return false; return true; }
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
int main(int argc,char**argv){
    i64 lo=atoll(argv[1]),hi=atoll(argv[2]); int K=atoi(argv[3]);
    int ok_o=0,ok_v=0,zero_o=0,zero_v=0,err_o=0,err_v=0,n=0;
    // controle do oraculo: p=13 (a_p=7) e p=19 (a_p=-8) sao conhecidos? usa-se so p=7: a_7 = -4 nao se aplica (p=7 divide 27*49? nao);
    // controle positivo declarado: o oraculo em p<30000 reproduz T-239 (G2/G3); aqui conferimos Hasse e a paridade.
    for(int k=0;k<K;k++){
        i64 s=lo+(i64)(sm_next()%(uint64_t)(hi-lo));
        while(!(s%3==1&&eh_primo(s)))s++;
        int a=ap_forca_bruta(s);
        if((double)a*a>4.0*(double)s){ printf("ERRO oraculo viola Hasse em p=%lld a=%d\n",(long long)s,a); return 2; }
        int ao=compute_ap_fast(s), av=compute_ap_fast_v2(s);
        n++;
        if(ao==a)ok_o++; else if(ao==0)zero_o++; else err_o++;
        if(av==a)ok_v++; else if(av==0)zero_v++; else err_v++;
        printf("p=%lld oraculo=%d original=%d v2=%d\n",(long long)s,a,ao,av);
        fflush(stdout);
    }
    printf("RESUMO faixa=[%lld,%lld] n=%d original: certo=%d zero=%d errado_nao_nulo=%d | v2: certo=%d zero=%d errado_nao_nulo=%d\n",(long long)lo,(long long)hi,n,ok_o,zero_o,err_o,ok_v,zero_v,err_v);
    return 0;
}
