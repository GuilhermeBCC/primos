const fs = require('fs');

// Matrix Domain + Geometria de Diferença (Fermat Pruning)
// N = A^2 - B^2  -> P = A - B, Q = A + B

const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n];

function getPrimorial(k) {
    let p = 1n;
    for(let i=0; i<k; i++) p *= PRIMES[i];
    return p;
}

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function modInverse(a, m) {
    let m0 = m, t, q;
    let x0 = 0n, x1 = 1n;
    if (m === 1n) return 0n;
    while (a > 1n) {
        q = a / m;
        t = m;
        m = a % m;
        a = t;
        t = x0;
        x0 = x1 - q * x0;
        x1 = t;
    }
    if (x1 < 0n) x1 += m0;
    return x1;
}

// Encontra os Spokes válidos (coprimos) para um Primorial
function getSpokes(base) {
    let spokes = [];
    for (let i = 1n; i < base; i++) {
        if (gcd(i, base) === 1n) spokes.push(i);
    }
    return spokes;
}

function findDomainPortals(N, level) {
    const B = getPrimorial(level);
    const S_N = N % B;
    const spokes = getSpokes(B);
    
    let valid_SA = new Set();
    
    for (let S_P of spokes) {
        const inv_P = modInverse(S_P, B);
        const S_Q = (S_N * inv_P) % B;
        
        // Em Fermat, A = (P + Q) / 2
        // A mod (B/2) = (S_P + S_Q)/2 mod (B/2)
        let sum = S_P + S_Q;
        let S_A = (sum / 2n) % (B / 2n);
        valid_SA.add(S_A);
    }
    return { base: B, target_spoke: S_N, valid_SA: Array.from(valid_SA).sort((a,b)=>Number(a-b)) };
}

function testFermatMatrix(N) {
    console.log(`================================================`);
    console.log(` ALVO RSA (Semiprimo N) = ${N}`);
    console.log(`================================================\n`);

    for (let level = 1; level <= 6; level++) {
        const B = getPrimorial(level);
        const half_B = B / 2n;
        
        let res = findDomainPortals(N, level);
        
        console.log(`[NÍVEL ${level}] Base: ${B} (Modulo de Fermat A: ${half_B})`);
        
        let total_possible_A = Number(half_B);
        let valid_A_count = res.valid_SA.length;
        let prune_ratio = (1 - (valid_A_count / total_possible_A)) * 100;
        
        console.log(`-> Valores válidos de A mod ${half_B}: ${valid_A_count} de ${total_possible_A}`);
        console.log(`-> ESPAÇO DE BUSCA DESCARTADO: ${prune_ratio.toFixed(2)}% da Geometria!`);
        
        if (valid_A_count <= 10) {
            console.log(`-> Filtros A: ${res.valid_SA.join(', ')}`);
        }
        console.log("");
    }
}

const N_target = 104729n * 1299709n; 
testFermatMatrix(N_target);
