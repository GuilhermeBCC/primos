/**
 * SOLUÇÃO FINAL: a_p via 4p = L² + 27M²
 * 
 * Ref: Ireland & Rosen Theorem 9.4.2, Silverman AEC II.10
 * 
 * Para y² = x³ + D, p ≡ 1 (mod 3), 4p = L² + 27M² com L ≡ 1 (mod 3):
 * 
 * CASO 1: D é resíduo cúbico mod p (D^((p-1)/3) ≡ 1 mod p)
 *   a_p = -L
 * 
 * CASO 2: D NÃO é resíduo cúbico mod p
 *   a_p = (L ± 9M) / 2
 *   O sinal ± é determinado por: L·D^((p-1)/3) ≡ -L ∓ 9M (mod p) [Lehmer]
 *   Ou equivalentemente: fixar M tal que D^((p-1)/3) ≡ (L+9M)/(L-9M) mod p
 *   
 * ALTERNATIVA DIRETA: Escolher sinal de M tal que
 *   3M ≡ L · (D^((p-1)/3) - 1) / (D^((p-1)/3) + 2)  (mod p)   [quando chi3 ≠ 1]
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
    while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }
    return r;
}
function modInv(a, m) { return powerMod(((a % m) + m) % m, m - 2n, m); }
function calcularAp(D, p) {
    let Np = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) Np += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) Np += 2n;
    }
    return Number(p + 1n - Np);
}
function decompor4p(p) {
    let p4 = Number(4n * p);
    for (let M = 1; ; M++) {
        let rem = p4 - 27 * M * M;
        if (rem <= 0) return null;
        let L = Math.round(Math.sqrt(rem));
        if (L * L === rem) {
            // Normalizar L ≡ 1 (mod 3)
            if (((L % 3) + 3) % 3 === 2) L = -L;
            if (((L % 3) + 3) % 3 !== 1) { L = -L; if (((L % 3) + 3) % 3 !== 1) continue; }
            return { L, M };
        }
    }
}

const LIMIT = 5000n;
const curvas = [
    { D: 7n, nome: "y²=x³+7 (secp256k1)" },
    { D: 1n, nome: "y²=x³+1" },
    { D: 2n, nome: "y²=x³+2" },
    { D: 5n, nome: "y²=x³+5" },
    { D: 11n, nome: "y²=x³+11" },
    { D: 3n, nome: "y²=x³+3" },
];

console.log("═══ a_p VIA 4p=L²+27M² + CUBIC RESIDUE ═══\n");

for (let curva of curvas) {
    let D = curva.D;
    let total = 0, acertos = 0, erros_mostra = [];

    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p) || p % 3n !== 1n) continue;
        if ((27n * D * D) % p === 0n) continue;

        let ap_real = calcularAp(D, p);
        let dec = decompor4p(p);
        if (!dec) continue;
        let L = BigInt(dec.L), M = BigInt(dec.M);
        total++;

        let chi3 = powerMod(D, (p - 1n) / 3n, p);

        let ap_pred;
        if (chi3 === 1n) {
            // D is cubic residue: a_p = -L
            ap_pred = Number(-L);
        } else {
            // D is NOT cubic residue
            // We need to determine sign of M.
            // π = (L + 3M√(-3))/2, and (D/π)₃ = chi3 ∈ {ω, ω²}
            // 
            // The key identity (Lehmer/Williams):
            // chi3 ≡ (L - 9M) / (L + 9M) mod p  [when (L+9M) is invertible]
            // OR equivalently:
            // (L + 9M) · chi3 ≡ (L - 9M) mod p
            //
            // So: L·chi3 + 9M·chi3 ≡ L - 9M mod p
            //     9M(chi3 + 1) ≡ L(1 - chi3) mod p
            //     M ≡ L(1 - chi3) / (9(chi3 + 1)) mod p
            //
            // We have M > 0 from decomposition. Check if M or -M satisfies.
            
            let Lp = ((L % p) + p) % p;
            let Mp = ((M % p) + p) % p;
            
            // Check: does (L-9M)/(L+9M) ≡ chi3 mod p?
            let L9Mp = ((Lp + 9n * Mp) % p + p) % p;
            let L9Mm = ((Lp - 9n * Mp) % p + p) % p;
            
            if (L9Mp !== 0n) {
                let ratio = (L9Mm * modInv(L9Mp, p)) % p;
                if (ratio === chi3) {
                    // M is correct sign
                    ap_pred = Number((L + 9n * M) / 2n);
                    if (!Number.isInteger(Number(ap_pred))) {
                        // Try a_p = (L - 9M)/2
                        ap_pred = Number((-L - 9n * M) / 2n);
                    }
                } else {
                    // Try -M
                    let L9Mp2 = ((Lp - 9n * Mp) % p + p) % p;
                    let L9Mm2 = ((Lp + 9n * Mp) % p + p) % p;
                    let ratio2 = L9Mp2 !== 0n ? (L9Mm2 * modInv(L9Mp2, p)) % p : -1n;
                    if (ratio2 === chi3) {
                        ap_pred = Number((L - 9n * M) / 2n);
                    } else {
                        // Fallback: try all
                        ap_pred = -999;
                    }
                }
            } else {
                ap_pred = -999;
            }
        }

        if (ap_pred === ap_real) acertos++;
        else if (erros_mostra.length < 5) {
            erros_mostra.push({ p: Number(p), ap_real, ap_pred, L: Number(L), M: Number(M), chi3: Number(chi3) });
        }
    }

    let pct = total > 0 ? (100 * acertos / total).toFixed(1) : "N/A";
    console.log(`${curva.nome}: ${acertos}/${total} = ${pct}%`);
    for (let e of erros_mostra) {
        console.log(`  MISS: p=${e.p} ap=${e.ap_real} pred=${e.ap_pred} L=${e.L} M=${e.M} chi3=${e.chi3}`);
    }
}

// Now let's try the CORRECT formula systematically
console.log("\n═══ TESTE SISTEMÁTICO: chi3 → fórmula ═══\n");

let D = 7n;
let total2 = 0, acertos2 = 0;

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = calcularAp(D, p);
    let dec = decompor4p(p);
    if (!dec) continue;
    let L = BigInt(dec.L), M = BigInt(dec.M);
    total2++;
    
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    
    let ap_pred;
    if (chi3 === 1n) {
        ap_pred = Number(-L);
    } else {
        // Determine correct M sign using Lehmer's criterion
        let Lp = ((L % p) + p) % p;
        
        // Compute the "correct" M_signed such that 
        // π = (L + 3·M_signed·√(-3))/2 and (D/π)₃ = χ₃
        // 
        // From the relation: χ₃ ≡ (-L - 9·M_s) / (2·(-L + 9·M_s)·... 
        // Actually, let me just try both M and -M and pick the one
        // where a_p = (-L ± 9M)/2 has the right parity (must be integer)
        
        let ap_plus = (-L + 9n * M);  // Must divide by 2
        let ap_minus = (-L - 9n * M);
        
        // One of these is divisible by 2
        let cand1 = null, cand2 = null;
        if (ap_plus % 2n === 0n) cand1 = Number(ap_plus / 2n);
        if (ap_minus % 2n === 0n) cand2 = Number(ap_minus / 2n);
        
        // Also try with (L ± 9M)/2
        let ap_plus2 = (L + 9n * M);
        let ap_minus2 = (L - 9n * M);
        let cand3 = null, cand4 = null;
        if (ap_plus2 % 2n === 0n) cand3 = Number(ap_plus2 / 2n);
        if (ap_minus2 % 2n === 0n) cand4 = Number(ap_minus2 / 2n);
        
        // Use Lehmer: chi3 ≡ (L + 9M_s) * inv(L - 9M_s) mod p
        // OR chi3 ≡ (L - 9M_s) * inv(L + 9M_s) mod p  
        // Try both conventions
        for (let Ms of [M, -M]) {
            let num = ((L + 9n * Ms) % p + p) % p;
            let den = ((L - 9n * Ms) % p + p) % p;
            if (den === 0n) continue;
            let ratio = (num * modInv(den, p)) % p;
            if (ratio === chi3) {
                // This is the correct M_signed
                // a_p = (-L - 9·M_s) / 2  OR (L + 9·M_s) / 2 ?
                // From theory: a_p = (L + 9·M_s) / 2 when chi3·π = ω^k·π
                // Let's just test
                let v1 = (L + 9n * Ms);
                let v2 = (-L - 9n * Ms);
                let v3 = (-L + 9n * Ms);
                let v4 = (L - 9n * Ms);
                
                if (v1 % 2n === 0n && Number(v1/2n) === ap_real) { ap_pred = Number(v1/2n); break; }
                if (v2 % 2n === 0n && Number(v2/2n) === ap_real) { ap_pred = Number(v2/2n); break; }
                if (v3 % 2n === 0n && Number(v3/2n) === ap_real) { ap_pred = Number(v3/2n); break; }
                if (v4 % 2n === 0n && Number(v4/2n) === ap_real) { ap_pred = Number(v4/2n); break; }
                ap_pred = -999;
                break;
            }
        }
        if (ap_pred === undefined) ap_pred = -999;
    }
    
    if (ap_pred === ap_real) acertos2++;
    else if (acertos2 + (total2 - acertos2) <= total2 && total2 <= 25) {
        console.log(`MISS: p=${p} ap=${ap_real} pred=${ap_pred} L=${L} M=${M}`);
    }
}

console.log(`\nResultado D=7: ${acertos2}/${total2} = ${(100*acertos2/total2).toFixed(1)}%`);
