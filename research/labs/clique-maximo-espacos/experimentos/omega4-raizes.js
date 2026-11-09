// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-raizes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "mesma coisa em ω=4"; consolidado §6l; OP-972).
// ω = 4 ⇒ P = 1 + n x + m x² + t x³ + q x⁴ (t = triângulos, q = K4). Para todas as classes até NMAX com ω = 4:
//   R   só raízes reais (Sturm exato, com cache por (n, m, t, q));
//   K   Kurtz/Hutchinson: n² > 4m, m² > 4nt, t² > 4mq (suficiente);
//   U   só a metade de cima: m² ≥ 4nt e t² ≥ 4mq;  U3  só t² ≥ 4mq;  U2  só m² ≥ 4nt;
//   G   sem garra no complemento (sem K3 + K1 induzido em G: Chudnovsky–Seymour);
//   CB  cordal e 2-conexo (confere o enunciado de arXiv 2112.09744: K5-livre cordal biconexo ⇒ raízes reais);
//   T3  o truncado 1 + nx + mx² + tx³ tem só raízes reais.
// Para cada não real, conta quais desigualdades de Newton (a_k² ≥ (1+1/k)(1+1/(4−k)) a_{k−1}a_{k+1}) falham.
// Uso: node omega4-raizes.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
// Sturm exato (mesma rotina de polinomio-volta.js)
const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; return [n / k, d / k]; };
const fsub = (x, y) => fr(x[0] * y[1] - y[0] * x[1], x[1] * y[1]), fmul = (x, y) => fr(x[0] * y[0], x[1] * y[1]), fdiv = (x, y) => fr(x[0] * y[1], x[1] * y[0]);
const limpa = p => { const q = p.slice(); while (q.length && q[q.length - 1][0] === 0n) q.pop(); return q; };
function resto(a, b) { a = limpa(a); b = limpa(b); while (a.length >= b.length && a.length) { const c = fdiv(a[a.length - 1], b[b.length - 1]), s = a.length - b.length;
    for (let i = 0; i < b.length; i++) a[i + s] = fsub(a[i + s], fmul(c, b[i])); a = limpa(a); } return a; }
function quoc(a, b) { a = limpa(a); b = limpa(b); const q = Array(Math.max(a.length - b.length + 1, 1)).fill(null).map(() => [0n, 1n]);
  while (a.length >= b.length && a.length) { const c = fdiv(a[a.length - 1], b[b.length - 1]), s = a.length - b.length; q[s] = c;
    for (let i = 0; i < b.length; i++) a[i + s] = fsub(a[i + s], fmul(c, b[i])); a = limpa(a); } return limpa(q); }
const derivR = p => p.slice(1).map((x, i) => fmul(x, [BigInt(i + 1), 1n]));
const mdc = (a, b) => { a = limpa(a); b = limpa(b); while (b.length) [a, b] = [b, resto(a, b)]; return a; };
const sinalEm = (p, inf) => { const top = p[p.length - 1][0] > 0n ? 1 : -1; return inf > 0 ? top : top * ((p.length - 1) % 2 ? -1 : 1); };
function soRaizesReais(pInt) { let p = limpa(pInt.map(x => [BigInt(x), 1n])); if (p.length <= 2) return true;
  const sq = quoc(p, mdc(p, derivR(p))); const grau = sq.length - 1; if (grau <= 1) return true;
  const seq = [sq, derivR(sq)]; while (true) { const r = resto(seq[seq.length - 2], seq[seq.length - 1]); if (!r.length) break; seq.push(r.map(x => [-x[0], x[1]])); }
  const var_ = inf => { let v = 0, ant = 0; for (const q of seq) { const s = sinalEm(q, inf); if (ant && s !== ant) v++; ant = s; } return v; };
  return var_(-1) - var_(1) === grau; }
const cache = new Map(); const real = p => { const k = p.join(','); if (!cache.has(k)) cache.set(k, soRaizesReais(p)); return cache.get(k); };
const conexoSem = (n, a, sem) => { const tudo = ((1 << n) - 1) & ~(sem >= 0 ? 1 << sem : 0); const s0 = 31 - Math.clz32(tudo & -tudo); let vis = 1 << s0, f = vis;
  while (f) { let nx = 0; for (let x = f; x; x &= x - 1) nx |= a[31 - Math.clz32(x & -x)]; nx &= tudo & ~vis; vis |= nx; f = nx; } return vis === tudo; };
const biconexo = (n, a) => { if (!conexoSem(n, a, -1)) return false; for (let v = 0; v < n; v++) if (!conexoSem(n, a, v)) return false; return true; };
function cordal(n, adj) { let vivo = (1 << n) - 1;
  while (vivo) { let achou = -1; for (let v = 0; v < n && achou < 0; v++) if (vivo >> v & 1) { const N = adj[v] & vivo; let ok = true;
      for (let x = N; x && ok; x &= x - 1) { const u = 31 - Math.clz32(x & -x); if ((adj[u] & N) !== (N & ~(1 << u))) ok = false; } if (ok) achou = v; }
    if (achou < 0) return false; vivo &= ~(1 << achou); } return true; }
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '-';
for (let n = 4; n <= NMAX; n++) {
  const c = { tot: 0, real: 0, K: 0, Kr: 0, U: 0, Ur: 0, U3: 0, U3r: 0, U2: 0, U2r: 0, G: 0, Gr: 0, T3: 0, T3nr: 0, CB: 0, CBr: 0, C: 0, Cr: 0 }; const nw = {};
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0, t = 0, q = 0, k5 = false, garra = false; const full = (1 << n) - 1;
    for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    for (let u = 0; u < n && !k5; u++) for (let x = a[u] & ~((2 << u) - 1); x && !k5; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
      for (let y = a[u] & a[v] & ~((2 << v) - 1); y && !k5; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++;
        if (!garra && ((a[u] | a[v] | a[w]) | (1 << u) | (1 << v) | (1 << w)) !== full) garra = true;
        for (let z = a[u] & a[v] & a[w] & ~((2 << w) - 1); z; z &= z - 1) { const s = 31 - Math.clz32(z & -z); q++; if (a[u] & a[v] & a[w] & a[s]) { k5 = true; break; } } } }
    if (k5 || q === 0) continue; // só ω = 4
    c.tot++; const R = real([1, n, m, t, q]);
    const K = n * n > 4 * m && m * m > 4 * n * t && t * t > 4 * m * q, U2 = m * m >= 4 * n * t, U3 = t * t >= 4 * m * q, U = U2 && U3, G = !garra, T3 = real([1, n, m, t]);
    if (R) c.real++;
    if (cordal(n, a)) { c.C++; if (R) c.Cr++; if (biconexo(n, a)) { c.CB++; if (R) c.CBr++; } }
    if (K) { c.K++; if (R) c.Kr++; } if (U) { c.U++; if (R) c.Ur++; } if (U3) { c.U3++; if (R) c.U3r++; } if (U2) { c.U2++; if (R) c.U2r++; }
    if (G) { c.G++; if (R) c.Gr++; } if (T3) { c.T3++; if (!R) c.T3nr++; }
    if (!R) { // Newton para grau 4 (coeficientes a0..a4 = 1, n, m, t, q): a_k² · C(4,k−1)C(4,k+1) ≥ a_{k−1}a_{k+1} C(4,k)²
      const A = [1, n, m, t, q], C4 = [1, 4, 6, 4, 1]; let fal = '';
      for (let k = 1; k <= 3; k++) if (A[k] * A[k] * C4[k - 1] * C4[k + 1] < A[k - 1] * A[k + 1] * C4[k] * C4[k]) fal += k;
      nw[fal || 'nenhuma'] = (nw[fal || 'nenhuma'] || 0) + 1; } }
  console.log(`n=${n}: ω=4 ${c.tot}; reais ${c.real}; não reais ${c.tot - c.real}; tuplas (n,m,t,q) distintas no cache ${cache.size}`);
  console.log(`  Kurtz: ${c.K}, reais ${c.Kr}; cobre ${pct(c.Kr, c.real)} dos reais`);
  console.log(`  m²≥4nt e t²≥4mq: ${c.U}, não reais ${c.U - c.Ur}; cobre ${pct(c.Ur, c.real)}`);
  console.log(`  só t²≥4mq: ${c.U3}, não reais ${c.U3 - c.U3r};  só m²≥4nt: ${c.U2}, não reais ${c.U2 - c.U2r}`);
  console.log(`  sem garra no complemento: ${c.G}, reais ${c.Gr}; cobre ${pct(c.Gr, c.real)}`);
  console.log(`  cordal: ${c.C}, não reais ${c.C - c.Cr}; cordal 2-conexo: ${c.CB}, não reais ${c.CB - c.CBr}`);
  console.log(`  truncado cúbico real: ${c.T3}; desses, P não real: ${c.T3nr}`);
  console.log(`  não reais por desigualdades de Newton que falham (k): ${JSON.stringify(nw)}`); }
