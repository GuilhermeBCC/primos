/**
 * CARÁTER CÚBICO V9: Determinação de a_p via ponto da curva
 * 
 * Insight final: temos 6 candidatos para a_p (3 expressões × 2 sinais).
 * Para o a_p verdadeiro, N_p = p + 1 - a_p é a ORDEM do grupo E(Fp).
 * Logo [N_p]P = O (ponto no infinito) para qualquer P ∈ E(Fp).
 * 
 * Algoritmo:
 * 1. Decompor p = s² + st + t² (O(√p))
 * 2. Gerar 6 candidatos: ±(2s+t), ±(s+2t), ±(t-s)
 * 3. Encontrar UM ponto P na curva (O(1) tentativas)
 * 4. Para cada candidato, testar [p+1-a_cand]P = O (O(log p))
 * 5. O único que dá O é o a_p correto
 * 
 * Complexidade: O(√p + 6·log²p) vs O(p) da força bruta = speedup ~√p
 */

function isPrime(n) {
    if (n <= 1n) return false; if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n)
        if (n % i === 0n || n % (i + 2n) === 0n) return false;
    return true;
}

function powerMod(b, e, m) {
    let r = 1n; b = ((b % m) + m) % m;
    while (e > 0n) { if (e % 2n === 1n) r = (r * b) % m; b = (b * b) % m; e /= 2n; }
    return r;
}

// Ponto no infinito representado como null
// Pontos afins como { x: BigInt, y: BigInt }

function pointAdd(P, Q, p) {
    if (!P) return Q;
    if (!Q) return P;
    
    if (P.x === Q.x) {
        if (P.y === Q.y) {
            // Duplicação: λ = 3x²/(2y) (a=0 para x³+D)
            if (P.y === 0n) return null;
            let num = (3n * P.x * P.x) % p;
            let den = (2n * P.y) % p;
            let denInv = powerMod(den, p - 2n, p);
            let lam = (num * denInv) % p;
            let rx = ((lam * lam - 2n * P.x) % p + p) % p;
            let ry = ((lam * (P.x - rx) - P.y) % p + p) % p;
            return { x: rx, y: ry };
        }
        return null; // P + (-P) = O
    }
    
    let num = ((Q.y - P.y) % p + p) % p;
    let den = ((Q.x - P.x) % p + p) % p;
    let denInv = powerMod(den, p - 2n, p);
    let lam = (num * denInv) % p;
    let rx = ((lam * lam - P.x - Q.x) % p + p) % p;
    let ry = ((lam * (P.x - rx) - P.y) % p + p) % p;
    return { x: rx, y: ry };
}

function scalarMul(k, P, p) {
    if (k === 0n || !P) return null;
    if (k < 0n) {
        P = { x: P.x, y: (p - P.y) % p }; // -P
        k = -k;
    }
    let result = null;
    let temp = { ...P };
    while (k > 0n) {
        if (k % 2n === 1n) result = pointAdd(result, temp, p);
        temp = pointAdd(temp, temp, p);
        k /= 2n;
    }
    return result;
}

// Encontrar um ponto na curva y² = x³ + D
function encontrarPonto(D, p) {
    for (let x = 0n; x < p; x++) {
        let rhs = (x * x * x + D) % p;
        if (rhs === 0n) return { x, y: 0n };
        if (powerMod(rhs, (p - 1n) / 2n, p) === 1n) {
            // Raiz quadrada
            let y;
            if (p % 4n === 3n) {
                y = powerMod(rhs, (p + 1n) / 4n, p);
            } else {
                y = tonelliSqrt(rhs, p);
            }
            if (y !== null && (y * y) % p === rhs) return { x, y };
        }
    }
    return null;
}

function tonelliSqrt(n, p) {
    n = ((n % p) + p) % p;
    if (n === 0n) return 0n;
    if (powerMod(n, (p - 1n) / 2n, p) !== 1n) return null;
    if (p % 4n === 3n) return powerMod(n, (p + 1n) / 4n, p);
    let q = p - 1n, s = 0n;
    while (q % 2n === 0n) { q /= 2n; s++; }
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) z++;
    let M = s, c = powerMod(z, q, p);
    let t = powerMod(n, q, p), R = powerMod(n, (q + 1n) / 2n, p);
    while (true) {
        if (t === 1n) return R;
        let i = 1n, tmp = (t * t) % p;
        while (tmp !== 1n) { tmp = (tmp * tmp) % p; i++; }
        let b = c;
        for (let j = 0n; j < M - i - 1n; j++) b = (b * b) % p;
        M = i; c = (b * b) % p; t = (t * c) % p; R = (R * b) % p;
    }
}

function decomporEisenstein(p) {
    let pn = Number(p);
    for (let s = 0; s * s <= pn; s++) {
        let disc = 4 * pn - 3 * s * s;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd * sd === disc && (-s + sd) % 2 === 0) {
            let t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t === pn) return { s, t };
        }
    }
    return null;
}

// Ground truth (força bruta)
function calcularApDireto(D, p) {
    let Np = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) Np += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) Np += 2n;
    }
    return Number(p + 1n - Np);
}

// === ALGORITMO PRINCIPAL ===
function preverAp(D, p) {
    let decomp = decomporEisenstein(p);
    if (!decomp) return null;
    
    let { s, t } = decomp;
    
    // 6 candidatos para a_p (ou menos se t-s = 0 etc.)
    let candidatos = new Set();
    candidatos.add(2*s + t);
    candidatos.add(-(2*s + t));
    candidatos.add(s + 2*t);
    candidatos.add(-(s + 2*t));
    candidatos.add(t - s);
    candidatos.add(-(t - s));
    
    let candidatosArr = [...candidatos].filter(a => a !== 0);
    
    // Encontrar um ponto na curva
    let P = encontrarPonto(D, p);
    if (!P) return null;
    
    // Garantir que P não é trivial (ordem > 1)
    if (P.y === 0n) {
        // Ponto de ordem 2, tentar outro
        for (let x = P.x + 1n; x < p; x++) {
            let rhs = (x * x * x + D) % p;
            if (rhs === 0n) continue;
            if (powerMod(rhs, (p - 1n) / 2n, p) === 1n) {
                let y = p % 4n === 3n ? powerMod(rhs, (p+1n)/4n, p) : tonelliSqrt(rhs, p);
                if (y !== null && (y * y) % p === rhs) { P = { x, y }; break; }
            }
        }
    }
    
    // Testar cada candidato
    let resultados = [];
    for (let a_cand of candidatosArr) {
        let N_cand = BigInt(Number(p) + 1 - a_cand);
        let Q = scalarMul(N_cand, P, p);
        if (!Q) { // Q = O → candidato possível
            resultados.push(a_cand);
        }
    }
    
    if (resultados.length === 1) return resultados[0];
    
    // Se mais de um candidato funciona (P tem ordem que divide múltiplos N),
    // tentar com mais pontos para desambiguar
    if (resultados.length > 1) {
        let remaining = [...resultados];
        for (let startX = P.x + 1n; startX < p && remaining.length > 1; startX++) {
            let rhs = (startX * startX * startX + D) % p;
            if (rhs === 0n) continue;
            if (powerMod(rhs, (p - 1n) / 2n, p) !== 1n) continue;
            let y = p % 4n === 3n ? powerMod(rhs, (p+1n)/4n, p) : tonelliSqrt(rhs, p);
            if (y === null || (y * y) % p !== rhs) continue;
            let P2 = { x: startX, y };
            let filtered = [];
            for (let a_cand of remaining) {
                let N_cand = BigInt(Number(p) + 1 - a_cand);
                let Q = scalarMul(N_cand, P2, p);
                if (!Q) filtered.push(a_cand);
            }
            if (filtered.length >= 1) remaining = filtered;
        }
        if (remaining.length >= 1) return remaining[0];
    }
    
    return null; // Nenhum candidato → algo errado
}

// === TESTE ===
const D = 7n;
const LIMIT = 5000n;

console.log("═".repeat(90));
console.log("V9: Previsão de a_p via multiplicação escalar (SEM contar pontos)");
console.log("Curva: y² = x³ + 7 (secp256k1)");
console.log("═".repeat(90));

let acertos = 0, total = 0, falhas = 0;

console.log("\np\ta_p(real)\ta_p(prev)\tOK?");
console.log("-".repeat(60));

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = calcularApDireto(D, p);
    let ap_prev = preverAp(D, p);
    total++;
    
    if (ap_prev === null) { falhas++; continue; }
    
    let ok = ap_prev === ap_real;
    if (ok) acertos++;
    
    if (total <= 25 || !ok) {
        console.log(`${p}\t${ap_real}\t\t${ap_prev}\t\t${ok ? "✓" : "✗"}`);
    }
}

console.log(`\n${"═".repeat(90)}`);
console.log(`RESULTADO FINAL`);
console.log(`Acertos: ${acertos}/${total} = ${(100*acertos/total).toFixed(1)}%`);
console.log(`Falhas: ${falhas}`);

if (acertos === total) {
    console.log(`\n🎯 100%! Previsão PERFEITA de a_p sem contar pontos!`);
    console.log(`Complexidade: O(√p + log²p) vs O(p) — speedup de √p`);
}

// Teste com outras curvas
console.log(`\n\n${"═".repeat(90)}`);
console.log("Verificação em outras curvas CM");
console.log("═".repeat(90));

for (let Dval of [1n, 2n, 3n, 5n, 11n]) {
    let ac = 0, tot = 0;
    for (let p = 11n; p <= 2000n; p++) {
        if (!isPrime(p) || p % 3n !== 1n) continue;
        if ((27n * Dval * Dval) % p === 0n) continue;
        let ap_real = calcularApDireto(Dval, p);
        let ap_prev = preverAp(Dval, p);
        tot++;
        if (ap_prev === ap_real) ac++;
    }
    console.log(`y²=x³+${Dval}: ${ac}/${tot} = ${(100*ac/tot).toFixed(1)}%`);
}
