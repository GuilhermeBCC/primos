const fs = require('fs');

// Matriz de Domínios (RSA Domain Matrix Explorer)
// Fatoração de Semiprimos usando o Grafo Primorial de Spokes

const PRIMES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n];

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function getPrimorial(k) {
    let p = 1n;
    for(let i = 0; i < k; i++) p *= PRIMES[i];
    return p;
}

// Encontra os Spokes válidos (coprimos) para um Primorial
function getSpokes(base) {
    let spokes = [];
    for (let i = 1n; i < base; i++) {
        if (gcd(i, base) === 1n) spokes.push(i);
    }
    return spokes;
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

// Dado um Semiprimo N e um Nível (Base), descobre os pares exatos (Portais) de Fatores
function findDomainPortals(N, level) {
    const B = getPrimorial(level);
    const S_N = N % B;
    const spokes = getSpokes(B);
    
    let portals = [];
    // Para cada Spoke candidato a P, existe apenas UM Spoke candidato a Q
    for (let S_P of spokes) {
        const inv_P = modInverse(S_P, B);
        const S_Q = (S_N * inv_P) % B;
        
        // P x Q e Q x P são o mesmo par (simetria espelhada na matriz)
        if (S_P <= S_Q) {
            portals.push({ P_spoke: S_P, Q_spoke: S_Q });
        }
    }
    return { base: B, target_spoke: S_N, portals };
}

function exploreRSA(N) {
    console.log(`================================================`);
    console.log(` ALVO RSA (Semiprimo N) = ${N}`);
    console.log(`================================================\n`);

    let previousPortals = 1;
    for (let level = 1; level <= 5; level++) {
        let res = findDomainPortals(N, level);
        console.log(`[NÍVEL ${level}] Base Primorial: ${res.base} | N caiu no Spoke: ${res.target_spoke}`);
        console.log(`-> Pares de Domínio possíveis (Espaço de Busca): ${res.portals.length}`);
        
        let branchGrowth = res.portals.length / previousPortals;
        console.log(`-> Crescimento da Árvore: ${branchGrowth.toFixed(2)}x`);
        previousPortals = res.portals.length;
        
        if (level <= 3) { // Exibir os pares apenas nos níveis pequenos para não poluir
            let pairs = res.portals.map(p => `(${p.P_spoke} x ${p.Q_spoke})`).join(', ');
            console.log(`-> Portais válidos: ${pairs}`);
        } else {
            console.log(`-> Portais válidos: Omitidos (Matriz Grande)`);
        }
        
        // Simular a Fatoração Top-Down Clássica
        // A beleza é que os verdadeiros fatores de N ESTÃO dentro de um desses pares OBRIGATORIAMENTE
        console.log("");
    }
}

// Testando com um semiprimo clássico (RSA pequeno)
// P = 1009, Q = 3001
const N_small = 1009n * 3001n; 
exploreRSA(N_small);

// P = 104729, Q = 1299709
const N_medium = 104729n * 1299709n;
exploreRSA(N_medium);
