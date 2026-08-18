// Verificar hipótese spoke/não-spoke para N nos índices primos
// Usando dados completos de A004080

// A004080 completa (n -> a(n))
const A004080 = {
    0: 0n, 1: 1n, 2: 4n, 3: 11n, 4: 31n, 5: 83n, 6: 227n, 7: 616n,
    8: 1674n, 9: 4550n, 10: 12367n, 11: 33617n, 12: 91380n, 13: 248397n,
    14: 675214n, 15: 1835421n, 16: 4989191n, 17: 13562027n, 18: 36865412n,
    19: 100210581n, 20: 272400600n, 21: 740461601n, 22: 2012783315n,
    23: 5471312310n, 24: 14872568831n, 25: 40427833596n, 26: 109894245429n,
    27: 298723530401n, 28: 812014744422n, 29: 2207284924203n,
    30: 6000022499693n, 31: 16309752131262n, 32: 44334502845080n,
    33: 120513673457548n, 34: 327590128640500n, 35: 890482293866031n,
    36: 2420581837980561n, 37: 6579823624480555n, 38: 17885814992891026n,
    39: 48618685882356024n, 40: 132159290357566703n, 41: 359246197441016284n,
    42: 976532410446924923n, 43: 2654490306219185926n, 44: 7215652763216299614n,
    45: 19614177786721165095n, 46: 53316863057809197640n,
    47: 144930260000482107388n
};

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

function primorial_big(k) {
    let P = 1n;
    for (let i = 0; i < k; i++) P *= BigInt(primes[i]);
    return P;
}

function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b > 0n) { [a, b] = [b, a % b]; }
    return a;
}

console.log("=== Hipótese Spoke/Não-Spoke: Verificação Estendida ===\n");
console.log("k\tp\tP#\t\t\tN\t\t\t\tN mod P#\t\tspoke?\tλ=N/P#");

for (let k = 1; k <= 15; k++) {
    const p = primes[k - 1];
    if (A004080[p] === undefined) break;
    
    const N = A004080[p];
    const Pk = primorial_big(k);
    const residuo = N % Pk;
    
    // Verificar coprimalidade
    let isSpoke = true;
    for (let i = 0; i < k; i++) {
        if (residuo % BigInt(primes[i]) === 0n) { isSpoke = false; break; }
    }
    
    const lambda = N / Pk;  // BigInt integer division
    const spoke_str = isSpoke ? '✅' : '❌';
    
    console.log(`${k}\t${p}\t${Pk.toString().padEnd(20)}\t${N.toString().padEnd(25)}\t${residuo.toString().padEnd(15)}\t${spoke_str}\t${lambda}`);
}

// Verificar padrão
console.log("\n=== Padrão spoke/não-spoke (a partir de k=3) ===\n");
const pattern = [];
for (let k = 3; k <= 15; k++) {
    const p = primes[k - 1];
    if (A004080[p] === undefined) break;
    
    const N = A004080[p];
    const Pk = primorial_big(k);
    const residuo = N % Pk;
    
    let isSpoke = true;
    for (let i = 0; i < k; i++) {
        if (residuo % BigInt(primes[i]) === 0n) { isSpoke = false; break; }
    }
    pattern.push({ k, p, spoke: isSpoke });
}

console.log("Sequência: " + pattern.map(x => x.spoke ? 'S' : 'N').join(', '));
console.log("Primos:    " + pattern.map(x => x.p).join(', '));
console.log("\nAlternância perfeita? " + (pattern.every((x, i) => i === 0 || x.spoke !== pattern[i-1].spoke) ? "✅ SIM" : "❌ NÃO"));

// Verificar saltos e^gap com BigInt (usando float64 para ln)
console.log("\n=== Saltos N_{k+1}/N_k vs e^{gap} (região estável) ===\n");
console.log("p_k→p_{k+1}\tgap\tN_{k+1}/N_k (float)\te^{gap}\t\t\terro%");

let prevP = null, prevN = null;
for (let k = 3; k <= 15; k++) {
    const p = primes[k - 1];
    if (A004080[p] === undefined) break;
    const N = A004080[p];
    
    if (prevP !== null) {
        const gap = p - prevP;
        const ratio = Number(N) / Number(prevN);
        const expected = Math.exp(gap);
        const err = ((ratio - expected) / expected * 100);
        console.log(`${prevP}→${p}\t\t${gap}\t${ratio.toFixed(6)}\t\t\t${expected.toFixed(6)}\t\t${err.toFixed(6)}%`);
    }
    prevP = p;
    prevN = N;
}

// Verificar que fator divide o resíduo quando NÃO é spoke
console.log("\n=== Quando N não é spoke, que primo da base divide N mod P#? ===\n");
for (let k = 3; k <= 15; k++) {
    const p = primes[k - 1];
    if (A004080[p] === undefined) break;
    
    const N = A004080[p];
    const Pk = primorial_big(k);
    const residuo = N % Pk;
    
    const divisores = [];
    for (let i = 0; i < k; i++) {
        if (residuo % BigInt(primes[i]) === 0n) divisores.push(primes[i]);
    }
    
    if (divisores.length > 0) {
        console.log(`p=${p}: N mod P# = ${residuo}, divisível por: ${divisores.join(', ')}`);
    }
}
