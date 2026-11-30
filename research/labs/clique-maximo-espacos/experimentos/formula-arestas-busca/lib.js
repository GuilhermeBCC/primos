// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.lib
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
// Fórmula das arestas dentro de buscas exatas do clique máximo (pedido do Guilherme, 2026-11-29).
// Autor intelectual: Guilherme Farias Lima. Código de trabalho (scratchpad coord33).
// Unidades: PASSOS = operação de máscara contada nos mesmos lugares de bk-poda-teto.js / dobra-indice-poda.js;
//           CONS   = consultas de aresta: cada par (v,u) lido, presente ou ausente. Uma operação de máscara
//                    "M ∩ N(v)" ou "M \ N(v)" conta |M| consultas (os pares que ela decide).
'use strict';
const C = { passos: 0, cons: 0 };
const MUT = process.env.MUTANTE || '';
const pc32 = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const popc = m => { let c = 0; for (let i = 0; i < m.length; i++) if (m[i]) c += pc32(m[i]); return c; };
const vazio = m => { for (let i = 0; i < m.length; i++) if (m[i]) return false; return true; };
const tem = (m, v) => (m[v >>> 5] >>> (v & 31)) & 1;
const liga = (m, v) => { m[v >>> 5] |= 1 << (v & 31); };
const desliga = (m, v) => { m[v >>> 5] &= ~(1 << (v & 31)); };
const maior = m => { for (let i = m.length - 1; i >= 0; i--) if (m[i]) return i * 32 + 31 - Math.clz32(m[i]); return -1; };
const menor = m => { for (let i = 0; i < m.length; i++) if (m[i]) return i * 32 + 31 - Math.clz32(m[i] & -m[i]); return -1; };
// popcount de m restrito a {> v}
function popcAcima(m, v) { let c = 0; const w0 = (v + 1) >>> 5; for (let i = w0; i < m.length; i++) { let x = m[i]; if (i === w0) { const s = (v + 1) & 31; x = s ? (x >>> s) << s : x; } if (x) c += pc32(x); } return c; }

// ---------- grafo: linhas em bits + camada de arestas em bits pelo número e(a,b) ----------
function grafo(n, arestas) { // arestas: lista [a,b] 0-based
  const W = Math.ceil(n / 32) || 1, row = Array.from({ length: n }, () => new Uint32Array(W));
  const NE = n * (n - 1) / 2, L = new Uint32Array(Math.ceil(NE / 32) || 1);
  for (const [a, b] of arestas) { if (a === b) continue; liga(row[a], b); liga(row[b], a); const e = eNum(Math.min(a, b) + 1, Math.max(a, b) + 1, n); L[e >>> 5] |= 1 << (e & 31); }
  return { n, W, row, L };
}
// número da aresta, 1-based, a<b: e(a,b) = (a−1)(2n−a)/2 + (b−a−1)
const eNum = (a, b, n) => (a - 1) * (2 * n - a) / 2 + (b - a - 1);
// leitura de aresta pela camada: 1 consulta
function E(G, x, y) { C.cons++; const a = x < y ? x : y, b = x < y ? y : x; const e = (a) * (2 * G.n - a - 1) / 2 + (b - a - 1); return (G.L[e >>> 5] >>> (e & 31)) & 1; }
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// mesmo gerador de adjDe dos scripts do lab (ordem das arestas b=1..n-1, x<b)
function grafoDe(n, bit) { const ar = []; let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) ar.push([x, b]); return grafo(n, ar); }
function lerDimacs(txt) { let n = 0; const ar = []; for (const l of txt.split(/\r?\n/)) { if (l[0] === 'p') n = +l.split(/\s+/)[2]; else if (l[0] === 'e') { const [, a, b] = l.split(/\s+/); ar.push([+a - 1, +b - 1]); } } return grafo(n, ar); }
function reordenar(G, ord) { // devolve grafo com rótulos novos; ord[novo] = velho
  const inv = new Array(G.n); ord.forEach((v, i) => inv[v] = i); const ar = [];
  for (let a = 0; a < G.n; a++) for (let b = a + 1; b < G.n; b++) if (tem(G.row[a], b)) ar.push([inv[a], inv[b]]);
  return grafo(G.n, ar);
}
function ordem(G, tipo) {
  const n = G.n, g = G.row.map(popc);
  if (tipo === 'grau') return [...Array(n).keys()].sort((a, b) => g[a] - g[b] || a - b); // rótulo 1 = menor grau
  if (tipo === 'degen') { // menor-último: rótulo 1 = primeiro removido
    const d = g.slice(), fora = new Uint8Array(n), o = [];
    for (let i = 0; i < n; i++) { let b = -1; for (let v = 0; v < n; v++) if (!fora[v] && (b < 0 || d[v] < d[b])) b = v; fora[b] = 1; o.push(b); for (let u = 0; u < n; u++) if (!fora[u] && tem(G.row[b], u)) d[u]--; }
    return o;
  }
  return [...Array(n).keys()];
}

// ---------- binômios (Number até n=50, BigInt acima) ----------
function binom(n) {
  const big = n > 50, z = big ? 0n : 0, u = big ? 1n : 1;
  const T = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(z));
  for (let i = 0; i <= n + 1; i++) { T[i][0] = u; for (let j = 1; j <= i; j++) T[i][j] = T[i - 1][j - 1] + T[i - 1][j]; }
  const f = (a, b) => (b < 0 || a < 0 || b > a) ? z : T[a][b]; f.z = z; f.u = u; f.big = big; return f;
}
// colex(S) = Σ_i C(s_i − 1, i), S 1-based crescente
function colexDe(S1, Cb) { let r = Cb.z; S1.forEach((s, i) => r += Cb(s - 1, i + 1)); return r; }
function colexDecod(x, k, Cb, n) { const S = []; for (let i = k; i >= 1; i--) { let c = i - 1; while (c + 1 <= n && Cb(c + 1, i) <= x) c++; S.push(c + 1); x -= Cb(c, i); } return S.reverse(); }
// combToIndex do lab (lex), genérico
function lexDe(S1, n, Cb) { const k = S1.length; let r = Cb.z, prev = 0; for (let i = 0; i < k; i++) { for (let x = prev + 1; x < S1[i]; x++) r += Cb(n - x, k - i - 1); prev = S1[i]; } return r; }
function lexDecod(x, k, n, Cb) { const S = []; let prev = 0; for (let i = 0; i < k; i++) { const r = k - i - 1; let v = prev + 1; while (v <= n && Cb(n - v, r) <= x) { x -= Cb(n - v, r); v++; } if (v > n) return S.concat([-1]); S.push(v); prev = v; } return S; }
const ehClique = (G, S0) => S0.every((u, i) => S0.every((v, j) => j <= i || tem(G.row[u], v)));

// ---------- coloração por classes (como cores() do lab), com cor por vértice ----------
// classes gulosas tirando o MAIOR rótulo livre primeiro; devolve nº de cores; col[v] = classe
function colorirTopo(G, P, col, buf1, buf2) {
  buf1.set(P); let k = 0;
  while (!vazio(buf1)) { k++; buf2.set(buf1);
    while (!vazio(buf2)) { C.passos++; const v = maior(buf2); desliga(buf2, v); desliga(buf1, v); col[v] = k;
      C.cons += popc(buf2); const r = G.row[v]; for (let i = 0; i < buf2.length; i++) buf2[i] &= ~r[i]; } }
  return k;
}
// cores() literal do lab (menor rótulo primeiro), só o número
function coresLab(G, S, buf1, buf2) {
  buf1.set(S); let k = 0;
  while (!vazio(buf1)) { k++; buf2.set(buf1); const cls = new Uint32Array(S.length);
    while (!vazio(buf2)) { C.passos++; const v = menor(buf2); liga(cls, v); desliga(buf2, v);
      C.cons += popc(buf2); const r = G.row[v]; for (let i = 0; i < buf2.length; i++) buf2[i] &= ~r[i]; }
    for (let i = 0; i < buf1.length; i++) buf1[i] &= ~cls[i]; }
  return k;
}

module.exports = { C, MUT, popc, vazio, tem, liga, desliga, maior, menor, popcAcima, grafo, grafoDe, lerDimacs, reordenar, ordem, eNum, E, rng, binom, colexDe, colexDecod, lexDe, lexDecod, ehClique, colorirTopo, coresLab };
