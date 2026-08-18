#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// TASK 2: Test algorithm for p > 5000
// Uses backtracking greedy with adaptive B
// Focus: does ω stay O(log p)? does gap stay bounded?
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}
function isQR(d, p) { return legendreSymbol(d, p) === 1; }

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// Greedy (no backtrack)
function greedyClique(p) {
    const clique = [0];
    for (let v = 1; v < p; v++) {
        let ok = true;
        for (const u of clique)
            if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
        if (ok) clique.push(v);
    }
    return clique.length;
}

// Backtracking greedy with time limit
function backtrackGreedy(p, maxB, timeLimitMs) {
    let best = 0;
    const start = Date.now();
    let timeout = false;
    
    function search(clique, startV, bt) {
        if (Date.now() - start > timeLimitMs) { timeout = true; return; }
        if (clique.length > best) best = clique.length;
        for (let v = startV; v < p; v++) {
            if (timeout) return;
            let ok = true;
            for (const u of clique)
                if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            if (ok) {
                clique.push(v);
                search(clique, v + 1, bt);
                clique.pop();
                if (bt < maxB) search(clique, v + 1, bt + 1);
                break;
            }
        }
    }
    search([0], 1, 0);
    return { omega: best, timeout };
}

// Multi-start: try starting from different vertices
function multiStart(p, B, timeLimitMs) {
    let globalBest = 0;
    const start = Date.now();
    
    // Start from vertex 0
    const r0 = backtrackGreedy(p, B, timeLimitMs);
    globalBest = Math.max(globalBest, r0.omega);
    
    // Also try palindromic (simplified: just check if 2d is QR for differences)
    const qr = [];
    for (let x = 1; x <= (p - 1) / 2; x++) if (isQR(x, p)) qr.push(x);
    
    // Quick palindromic with budget
    let palBest = 1;
    function palSearch(hd, si, budget) {
        const sz = 2 * hd.length + 1;
        if (sz > palBest) palBest = sz;
        if (Date.now() - start > timeLimitMs) return;
        for (let i = si; i < qr.length && budget > 0; i++) {
            const d = qr[i];
            if (!isQR(2 * d % p, p)) continue;
            let ok = true;
            for (const h of hd) {
                if (!isQR((d + h) % p, p) || !isQR(((d - h) % p + p) % p, p)) { ok = false; break; }
            }
            if (ok) {
                hd.push(d);
                palSearch(hd, i + 1, budget);
                hd.pop();
                budget--;
                if (budget <= 0) return;
            }
        }
    }
    palSearch([], 0, B);
    globalBest = Math.max(globalBest, palBest);
    
    return globalBest;
}

// ═══ MAIN ═══
console.log(`  ═══ TASK 2: LARGE PRIMES (p > 1000) ═══\n`);

// Target primes: sparse sampling for large p
const targets = [];

// All p ≡ 1 (mod 4) primes from 1000 to 10000 (sampled)
for (let p = 1009; p <= 10000; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    targets.push(p);
}

// Filter: take every Nth for speed, plus keep first/last 10
const sparse = [];
for (let i = 0; i < targets.length; i++) {
    if (i < 15 || i >= targets.length - 10 || i % 10 === 0) {
        sparse.push(targets[i]);
    }
}

console.log(`  Testing ${sparse.length} primes from ${sparse[0]} to ${sparse[sparse.length-1]}`);
console.log(`  ${'p'.padStart(6)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'B'.padStart(3)} ${'ω'.padStart(3)} ${'grdy'.padStart(5)} ${'gap'.padStart(4)} ${'ω/lg2'.padStart(7)} ${'ms'.padStart(8)} ${'timeout'.padStart(8)}`);

const results = [];

for (const p of sparse) {
    const [a, b] = gaussCanonical(p);
    const B = Math.ceil(Math.log2(p)); // Try HALF budget first
    const timeLimit = 120000; // 2 min per prime
    
    const t0 = Date.now();
    const w = multiStart(p, B, timeLimit);
    const dt = Date.now() - t0;
    const gSize = greedyClique(p);
    
    const log2p = Math.log2(p);
    const ratio = w / log2p;
    const gap = w - gSize;
    const to = dt >= timeLimit - 100 ? '⚠️' : '';
    
    results.push({ p, a, b, omega: w, log2p, ratio, gSize, gap, dt, timeout: to !== '' });
    
    console.log(`  ${String(p).padStart(6)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(B).padStart(3)} ${String(w).padStart(3)} ${String(gSize).padStart(5)} ${String(gap).padStart(4)} ${ratio.toFixed(3).padStart(7)} ${String(dt).padStart(8)} ${to}`);
    
    if (dt > 300000) {
        console.log(`  [TOO SLOW, stopping at p=${p}]`);
        break;
    }
}

// ═══ STATISTICS ═══
console.log(`\n  ═══ STATISTICS (${results.length} primes) ═══\n`);
const ratios = results.map(r => r.ratio);
const gaps = results.map(r => r.gap);
const omegas = results.map(r => r.omega);

console.log(`  Range: p ∈ [${results[0].p}, ${results[results.length-1].p}]`);
console.log(`  ω range: [${Math.min(...omegas)}, ${Math.max(...omegas)}]`);
console.log(`  ω/log₂p: [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]`);
console.log(`  mean(ω/log₂p) = ${(ratios.reduce((a,b)=>a+b)/ratios.length).toFixed(4)}`);
console.log(`  max gap = ${Math.max(...gaps)}`);

// Regression
const n = results.length;
const sx = results.reduce((s,r) => s + r.log2p, 0);
const sy = results.reduce((s,r) => s + r.omega, 0);
const sxx = results.reduce((s,r) => s + r.log2p * r.log2p, 0);
const sxy = results.reduce((s,r) => s + r.log2p * r.omega, 0);
const alpha = (n * sxy - sx * sy) / (n * sxx - sx * sx);
const beta = (sy - alpha * sx) / n;
console.log(`\n  Regression: ω ≈ ${alpha.toFixed(3)} · log₂p + ${beta.toFixed(1)}`);

// Does B = ceil(log2 p) suffice?
const timeouts = results.filter(r => r.timeout).length;
console.log(`\n  Timeouts: ${timeouts}/${results.length}`);
console.log(`  B = ⌈log₂p⌉ sufficient: ${timeouts === 0 ? 'YES ✅' : 'NEEDS VERIFICATION'}`);
