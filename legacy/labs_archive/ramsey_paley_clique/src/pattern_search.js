#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// BUSCA DE PADRÕES: Transição Paley → Clique Máximo
// Testa P_13, P_17, P_29, P_37, P_41
// Mede: ω(G), ω(Ḡ), △, gaps entre transições, % do target
// ═══════════════════════════════════════════════════════════

// --- Infraestrutura ---
function buildPaley(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const adj = [];
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint8Array(p);
        for (let j = 0; j < p; j++)
            if (i !== j && QR.has(((i - j) % p + p) % p)) adj[i][j] = 1;
    }
    return adj;
}

function maxClique(adj, n) {
    let best = 0;
    function bk(R, Ps, X) {
        if (!Ps.length && !X.length) { if (R.length > best) best = R.length; return; }
        if (R.length + Ps.length <= best) return;
        let piv = -1, mc = -1;
        for (const u of Ps.concat(X)) {
            let c = 0; for (const v of Ps) if (adj[u][v]) c++;
            if (c > mc) { mc = c; piv = u; }
        }
        const cands = Ps.filter(v => !adj[piv][v]);
        let P2 = [...Ps], X2 = [...X];
        for (const v of cands) {
            const Nv = new Set();
            for (let i = 0; i < n; i++) if (adj[v][i]) Nv.add(i);
            bk([...R, v], P2.filter(u => Nv.has(u)), X2.filter(u => Nv.has(u)));
            P2 = P2.filter(u => u !== v); X2.push(v);
        }
    }
    bk([], Array.from({length: n}, (_, i) => i), []);
    return best;
}

function countTriangles(adj, n) {
    let c = 0;
    for (let i = 0; i < n; i++)
        for (let j = i+1; j < n; j++) if (adj[i][j])
            for (let k = j+1; k < n; k++) if (adj[i][k] && adj[j][k]) c++;
    return c;
}

function countK4(adj, n) {
    let c = 0;
    for (let i = 0; i < n; i++)
        for (let j = i+1; j < n; j++) if (adj[i][j])
            for (let k = j+1; k < n; k++) if (adj[i][k] && adj[j][k])
                for (let l = k+1; l < n; l++) if (adj[i][l] && adj[j][l] && adj[k][l]) c++;
    return c;
}

function complementAdj(adj, n) {
    const c = [];
    for (let i = 0; i < n; i++) {
        c[i] = new Uint8Array(n);
        for (let j = 0; j < n; j++) if (i !== j) c[i][j] = 1 - adj[i][j];
    }
    return c;
}

function maxTargetSize(numEdges) {
    let m = 2;
    while (m * (m - 1) / 2 <= numEdges) m++;
    return m - 1;
}

function edgesInSet(adj, verts) {
    let c = 0;
    for (let a = 0; a < verts.length; a++)
        for (let b = a+1; b < verts.length; b++)
            if (adj[verts[a]][verts[b]]) c++;
    return c;
}

// --- Transição para um Paley graph ---
function runTransition(p) {
    const adj = buildPaley(p);
    const degree = (p - 1) / 2;
    const totalEdges = p * degree / 2;
    const omega0 = maxClique(adj, p);
    const T = maxTargetSize(totalEdges);
    const targetEdges = T * (T - 1) / 2;
    
    // Encontrar missing e removable
    const missing = [], removable = [];
    for (let i = 0; i < p; i++)
        for (let j = i + 1; j < p; j++) {
            if (i < T && j < T && !adj[i][j]) missing.push([i, j]);
            if (!(i < T && j < T) && adj[i][j]) removable.push([i, j]);
        }
    
    const eIn0 = edgesInSet(adj, Array.from({length: T}, (_, i) => i));
    const tri0 = countTriangles(adj, p);
    const k4_0 = countK4(adj, p);
    const cAdj0 = complementAdj(adj, p);
    const omegaC0 = maxClique(cAdj0, p);
    
    const transitions = [{
        swap: 0, omega: omega0, omegaComp: omegaC0,
        tri: tri0, k4: k4_0, eIn: eIn0,
        pct: +(eIn0 / targetEdges * 100).toFixed(1)
    }];
    
    let prevOmega = omega0;
    const totalSwaps = Math.min(missing.length, removable.length);
    
    for (let s = 0; s < totalSwaps; s++) {
        const [ai, aj] = missing[s];
        const [ri, rj] = removable[s];
        adj[ai][aj] = adj[aj][ai] = 1;
        adj[ri][rj] = adj[rj][ri] = 0;
        
        const omega = maxClique(adj, p);
        
        if (omega !== prevOmega || s === totalSwaps - 1) {
            const eIn = edgesInSet(adj, Array.from({length: T}, (_, i) => i));
            const cAdj = complementAdj(adj, p);
            const omegaC = maxClique(cAdj, p);
            const tri = countTriangles(adj, p);
            const k4 = countK4(adj, p);
            
            transitions.push({
                swap: s + 1, omega, omegaComp: omegaC,
                tri, k4, eIn,
                pct: +(eIn / targetEdges * 100).toFixed(1)
            });
            prevOmega = omega;
        }
    }
    
    return { p, degree, totalEdges, omega0, T, targetEdges, eIn0, transitions, totalSwaps };
}

// ═══════════════════════════════════════════════════════════
// EXECUÇÃO
// ═══════════════════════════════════════════════════════════

const PRIMES = [13, 17, 29, 37, 41];
const allResults = {};

for (const p of PRIMES) {
    process.stderr.write(`Processando P_${p}...`);
    const t0 = Date.now();
    allResults[p] = runTransition(p);
    const dt = Date.now() - t0;
    process.stderr.write(` ${dt}ms\n`);
}

// ═══════════════════════════════════════════════════════════
// RESULTADOS DETALHADOS
// ═══════════════════════════════════════════════════════════

for (const p of PRIMES) {
    const r = allResults[p];
    console.log(`\n${'═'.repeat(72)}`);
    console.log(`  P_${p}: ${p} vértices, ${r.totalEdges} arestas, d=${r.degree}, ω₀=${r.omega0}, target=K_${r.T} (${r.targetEdges} arestas)`);
    console.log(`  Arestas iniciais no target: ${r.eIn0}/${r.targetEdges} (${(r.eIn0/r.targetEdges*100).toFixed(1)}%), swaps: ${r.totalSwaps}`);
    console.log(`${'═'.repeat(72)}`);
    console.log(`  Swap │ ω(G) │ ω(Ḡ) │ ω+ω̄ │  ω×ω̄ │  △     │   K₄   │ Target%`);
    console.log(`  ─────┼──────┼──────┼──────┼───────┼────────┼────────┼────────`);
    for (const t of r.transitions) {
        console.log(`  ${String(t.swap).padStart(4)} │  ${String(t.omega).padStart(2)}  │  ${String(t.omegaComp).padStart(2)}  │  ${String(t.omega+t.omegaComp).padStart(2)}  │ ${String(t.omega*t.omegaComp).padStart(5)} │ ${String(t.tri).padStart(6)} │ ${String(t.k4).padStart(6)} │ ${String(t.pct).padStart(5)}%`);
    }
}

// ═══════════════════════════════════════════════════════════
// ANÁLISE DE PADRÕES
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(72)}`);
console.log(`  ANÁLISE DE PADRÕES`);
console.log(`${'═'.repeat(72)}`);

// --- P1: Primeiro swap sempre quebra ω? ---
console.log(`\n┌─── P1: ω muda no 1º swap? ───────────────────────────────┐`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const first = t.length > 1 ? t[1].swap : 'N/A';
    const changed = t.length > 1 && t[1].omega !== t[0].omega;
    console.log(`│  P_${String(p).padEnd(2)}: ω₀=${t[0].omega} → swap ${first}: ω=${t.length > 1 ? t[1].omega : '?'}  ${changed ? '✅ MUDA!' : '❌ não muda'} │`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P2: Gaps entre transições de ω ---
console.log(`\n┌─── P2: Gaps (swaps) entre transições de ω ────────────────┐`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const gaps = [];
    for (let i = 1; i < t.length; i++) {
        if (t[i].omega !== (i > 0 ? t[i-1].omega : 0)) {
            gaps.push(t[i].swap - (i > 0 ? t[i-1].swap : 0));
        }
    }
    console.log(`│  P_${String(p).padEnd(2)}: [${gaps.join(', ')}]`);
    console.log(`│       Total: ${gaps.reduce((a,b)=>a+b,0)} swaps, média gap: ${(gaps.reduce((a,b)=>a+b,0)/gaps.length).toFixed(1)}`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P3: ω(G) + ω(Ḡ) conservação ---
console.log(`\n┌─── P3: ω(G) + ω(Ḡ) e ω(G) × ω(Ḡ) ──────────────────────┐`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const sums = t.map(x => x.omega + x.omegaComp);
    const prods = t.map(x => x.omega * x.omegaComp);
    console.log(`│  P_${String(p).padEnd(2)} somas:    [${sums.join(', ')}]`);
    console.log(`│  P_${String(p).padEnd(2)} produtos: [${prods.join(', ')}]`);
    console.log(`│`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P4: % do target em cada transição (normalizado) ---
console.log(`\n┌─── P4: % do target a cada transição de ω ─────────────────┐`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const r = allResults[p];
    const maxOmega = t[t.length - 1].omega;
    console.log(`│  P_${String(p).padEnd(2)} (ω₀=${r.omega0} → ω_max=${maxOmega}):`);
    const entries = t.filter((x,i) => i === 0 || x.omega !== t[i-1].omega);
    for (const e of entries) {
        const bar = '█'.repeat(Math.round(e.pct / 2.5));
        console.log(`│    ω=${String(e.omega).padStart(2)} │ ${bar} ${e.pct}%`);
    }
    console.log(`│`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P5: Razão △/△₀ e K₄/K₄₀ no final ---
console.log(`\n┌─── P5: Amplificação de estruturas (final/início) ─────────┐`);
console.log(`│  P_p  │ △₀ → △_f  │  ×△  │ K₄₀ → K₄_f │  ×K₄  │ ω₀→ω_f │`);
console.log(`│───────┼───────────┼──────┼─────────────┼───────┼─────────│`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const t0 = t[0], tf = t[t.length - 1];
    const triRatio = (tf.tri / t0.tri).toFixed(1);
    const k4Ratio = t0.k4 > 0 ? (tf.k4 / t0.k4).toFixed(1) : '∞';
    console.log(`│  P_${String(p).padEnd(2)} │ ${String(t0.tri).padStart(4)}→${String(tf.tri).padStart(4)} │ ${String(triRatio).padStart(4)}× │ ${String(t0.k4).padStart(4)}→${String(tf.k4).padStart(5)} │ ${String(k4Ratio).padStart(5)}× │ ${t0.omega}→${String(tf.omega).padStart(2)}    │`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P6: ω como função de eIn/targetEdges (busca de lei) ---
console.log(`\n┌─── P6: ω normalizado vs % target (busca de lei universal) ┐`);
console.log(`│  Fração ω/ω_max vs fração target_completo:`);
for (const p of PRIMES) {
    const t = allResults[p].transitions;
    const maxOmega = t[t.length - 1].omega;
    const entries = t.filter((x,i) => i === 0 || x.omega !== t[i-1].omega);
    const points = entries.map(e => `(${e.pct}%,${(e.omega/maxOmega*100).toFixed(0)}%)`);
    console.log(`│  P_${String(p).padEnd(2)}: ${points.join(' ')}`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);

// --- P7: Relação entre p, ω₀, e grau ---
console.log(`\n┌─── P7: Relação ω₀ com √p ──────────────────────────────────┐`);
console.log(`│  p   │ √p    │ ω₀ │ ω₀/√p │ ln(p) │ ω₀/ln(p) │`);
console.log(`│──────┼───────┼────┼───────┼───────┼──────────│`);
for (const p of PRIMES) {
    const omega0 = allResults[p].omega0;
    const sqrtp = Math.sqrt(p).toFixed(2);
    const ratio1 = (omega0 / Math.sqrt(p)).toFixed(3);
    const lnp = Math.log(p).toFixed(2);
    const ratio2 = (omega0 / Math.log(p)).toFixed(3);
    console.log(`│  ${String(p).padStart(2)}  │ ${sqrtp} │  ${omega0} │ ${ratio1} │ ${lnp} │  ${ratio2}  │`);
}
console.log(`└──────────────────────────────────────────────────────────┘`);
