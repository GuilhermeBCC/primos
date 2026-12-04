// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.literatura-consultas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-30
// §81 de claims-certas (etapa 3 do roteiro-2026-11-23): os algoritmos da literatura de literatura-bbmc-variantes.js
// (San Segundo et al. 2016, Alg. 1–8; STD ≈ BBMC, SEL+X ≈ BBMCX_S) medidos na régua da §74, consultas de aresta.
// Mesmo código das variantes, com três mudanças:
//   1. funciona para n > 64 (alto() pelo comprimento binário do BigInt);
//   2. conta consultas: cada "x & N[v]" ou "x & ~N[v]" conta |x| consultas, as que uma versão sem bits faria
//      (perguntar se v é vizinho de cada vértice de x; presente ou ausente, toda aresta conta); a preparação conta
//      cada leitura de adj;
//   3. lê os grafos de JSON gravados por `DUMP=pasta node corrida-final.js …` (§81), os mesmos da corrida.
// Uso: CAP=<consultas> node literatura-consultas.js <metodos separados por vírgula> <arquivos .json>
// Conferência: com CONFERE=1, compara ω de cada método com força bruta em grafos pequenos e sai.
const fs = require("fs");
const CAP = Number(process.env.CAP || 1.3e11); class Teto extends Error {}
const B1 = 1n, Z = 0n, bit = i => B1 << BigInt(i);
const alto = x => x.toString(2).length - 1, baixo = x => alto(x & -x);
const pc32 = v => { v = v - ((v >>> 1) & 0x55555555); v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const M32 = 0xffffffffn, pop = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
let CQ = 0; const conta = x => { CQ += pop(x); if (CQ > CAP) throw new Teto(); };
function preparar(n, adj, ordemMDL) { const a = (u, w) => (CQ++, adj[u][w]); let ordem;
  if (ordemMDL) { const vivo = Array(n).fill(true), grau = [...Array(n).keys()].map(u => { let g = 0; for (let w = 0; w < n; w++) if (w !== u && a(u, w)) g++; return g; }), fim = [];
    for (let t = 0; t < n; t++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v;
      vivo[m] = false; fim.push(m); for (let w = 0; w < n; w++) if (vivo[w] && a(m, w)) grau[w]--; }
    ordem = fim.reverse(); }
  else { const g = [...Array(n).keys()].map(u => { let c = 0; for (let w = 0; w < n; w++) if (w !== u && a(u, w)) c++; return c; }); ordem = [...Array(n).keys()].sort((x, y) => g[y] - g[x]); }
  return ordem.map(u => ordem.reduce((m, w, j) => w !== u && a(u, w) ? m | bit(j) : m, Z)); }
function nossoBBMC(n, adj) { const N = preparar(n, adj, false); let best = 0; const E = (x, v) => (conta(x), x & N[v]), En = (x, v) => (conta(x), x & ~N[v]);
  const desce = (P, tam) => { if (tam > best) best = tam; const vs = [], cor = []; let U = P, k = 0;
    while (U) { k++; let Q = U; while (Q) { const v = baixo(Q); Q = En(Q, v) & ~bit(v); U &= ~bit(v); vs.push(v); cor.push(k); } }
    let R = P; for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i]; desce(E(R, v), tam + 1); R &= ~bit(v); } };
  desce((B1 << BigInt(n)) - B1, 0); return best; }
function padrao(n, adj, recol, lb = 0) { const N = preparar(n, adj, true); let best = lb; const E = (x, v) => (conta(x), x & N[v]), En = (x, v) => (conta(x), x & ~N[v]);
  const um = x => x !== Z && (x & (x - B1)) === Z;
  const doRecol = (v, C, kmin) => {
    for (let k1 = 1; k1 <= kmin - 2; k1++) { const x = E(C[k1], v);
      if (um(x)) { const w = alto(x);
        for (let k2 = k1 + 1; k2 <= kmin - 1; k2++) { if (E(C[k2], w) === Z) { C[k1] = (C[k1] | bit(v)) & ~bit(w); C[k2] |= bit(w); return true; } } }
      else if (x === Z) { C[k1] |= bit(v); return true; } }
    return false; };
  const upper = (Uv, kmin) => { let U = Uv, k = 1; const C = [], L = [], cor = [];
    while (U) { let Q = U, cls = Z;
      while (Q) { const v = baixo(Q); Q &= ~bit(v); U &= ~bit(v);
        if (k >= kmin && recol && doRecol(v, C, kmin)) continue;
        cls |= bit(v); Q = En(Q, v); }
      C[k] = cls; k++; }
    for (let i = kmin; i < k; i++) { let x = C[i]; while (x) { const v = baixo(x); x &= ~bit(v); L.push(v); cor.push(i); } }
    return { L, cor }; };
  const refclq = (U, S, L, cor) => {
    for (let i = L.length - 1; i >= 0; i--) { const v = L[i];
      if (S + cor[i] <= best) return;
      U &= ~bit(v); const Uv = E(U, v);
      if (Uv) { const kmin = Math.max(best - (S + 1) + 1, 1), r = upper(Uv, kmin); refclq(Uv, S + 1, r.L, r.cor); }
      else if (S + 1 > best) best = S + 1; } };
  const Delta = Math.max(...N.map(pop));
  const L0 = [...Array(n).keys()], c0 = L0.map(i => Math.min(i + 1, Delta + 1));
  refclq((B1 << BigInt(n)) - B1, 0, L0, c0); return best; }
function seletiva(n, adj, filtro, lb = 0) { const N = preparar(n, adj, true); let best = lb; const E = (x, v) => (conta(x), x & N[v]), En = (x, v) => (conta(x), x & ~N[v]);
  const um = x => x !== Z && (x & (x - B1)) === Z;
  const fX = (v, C, kmin, F) => {
    for (let k1 = 1; k1 <= kmin - 1; k1++) { if (F.has(k1)) continue; const x = E(C[k1], v);
      if (um(x)) { const w = alto(x);
        for (let k2 = 1; k2 <= kmin - 1; k2++) { if (k2 === k1 || F.has(k2)) continue;
          if (E(E(C[k2], w), v) === Z) { F.add(k1); F.add(k2); return true; } } } }
    return false; };
  const fXR = (v, C, kmin, F) => {
    for (let k1 = 1; k1 <= kmin - 1; k1++) { if (F.has(k1)) continue; const x = E(C[k1], v);
      if (um(x)) { const w = alto(x);
        for (let k2 = 1; k2 <= kmin - 1; k2++) { if (k2 === k1 || F.has(k2)) continue; const y = E(C[k2], w);
          if (y !== Z) { if (E(y, v) === Z) { F.add(k1); F.add(k2); return true; } }
          else { C[k1] = (C[k1] | bit(v)) & ~bit(w); C[k2] |= bit(w); return true; } } }
      else if (x === Z) { C[k1] |= bit(v); return true; } }
    return false; };
  const upperS = (Uv, kmin) => { let U = Uv; const C = [];
    for (let k = 1; k < kmin && U; k++) { let Q = U, cls = Z;
      while (Q) { const v = baixo(Q); cls |= bit(v); Q = En(Q, v) & ~bit(v); U &= ~bit(v); }
      C[k] = cls; }
    let L = U;
    if (filtro && L) { const F = new Set(); let x = L;
      while (x) { const v = baixo(x); x &= ~bit(v); if ((filtro === "X" ? fX : fXR)(v, C, Math.min(kmin, C.length), F)) L &= ~bit(v); } }
    return L; };
  const refclqS = (U, S, L) => {
    while (L) { const v = alto(L); L &= ~bit(v); U &= ~bit(v); const Uv = E(U, v);
      if (Uv) { const kmin = Math.max(best - (S + 1) + 1, 1), Lv = upperS(Uv, kmin); if (Lv) refclqS(Uv, S + 1, Lv); }
      else if (S + 1 > best) best = S + 1; } };
  const T = (B1 << BigInt(n)) - B1; refclqS(T, 0, T); return best; }
// §89: lb opcional (padrão 0 = como antes). O B&B começa com best = lb e devolve max(ω, lb).
const metodos = { "nosso BBMC": nossoBBMC, STD: (n, a, lb) => padrao(n, a, false, lb), "STD+R": (n, a, lb) => padrao(n, a, true, lb),
  SEL: (n, a, lb) => seletiva(n, a, null, lb), "SEL+X": (n, a, lb) => seletiva(n, a, "X", lb), "SEL+XR": (n, a, lb) => seletiva(n, a, "XR", lb) };
// §86: exporta os métodos e o contador para aresta-pedacos-exato.js; roda como antes quando chamado direto
module.exports = { metodos, consultas: () => CQ, zera: () => { CQ = 0; } };
if (require.main === module) {
if (process.env.CONFERE) { let s = 7, ok = 0, tot = 0; const r = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296);
  for (let n = 2; n <= 14; n++) for (const p of [0.3, 0.6, 0.9]) for (let t = 0; t < 3; t++) { const adj = [...Array(n)].map(() => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) adj[i][j] = adj[j][i] = true;
    let o = 0; for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); if (v.length <= o) continue;
      if (v.every((x, a) => v.slice(a + 1).every(y => adj[x][y]))) o = v.length; }
    tot++; if (Object.values(metodos).every(m => m(n, adj) === o)) ok++; }
  console.log(`CONFERE | omega dos 6 metodos = forca bruta em ${ok} de ${tot}`); process.exit(0); }
const nomes = process.argv[2].split(",");
for (const arq of process.argv.slice(3)) { const g = JSON.parse(fs.readFileSync(arq, "utf8")), adj = g.linhas.map(l => [...l].map(c => c === "1")), n = adj.length;
  for (const m of nomes) { CQ = 0; const t0 = Date.now(); let w;
    try { w = metodos[m](n, adj); } catch (e) { if (!(e instanceof Teto)) throw e; w = null; }
    console.log(`LIT | ${g.nome} | ${n} | ${m} | ${w ?? "-"} | ${w === null ? ">" + CAP : CQ} | ${Date.now() - t0} ms`); } }
}
