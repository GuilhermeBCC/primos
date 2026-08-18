const fs = require('fs');

// Constante de Artin-like base para todos os primos
// C_base = \prod_p (1 - 1/(p^2 - 1)^2)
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

let C_base = 1.0;
for(let p of primes) {
    let p2_minus_1 = p*p - 1;
    C_base *= (1.0 - 1.0 / (p2_minus_1 * p2_minus_1));
}

function theoretical_Cn(n) {
    let C = C_base;
    for(let p of primes) {
        if(n % (p*p) === 0) {
            // Se p^2 divide n, removemos o fator base e multiplicamos pelo fator de correção positivo
            let p2_minus_1 = p*p - 1;
            let base_factor = 1.0 - 1.0 / (p2_minus_1 * p2_minus_1);
            let correction = 1.0 + 1.0 / p2_minus_1;
            C = C * (correction / base_factor);
        }
    }
    return C;
}

console.log("=== ANÁLISE HARDY-LITTLEWOOD: FATOR DE CORREÇÃO C(n) ===");
console.log(`C_base global (limite estrito): ${C_base.toFixed(6)}`);

// Vamos calcular os teóricos para os exatos N do Rota 2 (múltiplos de 1000)
let out = "N,Cn_Teorico,Mod9,Mod25\n";
for(let n = 36000; n <= 46000; n += 1000) {
    let Cn = theoretical_Cn(n);
    let mod9 = n % 9 === 0 ? "YES" : "NO";
    let mod25 = n % 25 === 0 ? "YES" : "NO";
    out += `${n},${Cn.toFixed(4)},${mod9},${mod25}\n`;
    console.log(`N=${n} | Teórico: ${Cn.toFixed(4)} | Div(9)? ${mod9} | Div(25)? ${mod25}`);
}

fs.writeFileSync("rota6_hardy_littlewood.csv", out);
