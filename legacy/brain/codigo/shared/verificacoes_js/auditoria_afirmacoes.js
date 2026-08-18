/**
 * AUDITORIA: Verificar as afirmações 5 e 6
 * P#/N → e^γ ? ou → 0?
 * P#/e^p → 1 ? ou → 0?
 * 
 * node auditoria_afirmacoes.js
 */

const GAMMA = 0.5772156649015329;

// Gerar primos
function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    for (let i = 2; i * i <= limit; i++)
        if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
    const p = [];
    for (let i = 2; i <= limit; i++) if (!s[i]) p.push(i);
    return p;
}

const primes = sieve(1000000);

console.log(`\n${'═'.repeat(80)}`);
console.log(`  AUDITORIA: θ(p) - p e as afirmações sobre P#/N e P#/e^p`);
console.log(`${'═'.repeat(80)}\n`);

// ═══════════════════════════════════════════════════
// PARTE 1: θ(p) - p — como realmente se comporta?
// ═══════════════════════════════════════════════════
console.log(`── PARTE 1: θ(p) = Σ ln(q) para q≤p. Como θ(p)-p se comporta? ──\n`);

let theta = 0;
console.log(`  ${'p'.padStart(8)} ${'θ(p)'.padStart(14)} ${'p'.padStart(8)} ${'θ(p)/p'.padStart(10)} ${'θ(p)-p'.padStart(12)} ${'|θ-p|/√p'.padStart(10)} ${'√p'.padStart(10)}`);
console.log(`  ${'─'.repeat(8)} ${'─'.repeat(14)} ${'─'.repeat(8)} ${'─'.repeat(10)} ${'─'.repeat(12)} ${'─'.repeat(10)} ${'─'.repeat(10)}`);

const checkpoints = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,67,71,
                     97,101,127,151,199,251,307,401,499,601,701,809,907,997,
                     1009,2003,3001,5003,7001,10007,20011,30011,50021,70001,
                     100003,200003,500009,999983];

let pi = 0;
for (let i = 0; i < primes.length; i++) {
    theta += Math.log(primes[i]);
    if (pi < checkpoints.length && primes[i] === checkpoints[pi]) {
        const p = primes[i];
        const ratio = theta / p;
        const diff = theta - p;
        const norm = Math.abs(diff) / Math.sqrt(p);
        console.log(`  ${String(p).padStart(8)} ${theta.toFixed(4).padStart(14)} ${String(p).padStart(8)} ${ratio.toFixed(6).padStart(10)} ${diff.toFixed(4).padStart(12)} ${norm.toFixed(4).padStart(10)} ${Math.sqrt(p).toFixed(2).padStart(10)}`);
        pi++;
    }
}

console.log(`\n  CONCLUSÃO sobre θ(p)-p:`);
console.log(`  ✅ θ(p)/p → 1 (PNT verdadeiro)`);
console.log(`  ❌ θ(p)-p NÃO → 0. A diferença CRESCE (≈ -√p sob RH)\n`);

// ═══════════════════════════════════════════════════
// PARTE 2: P#/e^p e P#/N — verificação expandida
// ═══════════════════════════════════════════════════
console.log(`── PARTE 2: P#/e^p e P#/N para primos maiores ──\n`);

// Usar log(P#) = θ(p) para evitar overflow
theta = 0;
console.log(`  ${'p'.padStart(8)} ${'ln(P#)=θ(p)'.padStart(14)} ${'θ(p)-p'.padStart(12)} ${'e^{θ-p}=P#/e^p'.padStart(16)} ${'θ-p+γ'.padStart(12)} ${'e^{θ-p+γ}=P#/N'.padStart(16)} ${'Tende a?'.padStart(10)}`);

const selected = [2,3,5,7,11,13,17,19,29,37,47,59,71,97,127,199,307,499,
                  709,997,1009,2003,5003,10007,50021,100003,500009,999983];
pi = 0;

for (let i = 0; i < primes.length; i++) {
    theta += Math.log(primes[i]);
    if (pi < selected.length && primes[i] === selected[pi]) {
        const p = primes[i];
        const diff = theta - p;
        const diffG = diff + GAMMA;
        const ePdivEp = Math.exp(diff);
        const ePdivN = Math.exp(diffG);
        const trend = diffG < -2 ? '→ 0 ↓↓' : (diffG < 0 ? '→ 0 ↓' : '> 0');
        console.log(`  ${String(p).padStart(8)} ${theta.toFixed(4).padStart(14)} ${diff.toFixed(4).padStart(12)} ${ePdivEp.toExponential(4).padStart(16)} ${diffG.toFixed(4).padStart(12)} ${ePdivN.toExponential(4).padStart(16)} ${trend.padStart(10)}`);
        pi++;
    }
}

// ═══════════════════════════════════════════════════
// PARTE 3: Onde está o erro na minha conversa?
// ═══════════════════════════════════════════════════
console.log(`\n\n${'═'.repeat(80)}`);
console.log(`  DIAGNÓSTICO: Onde ocorreu o erro nesta conversa?`);
console.log(`${'═'.repeat(80)}\n`);

console.log(`  ERRO LÓGICO: Confundir θ(p)/p → 1 com θ(p)-p → 0\n`);
console.log(`  ┌──────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ θ(p)/p → 1   é VERDADE (PNT)                                       │`);
console.log(`  │ θ(p) - p → 0 é FALSO                                                │`);
console.log(`  │                                                                      │`);
console.log(`  │ Analogia: se x_n = n - √n, então x_n/n → 1, mas x_n - n = -√n → -∞│`);
console.log(`  │                                                                      │`);
console.log(`  │ Sob RH: θ(p) - p = O(√p × ln²p)                                    │`);
console.log(`  │ A diferença CRESCE, não converge.                                    │`);
console.log(`  └──────────────────────────────────────────────────────────────────────┘\n`);

console.log(`  ARQUIVO onde o erro foi introduzido:`);
console.log(`  → conexao_bits_harmonica.js, na seção "SÍNTESE: A TRÍADE"`);
console.log(`    Linha: "P# / e^p = e^{θ(p)-p} → 1 (PNT: θ→p)"`);
console.log(`    Linha: "P# / N = e^{θ(p)-p+γ} → e^γ = 1.7811 (Mertens!)"\n`);
console.log(`  PROPAGAÇÃO do erro:`);
console.log(`  → compilacao_todos_achados.md, Seção 7 "A Tríade: P#, N e e^p"`);
console.log(`    Repetiu as mesmas afirmações erradas.\n`);

console.log(`  O QUE É VERDADE:`);
console.log(`  ✅ N/e^p = e^{-γ} = 0.561459                   (confirmado)`);
console.log(`  ✅ N_{k+1}/N_k = e^{gap}                        (confirmado)`);
console.log(`  ✅ Δln(N)/Δp = 1                                (confirmado)`);
console.log(`  ✅ Euler-Maclaurin prevê N exato                 (confirmado)`);
console.log(`  ✅ Casas decimais ≈ p/ln(10)                     (confirmado, ±0.5)`);
console.log(`  ❌ P#/N → e^γ                                   (FALSO, → 0)`);
console.log(`  ❌ P#/e^p → 1                                   (FALSO, → 0)`);
console.log(`  ❌ bits(P#) - bits(N) → γ/ln(2) = 0.833         (FALSO, → -∞)\n`);

console.log(`  O QUE É VERDADE sobre bits:`);
console.log(`  ✅ bits(P#) = θ(p)/ln(2) ≈ p/ln(2)  em RAZÃO (θ/p → 1)`);
console.log(`  ✅ bits(N) = (p-γ)/ln(2) ≈ p/ln(2)  em RAZÃO`);
console.log(`  ✅ Ambos crescem como p/ln(2), mas a DIFERENÇA bits(P#)-bits(N)`);
console.log(`     = (θ(p)-p+γ)/ln(2) NÃO é constante. Diverge negativamente.\n`);

// MERTENS real — o que realmente diz
console.log(`\n── O que Mertens REALMENTE diz ──\n`);
console.log(`  3° Teorema de Mertens:`);
console.log(`  ∏_{p≤x} (1-1/p) ~ e^{-γ}/ln(x)\n`);
console.log(`  Isso equivale a:`);
console.log(`  P#/φ(P#) = ∏ p/(p-1) ~ e^γ × ln(p)\n`);
console.log(`  É sobre P#/φ(P#), NÃO sobre P#/N.`);
console.log(`  Eu confundi o anti-filtro (P#/φ) com a razão P#/N.\n`);

let thetaV = 0, phi = 1;
let primorial = 1;
console.log(`  Verificação do 3° Mertens:\n`);
console.log(`  ${'p'.padStart(6)} ${'P#/φ(P#)'.padStart(12)} ${'e^γ×ln(p)'.padStart(12)} ${'Razão'.padStart(10)}`);
for (let i = 0; i < primes.length && primes[i] <= 47; i++) {
    const p = primes[i];
    primorial *= p;
    phi *= (p - 1);
    thetaV += Math.log(p);
    const antiFilter = primorial / phi;
    const mertens = Math.exp(GAMMA) * Math.log(p);
    console.log(`  ${String(p).padStart(6)} ${antiFilter.toFixed(6).padStart(12)} ${mertens.toFixed(6).padStart(12)} ${(antiFilter/mertens).toFixed(6).padStart(10)}`);
}
console.log(`\n  → P#/φ(P#) ~ e^γ × ln(p) ✅ (ESTE é o Mertens real)\n`);
