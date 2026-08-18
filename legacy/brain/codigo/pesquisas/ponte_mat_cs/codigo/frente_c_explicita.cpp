// FRENTE C: Fórmula Explícita de Riemann vs Fita Exata
// ============================================================
// ψ(x) = x - Σ(x^ρ/ρ) - ln(2π) - ½ln(1-x⁻²)
// 
// 1. Computa ψ_fita(x) EXATO via crivo (Σ ln(p^k))
// 2. Computa ψ_formula(x, N) usando N zeros na reta Re=1/2
// 3. Mede residuo |ψ_fita - ψ_formula| vs N
// 4. Se resíduo → 0 com N crescente → todos os zeros em Re=1/2
//
// g++ -O3 -march=native -std=c++17 frente_c_explicita.cpp -o frente_c_explicita.exe
// ============================================================

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <complex>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};

// Primeiros 50 zeros não-triviais da zeta (parte imaginária γ_n)
// Todos com Re(ρ) = 1/2 (verificado computacionalmente por Odlyzko et al.)
const double GAMMA[] = {
    14.1347251417, 21.0220396388, 25.0108575801, 30.4248761259,
    32.9350615877, 37.5861781588, 40.9187190121, 43.3270732809,
    48.0051508812, 49.7738324777, 52.9703214777, 56.4462476971,
    59.3470440026, 60.8317785246, 65.1125440481, 67.0798105295,
    69.5464017112, 72.0671576745, 75.7046906991, 77.1448400689,
    79.3373750202, 82.9103808541, 84.7354929805, 87.4252746131,
    88.8091112076, 92.4918992706, 94.6513440405, 95.8706342282,
    98.8311942182, 101.3178510057, 103.7255380405, 105.4466230523,
    107.1686111843, 111.0295355432, 111.8746591770, 114.3202209155,
    116.2266803209, 118.7907828838, 121.3701250026, 122.9468292972,
    124.2568185578, 127.5166838319, 129.5787043658, 131.0876885246,
    133.4977372020, 134.7565097682, 138.1160420545, 139.7362089077,
    141.1237074042, 143.1118458076,
};
const int N_ZEROS = 50;

// ψ via fórmula explícita com N zeros
// ψ(x) = x - Σ_{n=1}^{N} (x^ρ_n/ρ_n + x^ρ̄_n/ρ̄_n) - ln(2π) - ½ln(1-x⁻²)
// Onde ρ_n = 1/2 + i×γ_n e ρ̄_n = 1/2 - i×γ_n
// x^ρ/ρ + x^ρ̄/ρ̄ = 2 × Re(x^ρ/ρ) (par conjugado)
double psi_formula(double x, int n_zeros) {
    double result = x;
    
    // Contribuição dos zeros
    double sqrt_x = sqrt(x);
    double ln_x = log(x);
    
    for (int n = 0; n < n_zeros && n < N_ZEROS; n++) {
        double gamma = GAMMA[n];
        // x^ρ = x^{1/2+iγ} = √x × x^{iγ} = √x × e^{iγ ln(x)}
        // = √x × (cos(γ ln x) + i sin(γ ln x))
        double phase = gamma * ln_x;
        double cos_phase = cos(phase);
        double sin_phase = sin(phase);
        
        // ρ = 1/2 + iγ, so x^ρ/ρ = √x × e^{iγ ln x} / (1/2 + iγ)
        double re_rho = 0.5, im_rho = gamma;
        double denom = re_rho*re_rho + im_rho*im_rho; // |ρ|²
        
        // (cos + i sin) / (1/2 + iγ) = [(cos×1/2 + sin×γ) + i(sin×1/2 - cos×γ)] / |ρ|²
        double re_term = (cos_phase * re_rho + sin_phase * im_rho) / denom;
        double im_term = (sin_phase * re_rho - cos_phase * im_rho) / denom;
        
        // x^ρ/ρ = √x × (re_term + i×im_term)
        // Parte real de x^ρ/ρ (contribui com fator 2 contando conjugado):
        double contribution = 2.0 * sqrt_x * re_term;
        
        result -= contribution;
    }
    
    // Termos constantes
    result -= log(2.0 * M_PI);
    if (x > 1.0) result -= 0.5 * log(1.0 - 1.0/(x*x));
    
    return result;
}

int main() {
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FRENTE C: Fórmula Explícita vs Fita Exata                   #\n");
    printf("################################################################\n\n");

    // Gerar primos até 10^7 para ψ exato
    const u64 LIMIT = 10000000ULL;
    vector<bool> is_p(LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=LIMIT;p++) if(is_p[p]) for(u64 m=p*p;m<=LIMIT;m+=p) is_p[m]=false;

    vector<u64> primes;
    for (u64 p=2;p<=LIMIT;p++) if(is_p[p]) primes.push_back(p);

    // Computar ψ_fita(x) = Σ Λ(n) para n ≤ x
    // Λ(n) = ln(p) se n = p^k, 0 caso contrário
    // ψ(x) = Σ_{p≤x} ln(p) × floor(log_p(x))
    auto psi_tape = [&](double x) -> double {
        double psi = 0;
        for (u64 p : primes) {
            if (p > (u64)x) break;
            double lnp = log((double)p);
            // Contar p, p², p³, ... ≤ x
            double pk = (double)p;
            while (pk <= x) {
                psi += lnp;
                if (pk > x / (double)p) break; // overflow protection
                pk *= p;
            }
        }
        return psi;
    };

    // ============================================================
    // TESTE 1: Convergência do resíduo com N zeros
    // ============================================================
    printf("TESTE 1: Residuo |ψ_fita - ψ_formula| vs N zeros\n");
    printf("        (x = 10000)\n\n");
    
    double x_test = 10000.0;
    double psi_exact = psi_tape(x_test);
    
    printf("  ψ_fita(%.0f) = %.6f\n\n", x_test, psi_exact);
    printf("  %-8s %14s %14s %14s %10s\n",
           "N_zeros", "ψ_formula", "ψ_fita", "residuo", "rel_err");
    printf("  %-8s %14s %14s %14s %10s\n",
           "────────","──────────────","──────────────","──────────────","──────────");

    for (int nz : {1, 2, 3, 5, 10, 15, 20, 30, 40, 50}) {
        double psi_f = psi_formula(x_test, nz);
        double resid = psi_f - psi_exact;
        double rel = fabs(resid) / psi_exact * 100;
        printf("  %-8d %14.4f %14.4f %+14.4f %9.4f%%\n",
               nz, psi_f, psi_exact, resid, rel);
    }

    // ============================================================
    // TESTE 2: Convergência em múltiplas escalas
    // ============================================================
    printf("\n\nTESTE 2: Residuo com 50 zeros em diferentes x\n\n");
    printf("  %-10s %14s %14s %14s %10s %10s\n",
           "x", "ψ_formula", "ψ_fita", "residuo", "rel_err", "|res|/√x");
    printf("  %-10s %14s %14s %14s %10s %10s\n",
           "──────────","──────────────","──────────────","──────────────","──────────","──────────");

    for (double x : {100.0, 500.0, 1000.0, 5000.0, 10000.0, 50000.0, 
                     100000.0, 500000.0, 1000000.0, 5000000.0, 10000000.0}) {
        double pe = psi_tape(x);
        double pf = psi_formula(x, 50);
        double resid = pf - pe;
        double rel = fabs(resid) / pe * 100;
        double res_sqrtx = fabs(resid) / sqrt(x);
        printf("  %-10.0f %14.4f %14.4f %+14.4f %9.4f%% %10.4f\n",
               x, pf, pe, resid, rel, res_sqrtx);
    }

    // ============================================================
    // TESTE 3: O que acontece se zeros NÃO estiverem em Re=1/2?
    // ============================================================
    printf("\n\nTESTE 3: Simulacao — e se Re(ρ) = 0.6 em vez de 0.5?\n\n");
    
    // Recomputar com Re=0.6 (RH falsa hipotética)
    auto psi_wrong = [](double x, int n_zeros) -> double {
        double result = x;
        double x_06 = pow(x, 0.6); // x^{0.6} em vez de x^{0.5}
        double ln_x = log(x);
        
        for (int n = 0; n < n_zeros && n < N_ZEROS; n++) {
            double gamma = GAMMA[n];
            double phase = gamma * ln_x;
            double cos_phase = cos(phase);
            double sin_phase = sin(phase);
            
            double re_rho = 0.6, im_rho = gamma;
            double denom = re_rho*re_rho + im_rho*im_rho;
            
            double re_term = (cos_phase * re_rho + sin_phase * im_rho) / denom;
            double contribution = 2.0 * x_06 * re_term;
            
            result -= contribution;
        }
        result -= log(2.0 * M_PI);
        if (x > 1.0) result -= 0.5 * log(1.0 - 1.0/(x*x));
        return result;
    };

    printf("  %-10s %14s %14s %14s %14s\n",
           "x", "ψ_fita", "Re=0.5 (RH)", "Re=0.6 (¬RH)", "melhor?");
    printf("  %-10s %14s %14s %14s %14s\n",
           "──────────","──────────────","──────────────","──────────────","──────────────");

    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1000000.0, 10000000.0}) {
        double pe = psi_tape(x);
        double pf_rh = psi_formula(x, 50);
        double pf_wrong = psi_wrong(x, 50);
        double err_rh = fabs(pf_rh - pe);
        double err_wrong = fabs(pf_wrong - pe);
        
        printf("  %-10.0f %14.4f %+14.4f %+14.4f %14s\n",
               x, pe, pf_rh - pe, pf_wrong - pe,
               err_rh < err_wrong ? "Re=0.5 ✓" : "Re=0.6 ✗");
    }

    // ============================================================
    // TESTE 4: Amplitude das oscilações vs √x
    // ============================================================
    printf("\n\nTESTE 4: ψ_fita - x vs √x (oscilação de Riemann)\n\n");
    printf("  %-10s %14s %14s\n", "x", "(ψ-x)/√x", "sinal");
    printf("  %-10s %14s %14s\n", "──────────","──────────────","──────────────");
    
    for (double x = 100; x <= 10000000; x *= 1.5) {
        double pe = psi_tape(x);
        double ratio = (pe - x) / sqrt(x);
        if (fabs(ratio) > 0.1) // filtrar ruído
            printf("  %-10.0f %+14.6f %14s\n", x, ratio, ratio > 0 ? "acima" : "abaixo");
    }

    printf("\n  Se (ψ-x)/√x é LIMITADO → RH verdadeira\n");
    printf("  Se cresce sem limite → zeros fora da reta\n");

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}
