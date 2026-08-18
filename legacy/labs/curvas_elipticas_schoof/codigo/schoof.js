/**
 * SCHOOF'S ALGORITHM — IMPLEMENTAÇÃO COMPLETA
 * 
 * Computa a_p = p + 1 - #E(Fp) para E: y² = x³ + ax + b
 * SEM contar pontos: complexidade O(log⁵ p) vs O(p) da contagem direta.
 * 
 * Para cada primo ℓ, resolve t mod ℓ via:
 *   φ²(P) + [p mod ℓ]P = [t]φ(P)   em Fp[x]/(ψ_ℓ(x))
 * 
 * onde φ = Frobenius (x^p, y^p), P = ponto genérico de E[ℓ].
 * CRT reconstrói t = a_p no intervalo de Hasse [-2√p, 2√p].
 */

// ═══════════════════════════════════════════════════════
// ARITMÉTICA POLINOMIAL SOBRE Fp  
// ═══════════════════════════════════════════════════════

function pm(b, e, m) {
    let r = 1n; b = ((b % m) + m) % m;
    while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }
    return r;
}

class Poly {
    constructor(coefs, p) {
        this.p = p;
        while (coefs.length > 1 && coefs[coefs.length - 1] === 0n) coefs.pop();
        this.c = coefs.map(c => ((c % p) + p) % p);
    }
    deg() { return this.c.length - 1; }
    isZero() { return this.c.length === 1 && this.c[0] === 0n; }
    static zero(p) { return new Poly([0n], p); }
    static one(p) { return new Poly([1n], p); }
    static X(p) { return new Poly([0n, 1n], p); }
    
    add(o) {
        let n = Math.max(this.c.length, o.c.length), r = [];
        for (let i = 0; i < n; i++) r[i] = ((this.c[i]||0n) + (o.c[i]||0n)) % this.p;
        return new Poly(r, this.p);
    }
    sub(o) {
        let n = Math.max(this.c.length, o.c.length), r = [];
        for (let i = 0; i < n; i++)
            r[i] = (((this.c[i]||0n) - (o.c[i]||0n)) % this.p + this.p) % this.p;
        return new Poly(r, this.p);
    }
    neg() { return new Poly(this.c.map(c => c === 0n ? 0n : this.p - c), this.p); }
    
    scale(s) {
        s = ((s % this.p) + this.p) % this.p;
        return new Poly(this.c.map(c => (c * s) % this.p), this.p);
    }
    mul(o) {
        if (this.isZero() || o.isZero()) return Poly.zero(this.p);
        let n = this.c.length + o.c.length - 1, r = new Array(n).fill(0n);
        for (let i = 0; i < this.c.length; i++) {
            if (this.c[i] === 0n) continue;
            for (let j = 0; j < o.c.length; j++)
                r[i+j] = (r[i+j] + this.c[i] * o.c[j]) % this.p;
        }
        return new Poly(r, this.p);
    }
    sqr() { return this.mul(this); }
    
    divmod(d) {
        if (d.isZero()) throw "div by zero";
        let p = this.p, dd = d.deg();
        if (this.deg() < dd) return [Poly.zero(p), new Poly([...this.c], p)];
        let r = [...this.c], dc = d.c;
        let il = pm(dc[dd], p - 2n, p);
        let q = new Array(r.length - dd).fill(0n);
        for (let i = r.length - 1; i >= dd; i--) {
            if (r[i] === 0n) continue;
            let c = (r[i] * il) % p;
            q[i - dd] = c;
            for (let j = 0; j <= dd; j++) r[i-dd+j] = ((r[i-dd+j] - c * dc[j]) % p + p) % p;
        }
        return [new Poly(q, p), new Poly(dd > 0 ? r.slice(0, dd) : [0n], p)];
    }
    mod(d) { return this.divmod(d)[1]; }
    
    // this^e mod m
    powMod(e, m) {
        let r = Poly.one(this.p), b = this.mod(m);
        while (e > 0n) {
            if (e & 1n) r = r.mul(b).mod(m);
            b = b.sqr().mod(m);
            e >>= 1n;
        }
        return r;
    }
    
    gcd(o) {
        let a = this, b = o;
        while (!b.isZero()) [a, b] = [b, a.mod(b)];
        if (a.deg() > 0) a = a.scale(pm(a.c[a.deg()], a.p - 2n, a.p));
        return a;
    }
    
    // 1/this mod m  (returns null if gcd ≠ 1)
    inv(m) {
        let [old_r, r] = [this.mod(m), m];
        let [old_s, s] = [Poly.one(this.p), Poly.zero(this.p)];
        while (!r.isZero()) {
            let [q, rem] = old_r.divmod(r);
            [old_r, r] = [r, rem];
            [old_s, s] = [s, old_s.sub(q.mul(s))];
        }
        if (old_r.deg() > 0) return null;
        return old_s.scale(pm(old_r.c[0], this.p - 2n, this.p)).mod(m);
    }
    
    eq(o) {
        if (this.c.length !== o.c.length) return false;
        for (let i = 0; i < this.c.length; i++) if (this.c[i] !== o.c[i]) return false;
        return true;
    }
}

// ═══════════════════════════════════════════════════════
// DIVISION POLYNOMIALS  φ_n = ψ_n / y^{(n+1) mod 2}
// ═══════════════════════════════════════════════════════
// ψ_n: n-th division polynomial
// For n odd: ψ_n = φ_n  (polynomial in x)
// For n even: ψ_n = φ_n · y

function buildDivPolys(a, b, p, maxN) {
    let f = new Poly([b, a, 0n, 1n], p); // x³ + ax + b
    let phi = [Poly.zero(p), Poly.one(p), new Poly([2n], p)];
    
    // φ_3 = 3x⁴ + 6ax² + 12bx - a²
    phi[3] = new Poly([((-a*a%p)+p)%p, (12n*b)%p, (6n*a)%p, 0n, 3n], p);
    
    // φ_4 = 4(x⁶ + 5ax⁴ + 20bx³ - 5a²x² - 4abx - 8b² - a³)
    phi[4] = new Poly([
        (((-8n*b*b - a*a*a)%p)+p)%p, (((-4n*a*b)%p)+p)%p,
        (((-5n*a*a)%p)+p)%p, (20n*b)%p, (5n*a)%p, 0n, 1n
    ], p).scale(4n);
    
    for (let n = 5; n <= maxN; n++) {
        let m = Math.floor(n / 2);
        if (n % 2 === 1) {
            // φ_{2m+1}:
            // m even: φ_{m+2}·φ_m³·f² - φ_{m-1}·φ_{m+1}³
            // m odd:  φ_{m+2}·φ_m³    - φ_{m-1}·φ_{m+1}³·f²
            let A = phi[m+2].mul(phi[m].mul(phi[m]).mul(phi[m]));
            let B = phi[m-1].mul(phi[m+1].mul(phi[m+1]).mul(phi[m+1]));
            phi[n] = m % 2 === 0
                ? A.mul(f).mul(f).sub(B)
                : A.sub(B.mul(f).mul(f));
        } else {
            // φ_{2m} = φ_m · (φ_{m+2}·φ_{m-1}² - φ_{m-2}·φ_{m+1}²) / 2
            let t = phi[m+2].mul(phi[m-1].sqr()).sub(phi[m-2].mul(phi[m+1].sqr()));
            phi[n] = phi[m].mul(t).scale(pm(2n, p - 2n, p));
        }
    }
    return phi;
}

// ═══════════════════════════════════════════════════════
// POINT ARITHMETIC in R = Fp[x]/(ψ_ℓ), with y² = f(x)
// ═══════════════════════════════════════════════════════
// Point = { x: Poly, y: Poly, inf: bool }
// Actual point = (x_poly, y_poly · y_curve)
// y_curve² = f(x), so y² terms become f(x) multiplications.

const INF = { inf: true };
const FAIL = (factor) => ({ fail: true, factor });

function isFail(r) { return r && r.fail; }

function tryInv(poly, mod) {
    let inv = poly.inv(mod);
    if (inv) return { ok: true, val: inv };
    // Find the factor
    let g = poly.gcd(mod);
    return { ok: false, factor: g };
}

function ptAdd(P, Q, mod, f, p) {
    if (P.inf) return Q;
    if (Q.inf) return P;
    
    let dx = Q.x.sub(P.x).mod(mod);
    
    if (dx.isZero()) {
        let dy = Q.y.sub(P.y).mod(mod);
        if (dy.isZero()) return ptDbl(P, mod, f, p);
        let sy = Q.y.add(P.y).mod(mod);
        if (sy.isZero()) return INF;
        return INF;
    }
    
    let r = tryInv(dx, mod);
    if (!r.ok) return FAIL(r.factor);
    let dxInv = r.val;
    
    let dy = Q.y.sub(P.y).mod(mod);
    let dxInv2 = dxInv.sqr().mod(mod);
    let lam2 = dy.sqr().mul(f).mul(dxInv2).mod(mod);
    let X3 = lam2.sub(P.x).sub(Q.x).mod(mod);
    let Y3 = dy.mul(P.x.sub(X3)).mul(dxInv).sub(P.y).mod(mod);
    
    return { x: X3, y: Y3, inf: false };
}

function ptDbl(P, mod, f, p) {
    if (P.inf) return INF;
    
    let a_coef = f.c[1]; // coefficient of x in f(x) = x³+ax+b
    let num = P.x.sqr().scale(3n).add(new Poly([a_coef], p)).mod(mod);
    let denom = P.y.sqr().mul(f).scale(4n).mod(mod);
    
    let r = tryInv(denom, mod);
    if (!r.ok) return FAIL(r.factor);
    
    let lam2 = num.sqr().mul(r.val).mod(mod);
    let X3 = lam2.sub(P.x.scale(2n)).mod(mod);
    
    let denom2 = P.y.scale(2n).mul(f).mod(mod);
    let r2 = tryInv(denom2, mod);
    if (!r2.ok) return FAIL(r2.factor);
    
    let Y3 = num.mul(P.x.sub(X3)).mul(r2.val).sub(P.y).mod(mod);
    
    return { x: X3, y: Y3, inf: false };
}

function ptNeg(P, p) {
    if (P.inf) return INF;
    return { x: P.x, y: P.y.neg(), inf: false };
}

// [n]P via double-and-add (n > 0)
function ptMul(n, P, mod, f, p) {
    if (n === 0) return INF;
    if (n < 0) return ptMul(-n, ptNeg(P, p), mod, f, p);
    
    let R = INF, Q = P;
    while (n > 0) {
        if (n & 1) {
            R = ptAdd(R, Q, mod, f, p);
            if (isFail(R)) return R; // propagate factor
        }
        n >>= 1;
        if (n > 0) {
            Q = ptDbl(Q, mod, f, p);
            if (isFail(Q)) return Q;
        }
    }
    return R;
}

// ═══════════════════════════════════════════════════════
// SCHOOF'S ALGORITHM  
// ═══════════════════════════════════════════════════════

function schoof(a, b, p) {
    let disc = (4n * a * a * a + 27n * b * b) % p;
    if (disc === 0n) throw new Error(`Curve is singular mod ${p} (discriminant is zero)`);
    
    let f = new Poly([b, a, 0n, 1n], p);
    
    // Hasse bound: |t| ≤ 2√p
    let hasse = 4n * BigInt(Math.ceil(Math.sqrt(Number(p))));
    
    // Collect primes ℓ with product > 4√p
    let primes = [], prod = 1n;
    for (let l = 2; prod <= hasse; l++) {
        let ip = true;
        for (let d = 2; d*d <= l; d++) if (l%d === 0) { ip = false; break; }
        if (!ip || p % BigInt(l) === 0n) continue;
        primes.push(l);
        prod *= BigInt(l);
    }
    
    let tMods = []; // [t_mod_l, l]
    
    // ═══ CASE ℓ = 2 ═══
    // t ≡ 0 (mod 2) ⟺ E has a point of order 2 ⟺ gcd(f, x^p - x) ≠ 1
    {
        let xp = Poly.X(p).powMod(p, f);
        let g = xp.sub(Poly.X(p)).gcd(f);
        tMods.push([g.deg() > 0 ? 0 : 1, 2]);
    }
    
    // ═══ CASE ℓ ≥ 3: Frobenius equation with factor recovery ═══
    let maxL = Math.max(...primes);
    let phi = buildDivPolys(a, b, p, maxL + 2);
    
    for (let l of primes) {
        if (l === 2) continue;
        
        let psi_l = phi[l];
        if (psi_l.isZero()) { tMods.push([0, l]); continue; }
        
        let q_l = Number(p % BigInt(l));
        let found = false;
        let mod = psi_l;
        
        // Retry loop: if inverse fails, reduce mod by the found factor
        for (let attempt = 0; attempt < 5 && !found; attempt++) {
            if (mod.deg() < 1) break;
            
            let Xphi = Poly.X(p).powMod(p, mod);
            let Yphi = f.powMod((p - 1n) / 2n, mod);
            let Xphi2 = Poly.X(p).powMod(p * p, mod);
            let Yphi2 = f.powMod((p * p - 1n) / 2n, mod);
            
            let Pphi  = { x: Xphi, y: Yphi, inf: false };
            let Pphi2 = { x: Xphi2, y: Yphi2, inf: false };
            let Pgen = { x: Poly.X(p), y: Poly.one(p), inf: false };
            
            // [q_l]P
            let PqP = q_l === 0 ? INF : ptMul(q_l, Pgen, mod, f, p);
            if (isFail(PqP)) {
                mod = mod.divmod(PqP.factor)[0];
                continue;
            }
            
            // LHS = φ²(P) + [q_l]P
            let LHS = ptAdd(Pphi2, PqP, mod, f, p);
            if (isFail(LHS)) {
                mod = mod.divmod(LHS.factor)[0];
                continue;
            }
            
            if (LHS.inf) {
                tMods.push([0, l]);
                found = true;
                break;
            }
            
            // Check t = 1, ..., (ℓ-1)/2
            let tFailed = false;
            for (let t = 1; t <= (l - 1) / 2; t++) {
                let tPhi = ptMul(t, Pphi, mod, f, p);
                if (isFail(tPhi)) {
                    mod = mod.divmod(tPhi.factor)[0];
                    tFailed = true;
                    break;
                }
                if (tPhi.inf) continue;
                
                if (LHS.x.eq(tPhi.x)) {
                    if (LHS.y.eq(tPhi.y)) {
                        tMods.push([t, l]);
                    } else {
                        tMods.push([l - t, l]);
                    }
                    found = true;
                    break;
                }
            }
            if (tFailed) continue;
            if (!found) break; // exhausted all t, shouldn't happen
        }
        
        if (!found) {
            throw new Error(`Schoof algorithm failed to find t for l=${l}, p=${p}. This should never happen if the Frobenius equation check is correct.`);
        }
    }
    
    // ═══ CRT (Garner's algorithm) ═══
    let mods = tMods.map(([ti, li]) => [BigInt(ti), BigInt(li)]);
    let result = mods[0][0], M = mods[0][1];
    for (let i = 1; i < mods.length; i++) {
        let [ai, mi] = mods[i];
        let inv = pm(M % mi, mi - 2n, mi);
        let diff = ((ai - result % mi) % mi + mi) % mi;
        result = result + M * ((diff * inv) % mi);
        M *= mi;
        result = ((result % M) + M) % M;
    }
    if (result > M / 2n) result -= M;
    return Number(result);
}

// ═══ Direct point counting (ground truth) ═══
function calcAp(a, b, p) {
    let N = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x*x*x + a*x + b) % p;
        if (y2 === 0n) N += 1n;
        else if (pm(y2, (p-1n)/2n, p) === 1n) N += 2n;
    }
    return Number(p + 1n - N);
}

const CURVE_PROFILES = {
    secp256k1_cm: {
        a: 0n,
        b: 7n,
        name: "secp256k1 CM: y^2=x^3+7",
        role: "CM/Eisenstein resonance baseline"
    },
    generic_3_5: {
        a: 3n,
        b: 5n,
        name: "generic non-CM: y^2=x^3+3x+5",
        role: "Sato-Tate / non-CM control"
    },
    lmfdb_12528a1: {
        a: -387n,
        b: 2930n,
        conductor: 12528,
        rootNumber: -1,
        name: "LMFDB 12528.a1: y^2=x^3-387x+2930",
        role: "zeros/L-function ground-truth baseline"
    }
};

function isSingularMod(a, b, p) {
    return ((4n * a * a * a + 27n * b * b) % p + p) % p === 0n;
}

// ═══════════════════════════════════════════════════════
// VALIDATION
// ═══════════════════════════════════════════════════════

console.log("═══ SCHOOF COMPLETO — TODOS OS ℓ VIA FROBENIUS ═══\n");

let curves = [
    CURVE_PROFILES.secp256k1_cm,
    CURVE_PROFILES.generic_3_5,
    CURVE_PROFILES.lmfdb_12528a1,
    { a: 1n, b: 0n, name: "y^2=x^3+x", role: "extra CM sanity check" },
    { a: 0n, b: 1n, name: "y^2=x^3+1", role: "extra CM sanity check" },
    { a: 2n, b: 3n, name: "y^2=x^3+2x+3", role: "extra generic sanity check" },
];

let primos = [13n, 19n, 29n, 31n, 37n, 41n, 43n, 53n, 59n, 61n, 67n, 71n, 73n, 79n, 83n, 89n, 97n];

for (let curve of curves) {
    let { a, b, name } = curve;
    let ok = 0, fail = 0;
    
    for (let p of primos) {
        if (p <= 3n) continue;
        if (isSingularMod(a, b, p)) continue;
        
        let ap_real = calcAp(a, b, p);
        let ap_schoof = schoof(a, b, p);
        
        if (ap_schoof === ap_real) ok++;
        else {
            fail++;
            if (fail <= 3) console.log(`  ✗ ${name} p=${p}: Schoof=${ap_schoof} Real=${ap_real}`);
        }
    }
    
    console.log(`${name}: ${ok}/${ok+fail} ✓ ${fail > 0 ? `(${fail} falhas)` : ''}`);
}

// Larger primes
console.log("\n── Primos maiores ──");
let largePrimes = [251n, 509n, 1021n, 2003n, 4007n, 8009n, 10007n, 20011n, 50021n];

let ok2 = 0, fail2 = 0;
for (let profile of [
    CURVE_PROFILES.secp256k1_cm,
    CURVE_PROFILES.generic_3_5,
    CURVE_PROFILES.lmfdb_12528a1,
]) {
    console.log(`  ${profile.name}`);
    for (let p of largePrimes) {
        if (isSingularMod(profile.a, profile.b, p)) continue;
        let ap_real = calcAp(profile.a, profile.b, p);
        let ap_schoof = schoof(profile.a, profile.b, p);
        let match = ap_real === ap_schoof;
        if (match) ok2++; else fail2++;
        console.log(`    p=${p}: Schoof=${ap_schoof} Real=${ap_real} ${match ? '✓' : '✗'}`);
    }
}
console.log(`Total: ${ok2}/${ok2+fail2}\n`);

// Timing
console.log("── Timing comparison ──");
for (let p of [10007n, 50021n, 100003n]) {
    let t0 = Date.now();
    let r1 = calcAp(CURVE_PROFILES.lmfdb_12528a1.a, CURVE_PROFILES.lmfdb_12528a1.b, p);
    let t1 = Date.now();
    let r2 = schoof(CURVE_PROFILES.lmfdb_12528a1.a, CURVE_PROFILES.lmfdb_12528a1.b, p);
    let t2 = Date.now();
    console.log(`  lmfdb_12528a1 p=${p}: Direto=${r1} (${t1-t0}ms) | Schoof=${r2} (${t2-t1}ms) ${r1===r2?'✓':'✗'}`);
}

module.exports = {
    CURVE_PROFILES,
    schoof,
    calcAp,
    isSingularMod,
    Poly,
    buildDivPolys,
    pm
};
