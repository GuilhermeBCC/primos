// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-direcao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "mesma coisa em ω=4"; consolidado §6l; OP-972).
// Para cada tupla (n, m, t, q) de grafo com ω = 4 e raiz não real: existe q' < q real? existe q' > q (até C(n,4)) real?
// Diz se a falha é "K4 demais", "K4 de menos", ambos ou nenhum, com (n, m, t) fixos. Mesmo para t com (n, m, q) fixos.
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
// Uso: node omega4-direcao.js <pasta das classes c<n>.bin> <NMAX>
const cache = new Map(); const real = p => { const k = p.join(','); if (!cache.has(k)) cache.set(k, soRaizesReais(p)); return cache.get(k); };
const C = (a, b) => { let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };
for (let n = 5; n <= NMAX; n++) { const tuplas = new Map();
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0, t = 0, q = 0, k5 = false;
    for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    for (let u = 0; u < n && !k5; u++) for (let x = a[u] & ~((2 << u) - 1); x && !k5; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
      for (let y = a[u] & a[v] & ~((2 << v) - 1); y && !k5; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++;
        for (let z = a[u] & a[v] & a[w] & ~((2 << w) - 1); z; z &= z - 1) { const s = 31 - Math.clz32(z & -z); q++; if (a[u] & a[v] & a[w] & a[s]) { k5 = true; break; } } } }
    if (k5 || q === 0) continue; const k = `${m},${t},${q}`; tuplas.set(k, (tuplas.get(k) || 0) + 1); }
  const resQ = {}, resT = {};
  for (const [k, cnt] of tuplas) { const [m, t, q] = k.split(',').map(Number); if (real([1, n, m, t, q])) continue;
    let baixo = false, cima = false; for (let q2 = 1; q2 < q && !baixo; q2++) if (real([1, n, m, t, q2])) baixo = true;
    for (let q2 = q + 1; q2 <= C(n, 4) && !cima; q2++) if (real([1, n, m, t, q2])) cima = true;
    const r = baixo && cima ? 'ambos' : baixo ? 'K4 demais' : cima ? 'K4 de menos' : 'nenhum q serve'; resQ[r] = (resQ[r] || 0) + cnt;
    let tb = false, tc = false; for (let t2 = 1; t2 < t && !tb; t2++) if (real([1, n, m, t2, q])) tb = true;
    for (let t2 = t + 1; t2 <= C(n, 3) && !tc; t2++) if (real([1, n, m, t2, q])) tc = true;
    const r2 = tb && tc ? 'ambos' : tb ? 'triângulos demais' : tc ? 'triângulos de menos' : 'nenhum t serve'; resT[r2] = (resT[r2] || 0) + cnt; }
  console.log(`n=${n}: grafos não reais com ω=4, por direção (n,m,t fixos; varia q): ${JSON.stringify(resQ)}`);
  console.log(`       idem variando t (n,m,q fixos): ${JSON.stringify(resT)}`); }
