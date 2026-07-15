#!/usr/bin/env node
// ============================================================
// Simulação: P_29 (ω=4) → K_20 (ω=20), um swap por vez
// 
// Procedimento:
//   1. Começa com o Grafo de Paley P_29 (203 arestas, 14-regular)
//   2. Escolhe target = {0,...,19} para construir K_20
//   3. A cada passo: ADICIONA 1 aresta faltando no target,
//                     REMOVE 1 aresta fora do target
//   4. Total de arestas sempre = 203
//   5. Mede: ω, triângulos, K4s, K5s, graus, arestas no target
// ============================================================

const P = 29;

// --- Resíduos quadráticos mod 29 ---
const QR = new Set();
for (let i = 1; i < P; i++) QR.add((i * i) % P);

// --- Matriz de adjacência de P_29 ---
const adj = [];
for (let i = 0; i < P; i++) {
    adj[i] = new Uint8Array(P);
    for (let j = 0; j < P; j++) {
        if (i !== j && QR.has(((i - j) % P + P) % P)) {
            adj[i][j] = 1;
        }
    }
}

// --- Bron-Kerbosch com pivot e pruning ---
function maxClique() {
    let best = 0;
    function bk(R, Pset, X) {
        if (Pset.length === 0 && X.length === 0) {
            if (R.length > best) best = R.length;
            return;
        }
        if (R.length + Pset.length <= best) return; // pruning
        
        let pivot = -1, maxC = -1;
        const all = Pset.concat(X);
        for (const u of all) {
            let c = 0;
            for (const v of Pset) if (adj[u][v]) c++;
            if (c > maxC) { maxC = c; pivot = u; }
        }
        
        const cands = Pset.filter(v => !adj[pivot][v]);
        let P2 = [...Pset], X2 = [...X];
        for (const v of cands) {
            const NvSet = new Set();
            for (let i = 0; i < P; i++) if (adj[v][i]) NvSet.add(i);
            bk([...R, v], P2.filter(u => NvSet.has(u)), X2.filter(u => NvSet.has(u)));
            P2 = P2.filter(u => u !== v);
            X2.push(v);
        }
    }
    bk([], Array.from({length: P}, (_, i) => i), []);
    return best;
}

// --- Contagem de triângulos ---
function countTriangles() {
    let c = 0;
    for (let i = 0; i < P; i++)
        for (let j = i + 1; j < P; j++) if (adj[i][j])
            for (let k = j + 1; k < P; k++) if (adj[i][k] && adj[j][k]) c++;
    return c;
}

// --- Contagem de K4 ---
function countK4() {
    let c = 0;
    for (let i = 0; i < P; i++)
        for (let j = i + 1; j < P; j++) if (adj[i][j])
            for (let k = j + 1; k < P; k++) if (adj[i][k] && adj[j][k])
                for (let l = k + 1; l < P; l++) if (adj[i][l] && adj[j][l] && adj[k][l]) c++;
    return c;
}

// --- Target: K_20 nos vértices {0,...,19} ---
const T = 20;

// Encontrar arestas faltando no target e arestas removíveis fora
const missing = [], removable = [];
for (let i = 0; i < P; i++)
    for (let j = i + 1; j < P; j++) {
        if (i < T && j < T && !adj[i][j]) missing.push([i, j]);
        if (!(i < T && j < T) && adj[i][j]) removable.push([i, j]);
    }

// Contar arestas iniciais no target
let edgesInTarget = 0;
for (let i = 0; i < T; i++)
    for (let j = i + 1; j < T; j++) if (adj[i][j]) edgesInTarget++;

const totalEdges = (() => { let c = 0; for (let i = 0; i < P; i++) for (let j = i+1; j < P; j++) c += adj[i][j]; return c; })();

console.log(`╔══════════════════════════════════════════════════════════╗`);
console.log(`║  SIMULAÇÃO: P_29 → K_20 (um swap por vez)              ║`);
console.log(`╠══════════════════════════════════════════════════════════╣`);
console.log(`║  Arestas totais: ${totalEdges}                                  ║`);
console.log(`║  Arestas no target (início): ${edgesInTarget} / 190                  ║`);
console.log(`║  Arestas faltando no target: ${missing.length}                         ║`);
console.log(`║  Arestas removíveis fora:    ${removable.length}                        ║`);
console.log(`║  Swaps necessários:          ${missing.length}                         ║`);
console.log(`╚══════════════════════════════════════════════════════════╝`);
console.log();

// --- Medição ---
function measure(step) {
    const omega = maxClique();
    const tri = countTriangles();
    const k4 = countK4();
    
    let eIn = 0;
    for (let i = 0; i < T; i++)
        for (let j = i + 1; j < T; j++) if (adj[i][j]) eIn++;
    
    let maxD = 0, minD = P;
    for (let v = 0; v < P; v++) {
        let d = 0;
        for (let u = 0; u < P; u++) d += adj[v][u];
        maxD = Math.max(maxD, d);
        minD = Math.min(minD, d);
    }
    
    return { step, omega, tri, k4, eIn, maxD, minD };
}

function printRow(r) {
    console.log(
        `  ${String(r.step).padStart(4)}  │ ${String(r.omega).padStart(2)} │ ${String(r.tri).padStart(5)} │ ${String(r.k4).padStart(5)} │ ${String(r.eIn).padStart(3)}/190 │ ${String(r.maxD).padStart(2)}-${String(r.minD).padEnd(2)} │`
    );
}

// Header
console.log(`  Swap  │ ω  │  △    │  K₄   │ Target  │ Grau   │`);
console.log(`────────┼────┼───────┼───────┼─────────┼────────┤`);

// --- Simulação ---
let prevOmega = 0;
const results = [];

const r0 = measure(0);
printRow(r0);
results.push(r0);
prevOmega = r0.omega;

const totalSwaps = Math.min(missing.length, removable.length);

for (let s = 0; s < totalSwaps; s++) {
    // Swap: adiciona aresta faltando, remove aresta extra
    const [ai, aj] = missing[s];
    const [ri, rj] = removable[s];
    adj[ai][aj] = adj[aj][ai] = 1;
    adj[ri][rj] = adj[rj][ri] = 0;
    
    const r = measure(s + 1);
    results.push(r);
    
    // Imprimir quando ω muda, ou a cada 10 passos, ou nos primeiros 5
    if (r.omega !== prevOmega || s < 5 || s % 10 === 9 || s === totalSwaps - 1) {
        if (r.omega !== prevOmega) {
            console.log(`────────┼────┼───────┼───────┼─────────┼────────┤  ← ω MUDOU!`);
        }
        printRow(r);
        prevOmega = r.omega;
    }
}

console.log(`────────┴────┴───────┴───────┴─────────┴────────┘`);

// --- Resumo das transições de ω ---
console.log(`\n=== TRANSIÇÕES DE ω ===`);
let lastOmega = results[0].omega;
console.log(`  ω=${lastOmega} desde o swap 0`);
for (let i = 1; i < results.length; i++) {
    if (results[i].omega !== lastOmega) {
        console.log(`  ω=${results[i].omega} a partir do swap ${results[i].step} (target: ${results[i].eIn}/190, △=${results[i].tri}, K₄=${results[i].k4})`);
        lastOmega = results[i].omega;
    }
}

// --- Verificação final ---
console.log(`\n=== ESTADO FINAL ===`);
const rf = results[results.length - 1];
console.log(`  Arestas totais: ${(() => { let c=0; for(let i=0;i<P;i++) for(let j=i+1;j<P;j++) c+=adj[i][j]; return c; })()}`);
console.log(`  Arestas no target: ${rf.eIn}/190`);
console.log(`  ω final: ${rf.omega}`);
console.log(`  Triângulos: ${rf.tri}`);
console.log(`  K₄: ${rf.k4}`);
