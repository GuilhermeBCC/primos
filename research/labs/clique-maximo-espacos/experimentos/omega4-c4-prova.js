// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-c4-prova
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "provar a (★)"; consolidado §6n; OP-972).
// Confere a prova curta da C4 (§6n). Para cada tupla (n, m, t, q) de grafo com ω = 4 até NMAX (raízes por
// Durand–Kerner em complexos):
//   GS  a raiz de menor módulo de P é real e negativa (não testa unicidade; só controle parcial de GS); se a tolerância
//       numérica falha (raiz múltipla), aceita quando Sturm exato diz que P só tem raízes reais (contado à parte);
//   L   λ = 1/(menor módulo) ≥ n/4 (desigualdade usada; segue de Σ z_i = n);
//   C   sob C4: λ > 2t/m (o passo da prova); e as 4 raízes reais.
// Uso: node omega4-c4-prova.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
// Sturm exato (mesma rotina de polinomio-volta.js), para raízes múltiplas, onde Durand–Kerner perde precisão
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
// raízes de q x⁴ + t x³ + m x² + n x + 1 (Durand–Kerner)
function raizes(c) { const d = c.length - 1, lc = c[d]; const co = c.map(v => v / lc); let r = [];
  for (let k = 0; k < d; k++) r.push([0.4 * Math.cos(2.1 * k + 0.3), 0.9 * Math.sin(2.1 * k + 0.3)]);
  const ev = z => { let re = co[d], im = 0; for (let k = d - 1; k >= 0; k--) { const nr = re * z[0] - im * z[1] + co[k], ni = re * z[1] + im * z[0]; re = nr; im = ni; } return [re, im]; };
  for (let it = 0; it < 2000; it++) { let mv = 0; r = r.map((z, i) => { let [nr, ni] = ev(z); let dr = 1, di = 0;
      for (let j = 0; j < d; j++) if (j !== i) { const a = z[0] - r[j][0], b = z[1] - r[j][1]; const tr = dr * a - di * b; di = dr * b + di * a; dr = tr; }
      const den = dr * dr + di * di, qr = (nr * dr + ni * di) / den, qi = (ni * dr - nr * di) / den; mv = Math.max(mv, Math.hypot(qr, qi)); return [z[0] - qr, z[1] - qi]; });
    if (mv < 1e-15) break; } return r; }
for (let n = 4; n <= NMAX; n++) { const tup = new Map();
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0, t = 0, q = 0, k5 = false; for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    for (let u = 0; u < n && !k5; u++) for (let x = a[u] & ~((2 << u) - 1); x && !k5; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
      for (let y = a[u] & a[v] & ~((2 << v) - 1); y && !k5; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++;
        for (let z = a[u] & a[v] & a[w] & ~((2 << w) - 1); z; z &= z - 1) { const r = 31 - Math.clz32(z & -z); q++; if (a[u] & a[v] & a[w] & a[r]) { k5 = true; break; } } } }
    if (k5 || q === 0) continue; const k = `${m},${t},${q}`; tup.set(k, (tup.get(k) || 0) + 1); }
  const s = { tuplas: tup.size, grafos: 0, GSfalha: 0, GSmult: 0, Lfalha: 0, c4: 0, Cfalha: 0, c4naoReal: 0 };
  for (const [k, cnt] of tup) { const [m, t, q] = k.split(',').map(Number); s.grafos += cnt;
    const r = raizes([1, n, m, t, q]); let im = 0; for (let i = 1; i < 4; i++) if (Math.hypot(...r[i]) < Math.hypot(...r[im])) im = i;
    const rm = r[im], mod = Math.hypot(...rm), tol = 1e-7 * Math.max(1, mod);
    if (!(Math.abs(rm[1]) < tol && rm[0] < 0) && soRaizesReais([1, n, m, t, q])) s.GSmult += cnt; else if (!(Math.abs(rm[1]) < tol && rm[0] < 0)) { s.GSfalha += cnt; if (process.env.MOSTRA) console.log(`   falha GS: (n,m,t,q)=(${n},${k}) raízes ${r.map(z => z[0].toFixed(6) + (z[1] >= 0 ? "+" : "") + z[1].toExponential(1) + "i").join(" ")}`); }
    const lam = 1 / mod; if (!(lam >= n / 4 - 1e-9)) s.Lfalha += cnt;
    if (m * m >= 4 * n * t && t * t >= 4 * m * q) { s.c4 += cnt; if (!(lam > 2 * t / m)) s.Cfalha += cnt; if (r.some(z => Math.abs(z[1]) > 1e-6 * Math.max(1, Math.hypot(...z)))) s.c4naoReal += cnt; } }
  console.log(`n=${n}: grafos ω=4 ${s.grafos} (tuplas ${s.tuplas}); menor raiz NÃO real-negativa: ${s.GSfalha} (raiz múltipla resolvida por Sturm: ${s.GSmult}); λ < n/4: ${s.Lfalha}; C4: ${s.c4}, λ ≤ 2t/m: ${s.Cfalha}, com raiz não real: ${s.c4naoReal}`); }
