// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega-geral-aleatorio
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09 (gerador trocado)
// Pedido do Guilherme (2026-11-09, "generalizar para todo ω"; consolidado §6o; OP-972).
// Grafos aleatórios G(n, p) com n ≤ 31 e uma clique K_k plantada (semente fixa, reprodutível). Para cada grafo com
// ω = k ≥ 4 que cumpre Ck (c_j² ≥ 4 c_{j−1} c_{j+1}, 2 ≤ j ≤ k − 1), confere:
//   R   só raízes reais (Sturm exato);
//   S   sinal de P em u_j = −c_j/(2 c_{j+1}) é (−1)^j para j = 2..k−1 (Lema A geral; aritmética exata em frações).
// Uso: node omega-geral-aleatorio.js <quantos grafos> [semente]
'use strict';
const [NS, SEM] = process.argv.slice(2); const N = +NS; let seed = +(SEM || 12345);
// gerador mulberry32 (32 bits, Math.imul); o LCG em double anterior tinha período ~10⁴ (achado do subagente revisor)
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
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
function cliques(n, a) { const c = new Array(n + 1).fill(0); c[0] = 1;
  const rec = (cand, tam) => { for (let x = cand; x; x &= x - 1) { const v = 31 - Math.clz32(x & -x); c[tam + 1]++; rec(cand & a[v] & ~((2 << v) - 1), tam + 1); } };
  rec(n === 32 ? -1 : (1 << n) - 1, 0); while (c[c.length - 1] === 0) c.pop(); return c; }
// sinal exato de P(−A/B) com A, B inteiros positivos: Σ c_j (−A)^j B^(k−j)
const sinalP = (c, A, B) => { const k = c.length - 1; let s = 0n; for (let j = 0; j <= k; j++) s += BigInt(c[j]) * (-BigInt(A)) ** BigInt(j) * BigInt(B) ** BigInt(k - j); return s > 0n ? 1 : s < 0n ? -1 : 0; };
const est = {}, distintos = new Set();
for (let it = 0; it < N; it++) {
  const n = 12 + Math.floor(rnd() * 20), p = 0.05 + rnd() * 0.45, kp = 4 + Math.floor(rnd() * 4);
  const a = new Array(n).fill(0);
  for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) if (rnd() < p) { a[u] |= 1 << v; a[v] |= 1 << u; }
  for (let i = 0; i < kp; i++) for (let j = 0; j < i; j++) { a[i] |= 1 << j; a[j] |= 1 << i; }
  const c = cliques(n, a), k = c.length - 1; if (k < 4) continue; distintos.add(c.join(","));
  const e = est[k] || (est[k] = { tot: 0, ck: 0, nr: 0, sinal: 0, ex: '' }); e.tot++;
  let ck = true; for (let j = 2; j <= k - 1; j++) if (c[j] * c[j] < 4 * c[j - 1] * c[j + 1]) { ck = false; break; } if (!ck) continue;
  e.ck++; if (!soRaizesReais(c)) { e.nr++; if (!e.ex) e.ex = `n=${n} c=[${c}]`; }
  for (let j = 2; j <= k - 1; j++) if (sinalP(c, c[j], 2 * c[j + 1]) !== (j % 2 ? -1 : 1)) { e.sinal++; break; } }
for (const k of Object.keys(est).sort((x, y) => x - y)) { const e = est[k];
  console.log(`ω=${k}: grafos ${e.tot}; cumprem Ck ${e.ck}; desses não reais ${e.nr} ${e.ex}; sinal errado em algum u_j: ${e.sinal}`); }
console.log('polinômios distintos:', distintos.size);
