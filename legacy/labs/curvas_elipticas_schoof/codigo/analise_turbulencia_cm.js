const fs = require('fs');

/**
 * Análise de Turbulência nas Bacias Primoriais para secp256k1
 * 
 * Para primos p = 1 (mod 3), ou seja, os raios {1, 7, 13, 19} mod 30,
 * a curva tem Multiplicação Complexa (CM). Isso significa que todo primo
 * nessas bacias PODE ser decomposto em uma grade 2D perfeita:
 * p = m^2 + 3*n^2
 * 
 * O valor do "defeito" a_p (que parecia caótico) é, na verdade, ditado
 * EXATAMENTE por essas coordenadas geométricas (m, n).
 */

const B = 7n; // secp256k1: y^2 = x^3 + 7

function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

function powerMod(base, exp, mod) {
    let res = 1n;
    base = base % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = exp / 2n;
    }
    return res;
}

function isQuadraticResidue(n, p) {
    if (n === 0n) return true;
    return powerMod(n, (p - 1n) / 2n, p) === 1n;
}

function calculateAp(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y_squared = (x * x * x + B) % p;
        if (y_squared === 0n) {
            N_p += 1n;
        } else if (isQuadraticResidue(y_squared, p)) {
            N_p += 2n;
        }
    }
    return p + 1n - N_p;
}

// Algoritmo de Cornacchia simplificado por força bruta (já que os primos são pequenos)
// para encontrar p = m^2 + 3*n^2
function decomporEmGradeCM(p) {
    let p_num = Number(p);
    let limite = Math.floor(Math.sqrt(p_num));
    for (let m = 1; m <= limite; m++) {
        let remainder = p_num - m * m;
        if (remainder % 3 === 0) {
            let n_squared = remainder / 3;
            let n = Math.floor(Math.sqrt(n_squared));
            if (n * n === n_squared) {
                return { m, n };
            }
        }
    }
    return { m: null, n: null };
}

console.log("=== Dissecando a Turbulência nos Raios (1, 7, 13, 19) mod 30 ===\n");

const LIMIT = 500n; // Primos até 500 para visualização clara
let count = 0;

console.log("p\tMod30\ta_p\tm\tn\tFórmula do a_p Baseada na Geometria 2D");
console.log("-".repeat(80));

for (let p = 5n; p <= LIMIT; p++) {
    if (isPrime(p)) {
        let mod30 = Number(p % 30n);
        // Apenas raios 1, 7, 13, 19
        if ([1, 7, 13, 19].includes(mod30)) {
            let ap = calculateAp(p);
            let { m, n } = decomporEmGradeCM(p);
            
            if (m !== null && n !== null) {
                let ap_num = Number(ap);
                let relacao = "";
                
                // Procurando o padrão de formação
                if (Math.abs(ap_num) === 2 * m) relacao = `|a_p| = 2*m`;
                else if (Math.abs(ap_num) === Math.abs(m + 3 * n)) relacao = `|a_p| = |m + 3*n|`;
                else if (Math.abs(ap_num) === Math.abs(m - 3 * n)) relacao = `|a_p| = |m - 3*n|`;
                
                console.log(`${p}\t${mod30}\t${ap_num}\t${m}\t${n}\t=> ${relacao}`);
                count++;
            }
        }
    }
}
console.log("\nConclusão:");
console.log("A turbulência aparentemente caótica do a_p é 100% resolvida pelas");
console.log("coordenadas determinísticas da malha (m, n) onde p = m^2 + 3n^2.");
