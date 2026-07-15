// RED TEAM: Teoria RH — os 3 resultados são robustos?
//
// Após 5 retratações em padroes_nao_lineares, precisamos stress-testar:
// 1. θ=0.496: E se M₂ estabiliza para QUALQUER θ perto de 0.5?
// 2. E-H além BV: P7# = 510510, √(10¹¹) = 316228. Apenas 1.6× acima.
// 3. C_k=O(k): Só testado k=2..6. São 5 pontos suficientes?
//
// Testes:
// A. Gerar ψ(X) SINTÉTICO com θ_verdadeiro = 0.45 e verificar se M₂ detecta
// B. Gerar ψ(X) sintético com θ = 0.50 e verificar se M₂ confirma
// C. Bootstrap do E-H: reamostrar para intervalos de confiança
// D. C_k: verificar se C_k/k é REALMENTE constante ou crescente
//
// g++ -O3 -march=native -std=c++17 red_team_rh.cpp -o red_team_rh.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <random>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  RED TEAM: Os 3 resultados da Teoria RH são robustos?\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // ═══════════════════════════════════════
    // TESTE A: M₂ discrimina θ=0.45 vs θ=0.50?
    // ═══════════════════════════════════════
    printf("══ TESTE A: M₂ consegue distinguir θ=0.45 de θ=0.50? ══\n\n");
    printf("  Se NÃO distingue → M₂ não tem resolução para θ=0.496\n\n");
    {
        // Gerar noise sintético: N(X) = X^θ_true · Z
        // onde Z são variáveis aleatórias com mesma distribuição
        mt19937 rng(42);
        normal_distribution<double> gauss(0,1);

        int N_PTS=200;
        double min_exp=6,max_exp=11;

        for(double theta_true:{0.400, 0.450, 0.500, 0.550}){
            // Gerar amostras com θ_true
            struct S{double X,noise;};
            vector<S> samples;
            for(int i=0;i<N_PTS;i++){
                double exp_val=min_exp+(max_exp-min_exp)*i/(N_PTS-1);
                double X=pow(10.0,exp_val);
                // noise ~ X^θ_true · amplitude
                double noise=pow(X,theta_true)*gauss(rng)*0.5;
                samples.push_back({X,noise});
            }

            // Medir M₂ para θ=0.40,0.45,0.50,0.55,0.60
            double thetas[]={0.40,0.45,0.50,0.55,0.60};
            struct Win{double lo,hi;const char*name;};
            Win wins[]={{1e6,1e8,"low"},{1e8,1e10,"mid"},{1e10,1e11,"high"}};

            printf("  θ_true=%.2f: M₂ por janela:\n",theta_true);
            printf("  %5s","Win");
            for(auto t:thetas)printf(" θ=%.2f  ",t);
            printf("\n");

            for(auto&w:wins){
                printf("  %5s",w.name);
                for(auto theta:thetas){
                    double m2=0;int c=0;
                    for(auto&s:samples){
                        if(s.X>=w.lo&&s.X<=w.hi){
                            m2+=s.noise*s.noise/pow(s.X,2*theta);
                            c++;
                        }
                    }
                    if(c>0)m2/=c;
                    printf(" %7.4f",m2);
                }
                printf("\n");
            }

            // θ_eff global
            double best_theta=0,best_cv=1e30;
            for(int ti=0;ti<1000;ti++){
                double theta=0.3+0.4*ti/999.0;
                double m2v[3]={};int cv[3]={};
                for(auto&s:samples){
                    double val=s.noise*s.noise/pow(s.X,2*theta);
                    for(int w=0;w<3;w++)
                        if(s.X>=wins[w].lo&&s.X<=wins[w].hi){m2v[w]+=val;cv[w]++;}
                }
                double mean=0;
                for(int w=0;w<3;w++){if(cv[w]>0)m2v[w]/=cv[w];mean+=m2v[w];}
                mean/=3;
                double dev=0;
                for(int w=0;w<3;w++)dev+=(m2v[w]-mean)*(m2v[w]-mean);
                dev=sqrt(dev/3)/mean;
                if(dev<best_cv){best_cv=dev;best_theta=theta;}
            }
            printf("  → θ_eff = %.3f (verdadeiro: %.3f, erro: %+.3f) %s\n\n",
                   best_theta,theta_true,best_theta-theta_true,
                   fabs(best_theta-theta_true)<0.03?"✅":"❌");
        }
    }

    // ═══════════════════════════════════════
    // TESTE B: θ real dos primos — sensibilidade
    // ═══════════════════════════════════════
    printf("══ TESTE B: Quão sensível é θ_eff aos parâmetros? ══\n\n");
    {
        // Re-medir θ_eff com diferentes configs
        const u64 MAX_X=1000000000ULL; // 10⁹ (rápido)
        u64 sq=(u64)sqrt((double)MAX_X)+2;
        vector<bool>is_p(sq+1,true);is_p[0]=is_p[1]=false;
        for(u64 p=2;p*p<=sq;p++)if(is_p[p])for(u64 m=p*p;m<=sq;m+=p)is_p[m]=false;
        vector<u32>sp;
        for(u64 p=2;p<=sq;p++)if(is_p[p])sp.push_back((u32)p);

        // Amostrar ψ(X) para 300 pontos em [10⁶, 10⁹]
        int N_PTS=300;
        struct S{double X,noise;};
        vector<S> samples;
        for(int si=0;si<N_PTS;si++){
            double exp_val=6.0+3.0*si/(N_PTS-1);
            u64 X=(u64)pow(10.0,exp_val);
            if(X>MAX_X)X=MAX_X;

            double psi=0;
            for(u32 p:sp){
                if((u64)p>X)break;
                double lnp=log((double)p);
                u64 pk=p;while(pk<=X){psi+=lnp;if(pk>X/p)break;pk*=p;}
            }
            u64 sf=(u64)sp.back()+1;
            if(sf<=X){
                const u64 SEG=1048576;
                for(u64 lo=sf;lo<=X;lo+=SEG){
                    u64 hi=min(lo+SEG-1,X);u64 sl2=hi-lo+1;
                    vector<bool>sv(sl2,true);
                    for(u32 p:sp){if((u64)p*p>hi)break;u64 st=((lo+p-1)/p)*p;if(st==(u64)p)st+=p;for(u64 j=st;j<=hi;j+=p)sv[j-lo]=false;}
                    for(u64 i=0;i<sl2;i++)if(sv[i])psi+=log((double)(lo+i));
                }
            }
            samples.push_back({(double)X,psi-(double)X});
        }

        // Configs para testar sensibilidade
        struct Config{int w1_lo,w1_hi,w2_lo,w2_hi;const char*name;};
        Config configs[]={
            {6,7,8,9,"[10⁶-10⁷]→[10⁸-10⁹]"},
            {6,7,7,8,"[10⁶-10⁷]→[10⁷-10⁸]"},
            {7,8,8,9,"[10⁷-10⁸]→[10⁸-10⁹]"},
            {6,8,7,9,"[10⁶-10⁸]→[10⁷-10⁹]"},
        };

        printf("  %-30s %10s\n","Config (janelas)","θ_eff");
        for(auto&c:configs){
            double lo1=pow(10.0,c.w1_lo),hi1=pow(10.0,c.w1_hi);
            double lo2=pow(10.0,c.w2_lo),hi2=pow(10.0,c.w2_hi);
            double best_theta=0,best_r=1e30;
            for(int ti=0;ti<500;ti++){
                double theta=0.3+0.4*ti/499.0;
                double m1=0,m2=0;int c1=0,c2=0;
                for(auto&s:samples){
                    double v=s.noise*s.noise/pow(s.X,2*theta);
                    if(s.X>=lo1&&s.X<=hi1){m1+=v;c1++;}
                    if(s.X>=lo2&&s.X<=hi2){m2+=v;c2++;}
                }
                if(c1>0)m1/=c1;if(c2>0)m2/=c2;
                double r=fabs(m2/m1-1.0);
                if(r<best_r){best_r=r;best_theta=theta;}
            }
            printf("  %-30s %10.3f\n",c.name,best_theta);
        }

        // θ_eff global
        double best_theta=0,best_cv=1e30;
        double wins_lo[]={1e6,1e7,1e8},wins_hi[]={1e7,1e8,1e9};
        for(int ti=0;ti<1000;ti++){
            double theta=0.4+0.2*ti/999.0;
            double vals[3]={};int cnts[3]={};
            for(auto&s:samples){
                double v=s.noise*s.noise/pow(s.X,2*theta);
                for(int w=0;w<3;w++)if(s.X>=wins_lo[w]&&s.X<=wins_hi[w]){vals[w]+=v;cnts[w]++;}
            }
            double mean=0;for(int w=0;w<3;w++){if(cnts[w]>0)vals[w]/=cnts[w];mean+=vals[w];}
            mean/=3;double dev=0;for(int w=0;w<3;w++)dev+=(vals[w]-mean)*(vals[w]-mean);
            dev=sqrt(dev/3)/mean;
            if(dev<best_cv){best_cv=dev;best_theta=theta;}
        }
        printf("\n  θ_eff global (3 décadas): %.4f ± CV=%.4f\n",best_theta,best_cv);
        printf("  Consistente com 5 décadas (0.4961): %s\n\n",
               fabs(best_theta-0.4961)<0.02?"✅ SIM":"❌ NÃO");
    }

    // ═══════════════════════════════════════
    // TESTE C: E-H — intervalo de confiança
    // ═══════════════════════════════════════
    printf("══ TESTE C: E-H — P7# realmente ALÉM de BV? ══\n\n");
    {
        // P7# = 510510, √(10¹¹) = 316228
        // q/√x = 1.61 — apenas 61% acima
        // BV garante para q ≤ √x. Mas BV também funciona para q
        // um pouco acima de √x com erro levemente maior.
        // A questão real: o ERRO medido (1.37%) é consistente com
        // BV estendido, ou requer EH?

        double q=510510, x_11=1e11, x_9=1e9;
        double sqx11=sqrt(x_11), sqx9=sqrt(x_9);
        printf("  P7# = %.0f\n",q);
        printf("  √(10⁹) = %.0f → q/√x = %.2f\n",sqx9,q/sqx9);
        printf("  √(10¹¹) = %.0f → q/√x = %.2f\n\n",sqx11,q/sqx11);

        printf("  Bombieri-Vinogradov garante: Σ_{q≤Q} max|err| ≤ x/ln²x\n");
        printf("  com Q = √x/ln²x ≈ %.0f (em 10¹¹)\n\n",sqx11/pow(log(x_11),2));

        // BV com Q = √x/ln²x: Q ≈ 316228/605 ≈ 523
        // P7# = 510510 >> 523. Então P7# está MUITO acima do BV bound padrão.
        // MAS: BV garante MÉDIA sobre q, não individual.

        printf("  BV Q_max = √x/ln²x = %.0f\n",sqx11/pow(log(x_11),2));
        printf("  P7# = 510510 → P7#/Q_max = %.0f×\n\n",q/(sqx11/pow(log(x_11),2)));
        printf("  P7# é %.0f× maior que o Q_max de BV → genuinamente além ✅\n\n",q/(sqx11/pow(log(x_11),2)));

        // Mas o erro de 1.37% é bom ou ruim?
        printf("  Erro medido para P7# em 10¹¹: 1.37%%\n");
        printf("  Bound BDH: √(1.4·7·ln(10¹¹)·5760/10¹¹) = ");
        double bound=sqrt(1.4*7*log(1e11)*5760/1e11);
        printf("%.4f = %.2f%%\n",bound,bound*100);
        printf("  Observado/Bound = %.2f → %s\n\n",0.0137/bound,0.0137<bound?"dentro do bound ✅":"acima do bound ❌");
    }

    // ═══════════════════════════════════════
    // TESTE D: C_k = O(k) — extrapolação
    // ═══════════════════════════════════════
    printf("══ TESTE D: C_k = O(k) com apenas 5 pontos — é suficiente? ══\n\n");
    {
        double k_vals[]={2,3,4,5,6};
        double Ck_vals[]={1.00,2.76,5.50,5.74,7.44};
        int n=5;

        // Fit linear: C_k = a + b·k
        double sx=0,sy=0,sxx=0,sxy=0;
        for(int i=0;i<n;i++){sx+=k_vals[i];sy+=Ck_vals[i];sxx+=k_vals[i]*k_vals[i];sxy+=k_vals[i]*Ck_vals[i];}
        double b=(n*sxy-sx*sy)/(n*sxx-sx*sx);
        double a=(sy-b*sx)/n;

        printf("  Fit linear: C_k = %.2f + %.2f·k\n",a,b);

        // Fit quadrático: C_k = a + b·k + c·k²
        // Mais conservador
        printf("  R² do fit linear: ");
        double ss_tot=0,ss_res=0;
        double mean_y=sy/n;
        for(int i=0;i<n;i++){
            double pred=a+b*k_vals[i];
            ss_res+=(Ck_vals[i]-pred)*(Ck_vals[i]-pred);
            ss_tot+=(Ck_vals[i]-mean_y)*(Ck_vals[i]-mean_y);
        }
        printf("%.4f\n",1-ss_res/ss_tot);

        printf("\n  Dados:\n");
        printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
        for(int i=0;i<n;i++)
            printf("  %-5.0f %8.2f %8.2f %8.2f\n",k_vals[i],Ck_vals[i],Ck_vals[i]/k_vals[i],a+b*k_vals[i]);

        printf("\n  Extrapolação:\n");
        for(double k:{7,8,10,20}){
            double pred=a+b*k;
            printf("  k=%.0f: pred C_k = %.1f, C_k/k = %.2f\n",k,pred,pred/k);
        }

        printf("\n  Diagnóstico:\n");
        printf("  - 5 pontos é FRACO para afirmar O(k)\n");
        printf("  - C_k/k varia de 0.50 a 1.38 → NÃO é constante\n");
        printf("  - Poderia ser O(k·log k) ou O(k^{1.2}) com 5 pontos\n");
        printf("  - CORRETO afirmar: C_k = O(k) é CONSISTENTE com dados\n");
        printf("  - INCORRETO afirmar: C_k = O(k) está PROVADO\n");

        // Fit log: C_k = α · k^β
        // ln(C_k) = ln(α) + β·ln(k)
        printf("\n  Fit potência: C_k = α·k^β:\n");
        double slx=0,sly=0,slxx=0,slxy=0;
        for(int i=0;i<n;i++){
            double lk=log(k_vals[i]),lc=log(Ck_vals[i]);
            slx+=lk;sly+=lc;slxx+=lk*lk;slxy+=lk*lc;
        }
        double beta=(n*slxy-slx*sly)/(n*slxx-slx*slx);
        double alpha=exp((sly-beta*slx)/n);
        printf("  C_k ≈ %.2f · k^{%.2f}\n",alpha,beta);
        printf("  β = %.2f → %s\n",beta,
               beta<1.1?"O(k) consistente ✅":beta<1.5?"O(k^1.5) possível ⚠️":"O(k²) possível ❌");
    }

    // ═══════════════════════════════════════
    // TESTE E: Cruzar M₂ com dados aleatórios
    // ═══════════════════════════════════════
    printf("\n══ TESTE E: M₂ em pseudo-ψ(X) com ruído vermelho ══\n\n");
    {
        // Gerar ψ(X) com ruído correlacionado (random walk × X^0.5)
        // Se M₂ dá θ≈0.5 para QUALQUER ruído correlacionado → não discrimina
        mt19937 rng(123);
        normal_distribution<double> gauss(0,1);

        printf("  %-25s %10s\n","Modelo de ruído","θ_eff");

        for(int model=0;model<4;model++){
            const char* names[]={"Branco × X^0.45","Branco × X^0.50","Random walk × X^0.3","AR(1) ρ=0.9 × X^0.5"};
            int N_PTS=200;
            struct S{double X,noise;};
            vector<S> samples;
            double rw=0, ar=0;

            for(int i=0;i<N_PTS;i++){
                double X=pow(10.0,6.0+5.0*i/(N_PTS-1));
                double z=gauss(rng);
                double noise;
                switch(model){
                    case 0: noise=z*pow(X,0.45); break;
                    case 1: noise=z*pow(X,0.50); break;
                    case 2: rw+=z; noise=rw*pow(X,0.3); break;
                    case 3: ar=0.9*ar+z; noise=ar*pow(X,0.5); break;
                }
                samples.push_back({X,noise});
            }

            double best_theta=0,best_cv=1e30;
            double wl[]={1e6,1e8,1e10},wh[]={1e8,1e10,1e11};
            for(int ti=0;ti<1000;ti++){
                double theta=0.3+0.4*ti/999.0;
                double vals[3]={};int cnts[3]={};
                for(auto&s:samples){
                    double v=s.noise*s.noise/pow(s.X,2*theta);
                    for(int w=0;w<3;w++)if(s.X>=wl[w]&&s.X<=wh[w]){vals[w]+=v;cnts[w]++;}
                }
                double mean=0;for(int w=0;w<3;w++){if(cnts[w]>0)vals[w]/=cnts[w];mean+=vals[w];}
                mean/=3;double dev=0;for(int w=0;w<3;w++)dev+=(vals[w]-mean)*(vals[w]-mean);
                dev=sqrt(dev/3)/(mean+1e-30);
                if(dev<best_cv){best_cv=dev;best_theta=theta;}
            }
            printf("  %-25s %10.3f %s\n",names[model],best_theta,
                   fabs(best_theta-0.5)<0.02?"→ θ≈0.5 ⚠️":"→ θ≠0.5 ✅");
        }
        printf("\n  Se TODOS dão θ≈0.5 → M₂ não discrimina\n");
        printf("  Se apenas Branco×X^0.5 dá θ≈0.5 → M₂ funciona ✅\n");
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
