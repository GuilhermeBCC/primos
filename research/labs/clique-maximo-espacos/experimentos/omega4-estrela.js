// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-estrela
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "provar o cúbico da C4"; consolidado §6m; OP-972).
// Testa a desigualdade (★): q ≤ x·n·(t − T₋), com T₋ = (9mn − 2n³ − 2(n² − 3m)^{3/2})/27 e x = (1 + √(1 − 3m/n²))/3,
// em TODOS os grafos até NMAX com n²/4 ≤ m ≤ n²/3 (onde T₋ é a cota de Razborov). q = número de K4 (qualquer ω).
// Separa: todos; ω = 4; ω = 4 com C4 (m² ≥ 4nt e t² ≥ 4mq). Imprime a menor folga relativa x·n·(t − T₋) − q.
// Uso: node omega4-estrela.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
for (let n = 4; n <= NMAX; n++) {
  const s = { tot: 0, viol: 0, w4: 0, viol4: 0, c4: 0, violc4: 0, folga: Infinity, ex: '' };
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0; for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    if (4 * m < n * n || 3 * m > n * n) continue;
    let t = 0, q = 0, k5 = false;
    for (let u = 0; u < n; u++) for (let x = a[u] & ~((2 << u) - 1); x; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
      for (let y = a[u] & a[v] & ~((2 << v) - 1); y; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++;
        for (let z = a[u] & a[v] & a[w] & ~((2 << w) - 1); z; z &= z - 1) { const r = 31 - Math.clz32(z & -z); q++; if (a[u] & a[v] & a[w] & a[r]) k5 = true; } } }
    const Tm = (9 * m * n - 2 * n ** 3 - 2 * Math.pow(n * n - 3 * m, 1.5)) / 27, x = (1 + Math.sqrt(1 - 3 * m / (n * n))) / 3;
    const folga = x * n * (t - Tm) - q, viol = folga < -1e-9;
    s.tot++; if (viol) s.viol++;
    const w4 = !k5 && q > 0; if (w4) { s.w4++; if (viol) s.viol4++; if (m * m >= 4 * n * t && t * t >= 4 * m * q) { s.c4++; if (viol) s.violc4++; } }
    if (q > 0 && folga < s.folga) { s.folga = folga; s.ex = `(m,t,q)=(${m},${t},${q})`; } }
  console.log(`n=${n}: n²/4≤m≤n²/3: ${s.tot} grafos, violam (★) ${s.viol}; com ω=4: ${s.w4}, violam ${s.viol4}; ω=4 e C4: ${s.c4}, violam ${s.violc4}; menor folga com q>0: ${s.folga === Infinity ? '-' : s.folga.toFixed(4) + ' ' + s.ex}`); }
