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

const LIMIT = 15000n; // Primos até 15.000 para velocidade
const BINS = 20;

function runSatoTate(a, b, name, isCM) {
    console.log(`\n=== Analisando Curva: ${name} (y² = x³ + ${a}x + ${b}) ===`);
    let histogram = new Array(BINS).fill(0);
    let total = 0;
    
    let t0 = Date.now();
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        
        // Verifica se a curva é não-singular (discriminante != 0)
        let disc = (4n * a * a * a + 27n * b * b) % p;
        if (disc === 0n) continue;
        
        let ap = S.schoof(a, b, p);
        
        // Normalização de Sato-Tate: x = a_p / 2√p
        let sqrt_p = Math.sqrt(Number(p));
        let x = ap / (2 * sqrt_p);
        
        // Proteção contra float precision excedendo [-1, 1] marginalmente
        if (x < -1) x = -1;
        if (x > 1) x = 0.999999;
        if (x === 1) x = 0.999999;
        
        // Mapear para bin (0 a BINS-1)
        let bin = Math.floor((x + 1) / 2 * BINS);
        if (bin >= BINS) bin = BINS - 1;
        if (bin < 0) bin = 0;
        
        histogram[bin]++;
        total++;
    }
    let t1 = Date.now();
    
    console.log(`Testados ${total} primos em ${(t1 - t0)/1000}s`);
    console.log(`\nDistribuição de cos(θ_p) em [-1, 1] (${BINS} bins):`);
    
    // Imprimir o histograma em ASCII art
    let maxBin = Math.max(...histogram);
    for (let i = 0; i < BINS; i++) {
        let range_start = (-1 + (2 * i) / BINS).toFixed(2);
        let range_end = (-1 + (2 * (i + 1)) / BINS).toFixed(2);
        
        // Destacar o bin zero para curvas CM
        let isZeroBin = (i === Math.floor(BINS/2) || i === Math.floor((BINS-1)/2));
        let marker = (isCM && isZeroBin && histogram[i] > maxBin/2) ? ">>>" : "   ";
        
        let barLen = Math.round((histogram[i] / maxBin) * 40);
        let bar = "█".repeat(barLen);
        let perc = ((histogram[i] / total) * 100).toFixed(1);
        
        console.log(`${marker} [${range_start.padStart(5)}, ${range_end.padStart(5)}) | ${String(histogram[i]).padStart(4)} (${perc.padStart(4)}%) | ${bar}`);
    }
}

console.log("Iniciando Caçada de Sato-Tate com Algoritmo de Schoof...");

// Curva CM (secp256k1)
runSatoTate(0n, 7n, "secp256k1 (CM por Z[ω])", true);

// Curva Genérica
runSatoTate(3n, 5n, "Genérica 1", false);

// Outra Genérica
runSatoTate(1n, 1n, "Genérica 2", false);
