// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.nucleo-poda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): usar o núcleo de 4-cliques (quatro-cliques.js, D3) como corte numa busca exata.
// Método NUCLEO:
//   1. piso guloso: de cada vértice, junta sempre o candidato com mais vizinhos entre os candidatos;
//   2. núcleo para k = piso + 1 (se k >= 4): tira vértice com menos de C(k-1,3) 4-cliques vivos, aresta com menos de
//      C(k-2,2), triângulo com menos de k-3. Dedução: um clique de tamanho >= k nunca perde um 4-clique seu, então
//      todo clique maior que o piso está dentro dos vértices que sobram;
//   3. se sobrar menos de k vértices, o piso é ω (certificado sem busca); senão roda o BK só nos que sobraram.
// Compara 4 métodos exatos na mesma unidade de passo: BK com pivô e corte |R|+|P| (pc), BK com corte por cores, e
// NUCLEO seguido de cada um. Critério do lab: passos no MÁXIMO; média ao lado.
// Uso: node nucleo-poda.js todos 7 | node nucleo-poda.js amostra N Q | node nucleo-poda.js denso N Q   (N <= 30)
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 100000);
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
const TUDO = n >= 31 ? -1 >>> 0 : (1 << n) - 1;
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V, poda, piso = 0) {
  let best = piso;
  (function rec(R, P, X) {
    passos++;
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (!P) return;
    if (pc(R) + (poda === 'cores' ? cores(adj, P) : pc(P)) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
function piso(adj) {
  let best = n ? 1 : 0;
  for (let s = 0; s < n; s++) { let R = 1, P = adj[s]; while (P) { let v = -1, g = -1; for (const u of bits(P)) { passos++; const x = pc(adj[u] & P); if (x > g) { g = x; v = u; } } R++; P &= adj[v]; } best = Math.max(best, R); }
  return best;
}
function listar4(adj) {
  const L = [];
  for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) { const Nab = adj[a] & adj[b];
    for (const c of bits(Nab & ~((2 << b) - 1))) { passos++; for (const d of bits(Nab & adj[c] & ~((2 << c) - 1))) { passos++; L.push([a, b, c, d]); } } }
  return L;
}
const kE = (a, b) => a * 32 + b, kT = (a, b, c) => (a * 32 + b) * 32 + c;
function nucleo(L, k) { // devolve a máscara dos vértices que sobram
  const vivo = L.map(() => true);
  for (;;) {
    const cv = new Array(n).fill(0), ce = new Map(), ct = new Map();
    L.forEach((q, i) => { if (!vivo[i]) return; passos++; const [a, b, c, d] = q; for (const v of q) cv[v]++;
      for (const [x, y] of [[a, b], [a, c], [a, d], [b, c], [b, d], [c, d]]) ce.set(kE(x, y), (ce.get(kE(x, y)) || 0) + 1);
      for (const [x, y, z] of [[a, b, c], [a, b, d], [a, c, d], [b, c, d]]) ct.set(kT(x, y, z), (ct.get(kT(x, y, z)) || 0) + 1); });
    let mudou = false;
    L.forEach((q, i) => { if (!vivo[i]) return; passos++; const [a, b, c, d] = q;
      if (q.some(v => cv[v] < C(k - 1, 3)) || [[a, b], [a, c], [a, d], [b, c], [b, d], [c, d]].some(([x, y]) => ce.get(kE(x, y)) < C(k - 2, 2))
        || [[a, b, c], [a, b, d], [a, c, d], [b, c, d]].some(([x, y, z]) => ct.get(kT(x, y, z)) < k - 3)) { vivo[i] = false; mudou = true; } });
    if (!mudou) { let m = 0; L.forEach((q, i) => { if (vivo[i]) for (const v of q) m |= 1 << v; }); return m; }
  }
}
function metodoNucleo(adj, poda, est) {
  const p = piso(adj), k = p + 1;
  if (k < 4) return bk(adj, TUDO, poda, p);           // núcleo só fala de cliques com 4+ vértices
  const S = nucleo(listar4(adj), k);
  if (pc(S) < k) { est.cert++; return p; }
  est.sobra += pc(S);
  return bk(adj, S, poda, p);
}
const MET = { 'BK pc': (a, e) => bk(a, TUDO, 'pc'), 'BK cores': (a, e) => bk(a, TUDO, 'cores'),
  'nucleo+BK pc': (a, e) => metodoNucleo(a, 'pc', e), 'nucleo+BK cores': (a, e) => metodoNucleo(a, 'cores', e) };
const S = {}; for (const k in MET) S[k] = { soma: 0, max: 0 };
const est = { cert: 0, sobra: 0 }; let total = 0;
function analisar(adj) {
  total++; let om = null;
  for (const [k, f] of Object.entries(MET)) {
    passos = 0; const e = k === 'nucleo+BK pc' ? est : { cert: 0, sobra: 0 }; const x = f(adj, e);
    if (om === null) om = x; else if (x !== om) throw new Error(`${k} deu ${x}, ω = ${om}`);
    S[k].soma += passos; S[k].max = Math.max(S[k].max, passos);
  }
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe(e => (g >>> e) & 1)); }
else { const r = rng(6060 + n); for (let i = 0; i < Q; i++) { const q = modo === 'denso' ? 0.05 + 0.93 * r() : 0.5; analisar(adjDe(() => r() < q)); } }
console.log(`${modo.toUpperCase()} | n=${n} | grafos=${total} | todos os metodos deram o mesmo ω | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log('  passos medio / MAXIMO: ' + Object.entries(S).map(([k, s]) => `${k}=${(s.soma / total).toFixed(0)}/${s.max}`).join(' | '));
console.log(`  nucleo certificou o piso sem busca: ${(100 * est.cert / total).toFixed(2)}% (${est.cert}) | vertices que sobram, media quando ha busca: ${(est.sobra / Math.max(1, total - est.cert)).toFixed(2)} de ${n}`);
