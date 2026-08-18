// Fast Paley Clique Finder with precomputed QR table
// Optimized for p < 10000

function buildQRTable(p) {
  const qr = new Uint8Array(p);
  for (let a = 1; a < p; a++) {
    const sq = (a * a) % p;
    qr[sq] = 1;
  }
  return qr;
}

function isAdj(qr, u, v, p) {
  const d = ((v - u) % p + p) % p;
  return d > 0 && qr[d] === 1;
}

// BK with precomputed QR - MUCH faster
function btFast(p, B, qr) {
  const best = { size: 0, clique: [] };
  function go(cl, start, budget) {
    if (cl.length > best.size) {
      best.size = cl.length;
      best.clique = [...cl];
    }
    if (budget < 0) return;
    for (let v = start; v < p; v++) {
      let ok = true;
      for (const u of cl) {
        if (!isAdj(qr, u, v, p)) { ok = false; break; }
      }
      if (!ok) continue;
      cl.push(v);
      go(cl, v + 1, budget);
      cl.pop();
      budget--;
      if (budget < 0) return;
    }
  }
  go([0], 1, B);
  return best;
}

// Enumerate all {0,1}-normalized cliques in same orbit
function orbit01(p, seed, qr) {
  const qrs = [];
  for (let a = 1; a < p; a++) if (qr[a]) qrs.push(a);
  const seen = new Set();
  const c01 = [];
  for (const a of qrs) {
    for (let b = 0; b < p; b++) {
      const m = seed.map(s => (a * s + b) % p).sort((x, y) => x - y);
      const k = m.join(',');
      if (!seen.has(k)) {
        seen.add(k);
        if (m[0] === 0 && m[1] === 1) c01.push(m);
      }
    }
  }
  return c01;
}

// Compute S = sum G_k / 2^{k+2}
function computeS(cl) {
  let S = 0;
  for (let k = 0; k < cl.length - 1; k++) {
    S += (cl[k + 1] - cl[k]) / Math.pow(2, k + 2);
  }
  return S;
}

// Compute max(c_j / 2^j) for j >= 2
function computeMaxR(cl) {
  let maxR = 0, jMax = 0;
  for (let j = 2; j < cl.length; j++) {
    const R = cl[j] / Math.pow(2, j);
    if (R > maxR) { maxR = R; jMax = j; }
  }
  return { maxR, jMax };
}

// Main: process list of primes
const primes = process.argv.slice(2).map(Number);
if (primes.length === 0) {
  console.log('Usage: node fast_paley_bk.js <p1> <p2> ...');
  console.log('Example: node fast_paley_bk.js 1381 1597 2381 2801 3089');
  process.exit(1);
}

console.log('p     | w  | N01  | S_BK   | S_best | S/logp | maxR_BK | maxR_best | alpha');

for (const p of primes) {
  const t0 = Date.now();
  const qr = buildQRTable(p);
  
  // Find omega-clique with increasing budget
  let best;
  for (let B = 10; B <= 30; B += 2) {
    best = btFast(p, B, qr);
    if (best.size >= Math.floor(Math.log2(p))) break; // likely found omega
  }
  
  const w = best.size;
  const clBK = best.clique;
  const S_BK = computeS(clBK);
  const { maxR: maxR_BK } = computeMaxR(clBK);
  
  // Enumerate {0,1}-normalized orbits
  const c01 = orbit01(p, clBK, qr);
  
  // Find sigma*-optimal
  let bestS = Infinity, bestCl = null;
  let worstS = -Infinity;
  for (const cl of c01) {
    const S = computeS(cl);
    if (S < bestS) { bestS = S; bestCl = cl; }
    if (S > worstS) worstS = S;
  }
  
  const { maxR: maxR_best } = computeMaxR(bestCl);
  const logp = Math.log2(p);
  const elapsed = Date.now() - t0;
  
  console.log(
    p.toString().padStart(5) + ' | ' +
    w.toString().padStart(2) + ' | ' +
    c01.length.toString().padStart(4) + ' | ' +
    S_BK.toFixed(2).padStart(6) + ' | ' +
    bestS.toFixed(2).padStart(6) + ' | ' +
    (bestS / logp).toFixed(3).padStart(6) + ' | ' +
    maxR_BK.toFixed(2).padStart(7) + ' | ' +
    maxR_best.toFixed(2).padStart(9) + ' | ' +
    Math.ceil(maxR_best).toString().padStart(5)
  );
  console.log(
    '  σ*-opt: ' + JSON.stringify(bestCl) +
    ' | S range: [' + bestS.toFixed(2) + ', ' + worstS.toFixed(2) + ']' +
    ' | ' + elapsed + 'ms'
  );
}
