// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.crescimento-grande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): "pode fazer para n bem maior". Mesmos três métodos e mesma unidade de passo de
// subida-fita.js e pares-paralelos.js (modo ordenado), mas com conjuntos de várias palavras de 32 bits, sem o teto de
// 30 vértices:
//   BK      Bron–Kerbosch com pivô e corte por cores, no grafo G.
//   SUBIDA  fita subindo a partir da camada 2: liga pares com o mesmo prefixo e confere os outros subconjuntos.
//   H'      pares paralelos ordenados (aresta = peça de peso 2, vértice = peça de peso 1); passo de MONTAR separado
//           do passo da BUSCA.
// Família: G(n,q) com semente fixa, MEDIANA de Q grafos por n. Todo método confere o ω contra o BK (para com erro).
// Teto de tempo por método: quando a mediana de um n passa de TETO segundos somados, o método sai dos n seguintes
// (aparece "—"). Expoente local p = ln(passos(n2)/passos(n1)) / ln(n2/n1), entre n consecutivos da lista.
// Uso: node crescimento-grande.js q Q TETO n1,n2,...      ex.: node crescimento-grande.js 0.5 21 120 16,24,32,48,64
'use strict';
const [qArg, QArg, tetoArg, listaArg] = process.argv.slice(2);
const q = +qArg, Q = +QArg, TETO = +tetoArg * 1000, LISTA = listaArg.split(',').map(Number);
let passos = 0;
// ---- conjuntos de bits (Uint32Array) ----
const novo = W => new Uint32Array(W);
const pc32 = x => { x -= x >>> 1 & 0x55555555; x = (x & 0x33333333) + (x >>> 2 & 0x33333333); return ((x + (x >>> 4) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const pcS = A => { let c = 0; for (let i = 0; i < A.length; i++) c += pc32(A[i]); return c; };
const vazio = A => { for (let i = 0; i < A.length; i++) if (A[i]) return false; return true; };
const e = (A, B) => { const C = new Uint32Array(A.length); for (let i = 0; i < A.length; i++) C[i] = A[i] & B[i]; return C; };
const eNao = (A, B) => { const C = new Uint32Array(A.length); for (let i = 0; i < A.length; i++) C[i] = A[i] & ~B[i]; return C; };
const ou = (A, B) => { const C = new Uint32Array(A.length); for (let i = 0; i < A.length; i++) C[i] = A[i] | B[i]; return C; };
const tem = (A, v) => (A[v >>> 5] >>> (v & 31) & 1) === 1;
const por = (A, v) => { A[v >>> 5] |= 1 << (v & 31); };
const tira = (A, v) => { A[v >>> 5] &= ~(1 << (v & 31)); };
const lista = A => { const o = []; for (let i = 0; i < A.length; i++) { let w = A[i]; while (w) { const b = 31 - Math.clz32(w & -w); o.push(i * 32 + b); w &= w - 1; } } return o; };
const primeiro = A => { for (let i = 0; i < A.length; i++) if (A[i]) return i * 32 + 31 - Math.clz32(A[i] & -A[i]); return -1; };
// ---- BK em G ----
function coresBK(adj, S) { let k = 0; S = S.slice(); while (!vazio(S)) { k++; let livre = S.slice(); const cls = novo(S.length); while (!vazio(livre)) { passos++; const v = primeiro(livre); por(cls, v); livre = eNao(livre, adj[v]); tira(livre, v); } S = eNao(S, cls); } return k; }
function bk(adj, n) {
  const W = adj[0].length; let best = 0; const T = novo(W); for (let v = 0; v < n; v++) por(T, v);
  (function rec(r, P, X) {
    passos++;
    if (vazio(P)) { if (vazio(X)) best = Math.max(best, r); return; }
    if (r + coresBK(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of lista(ou(P, X))) { passos++; const g = pcS(e(P, adj[u])); if (g > m) { m = g; piv = u; } }
    for (const v of lista(eNao(P, adj[piv]))) { rec(r + 1, e(P, adj[v]), e(X, adj[v])); tira(P, v); por(X, v); }
  })(0, T, novo(W));
  return best;
}
// ---- SUBIDA da fita (conjuntos como listas crescentes; chave = texto) ----
function subida(adj, n) {
  let L = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { passos++; if (tem(adj[a], b)) L.push([a, b]); }
  let om = L.length ? 2 : 1;
  while (L.length) {
    const S = new Set(L.map(x => x.join(','))), grupo = new Map();
    for (const x of L) { const k = x.slice(0, -1).join(','); if (!grupo.has(k)) grupo.set(k, []); grupo.get(k).push(x); }
    const prox = [];
    for (const g of grupo.values()) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
      passos++; const c = [...g[i], g[j][g[j].length - 1]]; let ok = true;
      for (let t = 0; t < c.length - 2; t++) { passos++; if (!S.has(c.filter((_, s) => s !== t).join(','))) { ok = false; break; } }
      if (ok) prox.push(c);
    }
    if (prox.length) om = prox[0].length;
    L = prox;
  }
  return om;
}
// ---- H' ordenado ----
function hLinha(adj, n) {
  const E = []; for (let a = 0; a < n; a++) for (const b of lista(adj[a])) if (b > a) E.push([a, b]);
  const N = E.length + n, W = Math.ceil(N / 32), H = Array.from({ length: N }, () => novo(W)), w = [];
  for (let i = 0; i < E.length; i++) w.push(2); for (let v = 0; v < n; v++) w.push(1);
  const liga = (i, j) => { por(H[i], j); por(H[j], i); };
  for (let i = 0; i < E.length; i++) {
    const [a, b] = E[i], comum = e(adj[a], adj[b]);
    for (let j = i + 1; j < E.length; j++) { passos++; const [c, d] = E[j]; if (tem(comum, c) && tem(comum, d) && (b < c || d < a)) liga(i, j); }
    for (const v of lista(comum)) { passos++; if (v > b) liga(i, E.length + v); }
  }
  return { N, W, H, w };
}
function bkPeso({ N, W, H, w }) {
  let best = 0;
  const limite = P => { let s = 0; P = P.slice(); while (!vazio(P)) { let livre = P.slice(), mx = 0; const cls = novo(W); while (!vazio(livre)) { passos++; const v = primeiro(livre); mx = Math.max(mx, w[v]); por(cls, v); livre = eNao(livre, H[v]); tira(livre, v); } s += mx; P = eNao(P, cls); } return s; };
  const T = novo(W); for (let v = 0; v < N; v++) por(T, v);
  (function rec(r, P) {
    passos++; if (r > best) best = r; if (vazio(P)) return;
    if (r + limite(P) <= best) return;
    for (const v of lista(P)) { if (!tem(P, v)) continue; rec(r + w[v], e(P, H[v])); tira(P, v); if (vazio(P) || r + limite(P) <= best) return; }
  })(0, T);
  return best;
}
// ---- medição ----
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gnp(n, r) { const W = Math.ceil(n / 32), adj = Array.from({ length: n }, () => novo(W)); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { por(adj[a], b); por(adj[b], a); } return adj; }
const mediana = v => { const s = [...v].sort((x, y) => x - y); return s[s.length >> 1]; };
const vivo = { BK: true, SUBIDA: true, HM: true };
let ant = null;
console.log(`G(n,${q}), mediana de ${Q} grafos, teto ${TETO / 1000} s por método e n`);
console.log("n | ω med | BK | SUBIDA | H' montar | H' busca || p BK | p SUBIDA | p H' montar | p H' busca | segundos BK/SUBIDA/H'");
for (const n of LISTA) {
  const r = rng(2026 + n), R = { BK: [], SUBIDA: [], HM: [], HB: [], W: [] }, tempo = { BK: 0, SUBIDA: 0, HM: 0 };
  for (let i = 0; i < Q; i++) {
    const adj = gnp(n, r);
    let t = Date.now(); passos = 0; const om = bk(adj, n); R.BK.push(passos); R.W.push(om); tempo.BK += Date.now() - t;
    if (vivo.SUBIDA) { t = Date.now(); passos = 0; const s = subida(adj, n); if (s !== om) throw new Error(`SUBIDA ${s} ≠ BK ${om}`); R.SUBIDA.push(passos); tempo.SUBIDA += Date.now() - t; }
    if (vivo.HM) { t = Date.now(); passos = 0; const h = hLinha(adj, n), pm = passos, s = bkPeso(h); if (s !== om) throw new Error(`H' ${s} ≠ BK ${om}`); R.HM.push(pm); R.HB.push(passos - pm); tempo.HM += Date.now() - t; }
  }
  const m = { BK: mediana(R.BK), SUBIDA: R.SUBIDA.length ? mediana(R.SUBIDA) : null, HM: R.HM.length ? mediana(R.HM) : null, HB: R.HB.length ? mediana(R.HB) : null };
  const p = k => ant && ant[k] && m[k] ? (Math.log(m[k] / ant[k]) / Math.log(n / ant.n)).toFixed(1) : '-';
  const f = x => x === null ? '—' : x;
  console.log(`${n} | ${mediana(R.W)} | ${m.BK} | ${f(m.SUBIDA)} | ${f(m.HM)} | ${f(m.HB)} || ${p('BK')} | ${p('SUBIDA')} | ${p('HM')} | ${p('HB')} | ${(tempo.BK / 1000).toFixed(1)}/${(tempo.SUBIDA / 1000).toFixed(1)}/${(tempo.HM / 1000).toFixed(1)}`);
  ant = { n, ...m };
  if (tempo.SUBIDA > TETO) vivo.SUBIDA = false;
  if (tempo.HM > TETO) vivo.HM = false;
}
