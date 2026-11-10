// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega-geral-ck
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "generalizar para todo ω"; consolidado §6o; OP-972).
// Conjectura Ck: ω(G) = k e c_j² ≥ 4 c_{j−1} c_{j+1} para 2 ≤ j ≤ k − 1 ⇒ P_G só tem raízes reais.
// Para todas as classes até NMAX, por ω = k ≥ 3: conta grafos, não reais, os que cumprem Ck e, entre eles, os não
// reais (Sturm exato com cache por vetor de coeficientes). Também confere o fato de grafo
// (j+1) c_{j+1} ≤ (n − j) c_j (generaliza L0 do §6m).
// Uso: node omega-geral-ck.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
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
function cliques(n, a) { const c = new Array(n + 1).fill(0); c[0] = 1;
  const rec = (cand, tam) => { for (let x = cand; x; x &= x - 1) { const v = 31 - Math.clz32(x & -x); c[tam + 1]++; rec(cand & a[v] & ~((2 << v) - 1), tam + 1); } };
  rec((1 << n) - 1, 0); while (c[c.length - 1] === 0) c.pop(); return c; }
const est = {};
for (let n = 3; n <= NMAX; n++) for (const mask of ler(n)) { const a = adjDe(n, mask), c = cliques(n, a), k = c.length - 1; if (k < 3) continue;
  const e = est[k] || (est[k] = { tot: 0, nr: 0, ck: 0, cknr: 0, l0: 0, ex: '' }); e.tot++;
  const R = real(c); if (!R) e.nr++;
  let ck = true; for (let j = 2; j <= k - 1; j++) if (c[j] * c[j] < 4 * c[j - 1] * c[j + 1]) { ck = false; break; }
  if (ck) { e.ck++; if (!R) { e.cknr++; if (!e.ex) e.ex = `n=${n} c=[${c}]`; } }
  for (let j = 1; j < k; j++) if ((j + 1) * c[j + 1] > (n - j) * c[j]) e.l0++; }
for (const k of Object.keys(est).sort((x, y) => x - y)) { const e = est[k];
  console.log(`ω=${k}: grafos ${e.tot}; não reais ${e.nr}; cumprem Ck ${e.ck}; desses não reais ${e.cknr} ${e.ex}; violações de (j+1)c_{j+1} ≤ (n−j)c_j: ${e.l0}`); }
