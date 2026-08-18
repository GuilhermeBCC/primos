#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// BUSCA DE c₅: Fórmula fechada para Paley
//
// Para c₅: K₅ tem C(5,2) = 10 pares.
// Expansão: 2^10 = 1024 termos.
// 
// Etapa 1: Encontrar primos onde c₅ > 0
// Etapa 2: Computar c₅ via character sum
// Etapa 3: Decompor em termos topológicos + aritméticos
// Etapa 4: Buscar fórmula fechada com Gauss
// ═══════════════════════════════════════════════════════════

// Build Paley graph adjacency
function buildPaley(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    return {
        QR,
        adj: (a, b) => a !== b && QR.has(((a - b) % p + p) % p)
    };
}

// Count k-cliques efficiently using BK-like approach
function countCliques(p) {
    const { adj } = buildPaley(p);
    
    // Build adjacency list
    const nbrs = new Array(p);
    for (let v = 0; v < p; v++) {
        nbrs[v] = [];
        for (let u = v + 1; u < p; u++)
            if (adj(v, u)) nbrs[v].push(u);
    }
    
    const counts = [1, p]; // c_0=1, c_1=p
    
    // c_2: edges
    let c2 = 0;
    for (let v = 0; v < p; v++) c2 += nbrs[v].length;
    counts.push(c2); // c_2 (note: nbrs only has forward edges, so this IS the count)
    
    // c_3: triangles
    let c3 = 0;
    for (let i = 0; i < p; i++)
        for (const j of nbrs[i])
            for (const k of nbrs[i])
                if (k > j && adj(j, k)) c3++;
    counts.push(c3);
    
    // c_4: K_4
    let c4 = 0;
    for (let i = 0; i < p; i++) {
        for (let ji = 0; ji < nbrs[i].length; ji++) {
            const j = nbrs[i][ji];
            for (let ki = ji + 1; ki < nbrs[i].length; ki++) {
                const k = nbrs[i][ki];
                if (!adj(j, k)) continue;
                for (let li = ki + 1; li < nbrs[i].length; li++) {
                    const l = nbrs[i][li];
                    if (adj(j, l) && adj(k, l)) c4++;
                }
            }
        }
    }
    // c4 counts each K_4 exactly 4 times (once per vertex as 'i')
    counts.push(c4 / 4);
    
    // c_5: K_5
    let c5 = 0;
    for (let i = 0; i < p; i++) {
        const ni = nbrs[i].filter(v => v > i); // forward neighbors
        for (let ji = 0; ji < ni.length; ji++) {
            const j = ni[ji];
            for (let ki = ji + 1; ki < ni.length; ki++) {
                const k = ni[ki];
                if (!adj(j, k)) continue;
                for (let li = ki + 1; li < ni.length; li++) {
                    const l = ni[li];
                    if (!adj(j, l) || !adj(k, l)) continue;
                    for (let mi = li + 1; mi < ni.length; mi++) {
                        const m = ni[mi];
                        if (adj(j, m) && adj(k, m) && adj(l, m)) c5++;
                    }
                }
            }
        }
    }
    counts.push(c5);
    
    return counts;
}

// Gauss canonical decomposition
function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// Primes ≡ 1 mod 4
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
}

const primes = [];
for (let p = 5; p <= 200; p += 4)
    if (isPrime(p)) primes.push(p);

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║              BUSCA: Primeiro primo com c₅ > 0                          ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

console.log(`  p   │ a  │ b  │ c₃     │ c₄     │ c₅     │ c₄ fórmula │ Match?`);
console.log(`  ────┼────┼────┼────────┼────────┼────────┼────────────┼───────`);

const primesWithC5 = [];

for (const p of primes) {
    const counts = countCliques(p);
    const g = gaussCanonical(p);
    const [a, b] = g || [0, 0];
    const c4_formula = p * (p-1) * (p*p - 22*p + 81 + 4*a*a) / 1536;
    const c4_match = c4_formula === counts[4];
    
    if (counts[5] > 0) primesWithC5.push(p);
    
    const marker = counts[5] > 0 ? ' ← K₅!' : '';
    console.log(
        `  ${String(p).padStart(3)} │ ${String(a).padStart(2)} │ ${String(b).padStart(2)} │ ` +
        `${String(counts[3]).padStart(6)} │ ${String(counts[4]).padStart(6)} │ ` +
        `${String(counts[5]).padStart(6)} │ ${String(c4_formula).padStart(10)} │ ${c4_match ? '✅' : '❌'}${marker}`
    );
}

// ═══════════════════════════════════════════════════════════
// Para os primos com c₅ > 0: computar via character sum
// ═══════════════════════════════════════════════════════════

if (primesWithC5.length > 0) {
    console.log(`\n${'═'.repeat(70)}`);
    console.log(`  c₅ VIA SOMA DE CARACTERES`);
    console.log(`${'═'.repeat(70)}\n`);

    // For c₅, fix a=0 and sum over ordered (b,c,d,e) distinct in F_p^*
    // Product of (1+χ) for all 10 pairs
    // c₅ = p × Σ / (5! × 2^10) = p × Σ / 122880

    for (const p of primesWithC5.slice(0, 5)) {
        console.log(`  Computing character sum for P_${p}...`);
        
        const QR = new Set();
        for (let i = 1; i < p; i++) QR.add((i * i) % p);
        const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
        
        let full_sum = 0;
        let T0 = 0; // leading term (no chi factors)
        let S5 = 0; // full K_5 character sum (all 10 chi factors)
        
        for (let b = 1; b < p; b++) {
            for (let c = 1; c < p; c++) {
                if (c === b) continue;
                for (let d = 1; d < p; d++) {
                    if (d === b || d === c) continue;
                    for (let e = 1; e < p; e++) {
                        if (e === b || e === c || e === d) continue;
                        
                        // 10 differences for pairs of {0,b,c,d,e}
                        const cb = chi(b), cc = chi(c), cd = chi(d), ce = chi(e);
                        const cbc = chi(b-c), cbd = chi(b-d), cbe = chi(b-e);
                        const ccd = chi(c-d), cce = chi(c-e), cde = chi(d-e);
                        
                        full_sum += (1+cb)*(1+cc)*(1+cd)*(1+ce)*
                                   (1+cbc)*(1+cbd)*(1+cbe)*
                                   (1+ccd)*(1+cce)*(1+cde);
                        
                        S5 += cb*cc*cd*ce*cbc*cbd*cbe*ccd*cce*cde;
                    }
                }
            }
        }
        
        T0 = 1;
        for (let i = 1; i <= 4; i++) T0 *= (p - i); // (p-1)(p-2)(p-3)(p-4)
        
        const c5_char = p * full_sum / (120 * 1024);
        const c5_real = countCliques(p)[5];
        
        const [a, b] = gaussCanonical(p);
        const poly_part = full_sum - T0 - S5; // intermediate terms
        
        console.log(`  P_${p}: p = ${a}² + ${b}² = ${p}`);
        console.log(`    T₀ = ${T0} = (p-1)(p-2)(p-3)(p-4)`);
        console.log(`    S₅ = ${S5} (10ª ordem character sum)`);
        console.log(`    "other" = ${poly_part}`);
        console.log(`    full_sum = ${full_sum}`);
        console.log(`    c₅ = p·full_sum/(120·1024) = ${c5_char}`);
        console.log(`    c₅ real = ${c5_real} ${c5_char === c5_real ? '✅' : '❌'}`);
        console.log(`    S₅/p = ${(S5/p).toFixed(2)}`);
        console.log(`    S₅/(p-1) = ${(S5/(p-1)).toFixed(2)}`);
        console.log();
    }
}
