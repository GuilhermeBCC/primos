const fs = require('fs');

// Crivo de Eratóstenes para gerar primos rapidamente
function sieve(max) {
    const isPrime = new Uint8Array(max + 1);
    isPrime.fill(1);
    isPrime[0] = 0;
    isPrime[1] = 0;
    for (let p = 2; p * p <= max; p++) {
        if (isPrime[p]) {
            for (let i = p * p; i <= max; i += p) {
                isPrime[i] = 0;
            }
        }
    }
    const primes = [];
    for (let p = 2; p <= max; p++) {
        if (isPrime[p]) primes.push(p);
    }
    return primes;
}

// Teorema de Kummer / Fórmula de Legendre para v_p(N!)
function legendreExponent(n, p) {
    let count = 0;
    let pk = p;
    while (pk <= n) {
        count += Math.floor(n / pk);
        pk *= p;
    }
    return count;
}

// Potência exata do primo p no coeficiente binomial central C(2n, n)
function centralBinomialExponent(n, p) {
    return legendreExponent(2 * n, p) - 2 * legendreExponent(n, p);
}

function analyze(maxN) {
    console.log(`Gerando primos até ${2 * maxN}...`);
    const primes = sieve(2 * maxN);
    let results = [];
    
    // Vamos coletar dados logarítmicos para visualizar o decaimento
    let step = 1000; 
    console.log(`Iniciando análise de Fatoração Bipartida...`);
    for (let n = 1000; n <= maxN; n += step) {
        let lnA = 0; // Logaritmo natural do Bloco A (Ruído Quadrático)
        let lnB = 0; // Logaritmo natural do Bloco B (Squarefree puro)
        const root = Math.sqrt(2 * n);
        
        for (let i = 0; i < primes.length; i++) {
            const p = primes[i];
            if (p > 2 * n) break;
            
            const exp = centralBinomialExponent(n, p);
            if (exp > 0) {
                if (p <= root) {
                    lnA += exp * Math.log(p);
                } else {
                    // Pelo teorema de Kummer, exp deve ser sempre exatamente 1 aqui.
                    if (exp > 1) {
                        console.error(`ANOMALIA ENCONTRADA: p=${p} > sqrt(2n) tem expoente ${exp} > 1!`);
                    }
                    lnB += exp * Math.log(p);
                }
            }
        }
        
        const ratio = lnA > 0 ? lnB / lnA : 0;
        results.push({n, lnA, lnB, ratio});
    }
    return results;
}

const maxN = 100000;
const data = analyze(maxN);

let csv = "n,lnA,lnB,ratio_B_A\n";
data.forEach(d => {
    csv += `${d.n},${d.lnA.toFixed(4)},${d.lnB.toFixed(4)},${d.ratio.toFixed(4)}\n`;
});

fs.writeFileSync('rota1_resultados.csv', csv);
console.log(`\n=== ANÁLISE CONCLUÍDA ===`);
console.log(`Resultados salvos em rota1_resultados.csv`);
console.log(`Para n = ${data[data.length-1].n}:`);
console.log(`Massa do Ruído (ln A)      : ${data[data.length-1].lnA.toFixed(2)}`);
console.log(`Massa Squarefree (ln B)    : ${data[data.length-1].lnB.toFixed(2)}`);
console.log(`Razão de Domínio (lnB/lnA) : ${data[data.length-1].ratio.toFixed(4)}x`);
