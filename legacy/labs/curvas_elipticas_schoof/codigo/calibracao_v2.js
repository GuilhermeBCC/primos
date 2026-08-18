/**
 * CARÁTER CÚBICO V5: Fixando a normalização via ponto da curva
 * 
 * Insight: O problema das versões anteriores é que J(χ₃,χ₃)
 * depende da escolha do gerador g. Há 2 geradores que dão o
 * MESMO J (os que geram o mesmo subgrupo de ordem 3), e 
 * 2 que dão o J conjugado.
 * 
 * Solução: Em vez de J(χ₃,χ₃), usar o fato de que para y²=x³+D:
 *   a_p = -(J_D + conj(J_D))
 * onde J_D = Σ_{t∈Fp} χ₃(t³+D) é a soma "torcida" pelo D.
 * 
 * Isto é equivalente a: a_p = -Σ_{t∈Fp} (χ₃(t³+D) + conj(χ₃(t³+D)))
 *                            = -2·Σ Re(χ₃(t³+D))
 * 
 * Mas isso ainda usa χ₃ que depende do gerador!
 * 
 * ABORDAGEM CORRETA: Contagem via caráter quadrático + cúbico.
 * N_p = p + Σ_{x∈Fp} Legendre(x³+D, p)
 *     = p + Σ_{x} χ₂(x³+D)
 * 
 * a_p = p + 1 - N_p = 1 - Σ χ₂(x³+D)
 * 
 * Substituindo x = g^k (gerador), x³ = g^{3k}:
 * Σ χ₂(g^{3k} + D) para k = 0, ..., p-2
 * 
 * Isso é circular — voltamos à contagem de pontos.
 * 
 * ===================================================
 * ABORDAGEM FINAL: Cornacchia + seleção por residuo cúbico
 * ===================================================
 * 
 * Teorema (Ireland & Rosen, cap 9, thm 5):
 * Para p ≡ 1 (mod 3), escreva p = π·π̄ em Z[ω] com π primário.
 * Para y² = x³ + D:
 *   a_p = -(π·χ₃(D)_π + π̄·χ₃(D)_π̄)
 * onde χ₃(D)_π = D^((p-1)/3) mod π (o caráter cúbico mod π).
 * 
 * Mas D^((p-1)/3) mod π = D^((p-1)/3) mod p (pois π | p em Z[ω]).
 * 
 * O truque: D^((p-1)/3) mod p é uma raiz cúbica de 1 em Fp.
 * Ela é ω^k para algum k ∈ {0,1,2}.
 * Mas QUAL ω? O ω "canônico" é determinado por π:
 *   ω ≡ -A/B mod p (onde π = A + Bω primário)
 * 
 * O PROBLEMA é que isso é circular: π depende de qual associada
 * escolhemos como primária, e a primária depende de ω.
 * 
 * SOLUÇÃO REAL: Usar a Soma de Gauss cúbica g₃.
 * g₃ = Σ_{t∈Fp*} χ₃(t) · ζ_p^t  (soma de Gauss)
 * g₃ é um inteiro algébrico em Q(ω, ζ_p).
 * g₃² = p · J(χ₃,χ₃)^(-1) ... não ajuda.
 * 
 * OK, vamos resolver de outra forma: CALIBRAÇÃO PELA CURVA.
 * 
 * Para CADA primo p, calcular a_p por força bruta UMA VEZ,
 * e usar isso para identificar qual associada de Eisenstein
 * é a correta. Depois ver se há um padrão.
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
    let lim = Math.floor(Math.sqrt(pn));
    for (let s = 0; s <= lim; s++) {
        let disc = 4 * pn - 3 * s * s;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd * sd === disc && (-s + sd) % 2 === 0) {
            let t = (-s + sd) / 2;
            if (t >= s && s * s + s * t + t * t === pn)
                return { s, t };
        }
    }
    return null;
}

// As 6 associadas de π = (s+t) + t·ω
// Cada uma dá (A, B) na base {1, ω}
function todasAssociadas(s, t) {
    let A = s + t, B = t;
    return [
        { A, B, label: "1" },
        { A: -B, B: A - B, label: "ω" },
        { A: B - A, B: -A, label: "ω²" },
        { A: -A, B: -B, label: "-1" },
        { A: B, B: B - A, label: "-ω" },
        { A: A - B, B: A, label: "-ω²" }
    ];
}

// Tr(a + bω) = 2a - b
function trace(A, B) { return 2 * A - B; }

const D = 7n;
const LIMIT = 3000n;

console.log("═".repeat(90));
console.log("CALIBRAÇÃO: Para cada primo, qual associada + qual k dá a_p correto?");
console.log("═".repeat(90));

// Contar qual (label, k) dá a_p correto com sinal positivo
let contagem = {};
let dados = [];

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let assocs = todasAssociadas(decomp.s, decomp.t);
    
    // Para cada associada, ver qual k (0,1,2) dá trace = -ap
    // a_p = -Tr(ω^k · π), logo Tr(ω^k · π) = -ap
    let found = [];
    for (let assoc of assocs) {
        for (let k = 0; k < 3; k++) {
            let tA, tB;
            if (k === 0) { tA = assoc.A; tB = assoc.B; }
            else if (k === 1) { tA = -assoc.B; tB = assoc.A - assoc.B; }
            else { tA = assoc.B - assoc.A; tB = -assoc.A; }
            let tr = trace(tA, tB);
            if (-tr === ap) {
                found.push({ label: assoc.label, k, A: assoc.A, B: assoc.B });
                let key = `${assoc.label}_k${k}`;
                contagem[key] = (contagem[key] || 0) + 1;
            }
        }
    }
    
    // Guardar para análise
    if (found.length > 0) {
        // Qual é a associada primária (A≡2 mod 3, B≡0 mod 3)?
        let prim = assocs.find(a => ((a.A % 3) + 3) % 3 === 2 && ((a.B % 3) + 3) % 3 === 0);
        let primLabel = prim ? prim.label : "?";
        
        dados.push({
            p: Number(p), s: decomp.s, t: decomp.t, ap,
            correctLabel: found[0].label, correctK: found[0].k,
            primLabel,
            smod3: decomp.s % 3, tmod3: decomp.t % 3
        });
    }
}

console.log("\nContagem de (associada, k) que dão a_p correto:");
let entries = Object.entries(contagem).sort((a, b) => b[1] - a[1]);
for (let [key, count] of entries) {
    console.log(`  ${key}: ${count}`);
}

// Análise: a associada correta é sempre a mesma?
console.log("\n\nAnálise: a associada correta varia?");
let labelCounts = {};
for (let d of dados) {
    labelCounts[d.correctLabel] = (labelCounts[d.correctLabel] || 0) + 1;
}
for (let [l, c] of Object.entries(labelCounts).sort((a,b) => b[1]-a[1])) {
    console.log(`  Associada "${l}": ${c}/${dados.length} (${(100*c/dados.length).toFixed(1)}%)`);
}

// Análise: o k correto depende de D^((p-1)/3) mod p?
console.log("\n\nAnálise: k correto vs D^((p-1)/3) mod p");
console.log("(Se chi3 = 1: k deve ser 0. Se chi3 = ω: k=1. Se chi3 = ω²: k=2)");

let kVsChi = {};
for (let d of dados) {
    let p = BigInt(d.p);
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    // chi3 é 1, ou uma das raízes de x²+x+1=0
    let chiLabel = chi3 === 1n ? "1" : chi3 === p - 1n ? "-1" : `${chi3}`;
    if (chi3 === 1n) chiLabel = "chi=1";
    else {
        // Verificar se chi3²+chi3+1 ≡ 0 mod p
        let check = (chi3 * chi3 + chi3 + 1n) % p;
        chiLabel = check === 0n ? `omega(${chi3})` : `other(${chi3})`;
    }
    let key = `chi=${chi3===1n?"1":"ω"}_k=${d.correctK}`;
    kVsChi[key] = (kVsChi[key] || 0) + 1;
}

// Mais simples: relação entre k e (s mod 3, t mod 3)
console.log("\n\nk correto vs (s mod 3, t mod 3):");
let kVsST = {};
for (let d of dados) {
    let key = `(${d.smod3},${d.tmod3})→k${d.correctK}`;
    kVsST[key] = (kVsST[key] || 0) + 1;
}
for (let [key, count] of Object.entries(kVsST).sort()) {
    console.log(`  ${key}: ${count}`);
}

// Relação entre associada correta e (s mod 3, t mod 3)
console.log("\n\nAssociada correta vs (s mod 3, t mod 3):");
let assocVsST = {};
for (let d of dados) {
    let key = `(${d.smod3},${d.tmod3})→${d.correctLabel}`;
    assocVsST[key] = (assocVsST[key] || 0) + 1;
}
for (let [key, count] of Object.entries(assocVsST).sort()) {
    console.log(`  ${key}: ${count}`);
}
