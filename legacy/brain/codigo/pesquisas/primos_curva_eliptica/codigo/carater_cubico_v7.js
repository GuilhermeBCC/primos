/**
 * CARÁTER CÚBICO V7: Resolver usando AMBOS os ω possíveis
 * 
 * Há exatamente 2 raízes de x²+x+1=0 em Fp. Cada uma define
 * uma embedding diferente de Z[ω] → Fp, e dá um k diferente.
 * 
 * Para cada primo, testamos ω₁ e ω₂ = ω₁² (a outra raiz).
 * Uma delas dá a_p correto (com sinal +), a outra com sinal -.
 * 
 * Mas como saber QUAL ω é o correto sem conhecer a_p?
 * 
 * Resposta: O ω correto é aquele que é COERENTE com a 
 * normalização primária de π. Se π = A + Bω é primário
 * (A≡2 mod 3, B≡0 mod 3), então ω_correto = -A·B^(-1) mod p
 * E a_p = -Tr(ω^k · π) com essa ω específica.
 * 
 * MAS se a primária (A≡2,B≡0) não existe? Sempre existe —
 * uma das 6 associadas satisfaz. O PROBLEMA é que s,t com s≤t
 * NÃO é a primária em geral!
 * 
 * Nova abordagem: encontrar π PRIMÁRIO diretamente, não
 * a partir de (s,t) com s≤t.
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

// Encontrar TODAS as 12 representações π = A + Bω com N(π) = p
// (6 associadas × 2 conjugadas)
function encontrarPrimario(s, t) {
    let A0 = s + t, B0 = t;
    // 6 associadas de π = A0 + B0·ω
    let assocs = [
        [A0, B0],
        [-B0, A0-B0],
        [B0-A0, -A0],
        [-A0, -B0],
        [B0, B0-A0],
        [A0-B0, A0]
    ];
    // Também o conjugado π̄ = A - B - Bω̄ = (A-B) + (-B)(ω̄)
    // Mas em base {1,ω}: π̄ = (A-B) + (-B)ω̄ = (A-B) + (-B)(-1-ω) = A + Bω... hmm
    // Na verdade: se π = A + Bω, então π̄ = A + Bω² = A + B(-1-ω) = (A-B) + (-B)ω
    // Portanto π̄ tem coords (A-B, -B). Suas 6 associadas são:
    let A1 = A0 - B0, B1 = -B0;
    let assocs2 = [
        [A1, B1],
        [-B1, A1-B1],
        [B1-A1, -A1],
        [-A1, -B1],
        [B1, B1-A1],
        [A1-B1, A1]
    ];
    
    let todas = [...assocs, ...assocs2];
    
    // Filtrar primárias: A ≡ 2 (mod 3) e B ≡ 0 (mod 3)
    let primarias = todas.filter(([A, B]) => {
        return ((A % 3) + 3) % 3 === 2 && ((B % 3) + 3) % 3 === 0;
    });
    
    return primarias;
}

const D = 7n;
const LIMIT = 5000n;

console.log("═".repeat(90));
console.log("V7: π PRIMÁRIO + ω canônico = a_p correto?");
console.log("═".repeat(90));

let acertos = 0, total = 0;

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let primarias = encontrarPrimario(decomp.s, decomp.t);
    if (primarias.length === 0) continue;
    
    total++;
    let found = false;
    
    for (let [A, B] of primarias) {
        if (B === 0) continue;
        
        // ω canônico via esta primária
        let Abig = BigInt(A), Bbig = BigInt(B);
        let Binv = powerMod(((Bbig % p) + p) % p, p - 2n, p);
        let omega = (((-Abig % p) + p) * Binv) % p;
        
        if ((omega * omega + omega + 1n) % p !== 0n) continue;
        
        let chi3 = powerMod(D, (p - 1n) / 3n, p);
        let omega2 = (omega * omega) % p;
        
        let k;
        if (chi3 === 1n) k = 0;
        else if (chi3 === omega) k = 1;
        else if (chi3 === omega2) k = 2;
        else continue;
        
        let tA, tB;
        if (k === 0) { tA = A; tB = B; }
        else if (k === 1) { tA = -B; tB = A - B; }
        else { tA = B - A; tB = -A; }
        let tr = 2 * tA - tB;
        
        if (-tr === ap) {
            found = true;
            if (total <= 20) console.log(`p=${p}\tap=${ap}\tπ=(${A},${B})\tk=${k}\t-Tr=${-tr}\t✓`);
            break;
        }
    }
    
    if (found) acertos++;
    else if (total <= 30) console.log(`p=${p}\tap=${ap}\tNenhuma primária funciona\t✗`);
}

console.log(`\n═══ RESULTADO ═══`);
console.log(`Acertos: ${acertos}/${total} = ${(100*acertos/total).toFixed(1)}%`);

if (acertos === total) {
    console.log(`\n🎯 100%! a_p = -Tr(ω^k · π_primário) com ω = -A/B mod p`);
    console.log(`Onde π_primário é a associada com A≡2(mod 3), B≡0(mod 3)`);
    console.log(`E k é determinado por D^((p-1)/3) ≡ ω^k mod p.`);
}
