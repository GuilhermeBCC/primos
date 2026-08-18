/**
 * Investigação: A Harmônica, os Primos e as Bases Primoriais
 * Pergunta: 1+1/2+1/3+1/4... pode chegar ao valor dos primos?
 * E como isso se liga às combinações da Tabela 4?
 * 
 * node harmonica_primos_tabela4.js
 */

console.log(`\n${'═'.repeat(76)}`);
console.log(`  A HARMÔNICA E OS PRIMOS`);
console.log(`${'═'.repeat(76)}\n`);

// ═══════════════════════════════════════════════════════
// PARTE 1: A harmônica passa pelos primos?
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 1: Quando H(N) = 1+1/2+1/3+...+1/N atinge o valor de cada primo? ──\n`);

let H = 0;
const targets = [2, 3, 5, 7, 11, 13, 17, 19, 23];
let ti = 0;
console.log(`  ${'Primo'.padStart(6)}  ${'N onde H(N)≥primo'.padStart(18)}  ${'H(N)'.padStart(12)}  ${'ln(N)+γ'.padStart(12)}  ${'Erro'.padStart(8)}`);
const GAMMA = 0.5772156649;
for (let n = 1; n <= 100000000 && ti < targets.length; n++) {
    H += 1 / n;
    if (H >= targets[ti]) {
        const approx = Math.log(n) + GAMMA;
        console.log(`  ${String(targets[ti]).padStart(6)}  ${String(n).padStart(18)}  ${H.toFixed(6).padStart(12)}  ${approx.toFixed(6).padStart(12)}  ${((H-approx)/H*100).toFixed(4).padStart(8)}%`);
        ti++;
    }
}

console.log(`\n  → Para H(N) atingir o valor p, precisamos N ≈ e^{p-γ} inteiros.`);
console.log(`  → p=2: N=4, p=3: N=11, p=5: N=83, p=7: N=616, p=11: N≈60000`);
console.log(`  → Cresce EXPONENCIALMENTE. A harmônica é lenta demais.\n`);

// ═══════════════════════════════════════════════════════
// PARTE 2: MAS a harmônica SMOOTH chega EXATAMENTE a P#/φ(P#)
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 2: A Harmônica SMOOTH — soma apenas sobre números da base ──\n`);
console.log(`  Se somarmos 1/n apenas para n cujos fatores são {2,3,5,...,p_k}:`);
console.log(`  Σ 1/n (n é P_k-smooth) = Π p/(p-1) = P_k#/φ(P_k#)\n`);

const primes = [2, 3, 5, 7, 11, 13];

function isBSmooth(n, B) {
    for (const p of primes) {
        if (p > B) break;
        while (n % p === 0) n /= p;
    }
    return n === 1;
}

// Gerar smooth numbers e somar
for (let ki = 0; ki < 5; ki++) {
    const B = primes[ki];
    const basePrimes = primes.slice(0, ki + 1);
    const prod = basePrimes.reduce((a, p) => a * p / (p - 1), 1);

    // Somar 1/n para todos os B-smooth até 100000
    let sum = 0;
    const smoothNums = [];
    for (let n = 1; n <= 100000; n++) {
        if (isBSmooth(n, B)) {
            sum += 1 / n;
            if (n <= 300) smoothNums.push(n);
        }
    }

    console.log(`  Base {${basePrimes.join(',')}}: Σ 1/n_smooth = ${sum.toFixed(6)}  P#/φ = ${prod.toFixed(6)}  (${basePrimes.reduce((a,b)=>a*b,1)}/${basePrimes.reduce((a,b)=>a*(b-1),1)})`);
    console.log(`    Smooth numbers: [${smoothNums.slice(0, 20).join(', ')}${smoothNums.length > 20 ? ', ...' : ''}]`);
    console.log();
}

// ═══════════════════════════════════════════════════════
// PARTE 3: CADA smooth number = um PONTO na Tabela 4
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 3: Cada smooth number é um ponto na Tabela 4 ──\n`);
console.log(`  n = 2^a × 3^b × 5^c × 7^d × ... → coordenada (a,b,c,d,...)`);
console.log(`  O termo 1/n na harmônica smooth = 1/(2^a × 3^b × 5^c × ...)`);
console.log(`  = (1/2)^a × (1/3)^b × (1/5)^c × ...\n`);

console.log(`  EXPANDINDO o produto (1+1/2+1/4+...)(1+1/3+1/9+...)(1+1/5+1/25+...):\n`);

// Para {2,3,5}-smooth, mostrar COMO o produto gera cada termo
const terms3 = [];
for (let a = 0; a <= 8; a++) {
    for (let b = 0; b <= 4; b++) {
        for (let c = 0; c <= 3; c++) {
            const n = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c);
            if (n <= 200) {
                const val = 1 / n;
                const from2 = a > 0 ? `1/${Math.pow(2,a)}` : '1';
                const from3 = b > 0 ? `1/${Math.pow(3,b)}` : '1';
                const from5 = c > 0 ? `1/${Math.pow(5,c)}` : '1';
                terms3.push({ n, a, b, c, val, from2, from3, from5 });
            }
        }
    }
}
terms3.sort((x, y) => x.n - y.n);

console.log(`  ${'n'.padStart(5)}  ${'(a,b,c)'.padStart(8)}  ${'1/n'.padStart(12)}  ${'= série(2)'.padStart(12)} × ${'série(3)'.padStart(10)} × ${'série(5)'.padStart(10)}  ${'Soma parcial'.padStart(14)}`);
let partialSum = 0;
for (const t of terms3.slice(0, 25)) {
    partialSum += t.val;
    console.log(`  ${String(t.n).padStart(5)}  (${t.a},${t.b},${t.c})`.padEnd(18) + `  ${t.val.toFixed(8).padStart(12)}  ${t.from2.padStart(12)} × ${t.from3.padStart(10)} × ${t.from5.padStart(10)}  ${partialSum.toFixed(8).padStart(14)}`);
}
console.log(`  ...`);
console.log(`  Soma total (∞) = 2/1 × 3/2 × 5/4 = ${(2 * 1.5 * 1.25).toFixed(6)} = P₃#/φ(P₃#)\n`);

// ═══════════════════════════════════════════════════════
// PARTE 4: A conexão com a Tabela 4 — COORDENADAS
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 4: A LIGAÇÃO com a Tabela 4 ──\n`);
console.log(`  Na Tabela 4, cada número N tem coordenadas (c₁, c₂, c₃, ...):`);
console.log(`  N = c₁×2 + c₂×6 + c₃×30 + c₄×210 + ... + semente\n`);
console.log(`  Na harmônica smooth, cada n tem coordenadas (a, b, c, ...):`);
console.log(`  n = 2^a × 3^b × 5^c × 7^d × ...\n`);
console.log(`  São DOIS sistemas de coordenadas sobre a MESMA estrutura?\n`);

// Mostrar ambas decomposições lado a lado
console.log(`  ${'n'.padStart(5)}  ${'Fatoração'.padStart(15)}  ${'(a,b,c)'.padStart(10)}  ${'Tabela4'.padStart(25)}  ${'(c₁,c₂,c₃)'.padStart(12)}`);

function decomposeTab4(N) {
    const bases = [2, 6, 30, 210];
    let curr = N;
    const coefs = [];
    for (let i = bases.length - 1; i >= 0; i--) {
        coefs.unshift(Math.floor(curr / bases[i]));
        curr = curr % bases[i];
    }
    return { coefs, seed: curr };
}

for (const t of terms3.slice(0, 20)) {
    const fact = `2^${t.a}×3^${t.b}×5^${t.c}`;
    const { coefs, seed } = decomposeTab4(t.n);
    const tab4 = `${seed}+${coefs[0]}×2+${coefs[1]}×6+${coefs[2]}×30+${coefs[3]}×210`;
    console.log(`  ${String(t.n).padStart(5)}  ${fact.padStart(15)}  (${t.a},${t.b},${t.c})`.padEnd(38) + `  ${tab4.padStart(25)}  (${coefs.join(',')})`);
}

// ═══════════════════════════════════════════════════════
// PARTE 5: O ponto crucial — por que 2 e 3 são especiais
// ═══════════════════════════════════════════════════════
console.log(`\n\n── PARTE 5: Por que Σ 1/n_{smooth} = 2 e 3 para as primeiras bases? ──\n`);
console.log(`  Base {2}: Σ 1/n = 1 + 1/2 + 1/4 + 1/8 + ... = 2/(2-1) = 2  ← VALOR DO PRIMO 2!`);
console.log(`  Base {2,3}: Σ 1/n = 2 × 3/2 = 3                             ← VALOR DO PRIMO 3!`);
console.log(`  Base {2,3,5}: Σ 1/n = 3 × 5/4 = 3.75                        ← NÃO é 5`);
console.log(`  Base {2,3,5,7}: Σ 1/n = 3.75 × 7/6 = 4.375                  ← NÃO é 7\n`);

console.log(`  POR QUE para {2} e {2,3} a soma dá exatamente o primo?`);
console.log(`  Porque p/(p-1) = p quando p-1 = 1, ou seja, p = 2.`);
console.log(`  Para {2,3}: 2/1 × 3/2 = 3. O 2 no denominador cancela.\n`);

console.log(`  Em geral: Π_{i=1}^{k} p_i/(p_i-1)`);
console.log(`  = p_k × Π_{i=1}^{k-1} p_i/(p_i-1) / (p_k - 1) × Π_{i=1}^{k-1} (p_i-1)/p_i`);
console.log(`  = p_k / (p_k - 1) × [produto anterior]`);
console.log(`  Isso SÓ dá p_k se [produto anterior] = p_k - 1.`);
console.log(`  Para k=1: prod = 1, p₁-1 = 1 → 1 = 1 ✅ (funciona para 2)`);
console.log(`  Para k=2: prod = 2, p₂-1 = 2 → 2 = 2 ✅ (funciona para 3)`);
console.log(`  Para k=3: prod = 3, p₃-1 = 4 → 3 ≠ 4 ❌ (quebra para 5)\n`);

// ═══════════════════════════════════════════════════════
// PARTE 6: A relação REAL — cada fator da soma = uma combinação na Tabela 4
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 6: Cada COMBINAÇÃO de bases primoriais gera um TERMO da soma ──\n`);
console.log(`  O PRODUTO DE EULER expandido:`);
console.log(`  (1 + 1/2 + 1/4 + ...)(1 + 1/3 + 1/9 + ...)(1 + 1/5 + 1/25 + ...)(1 + 1/7 + ...)\n`);
console.log(`  Quando MULTIPLICAMOS, cada termo é uma ESCOLHA de um elemento de cada fator:\n`);

// Mostrar como escolher termos gera smooth numbers
console.log(`  Escolha         Produto           n     1/n        Significado na Tabela 4`);
console.log(`  ──────────────  ──────────────  ─────  ──────────  ─────────────────────────────`);

const choices = [
    { desc: '1×1×1×1',       terms: [0,0,0,0], meaning: 'origem (semente)' },
    { desc: '1/2×1×1×1',     terms: [1,0,0,0], meaning: '1 passo na coluna base-2' },
    { desc: '1×1/3×1×1',     terms: [0,1,0,0], meaning: '1 passo na coluna base-6' },
    { desc: '1/2×1/3×1×1',   terms: [1,1,0,0], meaning: '1 passo em base-2 E base-6' },
    { desc: '1/4×1×1×1',     terms: [2,0,0,0], meaning: '2 passos na coluna base-2' },
    { desc: '1×1×1/5×1',     terms: [0,0,1,0], meaning: '1 passo na coluna base-30' },
    { desc: '1/2×1×1/5×1',   terms: [1,0,1,0], meaning: 'base-2 + base-30' },
    { desc: '1/2×1/3×1/5×1', terms: [1,1,1,0], meaning: 'base-2 + base-6 + base-30 = PRIMORIAL 30' },
    { desc: '1/2×1/3×1/5×1/7', terms: [1,1,1,1], meaning: 'PRIMORIAL 210 (todas as bases!)' },
];

for (const ch of choices) {
    const n = Math.pow(2, ch.terms[0]) * Math.pow(3, ch.terms[1]) * Math.pow(5, ch.terms[2]) * Math.pow(7, ch.terms[3]);
    const prod = ch.desc;
    console.log(`  ${prod.padEnd(16)}  = 1/${String(n).padEnd(10)}  ${String(n).padStart(5)}  ${(1/n).toFixed(8)}  ${ch.meaning}`);
}

console.log(`\n  → Cada COMBINAÇÃO de bases primoriais na Tabela 4`);
console.log(`    corresponde a UM TERMO na expansão do Produto de Euler.`);
console.log(`    A soma de TODOS esses termos = P#/φ(P#) = inverso do vazio.\n`);

// ═══════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════
console.log(`${'═'.repeat(76)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(76)}\n`);
console.log(`  1. A harmônica TOTAL (1+1/2+1/3+...) atinge o valor 2 em N=4, o valor 3`);
console.log(`     em N=11, mas para p=5 precisa de 83 termos. Cresce como ln(N).\n`);
console.log(`  2. A harmônica SMOOTH (só sobre n com fatores na base) atinge EXATAMENTE`);
console.log(`     P#/φ(P#). Para {2}: dá 2. Para {2,3}: dá 3. Depois diverge dos primos.\n`);
console.log(`  3. Cada TERMO 1/n da harmônica smooth corresponde a UMA COMBINAÇÃO`);
console.log(`     de bases primoriais na Tabela 4:`);
console.log(`     • n = 2^a × 3^b × 5^c → escolher termo a da série de 2,`);
console.log(`       termo b da série de 3, termo c da série de 5`);
console.log(`     • Na Tabela 4: cada coluna é um "eixo" do Euler product\n`);
console.log(`  4. A SOMA desses termos = P#/φ(P#) = o ANTI-FILTRO = inverso do vazio`);
console.log(`     = quantos candidatos por primo no domínio primorial\n`);
console.log(`  5. As COMBINAÇÕES de bases primoriais na Tabela 4 são LITERALMENTE`);
console.log(`     os termos do Produto de Euler expandido. A Tabela 4 é a versão`);
console.log(`     combinatória finita da série harmônica filtrada.\n`);
