const fs = require('fs');

// ============================================================================
// FATORADOR HÍBRIDO: Fermat + Matriz de Domínios SpokeBit
// Quebrando a ineficiência de Fermat saltando 97.8% das checagens
// ============================================================================

const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n]; 
const BASE = 30030n;
const HALF_BASE = 15015n;

function gcd(a, b) {
    while (b !== 0n) { let temp = b; b = a % b; a = temp; }
    return a;
}

function modInverse(a, m) {
    let m0 = m, t, q;
    let x0 = 0n, x1 = 1n;
    if (m === 1n) return 0n;
    while (a > 1n) {
        q = a / m; t = m; m = a % m; a = t;
        t = x0; x0 = x1 - q * x0; x1 = t;
    }
    if (x1 < 0n) x1 += m0;
    return x1;
}

function isqrt(n) {
    if (n < 0n) return -1n;
    if (n === 0n) return 0n;
    let x0 = n / 2n;
    if (x0 !== 0n) {
        let x1 = (x0 + n / x0) / 2n;
        while (x1 < x0) { x0 = x1; x1 = (x0 + n / x0) / 2n; }
        return x0;
    }
    return 1n;
}

// 1. Geração da Matriz de Restrição
function getValidAFila(N) {
    let valid_SA = new Set();
    const S_N = N % BASE;
    
    let spokes = [];
    for(let i=1n; i<BASE; i++) {
        if(gcd(i, BASE) === 1n) spokes.push(i);
    }
    
    for(let S_P of spokes) {
        const inv_P = modInverse(S_P, BASE);
        const S_Q = (S_N * inv_P) % BASE;
        
        let sum = S_P + S_Q;
        let S_A = (sum / 2n) % HALF_BASE;
        valid_SA.add(S_A);
    }
    return Array.from(valid_SA).sort((a,b) => Number(a-b));
}

// 2. Fatoração Híbrida (Matriz + Geometria)
function hybridFactorize(N, valid_A) {
    console.log(`\n[+] Iniciando Fatoração Híbrida (Domain Matrix Fermat)...`);
    let start_time = Date.now();
    let iters = 0;
    
    let startA = isqrt(N);
    if(startA * startA < N) startA++;
    
    let base_mod = startA % HALF_BASE;
    let block_start = startA - base_mod;
    
    while(true) {
        for(let i=0; i<valid_A.length; i++) {
            let A = block_start + valid_A[i];
            if(A < startA) continue;
            
            iters++;
            let B_sq = A*A - N;
            
            // Fast check (Módulo 16 quadratic residues: 0, 1, 4, 9)
            let m16 = Number(B_sq & 15n);
            if(m16 !== 0 && m16 !== 1 && m16 !== 4 && m16 !== 9) continue;
            
            let root = isqrt(B_sq);
            if(root * root === B_sq) {
                let end_time = Date.now();
                console.log(`[VITÓRIA HÍBRIDA] Fatores encontrados em ${end_time - start_time}ms!`);
                console.log(`Iterações executadas: ${iters.toLocaleString()}`);
                console.log(`P = ${A - root}`);
                console.log(`Q = ${A + root}`);
                return;
            }
        }
        block_start += HALF_BASE;
    }
}

// 3. Fatoração Clássica (para comparação)
function classicFermat(N) {
    console.log(`\n[+] Iniciando Fatoração Fermat Clássico...`);
    let start_time = Date.now();
    let iters = 0;
    
    let A = isqrt(N);
    if(A * A < N) A++;
    
    while(true) {
        iters++;
        let B_sq = A*A - N;
        
        let m16 = Number(B_sq & 15n);
        if(m16 !== 0 && m16 !== 1 && m16 !== 4 && m16 !== 9) {
            A++;
            continue;
        }
        
        let root = isqrt(B_sq);
        if(root * root === B_sq) {
            let end_time = Date.now();
            console.log(`[VITÓRIA CLÁSSICA] Fatores encontrados em ${end_time - start_time}ms!`);
            console.log(`Iterações executadas: ${iters.toLocaleString()}`);
            console.log(`P = ${A - root}`);
            console.log(`Q = ${A + root}`);
            return;
        }
        A++;
    }
}

// ============================================================================
// TESTE DE CONCEITO
// Escolhemos um N que força o Fermat a iterar quase 2 milhões de vezes
// ============================================================================
const P_real = 10000000000000000000000000000000000000121n;
const Q_real = 10000000000000002828427124746190000000347n;
const N_target = P_real * Q_real;

console.log(`=================================================`);
console.log(`  ATAQUE RSA HÍBRIDO vs CLÁSSICO`);
console.log(`  Alvo N: ${N_target}`);
console.log(`=================================================\n`);

let t0 = Date.now();
let valid_A = getValidAFila(N_target);
let t1 = Date.now();
console.log(`[+] Matriz de Domínio (Base 30030) gerada em ${t1 - t0}ms.`);
console.log(`[+] Offsets retidos: ${valid_A.length} de ${HALF_BASE} (Poda de 97.8%)`);

hybridFactorize(N_target, valid_A);
// classicFermat(N_target);
