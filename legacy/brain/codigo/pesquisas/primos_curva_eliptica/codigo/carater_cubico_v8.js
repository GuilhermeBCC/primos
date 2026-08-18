/**
 * CARÁTER CÚBICO V8: Desambiguação via ponto da curva
 * 
 * O problema: existem 2 primárias π e π̄. Ambas satisfazem
 * A≡2(mod 3), B≡0(mod 3). Precisamos de um critério extra.
 * 
 * Solução: Usar a fórmula 4p = a_p² + 3·b² onde a_p = Tr(π) = 2A-B.
 * Sabemos que a_p ≡ 1 (mod 3) para a normalização correta.
 * (Isso vem do fato de que π primário → Tr(π) ≡ 1 mod 3)
 * 
 * Verificação: se π = A + Bω primário (A≡2, B≡0 mod 3):
 *   Tr(π) = 2A - B ≡ 2·2 - 0 = 4 ≡ 1 (mod 3) ✓
 *   Tr(π̄) = 2(A-B) - (-B) = 2A - B = mesmo! 
 * 
 * Hmm, Tr(π) = Tr(π̄) sempre! Então o rastro não distingue.
 * 
 * OK, abordagem diferente. Para curvas CM por disc -3:
 * a_p = Tr(π) onde π é o FROBENIUS GEOMÉTRICO normalizado.
 * 
 * A fórmula exata (Rubin-Silverberg, Ireland-Rosen Thm 9.4.2):
 * 
 * Se p ≡ 1 (mod 3) e p = ππ̄ em Z[ω] com π ≡ -1 (mod (1-ω)³):
 *   #E(Fp) = |π - 1|² = p + 1 - (π + π̄) = p + 1 - Tr(π)
 *   Logo a_p = Tr(π)
 * 
 * A condição π ≡ -1 (mod (1-ω)³) é mais refinada que A≡2,B≡0(mod 3).
 * Note que (1-ω)³ = -3ω, logo mod (1-ω)³ = mod 3ω.
 * 
 * Em Z[ω], (1-ω)² = -3ω, e (1-ω)³ = -3ω(1-ω) = 3(ω²-ω) = 3(-1-2ω).
 * Hmm, vamos computar: (1-ω)² = 1 - 2ω + ω² = 1 - 2ω + (-1-ω) = -3ω.
 * (1-ω)³ = (1-ω)·(-3ω) = -3ω + 3ω² = -3ω + 3(-1-ω) = -3 - 6ω.
 * Portanto (1-ω)³ = -(3 + 6ω).
 * 
 * A condição π ≡ -1 (mod 3) é:
 *   A + Bω ≡ -1 (mod 3) → A ≡ -1 ≡ 2 (mod 3), B ≡ 0 (mod 3)
 * 
 * Mas precisamos de mod (1-ω)³, que é mais fino!
 * π = A + Bω ≡ -1 (mod (1-ω)³)
 * 
 * Vamos calcular. 3 | (1-ω)³... na verdade (1-ω)² = -3ω, logo
 * 3 = -(1-ω)²/ω = -(1-ω)² · ω². Portanto 3 ~ (1-ω)².
 * 
 * Mod (1-ω)³ é mais restritivo que mod 3.
 * π ≡ -1 mod (1-ω)³ significa A + Bω + 1 é divisível por (1-ω)³.
 * 
 * Vou verificar numericamente qual condição distingue.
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
function calcularAp(D, p) {
    let Np = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) Np += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) Np += 2n;
    }
    return Number(p + 1n - Np);
}
function decomporEisenstein(p) {
    let pn = Number(p);
    for (let s = 0; s*s <= pn; s++) {
        let disc = 4*pn - 3*s*s;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd*sd === disc && (-s+sd)%2===0) {
            let t = (-s+sd)/2;
            if (t >= s && s*s+s*t+t*t === pn) return {s,t};
        }
    }
    return null;
}

// Norm em Z[ω]: N(a+bω) = a²-ab+b²
function normZw(a, b) { return a*a - a*b + b*b; }

// Dividir em Z[ω]: (a+bω)/(c+dω) = (a+bω)(c+dω̄)/N(c+dω)
// ω̄ = ω² = -1-ω, logo c+dω̄ = c+d(-1-ω) = (c-d) + (-d)ω
// Produto: (a+bω)((c-d)+(-d)ω) = (a(c-d)+bd) + (-ad+b(c-d)+bd)ω
//        = (ac-ad+bd) + (-ad+bc-bd+bd)ω = (ac-ad+bd) + (bc-ad)ω
function divZw(a, b, c, d) {
    let n = normZw(c, d);
    let ra = a*c - a*d + b*d;
    let rb = b*c - a*d;
    if (ra % n !== 0 || rb % n !== 0) return null;
    return [ra / n, rb / n];
}

// Para y² = x³ + 1 (D=1, curva CM canônica disc -3):
// a_p = Tr(π) onde π ≡ -1 mod (1-ω)³
// (1-ω)³ = -3 - 6ω, i.e. componentes (-3, -6)

const D = 1n; // Usar D=1 primeiro (mais simples)
const LIMIT = 3000n;

console.log("═".repeat(90));
console.log("V8: Para y² = x³ + 1, encontrar π com π ≡ -1 mod (1-ω)³");
console.log("═".repeat(90));

// (1-ω)³ = -3 - 6ω
const lambda3 = [-3, -6];

let acertos = 0, total = 0;

for (let p = 7n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    
    let ap = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let A0 = decomp.s + decomp.t, B0 = decomp.t;
    
    // Gerar todas 12 representações
    let reps = [
        [A0, B0], [-B0, A0-B0], [B0-A0, -A0],
        [-A0, -B0], [B0, B0-A0], [A0-B0, A0],
        // Conjugadas
        [A0-B0, -B0], [B0, A0], [-A0, B0-A0],
        [B0-A0, B0], [-A0+B0, -A0+2*B0], [A0, A0-B0]
    ];
    
    // Filtrar únicas
    let seen = new Set();
    let uniques = [];
    for (let [a, b] of reps) {
        let key = `${a},${b}`;
        if (!seen.has(key) && normZw(a, b) === Number(p)) {
            seen.add(key);
            uniques.push([a, b]);
        }
    }
    
    // Para cada, checar se π ≡ -1 mod (1-ω)³
    // i.e., (π + 1) / (1-ω)³ é inteiro em Z[ω]
    let found = false;
    for (let [a, b] of uniques) {
        // π + 1 = (a+1) + bω
        let d = divZw(a + 1, b, lambda3[0], lambda3[1]);
        if (d !== null) {
            // Esta é a normalização correta!
            let tr = 2 * a - b;
            total++;
            if (tr === ap) {
                acertos++;
                found = true;
                if (total <= 15) console.log(`p=${p}\tπ=(${a},${b})\tTr=${tr}\tap=${ap}\t✓`);
            } else {
                if (total <= 30) console.log(`p=${p}\tπ=(${a},${b})\tTr=${tr}\tap=${ap}\t✗`);
            }
            break; // Usar a primeira que satisfaz
        }
    }
}

console.log(`\n═══ RESULTADO para y² = x³ + 1 ═══`);
console.log(`Acertos: ${acertos}/${total} = ${(100*acertos/total).toFixed(1)}%`);

// Agora para D=7 (secp256k1)
console.log(`\n\n${"═".repeat(90)}`);
console.log("Agora para y² = x³ + 7 (secp256k1)");
console.log("a_p = Tr(χ₃(D) · π) onde π ≡ -1 mod (1-ω)³ e χ₃(D)=D^((p-1)/3)");
console.log("═".repeat(90));

const D7 = 7n;
let ac7 = 0, tot7 = 0;

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D7 * D7) % p === 0n) continue;
    
    let ap = calcularAp(D7, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let A0 = decomp.s + decomp.t, B0 = decomp.t;
    let reps = [
        [A0, B0], [-B0, A0-B0], [B0-A0, -A0],
        [-A0, -B0], [B0, B0-A0], [A0-B0, A0],
        [A0-B0, -B0], [B0, A0], [-A0, B0-A0],
        [B0-A0, B0], [-A0+B0, -A0+2*B0], [A0, A0-B0]
    ];
    
    let seen = new Set();
    for (let [a, b] of reps) {
        let key = `${a},${b}`;
        if (seen.has(key) || normZw(a, b) !== Number(p)) continue;
        seen.add(key);
        
        let d = divZw(a + 1, b, lambda3[0], lambda3[1]);
        if (d === null) continue;
        
        // Esta é π normalizada. Agora aplicar χ₃(D)
        // ω canônico via π: ω = -a/b mod p (redução de ω via π)
        if (b === 0) continue;
        let Abig = BigInt(a), Bbig = BigInt(b);
        let Binv = powerMod(((Bbig % p) + p) % p, p - 2n, p);
        let omega = (((-Abig % p) + p) * Binv) % p;
        if ((omega * omega + omega + 1n) % p !== 0n) continue;
        
        let chi3 = powerMod(D7, (p - 1n) / 3n, p);
        let omega2 = (omega * omega) % p;
        let k;
        if (chi3 === 1n) k = 0;
        else if (chi3 === omega) k = 1;
        else if (chi3 === omega2) k = 2;
        else continue;
        
        // Tr(ω^k · π)
        let tA, tB;
        if (k === 0) { tA = a; tB = b; }
        else if (k === 1) { tA = -b; tB = a-b; }
        else { tA = b-a; tB = -a; }
        let tr = 2*tA - tB;
        
        tot7++;
        if (-tr === ap) { ac7++; found = true; }
        else if (tr === ap) { ac7++; found = true; } // tenta ambos sinais
        
        if (tot7 <= 15) {
            let ok = (-tr === ap) ? "✓(-Tr)" : (tr === ap) ? "✓(Tr)" : "✗";
            console.log(`p=${p}\tap=${ap}\tπ=(${a},${b})\tk=${k}\tTr=${tr}\t-Tr=${-tr}\t${ok}`);
        }
        break;
    }
}

console.log(`\n═══ RESULTADO para y² = x³ + 7 ═══`);
console.log(`Acertos (qualquer sinal): ${ac7}/${tot7} = ${(100*ac7/tot7).toFixed(1)}%`);
