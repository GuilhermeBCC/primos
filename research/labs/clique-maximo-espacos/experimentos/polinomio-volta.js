// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.polinomio-volta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Mapeamento da volta (pedido do Guilherme, 2026-11-09; OP-972): do polinômio para o grafo, o que dá para recuperar?
// Sobre TODAS as classes de isomorfismo n = 1..NMAX (gerar-classes.c):
//   V1  mapa de propriedades: para cada propriedade do grafo, ela é FUNÇÃO do polinômio? (constante em toda classe
//       de grafos com o mesmo polinômio). Feito para I1 = polinômio de cliques P(x) e para I7 = Σ_S x^|S| y^e(S).
//       Se não é, imprime o menor par de grafos com o mesmo polinômio e valores diferentes.
//   V2  classes de equivalência: quantos polinômios distintos, quantos grafos únicos, maior classe.
//   V3  produto: P fatora em P(A)·P(B) (|A|+|B| = n) ⟺ a classe de P contém um join A∨B (complemento desconexo).
//       Conta as classes de P que contêm um join e quantos grafos NÃO-join estão nelas (deve repetir o 4244 do §9a).
//   V4  raízes reais: quebra os grafos com garra no complemento e só raízes reais por ω (número de clique);
//       ω ≤ 2 ⇒ P = 1 + n x + m x² com m ≤ n²/4 (Mantel) ⇒ discriminante ≥ 0, só raízes reais.
//   V5  ω = 3: pares (m, t) com raiz não real por n; confere o discriminante do cúbico contra Sturm.
// Uso: node polinomio-volta.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs'), path = require('path');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +(nmaxS || 8);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const lerClasses = n => { const b = fs.readFileSync(path.join(dir, `c${n}.bin`)), out = []; for (let i = 0; i < b.length; i += 8) out.push(b.readBigUInt64LE(i)); return out; };
const adjDe = (n, mask) => { const adj = new Array(n).fill(0);
  for (let bb = 1; bb < n; bb++) for (let a = 0; a < bb; a++) if ((mask >> BigInt(bb * (bb - 1) / 2 + a)) & 1n) { adj[a] |= 1 << bb; adj[bb] |= 1 << a; } return adj; };
const arestas = (n, adj) => { const r = []; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) if (adj[u] >> v & 1) r.push(`${u}-${v}`); return r.join(' ') || '(sem arestas)'; };
// raízes reais: Sturm exato (mesma rotina de polinomio-dicionario.js)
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

function componentes(n, adj) { let vis = 0, c = 0; for (let s = 0; s < n; s++) if (!(vis >> s & 1)) { c++; let fila = [s]; vis |= 1 << s;
    while (fila.length) { const v = fila.pop(); let x = adj[v] & ~vis; while (x) { const w = 31 - Math.clz32(x & -x); x &= x - 1; vis |= 1 << w; fila.push(w); } } } return c; }
function bipartido(n, adj) { const cor = new Array(n).fill(-1); for (let s = 0; s < n; s++) if (cor[s] < 0) { cor[s] = 0; const f = [s];
    while (f.length) { const v = f.pop(); for (let w = 0; w < n; w++) if (adj[v] >> w & 1) { if (cor[w] < 0) { cor[w] = 1 - cor[v]; f.push(w); } else if (cor[w] === cor[v]) return false; } } } return true; }
function cordal(n, adj) { let vivo = (1 << n) - 1;
  while (vivo) { let achou = -1; for (let v = 0; v < n && achou < 0; v++) if (vivo >> v & 1) { const N = adj[v] & vivo; let ok = true;
      for (let x = N; x && ok; x &= x - 1) { const u = 31 - Math.clz32(x & -x); if ((adj[u] & N) !== (N & ~(1 << u))) ok = false; } if (ok) achou = v; }
    if (achou < 0) return false; vivo &= ~(1 << achou); } return true; }
function diametro(n, adj) { let D = 0; for (let s = 0; s < n; s++) { let vis = 1 << s, fr_ = 1 << s, d = 0;
    while (true) { let nx = 0; for (let x = fr_; x; x &= x - 1) nx |= adj[31 - Math.clz32(x & -x)]; nx &= ~vis; if (!nx) break; vis |= nx; fr_ = nx; d++; }
    if (vis !== (1 << n) - 1) return 'inf'; D = Math.max(D, d); } return D; }
function cromatico(n, adj) { const N = 1 << n, ind = new Uint8Array(N); ind[0] = 1;
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); ind[S] = ind[R] && !(adj[i] & R) ? 1 : 0; }
  const f = new Uint8Array(N).fill(99); f[0] = 0;
  for (let S = 1; S < N; S++) { const lo = S & -S, resto_ = S ^ lo; for (let T = resto_; ; T = (T - 1) & resto_) { const I = T | lo; if (ind[I] && f[S ^ I] + 1 < f[S]) f[S] = f[S ^ I] + 1; if (!T) break; } }
  return f[N - 1]; }
function garraNoComplemento(n, comp) { for (let c = 0; c < n; c++) { const N = comp[c];
    for (let a = 0; a < n; a++) if (N >> a & 1) for (let b = a + 1; b < n; b++) if (N >> b & 1 && !(comp[a] >> b & 1)) for (let d = b + 1; d < n; d++) if (N >> d & 1 && !(comp[a] >> d & 1) && !(comp[b] >> d & 1)) return true; } return false; }

const PROPS = {
  'nº de arestas': G => G.m, 'ω (clique máxima)': G => G.omega, 'nº de triângulos': G => G.P[3] || 0,
  'sequência de graus': G => G.graus, 'grau máximo': G => G.graus.split(',')[0], 'grau mínimo': G => G.graus.split(',').slice(-1)[0],
  'regular': G => new Set(G.graus.split(',')).size === 1, 'vértices isolados': G => G.graus.split(',').filter(x => x === '0').length,
  'conexo': G => G.ncomp === 1, 'nº de componentes': G => G.ncomp, 'floresta': G => G.m === G.n - G.ncomp && G.omega <= 2 && G.semCiclo,
  'bipartido': G => G.bip, 'cordal': G => G.cordal, 'diâmetro': G => G.diam, 'α (independência)': G => G.alfa, 'χ (cromático)': G => G.chi,
  'complemento conexo (não é join)': G => G.compConexo, 'garra no complemento': G => G.garraC, 'só raízes reais': G => G.real,
};
function tabelaVolta(grafos, chave) { const grupos = new Map(); for (const G of grafos) { const k = chave(G); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(G); }
  const linhas = []; for (const [nome, f] of Object.entries(PROPS)) { let ruins = 0, ex = null;
    for (const gr of grupos.values()) { const v0 = String(f(gr[0])); const outro = gr.find(G => String(f(G)) !== v0); if (outro) { ruins++; if (!ex) ex = [gr[0], outro, v0, String(f(outro))]; } }
    linhas.push({ nome, ruins, ex }); } return { grupos, linhas }; }

const grafos = [];
for (let n = 1; n <= NMAX; n++) for (const mask of lerClasses(n)) {
  const adj = adjDe(n, mask), N = 1 << n, todos = N - 1;
  const cl = new Uint8Array(N), e = new Uint16Array(N), sz = new Uint8Array(N); cl[0] = 1; const W = n * (n - 1) / 2 + 1, I7 = new Int32Array((n + 1) * W);
  I7[0]++; for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); cl[S] = cl[R] && (adj[i] & R) === R ? 1 : 0; e[S] = e[R] + pc(adj[i] & R); sz[S] = sz[R] + 1; I7[sz[S] * W + e[S]]++; }
  const P = [0]; for (let S = 0; S < N; S++) if (cl[S]) { const k = sz[S]; while (P.length <= k) P.push(0); P[k]++; }
  const comp = adj.map((a, i) => todos & ~a & ~(1 << i)); const ncomp = componentes(n, adj);
  let alfa = 0; for (let S = 0; S < N; S++) if (sz[S] > alfa && e[S] === 0) alfa = sz[S];
  const m = adj.reduce((s, a) => s + pc(a), 0) / 2;
  grafos.push({ n, adj, P, Pk: P.join(','), I7k: n + ':' + I7.join(','), m, omega: P.length - 1, graus: adj.map(pc).sort((a, b) => b - a).join(','), ncomp,
    semCiclo: m === n - ncomp, bip: bipartido(n, adj), cordal: cordal(n, adj), diam: diametro(n, adj), alfa, chi: cromatico(n, adj),
    compConexo: componentes(n, comp) === 1, garraC: garraNoComplemento(n, comp), real: soRaizesReais(P) });
}
const fmt = G => `n=${G.n} [${arestas(G.n, G.adj)}]`;
for (const [rot, chave] of [['I1 = polinômio de cliques P(x)', G => G.Pk], ['I7 = Σ_S x^|S| y^e(S)', G => G.I7k]]) {
  const { grupos, linhas } = tabelaVolta(grafos, chave);
  const tam = [...grupos.values()].map(x => x.length), unicos = tam.filter(t => t === 1).length;
  console.log(`\n== V1/V2 ${rot}: ${grafos.length} classes n=1..${NMAX}, ${grupos.size} polinômios distintos, ${unicos} grafos únicos, maior classe ${Math.max(...tam)}`);
  for (const L of linhas) console.log(`${L.ruins ? 'NÃO' : 'SIM'}  ${L.nome.padEnd(32)} classes onde varia=${L.ruins}` + (L.ex ? `  menor: ${fmt(L.ex[0])} (${L.ex[2]}) × ${fmt(L.ex[1])} (${L.ex[3]})` : ''));
}
// V3: classes de P com join
{ const grupos = new Map(); for (const G of grafos) { if (!grupos.has(G.Pk)) grupos.set(G.Pk, []); grupos.get(G.Pk).push(G); }
  let comJoin = 0, naoJoinNelas = 0, naoJoinPorN = {}; for (const gr of grupos.values()) if (gr[0].n >= 2 && gr.some(G => !G.compConexo)) { comJoin++;
    for (const G of gr) if (G.compConexo) { naoJoinNelas++; naoJoinPorN[G.n] = (naoJoinPorN[G.n] || 0) + 1; } }
  console.log(`\n== V3 classes de P (n>=2) que contêm um join: ${comJoin}; grafos NÃO-join nessas classes (fatoração acidental): ${naoJoinNelas}  por n: ${JSON.stringify(naoJoinPorN)}`); }
// V4: raízes reais com garra no complemento, por ω
{ const t = {}; for (const G of grafos) { const k = G.omega; t[k] = t[k] || { garra: 0, garraReal: 0, total: 0, real: 0 }; t[k].total++; if (G.real) t[k].real++; if (G.garraC) { t[k].garra++; if (G.real) t[k].garraReal++; } }
  console.log(`\n== V4 por ω: total | só raízes reais | com garra no complemento | com garra e só raízes reais`);
  for (const k of Object.keys(t).sort((a, b) => a - b)) console.log(`ω=${k}: ${t[k].total} | ${t[k].real} | ${t[k].garra} | ${t[k].garraReal}`); }
// V5: ω = 3, P = 1 + n x + m x² + t x³. Lista, por n, os pares (m, t) com raiz não real (discriminante do cúbico < 0).
{ const disc = (a, b, c, d) => 18 * a * b * c * d - 4 * b ** 3 * d + b * b * c * c - 4 * a * c ** 3 - 27 * a * a * d * d; // a x³ + b x² + c x + d
  console.log(`\n== V5 ω=3: pares (m,t) com raiz não real, por n (controle: total não real deve bater com V4)`); let tot = 0;
  for (let n = 1; n <= NMAX; n++) { const pares = new Map(); let k = 0;
    for (const G of grafos) if (G.n === n && G.omega === 3) { const D = disc(G.P[3], G.P[2], n, 1); if ((D < 0) !== !G.real) throw new Error('discriminante discorda de Sturm');
      if (D < 0) { k++; const c = `${G.P[2]},${G.P[3]}`; pares.set(c, (pares.get(c) || 0) + 1); } }
    tot += k; if (k) console.log(`n=${n}: ${k} grafos; (m,t): ${[...pares.keys()].sort((a, b) => a.split(',')[0] - b.split(',')[0] || a.split(',')[1] - b.split(',')[1]).join(' ')}`); }
  console.log(`total ω=3 não real: ${tot}`); }
