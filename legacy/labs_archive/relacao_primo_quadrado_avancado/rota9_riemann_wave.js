const fs = require('fs');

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

function computeMobius(limit) {
    let mobius = new Int8Array(limit + 1).fill(1);
    let primes = getPrimes(Math.floor(Math.sqrt(limit)));
    
    for (let p of primes) {
        let p2 = p * p;
        for (let i = p2; i <= limit; i += p2) {
            mobius[i] = 0;
        }
    }
    return mobius; 
}

const N_MAX = 10000000; // 10^7
let mobius_flags = computeMobius(N_MAX);
const DENSITY = 6.0 / (Math.PI * Math.PI);

console.log("Calculando o envelope contínuo das oscilações E(x)...");

let total_sq = 0;
let window_size = 100000; // Analisar em janelas de 100k
let current_max_ratio = 0;
let current_min_ratio = 0;

let results = [];
results.push("N_Window\tMax_Ratio\tMin_Ratio\tMax_E(x)\tMin_E(x)");

let local_max_e = -Infinity;
let local_min_e = Infinity;
let local_max_ratio = -Infinity;
let local_min_ratio = Infinity;

for (let x = 1; x <= N_MAX; x++) {
    if (mobius_flags[x] !== 0) {
        total_sq++;
    }
    
    let q_teorico = DENSITY * x;
    let erro = total_sq - q_teorico;
    let ratio = erro / Math.sqrt(x);
    
    if (erro > local_max_e) local_max_e = erro;
    if (erro < local_min_e) local_min_e = erro;
    if (ratio > local_max_ratio) local_max_ratio = ratio;
    if (ratio < local_min_ratio) local_min_ratio = ratio;
    
    if (x % window_size === 0) {
        results.push(`${x}\t${local_max_ratio.toFixed(5)}\t${local_min_ratio.toFixed(5)}\t${local_max_e.toFixed(1)}\t${local_min_e.toFixed(1)}`);
        
        // Reset local trackers for the next window
        local_max_e = -Infinity;
        local_min_e = Infinity;
        local_max_ratio = -Infinity;
        local_min_ratio = Infinity;
    }
}

// Write to a file for analysis
fs.writeFileSync('riemann_mobius_envelope.txt', results.join('\n'));
console.log(`Análise contínua concluída. O envelope de $10^7$ com janelas de $100k$ foi salvo em riemann_mobius_envelope.txt.`);
