// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gemeos-ciclos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09): a família dos ciclos (consolidado §6h; OP-972). I = polinômio de independência.
// Fórmulas (provadas no §6h): as raízes de I(P_n) são −1/(4cos²(kπ/(n+2))), k = 1..⌊(n+1)/2⌋; as de I(C_n) são
// −1/(4cos²((2k−1)π/(2n))), k = 1..⌊n/2⌋. Cada raiz vira um "ângulo" r = θ/π em (0, 1/2).
//   C0  confere as fórmulas: produto Π(1 + 4cos²θ·x) (em ponto flutuante) contra a recorrência inteira, n ≤ 40.
//   C1  exaustivo n ≤ NEX (classes c<n>.bin): todos os parceiros DESCONEXOS de P_n e de C_n (mesmo I).
//   C2  estruturado n ≤ NMAX: todas as maneiras de escrever I(P_n) e I(C_n) como produto de I de caminhos e ciclos
//       (≥ 2 fatores), partindo o conjunto de ângulos; confere cada uma multiplicando polinômios inteiros (BigInt).
// Uso: node gemeos-ciclos.js <pasta das classes c<n>.bin> <NEX> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nexS, nmaxS] = process.argv.slice(2); const NEX = +nexS, NMAX = +nmaxS;
const mul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0n); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
const add = (a, b) => { const r = Array(Math.max(a.length, b.length)).fill(0n); a.forEach((x, i) => r[i] += x); b.forEach((x, i) => r[i] += x); while (r.length > 1 && r[r.length - 1] === 0n) r.pop(); return r; };
const IP = [[1n]]; IP[1] = [1n, 1n]; // I(P_0) = 1, I(P_1) = 1 + x;  I(P_n) = I(P_{n-1}) + x I(P_{n-2})
for (let n = 2; n <= Math.max(NMAX, 40) + 2; n++) IP[n] = add(IP[n - 1], [0n, ...IP[n - 2]]);
const IC = n => add(IP[n - 1], [0n, ...IP[n - 3]]); // n ≥ 3: escolhe v fora ou dentro
const ang = { P: n => { const r = []; for (let k = 1; k <= Math.floor((n + 1) / 2); k++) r.push([k, n + 2]); return r; },
              C: n => { const r = []; for (let k = 1; k <= Math.floor(n / 2); k++) r.push([2 * k - 1, 2 * n]); return r; } };
const g = (a, b) => b ? g(b, a % b) : a; const chave = ([p, q]) => { const d = g(p, q); return `${p / d}/${q / d}`; };
// C0
let piorErro = 0;
for (const [t, f] of [['P', n => IP[n]], ['C', IC]]) for (let n = t === 'P' ? 1 : 3; n <= 40; n++) {
  let p = [1]; for (const [a, b] of ang[t](n)) { const c = 4 * Math.cos(Math.PI * a / b) ** 2, q = Array(p.length + 1).fill(0); p.forEach((x, i) => { q[i] += x; q[i + 1] += c * x; }); p = q; }
  const e = f(n); if (p.length !== e.length) throw new Error(`grau ${t}${n}`); p.forEach((x, i) => { piorErro = Math.max(piorErro, Math.abs(x - Number(e[i])) / Number(e[i])); }); }
console.log(`C0 fórmulas das raízes conferidas para P_1..P_40 e C_3..C_40: pior erro relativo ${piorErro.toExponential(2)}`);
// C1
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
function indep(n, a) { const N = 1 << n, ok = new Uint8Array(N); ok[0] = 1; const I = Array(n + 1).fill(0); I[0] = 1; for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); ok[S] = ok[R] && !(a[i] & R) ? 1 : 0; if (ok[S]) I[pc(S)]++; } while (I.length > 1 && !I[I.length - 1]) I.pop(); return I; }
function comps(n, a) { let vis = 0; const cs = []; for (let s = 0; s < n; s++) if (!(vis >> s & 1)) { let c = 1 << s, f = [s]; vis |= 1 << s; while (f.length) { const v = f.pop(); let x = a[v] & ~vis; while (x) { const w = 31 - Math.clz32(x & -x); x &= x - 1; vis |= 1 << w; c |= 1 << w; f.push(w); } } cs.push(c); } return cs; }
const desc = (n, a, c) => { const vs = [...Array(n).keys()].filter(v => c >> v & 1), ar = []; for (const v of vs) for (const w of vs) if (v < w && a[v] >> w & 1) ar.push(`${v}-${w}`); return `{${vs.length}v: ${ar.join(' ') || '—'}}`; };
for (let n = 3; n <= NEX; n++) {
  const alvo = { [`P${n}`]: IP[n].join(','), [`C${n}`]: IC(n).join(',') }, achou = {}; for (const k in alvo) achou[k] = [];
  for (const mask of ler(n)) { const gg = adjDe(n, mask), all = (1 << n) - 1, h = gg.map((x, i) => all & ~x & ~(1 << i)), cs = comps(n, h); if (cs.length < 2) continue;
    const I = indep(n, h).join(','); for (const k in alvo) if (I === alvo[k]) achou[k].push(cs.map(c => desc(n, h, c)).join(' ∪ ')); }
  for (const k in alvo) console.log(`C1 ${k} (I=${alvo[k]}): ${achou[k].length} parceiro(s) desconexo(s)` + (achou[k].length ? ': ' + achou[k].join(' | ') : ''));
}
// C2
const blocos = []; for (let m = 1; m <= NMAX; m++) { blocos.push({ nome: `P${m}`, set: ang.P(m).map(chave), I: IP[m] }); if (m >= 3) blocos.push({ nome: `C${m}`, set: ang.C(m).map(chave), I: IC(m) }); }
function particoes(alvoSet, nome) { const res = []; const rec = (resto, usados, minIdx) => { if (!resto.size) { if (usados.length >= 2) res.push(usados.slice()); return; }
    for (let i = minIdx; i < blocos.length; i++) { const b = blocos[i]; if (b.nome === nome) continue; if (b.set.every(s => resto.has(s))) { const r2 = new Set(resto); b.set.forEach(s => r2.delete(s)); usados.push(b); rec(r2, usados, i); usados.pop(); } } };
  rec(new Set(alvoSet), [], 0); return res; }
let falhas = 0;
for (let n = 3; n <= NMAX; n++) for (const [t, I] of [['P', IP[n]], ['C', IC(n)]]) { const nome = t + n, ps = particoes(ang[t](n).map(chave), nome);
  for (const p of ps) { const prod = p.reduce((acc, b) => mul(acc, b.I), [1n]); if (prod.join(',') !== I.join(',')) falhas++; }
  if (ps.length) console.log(`C2 ${nome}: ${ps.map(p => p.map(b => b.nome).join(' ∪ ')).join('  |  ')}`); }
console.log(`C2 conferência por produto inteiro: ${falhas} falha(s)`);
