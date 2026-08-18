const fs = require('fs');

const N = 50000;

// 1. Sieve for squarefree numbers
const is_sq = new Uint8Array(N + 1);
is_sq.fill(1);
is_sq[0] = 0;
for (let p = 2; p * p <= N; p++) {
    // If p is prime
    let is_prime = true;
    for (let i = 2; i * i <= p; i++) {
        if (p % i === 0) { is_prime = false; break; }
    }
    if (is_prime) {
        let p2 = p * p;
        for (let i = p2; i <= N; i += p2) {
            is_sq[i] = 0;
        }
    }
}

const PI2_6 = 6.0 / (Math.PI * Math.PI);
const BASE_PROB = PI2_6 * PI2_6; // ~0.3695

let out = "n,R_sq,E_sq,C_n,mod4,mod9\n";
console.log("Calculando R_sq(n) para n até", N, "...");

let avg_C = 0;
let count_C = 0;

for (let n = 2; n <= N; n++) {
    let R = 0;
    for (let a = 1; a < n; a++) {
        if (is_sq[a] && is_sq[n - a]) {
            R++;
        }
    }
    
    let E = n * BASE_PROB;
    let C_n = R / E;
    
    avg_C += C_n;
    count_C++;
    
    if (n % 1000 === 0) {
        out += `${n},${R},${E.toFixed(2)},${C_n.toFixed(4)},${n%4},${n%9}\n`;
    }
}

fs.writeFileSync('rota2_resultados.csv', out);
console.log(`C(n) médio global observado: ${(avg_C / count_C).toFixed(4)}`);
console.log("Resultados de amostras salvos em rota2_resultados.csv");
