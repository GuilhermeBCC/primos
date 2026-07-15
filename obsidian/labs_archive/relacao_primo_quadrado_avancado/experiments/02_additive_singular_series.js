const fs = require('fs');
const path = require('path');

function getPrimes(limit) {
    let primes = [];
    let is_prime = new Array(limit + 1).fill(true);
    for(let p = 2; p <= limit; p++) {
        if(is_prime[p]) {
            primes.push(p);
            for(let i = p * p; i <= limit; i += p) is_prime[i] = false;
        }
    }
    return primes;
}

const primes = getPrimes(10000);

// Precompute C_base = \prod_p (1 - 1/(p^2-1)^2)
let C_base = 1.0;
for(let p of primes) {
    let p2_minus_1 = p*p - 1;
    C_base *= (1.0 - 1.0 / (p2_minus_1 * p2_minus_1));
}

function theoretical_Cn(n) {
    let C = C_base;
    for(let p of primes) {
        if(n % (p*p) === 0) {
            let p2_minus_1 = p*p - 1;
            let base_factor = 1.0 - 1.0 / (p2_minus_1 * p2_minus_1);
            let correction = 1.0 + 1.0 / p2_minus_1;
            C = C * (correction / base_factor);
        }
    }
    return C;
}

// In Estermann's theorem, R(n) ~ n * S_sf(n)
// Let's compute the empirical R(n) using a simple sieve
// Q_indic is indicator of squarefree numbers
const MaxN = 100000;
let is_sf = new Array(MaxN + 1).fill(true);
for(let p of primes) {
    let p2 = p * p;
    if(p2 > MaxN) break;
    for(let i = p2; i <= MaxN; i += p2) is_sf[i] = false;
}

function empirical_Rn(n) {
    let count = 0;
    for(let a = 1; a < n; a++) {
        if(is_sf[a] && is_sf[n-a]) {
            count++;
        }
    }
    return count;
}

function main() {
    console.log("=== EXPERIMENT 02: ADDITIVE SINGULAR SERIES ===");
    
    // Ensure outputs/csv directory exists
    const csvDir = path.join(__dirname, '..', 'outputs', 'csv');
    fs.mkdirSync(csvDir, { recursive: true });
    
    let out = "N,Empirical_R_n,Theoretical_R_n,Error_Percent\n";
    const density_base = Math.pow(6.0 / (Math.PI * Math.PI), 2); // (6/pi^2)^2
    
    // Compare in the range [36000, 46000] with step 1000
    for(let n = 36000; n <= 46000; n += 1000) {
        let emp = empirical_Rn(n);
        let Cn = theoretical_Cn(n);
        let theor = n * density_base * Cn;
        let err_pct = Math.abs(emp - theor) / emp * 100;
        
        out += `${n},${emp},${theor.toFixed(2)},${err_pct.toFixed(4)}\n`;
        console.log(`N=${n} | Empirical: ${emp} | Theoretical: ${theor.toFixed(2)} | Error: ${err_pct.toFixed(4)}%`);
    }
    
    const csvPath = path.join(csvDir, 'additive_singular_series.csv');
    fs.writeFileSync(csvPath, out);
    console.log(`Saved CSV results to: ${csvPath}`);
}

main();
