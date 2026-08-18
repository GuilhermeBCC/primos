const fs = require('fs');

/**
 * Tradução de Curvas Elípticas (Bitcoin secp256k1) para a Estrutura Primorial
 * 
 * Curva secp256k1: y^2 = x^3 + 7 mod p
 * Trabalhamos ESTRITAMENTE com inteiros em Corpos Finitos (Fp).
 * O objetivo é mapear o "erro" de distribuição de pontos (o rastro a_p)
 * para as Bacias Primoriais (ex: classes mod 30).
 */

const A = 0n;
const B = 7n; // secp256k1: y^2 = x^3 + 7

// Função para verificar se um número é primo
function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

// Exponenciação modular em inteiros (Fp)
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

// Retorna se um número 'n' é Resíduo Quadrático mod p
// Usando o critério de Euler: n^((p-1)/2) mod p == 1
function isQuadraticResidue(n, p) {
    if (n === 0n) return true; // 0 é raiz de si mesmo (x=0)
    let euler = powerMod(n, (p - 1n) / 2n, p);
    return euler === 1n; // se for p-1 (-1 mod p), não é resíduo
}

// Calcula os pontos e o rastro de Frobenius a_p para y^2 = x^3 + 7 mod p
function calculateBitcoinCurvePoints(p) {
    let N_p = 1n; // Inclui o ponto no infinito

    for (let x = 0n; x < p; x++) {
        let y_squared = (x * x * x + B) % p;
        
        if (y_squared === 0n) {
            N_p += 1n; // Apenas y=0
        } else if (isQuadraticResidue(y_squared, p)) {
            N_p += 2n; // Duas soluções para y (+ e -)
        }
    }
    
    // a_p = p + 1 - N_p
    let a_p = p + 1n - N_p;
    return { N_p, a_p };
}

console.log("=== Analisando a Curva do Bitcoin (secp256k1) em Corpos Finitos Módulo p ===");
console.log("Focando na correlação com a Roda Primorial Mod 30...\n");

const LIMIT = 5000n; // Primos até 5000 para amostra inicial
const resultados = [];

for (let p = 2n; p <= LIMIT; p++) {
    if (isPrime(p)) {
        // secp256k1 é má reduzida mod 2 e mod 7 (discriminante = -3387)
        let delta = (27n * B * B) % p;
        if (delta === 0n) {
            console.log(`[p=${p}] Má redução ignorada.`);
            continue;
        }

        let { N_p, a_p } = calculateBitcoinCurvePoints(p);
        let mod30 = p % 30n;
        
        resultados.push({
            p: Number(p),
            mod30: Number(mod30),
            N_p: Number(N_p),
            a_p: Number(a_p)
        });
    }
}

// Analisar por Spoke Primorial
const agrupamentoMod30 = {
    1:  { somaAp: 0, count: 0 },
    7:  { somaAp: 0, count: 0 },
    11: { somaAp: 0, count: 0 },
    13: { somaAp: 0, count: 0 },
    17: { somaAp: 0, count: 0 },
    19: { somaAp: 0, count: 0 },
    23: { somaAp: 0, count: 0 },
    29: { somaAp: 0, count: 0 }
};

let csvOutput = "p,mod30,N_p,a_p\n";
for (let r of resultados) {
    csvOutput += `${r.p},${r.mod30},${r.N_p},${r.a_p}\n`;
    if (agrupamentoMod30[r.mod30] !== undefined) {
        agrupamentoMod30[r.mod30].somaAp += r.a_p;
        agrupamentoMod30[r.mod30].count++;
    }
}

fs.writeFileSync('bitcoin_curve_mod30.csv', csvOutput);

console.log("Resumo por Raio Primorial (Spoke mod 30):");
console.log("Raio\tPrimos\tSoma dos Defeitos (a_p)\tMédia a_p");
for (let spoke in agrupamentoMod30) {
    let stats = agrupamentoMod30[spoke];
    let media = stats.count > 0 ? (stats.somaAp / stats.count).toFixed(2) : "0.00";
    console.log(`${spoke}\t${stats.count}\t${stats.somaAp}\t\t\t${media}`);
}

console.log(`\nDados detalhados salvos em bitcoin_curve_mod30.csv`);
