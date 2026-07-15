// ENGENHARIA REVERSA: De N(2)=4 e N(3)=11, prever N(5)=83
// Decompor cada N em TODOS os componentes possíveis

const gamma = 0.57721566490153286;
const e = Math.E;

const data = [
    { k:1, p:2, N:4 },
    { k:2, p:3, N:11 },
    { k:3, p:5, N:83 },
    { k:4, p:7, N:616 },
    { k:5, p:11, N:33617 },
    { k:6, p:13, N:248397 },
];

// Primorials
const primorials = [1, 2, 6, 30, 210, 2310, 30030];
// Euler totients
const totients = [1, 1, 2, 8, 48, 480, 5760];

console.log("=== DECOMPOSIÇÃO COMPLETA DE CADA N ===\n");

for (const d of data) {
    console.log(`--- p=${d.p}, N=${d.N} ---`);
    console.log(`  e^{p-γ} = ${Math.exp(d.p - gamma).toFixed(4)} → floor = ${Math.floor(Math.exp(d.p - gamma))}`);
    console.log(`  N/p = ${(d.N/d.p).toFixed(4)}`);
    console.log(`  N/p² = ${(d.N/(d.p*d.p)).toFixed(4)}`);
    console.log(`  N mod p = ${d.N % d.p}`);
    
    // Decomposição em bases primoriais
    for (let i = 1; i < primorials.length; i++) {
        if (primorials[i] > d.N * 2) break;
        const q = Math.floor(d.N / primorials[i]);
        const r = d.N % primorials[i];
        console.log(`  N = ${q} × P#${i}(${primorials[i]}) + ${r}`);
    }
    
    // Relações com totient
    for (let i = 1; i < totients.length; i++) {
        if (totients[i] > d.N * 2) break;
        const q = Math.floor(d.N / totients[i]);
        const r = d.N % totients[i];
        console.log(`  N = ${q} × φ(P#${i})(${totients[i]}) + ${r}`);
    }
    
    console.log(`  N - 1 = ${d.N - 1} (primo? ${isPrime(d.N-1)})`);
    console.log(`  N + 1 = ${d.N + 1} (primo? ${isPrime(d.N+1)})`);
    console.log(`  √N = ${Math.sqrt(d.N).toFixed(4)}`);
    console.log(`  ln(N) = ${Math.log(d.N).toFixed(6)}`);
    console.log(`  ln(N)+γ = ${(Math.log(d.N)+gamma).toFixed(6)} (deve ≈ ${d.p})`);
    console.log();
}

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i+2) === 0) return false;
    return true;
}

// ============================================================
// RELAÇÕES ENTRE N's CONSECUTIVOS
// ============================================================
console.log("=== RELAÇÕES ENTRE N's CONSECUTIVOS ===\n");

for (let i = 0; i < data.length - 1; i++) {
    const a = data[i], b = data[i+1];
    console.log(`N(${a.p})=${a.N} → N(${b.p})=${b.N}:`);
    console.log(`  Razão: ${b.N}/${a.N} = ${(b.N/a.N).toFixed(6)}`);
    console.log(`  e^gap: e^${b.p-a.p} = ${Math.exp(b.p-a.p).toFixed(6)}`);
    console.log(`  Diferença: ${b.N - a.N}`);
    console.log(`  N₂ - N₁×e^gap = ${(b.N - a.N * Math.exp(b.p-a.p)).toFixed(4)}`);
    console.log(`  N₂ / (N₁ × P#_prev) = ${(b.N / (a.N * primorials[i+1])).toFixed(6)}`);
    console.log(`  N₂ - N₁ × p = ${b.N - a.N * b.p}`);
    console.log();
}

// ============================================================
// TENTATIVA 1: N como função do primorial e totient
// ============================================================
console.log("=== TENTATIVA 1: N = f(P#, φ, p) ===\n");

for (const d of data) {
    const idx = data.indexOf(d);
    const P = primorials[idx + 1];
    const phi = totients[idx + 1];
    
    console.log(`p=${d.p}: N=${d.N}`);
    console.log(`  P#/φ × p = ${P/phi * d.p}`);
    console.log(`  P# × φ/p = ${P * phi / d.p}`);
    console.log(`  P# + φ = ${P + phi}`);
    console.log(`  P# - φ = ${P - phi}`);
    console.log(`  P# × ln(p) / p = ${(P * Math.log(d.p) / d.p).toFixed(4)}`);
    console.log(`  (P#/φ)^p / e^γ = ${(Math.pow(P/phi, d.p) / Math.exp(gamma)).toFixed(4)}`);
    console.log(`  e^{P#/φ - γ} = ${Math.exp(P/phi - gamma).toFixed(4)}`);
    console.log();
}

// ============================================================
// TENTATIVA 2: Motor dos Primos — determinístico
// ============================================================
console.log("=== TENTATIVA 2: MOTOR DOS PRIMOS + N ===\n");
console.log("O Motor dá: p_{k+1} = min{m > 1 : gcd(m, P_k#) = 1}");
console.log("Testando se podemos combinar Motor + N de forma recursiva:\n");

let P_hash = 1;
for (let i = 0; i < 6; i++) {
    const p = data[i].p;
    P_hash *= p;
    
    // Encontrar próximo primo via Motor
    let nextP = 2;
    while (true) {
        let coprime = true;
        let temp = P_hash;
        // gcd
        let a = nextP, b = P_hash;
        while (b) { [a,b] = [b, a%b]; }
        if (a === 1) break; // coprime
        nextP++;
    }
    
    const N_curr = data[i].N;
    const N_next = i < 5 ? data[i+1].N : null;
    const gap = nextP; // este é o próximo primo da base, não o gap
    
    console.log(`Passo ${i+1}: P#=${P_hash}, Motor→ próximo coprimo=${nextP}`);
    if (N_next) {
        console.log(`  N_atual=${N_curr}, N_próximo=${N_next}`);
        console.log(`  N_próximo / N_atual = ${(N_next/N_curr).toFixed(4)}`);
        console.log(`  e^{nextP - p} = ${Math.exp(data[i+1].p - p).toFixed(4)}`);
        console.log(`  floor(N_atual × e^{gap_real}) = ${Math.floor(N_curr * Math.exp(data[i+1].p - p))}`);
        console.log(`  floor(e^{nextP - γ}) = ${Math.floor(Math.exp(data[i+1].p - gamma))}`);
    }
    console.log();
}

// ============================================================
// TENTATIVA 3: Séries e recorrências
// ============================================================
console.log("=== TENTATIVA 3: RECORRÊNCIAS POSSÍVEIS ===\n");

const Ns = data.map(d => d.N);
const ps = data.map(d => d.p);

// a) N_{k+1} = a × N_k + b?
console.log("a) N_{k+1} = a × N_k + b ?");
for (let i = 0; i < Ns.length - 1; i++) {
    // Se N2 = a*N1 + b, e N3 = a*N2 + b
    if (i < Ns.length - 2) {
        // a = (N3-N2)/(N2-N1), b = N2 - a*N1
        const a = (Ns[i+2] - Ns[i+1]) / (Ns[i+1] - Ns[i]);
        const b = Ns[i+1] - a * Ns[i];
        const N3_pred = a * Ns[i+1] + b;
        console.log(`  De N(${ps[i]})=${Ns[i]}, N(${ps[i+1]})=${Ns[i+1]}: a=${a.toFixed(4)}, b=${b.toFixed(4)}`);
        console.log(`  Prevê N(${ps[i+2]}) = ${N3_pred.toFixed(0)} (real: ${Ns[i+2]}) erro: ${((N3_pred-Ns[i+2])/Ns[i+2]*100).toFixed(1)}%`);
    }
}

// b) ln(N_{k+1}) = a × ln(N_k) + b?
console.log("\nb) ln(N_{k+1}) = a × ln(N_k) + b ?");
const lnNs = Ns.map(n => Math.log(n));
for (let i = 0; i < lnNs.length - 2; i++) {
    const a = (lnNs[i+2] - lnNs[i+1]) / (lnNs[i+1] - lnNs[i]);
    const b = lnNs[i+1] - a * lnNs[i];
    const lnN3_pred = a * lnNs[i+1] + b;
    const N3_pred = Math.exp(lnN3_pred);
    console.log(`  De ln(${Ns[i]})=${lnNs[i].toFixed(4)}, ln(${Ns[i+1]})=${lnNs[i+1].toFixed(4)}:`);
    console.log(`  a=${a.toFixed(6)}, b=${b.toFixed(6)}`);
    console.log(`  Prevê N(${ps[i+2]}) = ${N3_pred.toFixed(0)} (real: ${Ns[i+2]}) erro: ${((N3_pred-Ns[i+2])/Ns[i+2]*100).toFixed(1)}%`);
}

// c) N_{k+1} = N_k^α?
console.log("\nc) N_{k+1} = N_k^α ?");
for (let i = 0; i < Ns.length - 1; i++) {
    const alpha = Math.log(Ns[i+1]) / Math.log(Ns[i]);
    console.log(`  N(${ps[i+1]}) = N(${ps[i]})^${alpha.toFixed(6)} = ${Ns[i]}^${alpha.toFixed(4)} = ${Math.pow(Ns[i], alpha).toFixed(1)}`);
    if (i < Ns.length - 2) {
        const nextPred = Math.pow(Ns[i+1], alpha);
        console.log(`    → Prevê N(${ps[i+2]}) = ${Ns[i+1]}^${alpha.toFixed(4)} = ${nextPred.toFixed(0)} (real: ${Ns[i+2]}) erro: ${((nextPred-Ns[i+2])/Ns[i+2]*100).toFixed(1)}%`);
    }
}

// d) Usar H(N) diretamente: somar 1/n de N_k+1 até encontrar H >= p_{k+1}
console.log("\nd) Abordagem H(N): Somar a harmônica a partir de N_k");
console.log("   Se sabemos N(2)=4 e H(4)≈2, quanto falta para H=3?");
let H = 0;
for (let n = 1; n <= 4; n++) H += 1/n;
console.log(`   H(4) = ${H.toFixed(6)}`);
console.log(`   Falta: 3 - ${H.toFixed(4)} = ${(3 - H).toFixed(4)}`);
console.log(`   Somando 1/5 + 1/6 + ... até H >= 3:`);
let steps = 0;
for (let n = 5; H < 3; n++) {
    H += 1/n;
    steps++;
    if (H >= 3) console.log(`   H(${n}) = ${H.toFixed(6)} >= 3! N(3) = ${n} ✅ (steps: ${steps})`);
}

console.log(`\n   Agora de N(3)=11, H(11)≈3.02, quanto falta para H=5?`);
H = 0;
for (let n = 1; n <= 11; n++) H += 1/n;
console.log(`   H(11) = ${H.toFixed(6)}`);
console.log(`   Falta: 5 - ${H.toFixed(4)} = ${(5 - H).toFixed(4)}`);
steps = 0;
for (let n = 12; H < 5; n++) {
    H += 1/n;
    steps++;
    if (H >= 5) console.log(`   H(${n}) = ${H.toFixed(6)} >= 5! N(5) = ${n} ✅ (steps: ${steps})`);
}

// ============================================================
// TENTATIVA 4: O Motor + Harmônica combinados
// ============================================================
console.log("\n=== TENTATIVA 4: MOTOR + HARMÔNICA ===\n");
console.log("Passo 1: Axioma: 2 é primo. N(2)=4.");
console.log("Passo 2: Motor: gcd(m, 2)=1 → m=3 é o próximo primo.");
console.log("         N(3) = menor N onde H(N) >= 3.");
console.log("         Somar 1/5+1/6+...+1/11 = custo O(N(3)-N(2)) = O(7)");
console.log("Passo 3: Motor: gcd(m, 6)=1 → m=5 é o próximo primo.");
console.log("         N(5) = menor N onde H(N) >= 5.");
console.log("         Somar 1/12+1/13+...+1/83 = custo O(N(5)-N(3)) = O(72)");
console.log("Passo 4: Motor: gcd(m, 30)=1 → m=7 é o próximo primo.");
console.log("         N(7) = menor N onde H(N) >= 7.");
console.log("         Somar 1/84+...+1/616 = custo O(533)");
console.log("\nCusto total para encontrar N(7): 4+7+72+533 = 616 somas");
console.log("Custo para N(p): O(N(p)) = O(e^p) ← exponencial, impossível para p grande");

// ============================================================
// TENTATIVA 5: Atalho via Euler-Maclaurin
// ============================================================
console.log("\n=== TENTATIVA 5: ATALHO EULER-MACLAURIN ===\n");
console.log("Em vez de SOMAR a harmônica, RESOLVER a equação:");
console.log("  ln(N) + γ + 1/(2N) >= p");
console.log("  → N >= e^{p - γ - 1/(2N)}");
console.log("  → Iteração: N₀ = e^{p-γ}, N₁ = e^{p-γ-1/(2N₀)}, ...\n");

for (const d of data) {
    let N_iter = Math.exp(d.p - gamma);
    for (let iter = 0; iter < 5; iter++) {
        const N_next = Math.exp(d.p - gamma - 1/(2*N_iter));
        const N_int = Math.ceil(N_next);
        if (iter < 3 || Math.abs(N_int - d.N) <= 1) {
            console.log(`  p=${d.p}: iter ${iter}: N=${N_iter.toFixed(4)} → N_next=${N_next.toFixed(4)} → ceil=${N_int} ${N_int===d.N?'✅':''}`);
        }
        if (Math.abs(N_int - d.N) <= 1) break;
        N_iter = N_next;
    }
}

console.log("\n=== RESUMO: CAMINHO PARA PREVER N(5) DE N(2) E N(3) ===\n");
console.log("1. De N(2)=4: ln(4)+γ = 1.963 → p₁ = round(1.963) = 2 ✅");
console.log("2. Motor: min{m>1: gcd(m, P₁#)=1} = min{m>1: gcd(m,2)=1} = 3");
console.log("3. De N(3)=11: ln(11)+γ = 2.975 → p₂ = round(2.975) = 3 ✅");
console.log("4. Motor: min{m>1: gcd(m, P₂#)=1} = min{m>1: gcd(m,6)=1} = 5");
console.log("5. Euler-Maclaurin: N(5) = ceil(e^{5-γ-1/(2·e^{5-γ})})");
console.log(`   = ceil(e^{${(5-gamma).toFixed(4)} - ${(1/(2*Math.exp(5-gamma))).toFixed(6)}})`);
console.log(`   = ceil(e^{${(5-gamma-1/(2*Math.exp(5-gamma))).toFixed(6)}})`);
console.log(`   = ceil(${Math.exp(5-gamma-1/(2*Math.exp(5-gamma))).toFixed(4)})`);
console.log(`   = ${Math.ceil(Math.exp(5-gamma-1/(2*Math.exp(5-gamma))))} ← ${Math.ceil(Math.exp(5-gamma-1/(2*Math.exp(5-gamma))))===83?'BINGO! ✅':'ERRO'}`);
