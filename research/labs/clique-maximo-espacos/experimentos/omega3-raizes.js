// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega3-raizes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "raízes reais ω=3"; consolidado §6k; OP-972).
// ω = 3 ⇒ P = 1 + n x + m x² + t x³ (t = triângulos). Para todas as classes até NMAX com ω = 3, mede:
//   D   discriminante do cúbico ≥ 0 (critério exato de raízes reais), conferido contra Sturm se n ≤ STURM;
//   K   Kurtz/Hutchinson: n² > 4m e m² > 4nt (suficiente para raízes reais distintas);
//   K2  só a segunda metade, sem estrita: m² ≥ 4nt (§6k: suficiente para ω = 3, via Razborov);
//   AB  t abaixo da raiz menor T₋ do discriminante em t (27t < 9mn − 2n³ e D < 0): deve ser 0 (Razborov);
//   CC  cordal E conexo com raiz não real (confere o enunciado de Teimoori Faal);
//   NW  Newton: n² ≥ 3m e m² ≥ 3nt (necessário);
//   C   cordal (com ω = 3, é K4-livre cordal: Teimoori Faal);
//   G   sem garra no complemento (sem K3 + K1 induzido em G: Chudnovsky–Seymour).
// Imprime contagens, cobertura de cada condição suficiente sobre os reais, e os extremos de m²/(nt).
// Uso: node omega3-raizes.js <pasta das classes c<n>.bin> <NMAX> [STURM=9]
'use strict';
const fs = require('fs');
const [dir, nmaxS, sturmS] = process.argv.slice(2); const NMAX = +nmaxS, STURM = +(sturmS || 9);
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
function cordal(n, adj) { let vivo = (1 << n) - 1;
  while (vivo) { let achou = -1; for (let v = 0; v < n && achou < 0; v++) if (vivo >> v & 1) { const N = adj[v] & vivo; let ok = true;
      for (let x = N; x && ok; x &= x - 1) { const u = 31 - Math.clz32(x & -x); if ((adj[u] & N) !== (N & ~(1 << u))) ok = false; } if (ok) achou = v; }
    if (achou < 0) return false; vivo &= ~(1 << achou); } return true; }
const conexo = (n, a) => { let vis = 1, f = 1; while (f) { let nx = 0; for (let x = f; x; x &= x - 1) nx |= a[31 - Math.clz32(x & -x)]; nx &= ~vis; vis |= nx; f = nx; } return vis === (1 << n) - 1; };
const disc = (n, m, t) => 18 * t * m * n - 4 * m ** 3 + m * m * n * n - 4 * t * n ** 3 - 27 * t * t; // de t x³ + m x² + n x + 1
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '-';
for (let n = 3; n <= NMAX; n++) {
  const c = { tot: 0, real: 0, K: 0, Kreal: 0, K2: 0, K2nr: 0, NWnr: 0, C: 0, Creal: 0, G: 0, Greal: 0, uniao: 0, soD: 0, sturm: 0, abaixo: 0, acima: 0, ccnr: 0 };
  let maxNR = 0, exNR = '', minR = Infinity, exR = '';
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0, t = 0, k4 = false, garra = false;
    for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    for (let u = 0; u < n && !k4; u++) for (let x = a[u] & ~((2 << u) - 1); x && !k4; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
        for (let y = a[u] & a[v] & ~((2 << v) - 1); y; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++; if (a[u] & a[v] & a[w]) { k4 = true; break; }
          if (!garra && ((a[u] | a[v] | a[w]) | (1 << u) | (1 << v) | (1 << w)) !== (1 << n) - 1) garra = true; } }
    if (k4 || t === 0) continue; // só ω = 3
    c.tot++; const D = disc(n, m, t), real = D >= 0;
    if (n <= STURM) { if (soRaizesReais([1, n, m, t]) !== real) throw new Error('discriminante discorda de Sturm'); c.sturm++; }
    const K = n * n > 4 * m && m * m > 4 * n * t, K2 = m * m >= 4 * n * t, NW = n * n >= 3 * m && m * m >= 3 * n * t, C = cordal(n, a), G = !garra;
    if (real) c.real++; else if (27 * t < 9 * m * n - 2 * n ** 3) c.abaixo++; else c.acima++;
    if (C && !real && conexo(n, a)) c.ccnr++;
    if (K) { c.K++; if (real) c.Kreal++; }
    if (K2) { c.K2++; if (!real) c.K2nr++; }
    if (NW && !real) c.NWnr++;
    if (C) { c.C++; if (real) c.Creal++; }
    if (G) { c.G++; if (real) c.Greal++; }
    if (real && (K || C || G)) c.uniao++;
    const r = m * m / (n * t);
    if (!real && r > maxNR) { maxNR = r; exNR = `(m,t)=(${m},${t})`; }
    if (real && r < minR) { minR = r; exR = `(m,t)=(${m},${t})`; } }
  console.log(`n=${n}: ω=3 ${c.tot}; reais ${c.real}; não reais ${c.tot - c.real}; Sturm conferiu ${c.sturm}`);
  console.log(`  Kurtz (n²>4m e m²>4nt): ${c.K}, reais ${c.Kreal}; cobre ${pct(c.Kreal, c.real)} dos reais`);
  console.log(`  não reais abaixo de T₋: ${c.abaixo}; acima de T₊: ${c.acima}; cordais conexos não reais: ${c.ccnr}`);
  console.log(`  só m²≥4nt: ${c.K2}, desses não reais ${c.K2nr}; cobre ${pct(c.K2 - c.K2nr, c.real)} dos reais`);
  console.log(`  Newton (necessária) com raiz não real: ${c.NWnr}`);
  console.log(`  cordal: ${c.C}, reais ${c.Creal}; cobre ${pct(c.Creal, c.real)}`);
  console.log(`  sem garra no complemento: ${c.G}, reais ${c.Greal}; cobre ${pct(c.Greal, c.real)}`);
  console.log(`  união (Kurtz ou cordal ou sem garra) cobre ${c.uniao} = ${pct(c.uniao, c.real)} dos reais`);
  console.log(`  m²/(nt): maior entre não reais ${maxNR.toFixed(4)} ${exNR}; menor entre reais ${minR.toFixed(4)} ${exR}`); }
