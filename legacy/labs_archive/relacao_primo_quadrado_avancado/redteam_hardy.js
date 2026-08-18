const fs = require('fs');

// Verifica ground truth
function getPrimes(limit) {
    let is_prime = new Array(limit + 1).fill(true);
    is_prime[0] = is_prime[1] = false;
    let primes = [];
    for(let p = 2; p <= limit; p++) {
        if(is_prime[p]) {
            primes.push(p);
            for(let i = p * p; i <= limit; i += p) is_prime[i] = false;
        }
    }
    return primes;
}

let primes_1M = getPrimes(1000000);
if (primes_1M.length !== 78498) {
    console.error("FALHA DE GROUND TRUTH! Abortando red team.");
    process.exit(1);
}
console.log("[GROUND TRUTH] pi(10^6) = 78498 -> OK");

// Calculo do produto infinito
let C_base = 1.0;
for(let p of primes_1M) {
    // Parar de calcular o produto infinito quando p é mto grande pois o ganho é negligível
    if(p > 10000) break; 
    let p2_minus_1 = p*p - 1;
    C_base *= (1.0 - 1.0 / (p2_minus_1 * p2_minus_1));
}

function theoretical_Cn(n) {
    let C = C_base;
    for(let p of primes_1M) {
        if (p > 10000) break;
        if(n % (p*p) === 0) {
            let p2_minus_1 = p*p - 1;
            let base_factor = 1.0 - 1.0 / (p2_minus_1 * p2_minus_1);
            let correction = 1.0 + 1.0 / p2_minus_1;
            C = C * (correction / base_factor);
        }
    }
    return C;
}

// Simulador Empírico (Otimizado)
function is_squarefree(n, primes_list) {
    for(let p of primes_list) {
        if (p*p > n) break;
        if (n % (p*p) === 0) return false;
    }
    return true;
}

function count_squarefree_sums(n, primes_list) {
    let count = 0;
    // Otimização: se N é par e a+b=N, podemos pular alguns testes
    for (let a = 1; a <= n / 2; a++) {
        let b = n - a;
        if (is_squarefree(a, primes_list) && is_squarefree(b, primes_list)) {
            count += (a === b ? 1 : 2);
        }
    }
    return count;
}

// Variação de parâmetros (Teste robusto exigido)
let start_N = 1000000;
let points = [1000000, 1000004, 1000008, 1000018, 1000025]; // Diferentes congregações modulares
let density_sq = 6.0 / (Math.PI * Math.PI);

console.log("\n--- INICIANDO RED TEAM HARDY-LITTLEWOOD ---");
let pass_count = 0;

// Pegamos um subconjunto de primos menores para o is_squarefree ser super rapido
let small_primes = getPrimes(1000); 

for(let n of points) {
    let analitico = theoretical_Cn(n);
    
    // Cálculo empírico real
    let real_somas = count_squarefree_sums(n, small_primes);
    
    // Formula preditiva: N * P(a_sq) * P(b_sq) * C(n)
    let predito = n * (density_sq * density_sq) * analitico;
    
    // Fator C(n) medido na força bruta
    let cn_empirico = real_somas / (n * density_sq * density_sq);
    
    let error = Math.abs(cn_empirico - analitico) / analitico;
    
    console.log(`\nTESTE PARA N=${n}`);
    console.log(`- Somas Reais (Brute Force): ${real_somas}`);
    console.log(`- Somas Preditas (Teoria): ${predito.toFixed(0)}`);
    console.log(`- C(n) Empírico: ${cn_empirico.toFixed(5)}`);
    console.log(`- C(n) Analítico: ${analitico.toFixed(5)}`);
    console.log(`- Erro Relativo: ${(error * 100).toFixed(3)}%`);
    
    if (error < 0.02) { // Erro < 2% é aceitável para um crivo não infinito
        pass_count++;
    }
}

console.log("\n[VEREDITO RED TEAM]");
if (pass_count === points.length) {
    console.log("STATUS: PASSOU (A constante aditiva é idêntica ao produto infinito mesmo na escala 10^6).");
} else {
    console.log("STATUS: FALHOU (Há confounding não contabilizado. A equação teórica não segura o modelo empírico).");
}
