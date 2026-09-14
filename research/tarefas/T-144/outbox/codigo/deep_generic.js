const fs = require('fs');
const S = require('./schoof.js');

function isPrime(n) {
    if (n <= 1n) return false;
    if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n)
        if (n % i === 0n || n % (i + 2n) === 0n) return false;
    return true;
}

let startP = 10000000000n; // 10^10
let count = 0;
const LIMIT = 50;

let sum_v = {
    5: 0, 7: 0, 11: 0, 13: 0, 17: 0, 19: 0
};

console.log(`\n=== Escala Criptográfica: Ressonância GENÉRICA em p ~ 10^10 ===`);
console.log(`Coletando ${LIMIT} primos na vizinhança de 10 bilhões para y² = x³ + 3x + 5...\n`);

let t0 = Date.now();

for (let p = startP; count < LIMIT; p++) {
    if (!isPrime(p)) continue;
    
    // Curva y^2 = x^3 + 3x + 5 (Genérica, Sem CM)
    let a = 3n, b = 5n;
    
    // Check discriminant
    let disc = (4n * a * a * a + 27n * b * b) % p;
    if (disc === 0n) continue;

    let ap = S.schoof(a, b, p);
    let Np = p + 1n - BigInt(ap);
    
    for (let q in sum_v) {
        let q_big = BigInt(q);
        let temp = Np;
        while (temp % q_big === 0n) {
            sum_v[q]++;
            temp /= q_big;
        }
    }
    
    count++;
    if (count % 50 === 0) {
        console.log(` Progresso: ${count}/${LIMIT} primos processados...`);
    }
}
let t1 = Date.now();

console.log(`\nTempo total: ${((t1 - t0)/1000).toFixed(1)}s (${((t1-t0)/LIMIT).toFixed(1)}ms/primo)`);
console.log(`\n=== Fatoração de N_p na "Bacia Profunda" (Curva Genérica) ===\n`);

let qs = [5, 7, 11, 13, 17, 19];
for (let q of qs) {
    let expected = LIMIT / (q - 1);
    let actual = sum_v[q];
    let ratio = actual / expected;
    let status = ratio > 1.25 ? "↑ (Leve desvio)" : (ratio < 0.75 ? "↓ (Leve desvio)" : "~ NEUTRO");
    
    console.log(`Primo q = ${String(q).padStart(2)}`);
    console.log(`  Esperado: ${expected.toFixed(1)}`);
    console.log(`  Observado: ${actual}`);
    console.log(`  Razão O/E: ${ratio.toFixed(2)}  ${status}\n`);
}
