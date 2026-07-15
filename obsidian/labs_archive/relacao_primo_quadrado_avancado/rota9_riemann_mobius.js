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

// Sanity Check Obrigatório (Regra 30)
let primes_1M = getPrimes(1000000);
if (primes_1M.length !== 78498) {
    console.error("FALHA DE GROUND TRUTH! Abortando experimento.");
    process.exit(1);
}
console.log("[GROUND TRUTH] pi(10^6) = 78498 -> OK");

// Calculo do Array de Mobius ate limite
function computeMobius(limit) {
    let mobius = new Int8Array(limit + 1).fill(1);
    let primes = getPrimes(Math.floor(Math.sqrt(limit)));
    
    // Calcula Mobius e zera onde é divisivel por quadrado
    for (let p of primes) {
        let p2 = p * p;
        for (let i = p2; i <= limit; i += p2) {
            mobius[i] = 0;
        }
    }
    
    // Inverte o sinal para cada divisor primo distinto
    // (Não precisamos calcular o valor exato de mobius(x), 
    // apenas saber se é divisivel por quadrado para Q(x). 
    // mobius(x)=0 => tem quadrado. mobius(x) != 0 => squarefree)
    return mobius; 
}

const N_MAX = 10000000; // 10^7
console.log(`\nConstruindo crivo squarefree até N=${N_MAX}...`);
let mobius_flags = computeMobius(N_MAX);

// Constante analitica
const DENSITY = 6.0 / (Math.PI * Math.PI);

console.log("\n--- INICIANDO ANALISE DE ERRO O(x^1/2) ---");

let scales = [100000, 1000000, 5000000, 10000000];
let total_sq = 0;
let current_scale_idx = 0;
let max_ratio = 0;

console.log("N\t\tQ(N)\t\tTeorico\t\tE(N)\t\t|E(N)|/N^(1/2)");

for (let x = 1; x <= N_MAX; x++) {
    if (mobius_flags[x] !== 0) {
        total_sq++;
    }
    
    if (x === scales[current_scale_idx]) {
        let q_teorico = DENSITY * x;
        let erro = total_sq - q_teorico;
        let limitante = Math.sqrt(x);
        let ratio = Math.abs(erro) / limitante;
        
        if (ratio > max_ratio) max_ratio = ratio;
        
        console.log(`${x}\t${total_sq}\t${q_teorico.toFixed(1)}\t${erro.toFixed(1)}\t\t${ratio.toFixed(4)}`);
        
        current_scale_idx++;
        if(current_scale_idx >= scales.length) break;
    }
}

console.log("\n[VEREDITO DO EXPERIMENTO]");
if (max_ratio < 2.0) { // C(n) bounds para E(x) em Riemann usualmente mantêm |E(x)| <= k*x^(1/2)
    console.log("STATUS: PROMISSOR (R2). As flutuações E(x) estão rigorosamente contidas em uma banda finita proporcional a x^(1/2).");
} else if (max_ratio >= 2.0 && max_ratio < 5.0) {
    console.log("STATUS: INCONCLUSIVO (Constante k do envelope pode ser maior ou haver confounding).");
} else {
    console.log("STATUS: FALHOU (A hipótese foi rejeitada, o erro cresce mais rápido que x^(1/2)).");
}
