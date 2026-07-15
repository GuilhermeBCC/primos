#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// FÓRMULA DEFINITIVA DE c₅ — CORREÇÃO
//
// Descoberta confirmada (6/6):
//   S₅ = 2(p-1)(p-4)(a²-b²)
//
// E também (6/6):
//   full_sum/(p-1) = Q(p) + R(p)·(a²-b²)
//   com R(p) = (136p - 616)/7 = 8(17p-77)/7
//
// Mas os coeficientes de Q(p) têm denominador 7,
// o que é INESPERADO. Talvez o denominador 7 esconda
// a verdadeira estrutura. Vou verificar com MAIS primos.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let full = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    const cb = chi(b), cc = chi(c), cd = chi(d), ce = chi(e);
                    full += (1+cb)*(1+cc)*(1+cd)*(1+ce)*
                           (1+chi(b-c))*(1+chi(b-d))*(1+chi(b-e))*
                           (1+chi(c-d))*(1+chi(c-e))*(1+chi(d-e));
                }
            }
        }
    return { full, c5: p * full / (120 * 1024) };
}

// ═══════════════════════════════════════════════════════════
// ANÁLISE DIRETA: c₅ × 8 / [p(p-1)] = N (inteiro!)
// ═══════════════════════════════════════════════════════════

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║     c₅ = p(p-1)·N/8 onde N é inteiro. Qual é N?                       ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

const primes = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97];
const data = [];

for (const p of primes) {
    const start = Date.now();
    const { full, c5 } = computeC5(p);
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const N = 8 * c5 / (p * (p - 1));
    const elapsed = ((Date.now()-start)/1000).toFixed(1);
    data.push({ p, a, b, u, c5, N, full });
    console.log(`  P_${String(p).padStart(3)} (${elapsed}s): a=${a}, b=${b}, u=${String(u).padStart(4)}, c₅=${String(c5).padStart(6)}, N = ${N}`);
}

// N values should be integers!
console.log(`\n  Verificação: N é inteiro para todos?`);
const allInt = data.every(d => Number.isInteger(d.N));
console.log(`  ${allInt ? '✅ SIM!' : '❌ NÃO'}\n`);

// Now try to express N = f(p, u) where u = a²-b²
// N values: 0,0,0,0,0,1,4,4,8,20,36
// For p with c₅=0: N=0

// For non-zero N:
const nonzero = data.filter(d => d.N > 0);

console.log(`  N para c₅ > 0:`);
console.log(`  p   │ a  │ b  │ u=a²-b²  │ N  │ N/u  │ N·p`);
console.log(`  ────┼────┼────┼──────────┼────┼──────┼─────`);
for (const d of nonzero) {
    console.log(`  ${String(d.p).padStart(3)} │ ${String(d.a).padStart(2)} │ ${String(d.b).padStart(2)} │ ${String(d.u).padStart(8)} │ ${String(d.N).padStart(2)} │ ${(d.N/d.u).toFixed(4).padStart(6)} │ ${d.N*d.p}`);
}

// Maybe N is a polynomial in p and u of low degree
// Let me try: N = (α·p + β)(γ·u + δ) - type decomposition
// Or try: N as a sum of falling factorials in terms that vanish for small p

// First, check if there's a pattern: when does c₅=0?
// For P_p, c₅=0 when ω(P_p) < 5.
// ω(P_5)=2, ω(P_13)=3 or 4, ω(P_17)=3, ω(P_29)=4, ω(P_37)=4
// ω(P_41)=5 (first occurrence of K₅)

// The formula c₅ = p(p-1)·N/8 with the fit from before:
// full_sum/(p-1) = Q(p) + R(p)·u was exact.
// So N = 8/(p(p-1)) × p(p-1)[Q(p)+R(p)u]/122880 = 8[Q(p)+R(p)u]/122880
// = [Q(p)+R(p)u]/15360

// From the fit: Q(p) = -4p³ + (6428/7)p² - (411788/7)p + 8070508/7
//               R(p) = (136/7)p - 616/7

// So N = [-28p³ + 6428p² - 411788p + 8070508 + (136p-616)u] / (7 × 15360)
// = [-28p³ + 6428p² - 411788p + 8070508 + (136p-616)u] / 107520

// For this to be integer: numerator must be divisible by 107520.
// 107520 = 2^7 × 3 × 5 × 7 × 16 = ... let me compute: 107520/2=53760/2=26880/2=13440/2=6720/2=3360/2=1680/2=840.
// 840 = 2³ × 3 × 5 × 7. So 107520 = 2^7 × 840 = 2^10 × 105 = 1024 × 105.
// Hmm wait: 107520 = 7 × 15360 = 7 × 2^10 × 15 = 7 × 2^10 × 3 × 5.

// Let me verify the numerator for P_41:
// -28(68921) + 6428(1681) - 411788(41) + 8070508 + (136×41-616)×9
// = -1929788 + 10803268 - 16883308 + 8070508 + (5576-616)×9
// = -1929788 + 10803268 - 16883308 + 8070508 + 4960×9
// = -1929788 + 10803268 - 16883308 + 8070508 + 44640
// = 105320
// N = 105320 / 107520 ≈ 0.98... ❌

// Hmm, that's not 1. Let me recheck my fit.

// Actually, let me redo the fit more carefully.
// We had full_sum/(p-1) = Q(p) + R(p)·u with Q cubic, R linear.
// The values of full_sum/(p-1) are:
// P_41: 15360, P_53: 61440, P_61: 61440, P_73: 122880, P_89: 307200, P_97: 552960
// u: 9, 45, -11, -55, -39, 65

// 6 unknowns: Q = ap³+bp²+cp+d, R = ep+f

// REDO with EXACT integer arithmetic
// Multiply everything by 7 to avoid fractions.

// Actually, let me try a DIFFERENT decomposition: maybe N directly = g(p,u)

// N for non-zero: (41,9,1), (53,45,4), (61,-11,4), (73,-55,8), (89,-39,20), (97,65,36)
// Zero: (5,-3,0), (13,5,0), (17,-15,0), (29,21,0), (37,-35,0)

// For p ≤ 37, c₅=0, so N=0. For p ≥ 41, N > 0.
// This is because ω(P_p) ≥ 5 only for p ≥ 41.

// For the c₄ formula, c₄(P_p) = 0 for p ≤ 17 because inner₄ = 0:
// p²-22p+81+4a² = 0 for p=5,13,17 exactly!

// Let me check: does inner₅ = 0 for p ≤ 37?
// If c₅ = p(p-1) × inner₅ / D, then inner₅ = 0 for p=5,13,17,29,37.
// inner₅ would need to vanish at these 5 values of (p, a²-b²).

// Since inner₅ depends on BOTH p and u = a²-b², it can vanish at specific (p,u) pairs
// without being zero as a polynomial.

// Let me try: inner₅ = (p²-22p+81+4a²) × g(p,a²) / something
// Because for c₄: inner₄ = p²-22p+81+4a² = 0 for p≤17
// And c₅ = 0 when inner₄ = 0 (since no K₄ → no K₅)
// Plus c₅ = 0 also for p=29,37 where inner₄ ≠ 0

// So inner₅ = inner₄ × (something that vanishes for p=29,37)

// Let me check: inner₄ for p=29: 841-638+81+100 = 384 ≠ 0.
// inner₄ for p=37: 1369-814+81+4 = 640 ≠ 0.

// So c₅ = inner₄ × h(p, u) × p(p-1) / D
// where h(p,u) vanishes at (29, 21) and (37, -35).

// c₅/c₄ = h(p,u) × p(p-1)/(D/D₄) / [p(p-1)/D₄] = h(p,u) × D₄/D × ?
// This is getting complex. Let me just try to find N = inner₄ × g(p,u) / (8·inner₄/something).

// Actually: N = 8c₅/[p(p-1)]. And c₄ = p(p-1)·inner₄/1536.
// So N = 8c₅/[p(p-1)] and c₄/[p(p-1)] = inner₄/1536.
// ratio = N / (inner₄/1536) = 1536N/inner₄ = c₅/(c₄·p(p-1)/8)... getting confused.

// SIMPLER: just try N = f(inner₄, p, u) directly.
console.log(`\n  inner₄ = p²-22p+81+4a²:`);
for (const d of data) {
    const inner4 = d.p*d.p - 22*d.p + 81 + 4*d.a*d.a;
    const c4 = d.p * (d.p-1) * inner4 / 1536;
    console.log(`    P_${d.p}: inner₄=${inner4}, c₄=${c4}, N=${d.N}, N×1536/inner₄=${d.N*1536/inner4}`);
}

// Check: is N proportional to inner₄?
console.log(`\n  N × 192 / inner₄:`);
for (const d of nonzero) {
    const inner4 = d.p*d.p - 22*d.p + 81 + 4*d.a*d.a;
    console.log(`    P_${d.p}: ${(d.N * 192 / inner4).toFixed(4)}`);
}

// Let me try N × 1920 / inner₄:
console.log(`\n  N × K / inner₄ for various K:`);
for (const K of [96, 128, 192, 256, 384, 480, 768, 960, 1536]) {
    let vals = [];
    for (const d of nonzero) {
        const inner4 = d.p*d.p - 22*d.p + 81 + 4*d.a*d.a;
        vals.push(d.N * K / inner4);
    }
    if (vals.every(v => Math.abs(v - Math.round(v)) < 0.001)) {
        console.log(`    K=${K}: ${vals.map(v => Math.round(v))}`);
    }
}

// Try: N = inner₄ × something / K
// Or: 8·c₅ = p(p-1)·inner₄·g/(K)
// → c₅ = p(p-1)·inner₄·g/(8K)

// This means c₅ = c₄ × g × 1536/(8K) = c₄ × g × 192/K

// Hmm, let me try: c₅/c₄ relationship
console.log(`\n  c₅/c₄:`);
for (const d of nonzero) {
    const inner4 = d.p*d.p - 22*d.p + 81 + 4*d.a*d.a;
    const c4 = d.p * (d.p-1) * inner4 / 1536;
    console.log(`    P_${d.p}: c₅/c₄ = ${(d.c5/c4).toFixed(6)}, c₅ = ${d.c5}, c₄ = ${c4}`);
}

// What about: N = 8c₅/[p(p-1)] related to (p-29)(p-37)/something?
// At p=29: (p-29)=0. At p=37: (p-37)=0. So (p-29)(p-37) vanishes.
console.log(`\n  N / [(p-29)(p-37)] para c₅ > 0:`);
for (const d of nonzero) {
    const fac = (d.p - 29) * (d.p - 37);
    console.log(`    P_${d.p}: N/${fac} = ${(d.N / fac).toFixed(6)}, fac=${fac}`);
}
// If this is constant: c₅ has factor (p-29)(p-37) that makes it vanish.

// Better: check N/[(p-29)(p-37)] for relationship to a,b
console.log(`\n  N × 48 / [(p-29)(p-37)]:`);
for (const d of nonzero) {
    const fac = (d.p - 29) * (d.p - 37);
    const ratio = d.N * 48 / fac;
    console.log(`    P_${d.p}: ratio = ${ratio.toFixed(4)}`);
}

// Try with inner₄ as additional factor:
console.log(`\n  N / [inner₄ × (p-29)(p-37)]:`);
for (const d of nonzero) {
    const inner4 = d.p*d.p - 22*d.p + 81 + 4*d.a*d.a;
    const fac = (d.p - 29) * (d.p - 37);
    const ratio = d.N / (inner4 * fac);
    console.log(`    P_${d.p}: ratio = ${ratio.toFixed(8)}`);
}
