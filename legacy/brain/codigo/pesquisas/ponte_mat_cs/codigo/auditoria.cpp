// AUDITORIA: Verificar ψ(X) contra valores conhecidos
// e testar Red Team com múltiplas seeds
//
// Parte 1: Comparar ψ(X) com pi(X)·ln(X) em pontos de referência
// Parte 2: Re-rodar Red Team Test E com 20 seeds
// Parte 3: Verificar M₂ é reprodutível (3 runs com pontos diferentes)
//
// g++ -O3 -march=native -std=c++17 auditoria.cpp -o auditoria.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

// ψ(X) correto via crivo
double compute_psi(u64 X, const vector<u32>& sp) {
    double psi = 0;
    // Prime powers from sieve primes
    for (u32 p : sp) {
        if ((u64)p > X) break;
        double lnp = log((double)p);
        u64 pk = p;
        while (pk <= X) {
            psi += lnp;
            if (pk > X / p) break;
            pk *= p;
        }
    }
    // Segmented sieve for larger primes
    u64 sieve_from = (u64)sp.back() + 1;
    if (sieve_from <= X) {
        const u64 SEG = 1048576;
        for (u64 lo = sieve_from; lo <= X; lo += SEG) {
            u64 hi = min(lo + SEG - 1, X);
            u64 seg_len = hi - lo + 1;
            vector<bool> sieve(seg_len, true);
            for (u32 p : sp) {
                // BUG CHECK: NÃO usar p*p>hi como break aqui
                // Para segmento [lo,hi], precisamos de TODOS os primos ≤ √hi
                // p*p > hi implica p > √hi, e se n ∈ [lo,hi] é composto,
                // seu menor fator primo é ≤ √n ≤ √hi.
                // Logo p*p > hi é CORRETO como break.
                if ((u64)p * p > hi) break;
                u64 start = ((lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
                for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
            }
            for (u64 i = 0; i < seg_len; i++)
                if (sieve[i]) psi += log((double)(lo + i));
        }
    }
    return psi;
}

// π(X) via crivo para verificação cruzada
u64 count_primes(u64 X, const vector<u32>& sp) {
    u64 count = 0;
    for (u32 p : sp) if ((u64)p <= X) count++;
    u64 sieve_from = (u64)sp.back() + 1;
    if (sieve_from <= X) {
        const u64 SEG = 1048576;
        for (u64 lo = sieve_from; lo <= X; lo += SEG) {
            u64 hi = min(lo + SEG - 1, X);
            u64 seg_len = hi - lo + 1;
            vector<bool> sieve(seg_len, true);
            for (u32 p : sp) {
                if ((u64)p * p > hi) break;
                u64 start = ((lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
                for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
            }
            for (u64 i = 0; i < seg_len; i++) if (sieve[i]) count++;
        }
    }
    return count;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  AUDITORIA: Verificação de código e reprodutibilidade\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Setup: primos até √(10⁹)
    const u64 MAX_X = 1000000000ULL; // 10⁹ (rápido para auditoria)
    u64 sq = (u64)sqrt((double)MAX_X) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // ═══════════════════════════════════════
    // PARTE 1: Verificar π(X) contra valores conhecidos
    // ═══════════════════════════════════════
    printf("══ PARTE 1: π(X) contra valores de referência ══\n\n");
    {
        // Valores exatos de π(X) — tabelados, verificáveis
        struct Ref { u64 x; u64 pi_x; };
        Ref refs[] = {
            {1000000ULL, 78498},
            {10000000ULL, 664579},
            {100000000ULL, 5761455},
            {1000000000ULL, 50847534},
        };

        printf("  %-12s %12s %12s %8s\n","X","π(X) ref","π(X) calc","Status");
        bool all_ok = true;
        for (auto& r : refs) {
            u64 pi = count_primes(r.x, sp);
            bool ok = (pi == r.pi_x);
            if (!ok) all_ok = false;
            printf("  %-12llu %12llu %12llu %8s\n",
                   (unsigned long long)r.x,
                   (unsigned long long)r.pi_x,
                   (unsigned long long)pi,
                   ok ? "✅" : "❌ BUG!");
        }
        printf("\n  Crivo: %s\n\n", all_ok ? "✅ VERIFICADO — contagem de primos correta" : "❌ BUG NO CRIVO!");
    }

    // ═══════════════════════════════════════
    // PARTE 2: Verificar ψ(X) contra ψ(X) ≈ X (PNT)
    // ═══════════════════════════════════════
    printf("══ PARTE 2: ψ(X) vs X (PNT) — consistência ══\n\n");
    {
        printf("  %-12s %15s %15s %10s %10s\n","X","ψ(X)","X","ψ/X","(ψ-X)/√X");
        for (u64 X : {1000000ULL, 10000000ULL, 100000000ULL, 1000000000ULL}) {
            double psi = compute_psi(X, sp);
            double ratio = psi / (double)X;
            double norm_err = (psi - (double)X) / sqrt((double)X);
            printf("  %-12llu %15.2f %15.2f %10.6f %+10.3f\n",
                   (unsigned long long)X, psi, (double)X, ratio, norm_err);
        }
        printf("\n  PNT: ψ/X → 1. (ψ-X)/√X deve ser O(1) se RH.\n\n");
    }

    // ═══════════════════════════════════════
    // PARTE 3: M₂ reprodutível? 3 amostragens independentes
    // ═══════════════════════════════════════
    printf("══ PARTE 3: Reprodutibilidade de M₂ ══\n\n");
    {
        printf("  3 runs com offsets diferentes nos pontos de amostragem\n\n");
        printf("  %-8s %10s %10s %10s %10s %10s\n","Run","θ=0.40","θ=0.45","θ=0.50","θ=0.55","θ=0.60");

        for (int run = 0; run < 3; run++) {
            // Amostrar em pontos ligeiramente diferentes
            int N = 100;
            double offset = run * 0.01; // micro-shift
            struct S{double X,noise;};
            vector<S> samples;

            for (int i = 0; i < N; i++) {
                double exp_val = 6.0 + 3.0 * (i + offset) / (N - 1);
                u64 X = (u64)pow(10.0, exp_val);
                if (X > MAX_X) X = MAX_X;
                double psi = compute_psi(X, sp);
                samples.push_back({(double)X, psi - (double)X});
            }

            // M₂ global para cada θ
            double thetas[] = {0.40, 0.45, 0.50, 0.55, 0.60};
            printf("  Run %d:  ", run);
            for (double theta : thetas) {
                double m2 = 0;
                for (auto& s : samples)
                    m2 += s.noise * s.noise / pow(s.X, 2 * theta);
                m2 /= samples.size();
                printf(" %9.4f ", m2);
            }
            printf("\n");
        }
        printf("\n  Se M₂(0.50) é similar entre runs → reprodutível ✅\n");
    }

    // ═══════════════════════════════════════
    // PARTE 4: Red Team Test E com 20 seeds
    // ═══════════════════════════════════════
    printf("\n══ PARTE 4: Red Team Test E — 20 seeds ══\n\n");
    printf("  O teste anterior usou 1 seed. Com 20, qual é a distribuição de θ_eff?\n\n");
    {
        int N_SEEDS = 20;
        struct Model{const char*name;int id;};
        Model models[]={{"Branco×X^0.45",0},{"Branco×X^0.50",1},{"RandWalk×X^0.3",2},{"AR(1)×X^0.5",3}};

        printf("  %-20s %8s %8s %8s %8s\n","Modelo","⟨θ⟩","σ(θ)","min","max");

        for (auto& mod : models) {
            vector<double> theta_eff_list;
            for (int seed = 0; seed < N_SEEDS; seed++) {
                mt19937 rng(seed * 1000 + 42);
                normal_distribution<double> gauss(0,1);
                int N_PTS = 200;
                struct S{double X,noise;};
                vector<S> samples;
                double rw = 0, ar = 0;

                for (int i = 0; i < N_PTS; i++) {
                    double X = pow(10.0, 6.0 + 5.0*i/(N_PTS-1));
                    double z = gauss(rng);
                    double noise;
                    switch(mod.id) {
                        case 0: noise = z * pow(X, 0.45); break;
                        case 1: noise = z * pow(X, 0.50); break;
                        case 2: rw += z; noise = rw * pow(X, 0.3); break;
                        case 3: ar = 0.9*ar + z; noise = ar * pow(X, 0.5); break;
                    }
                    samples.push_back({X, noise});
                }

                // θ_eff via min CV over 3 windows
                double wl[]={1e6,1e8,1e10},wh[]={1e8,1e10,1e11};
                double best_theta=0,best_cv=1e30;
                for (int ti = 0; ti < 500; ti++) {
                    double theta = 0.3 + 0.4*ti/499.0;
                    double vals[3]={};int cnts[3]={};
                    for (auto& s : samples) {
                        double v = s.noise*s.noise/pow(s.X, 2*theta);
                        for (int w=0;w<3;w++) if (s.X>=wl[w]&&s.X<=wh[w]) {vals[w]+=v;cnts[w]++;}
                    }
                    double mean=0;
                    for (int w=0;w<3;w++){if(cnts[w]>0)vals[w]/=cnts[w];mean+=vals[w];}
                    mean/=3;
                    double dev=0;
                    for (int w=0;w<3;w++) dev+=(vals[w]-mean)*(vals[w]-mean);
                    dev=sqrt(dev/3)/(mean+1e-30);
                    if (dev<best_cv){best_cv=dev;best_theta=theta;}
                }
                theta_eff_list.push_back(best_theta);
            }

            // Estatísticas
            double sum=0,sum2=0,mn=1e30,mx=-1e30;
            for (double t : theta_eff_list) {sum+=t;sum2+=t*t;mn=min(mn,t);mx=max(mx,t);}
            double mean=sum/N_SEEDS;
            double std_dev=sqrt(sum2/N_SEEDS-mean*mean);
            printf("  %-20s %8.3f %8.3f %8.3f %8.3f",mod.name,mean,std_dev,mn,mx);

            // Veredicto
            if (fabs(mean-0.5)<0.02 && std_dev<0.03)
                printf(" ⚠️ confunde com RH\n");
            else if (fabs(mean-0.5)<0.05)
                printf(" ⚠️ marginal\n");
            else
                printf(" ✅ distinguível\n");
        }
    }

    // ═══════════════════════════════════════
    // PARTE 5: M₂ dos primos REAIS com θ_eff
    // ═══════════════════════════════════════
    printf("\n══ PARTE 5: M₂ dos primos reais (3 décadas, reprodutível) ══\n\n");
    {
        int N_PTS = 300;
        struct S{double X,noise;};
        vector<S> samples;

        for (int i = 0; i < N_PTS; i++) {
            double exp_val = 6.0 + 3.0 * i / (N_PTS-1);
            u64 X = (u64)pow(10.0, exp_val);
            if (X > MAX_X) X = MAX_X;
            double psi = compute_psi(X, sp);
            samples.push_back({(double)X, psi-(double)X});
        }

        // M₂ por década
        struct Win{double lo,hi;const char*name;};
        Win wins[]={{1e6,1e7,"10⁶-10⁷"},{1e7,1e8,"10⁷-10⁸"},{1e8,1e9,"10⁸-10⁹"}};
        double thetas[]={0.40,0.45,0.50,0.55,0.60};

        printf("  %-12s","Década");
        for (auto t:thetas) printf(" θ=%.2f  ",t);
        printf("  n\n");

        for (auto& w : wins) {
            printf("  %-12s",w.name);
            for (double theta : thetas) {
                double m2=0;int c=0;
                for (auto& s : samples) {
                    if (s.X>=w.lo && s.X<=w.hi) {
                        m2 += s.noise*s.noise/pow(s.X,2*theta);
                        c++;
                    }
                }
                if (c>0) m2/=c;
                printf(" %7.4f ",m2);
            }
            int c=0;for(auto&s:samples)if(s.X>=w.lo&&s.X<=w.hi)c++;
            printf(" %3d\n",c);
        }

        // θ_eff global
        double best_theta=0,best_cv=1e30;
        for (int ti=0;ti<2000;ti++) {
            double theta=0.3+0.4*ti/1999.0;
            double vals[3]={};int cnts[3]={};
            for (auto& s : samples) {
                double v=s.noise*s.noise/pow(s.X,2*theta);
                for (int w=0;w<3;w++) if(s.X>=wins[w].lo&&s.X<=wins[w].hi){vals[w]+=v;cnts[w]++;}
            }
            double mean=0;for(int w=0;w<3;w++){if(cnts[w]>0)vals[w]/=cnts[w];mean+=vals[w];}
            mean/=3;double dev=0;for(int w=0;w<3;w++)dev+=(vals[w]-mean)*(vals[w]-mean);
            dev=sqrt(dev/3)/(mean+1e-30);
            if(dev<best_cv){best_cv=dev;best_theta=theta;}
        }
        printf("\n  θ_eff GLOBAL (primos reais, 3 décadas): %.4f ± CV=%.4f\n",best_theta,best_cv);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
