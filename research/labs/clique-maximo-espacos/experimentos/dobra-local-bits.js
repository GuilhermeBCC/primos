// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.dobra-local-bits
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Continuação de dobra-local.js (ordem do Guilherme, 2026-11-01: "pode seguir"): reescrever as divisões com bits, para
// saber se a perda da §17 era da ideia ou da implementação.
// Mudanças em relação a dobra-local.js:
//   - os vértices são renumerados UMA vez pela ordem de degenerescência; "vem antes" passa a ser "índice menor",
//     então N⁻(k) ∩ C = adj[k] & (bits de C abaixo de k), um AND por palavra (antes: reordenar cada subproblema, O(m²));
//   - a coloração do corte é feita em bitsets e para assim que as cores bastam para não pular (antes: aresta por aresta);
//   - a folha (até L vértices) é a mesma dobra com poda da §16.
// Compara com a mesma ramificação MCQ de dobra-local.js, nos mesmos grafos (mesmas sementes).
// Uso: node dobra-local-bits.js [L, padrão 20] [teto_ms, padrão 30000]
const L = +(process.argv[2] || 20), TETO = +(process.argv[3] || 30000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const SUB = new Uint32Array(32), CAMADA = new Uint32Array(6);
for (let s = 0; s < 32; s++) { let b = 0; for (let t = 0; t < 32; t++) if ((t & ~s) === 0) b |= 1 << t; SUB[s] = b >>> 0; }
for (let t = 0; t < 32; t++) CAMADA[pop(t)] |= 1 << t;
const maiorNaPalavra = x => { for (let k = 5; k >= 0; k--) if (x & CAMADA[k]) return k; return -1; };
class Estourou extends Error {}
function aleatorio(n, p, semente) { // idêntico ao de dobra-local.js
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
const liga = (g, u, v) => (g.adj[u][v >>> 5] >>> (v & 31)) & 1;
const popB = P => { let c = 0; for (let i = 0; i < P.length; i++) c += pop(P[i]); return c; };
function ramificacao(g) { // idêntica à de dobra-local.js
  const { n, nw, adj } = g, t0 = agora(); let best = 0, nos = 0;
  const vazio = P => P.every(x => x === 0);
  const expande = (tam, P) => {
    if ((++nos & 0x3FF) === 0 && agora() - t0 > TETO) throw new Estourou();
    if (vazio(P)) { if (tam > best) best = tam; return; }
    const ordem = [], cor = [], U = P.slice(); let c = 0;
    while (!vazio(U)) {
      c++; const Q = U.slice();
      for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; ordem.push(v); cor.push(c); }
    }
    for (let i = ordem.length - 1; i >= 0; i--) {
      if (tam + cor[i] <= best) return;
      const v = ordem[i], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & adj[v][j];
      expande(tam + 1, N); P[v >>> 5] &= ~(1 << (v & 31));
    }
  };
  const P = new Uint32Array(nw); for (let v = 0; v < n; v++) P[v >>> 5] |= 1 << (v & 31);
  try { expande(0, P); return { w: best, nos }; } catch (e) { if (e instanceof Estourou) return { w: null, nos }; throw e; }
}
function renumera(g) { // ordem de degenerescência global: o último tirado vira o vértice 0
  const { n, nw } = g, vivo = Array(n).fill(true), grau = g.adj.map(popB), tirados = [];
  for (let i = 0; i < n; i++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v; vivo[m] = false; tirados.push(m); for (let v = 0; v < n; v++) if (vivo[v] && liga(g, m, v)) grau[v]--; }
  const novo = Array(n); tirados.forEach((v, i) => (novo[v] = n - 1 - i));
  const adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (liga(g, u, v)) adj[novo[u]][novo[v] >>> 5] |= 1 << (novo[v] & 31);
  return { n, nw, adj };
}
function dobraLocalBits(g0) {
  const g = renumera(g0), { n, nw, adj } = g, t0 = agora();
  let nos = 0, leituras = 0, folhas = 0;
  const B = new Uint32Array(2 ** Math.max(0, L - 5));
  const coresAte = (P, limite) => { // cores gulosas de G[P]; para quando chega em "limite"
    const U = P.slice(); let c = 0;
    for (let i0 = 0; i0 < nw; i0++) while (U[i0]) {
      if (++c >= limite) return c;
      const Q = U.slice();
      for (let i = i0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; const a = adj[v]; for (let j = i; j < nw; j++) Q[j] &= ~a[j]; }
    }
    return c;
  };
  const folha = (P, alvo) => { // dobra com poda (§16); devolve max(alvo, ω(G[P]))
    folhas++;
    const vs = []; for (let i = 0; i < nw; i++) { let x = P[i]; while (x) { const b = x & -x; x ^= b; vs.push(i * 32 + 31 - Math.clz32(b)); } }
    const m = vs.length, la = vs.map(u => vs.reduce((a, v, j) => (liga(g, u, v) ? a | 1 << j : a), 0));
    const chi = la.map((a, k) => { let Q0 = a & ~((2 << k) - 1), c = 0; while (Q0) { c++; let Q = Q0; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~la[v]; Q0 &= ~b; } } return c; });
    let best = alvo, w0 = 1;
    for (let k = 0; k < Math.min(m, 5); k++) { const A = la[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) { const c = pop(t) + 1; if (c + chi[k] <= best) continue; novo |= 1 << (t | 1 << k); if (c > best) best = c; } w0 |= novo; leituras++; }
    B[0] = w0 >>> 0; const vivas = B[0] ? [0] : [];
    for (let k = 5; k < m; k++) {
      const A = la[k] & ((1 << k) - 1), lo = SUB[A & 31], hi = A >>> 5, off = 1 << (k - 5), novas = [];
      const tenta = w => { const x = B[w] & lo; leituras++; if (!x) return; const c = pop(w + off) + maiorNaPalavra(x); if (c + chi[k] <= best) return; B[w + off] = x; novas.push(w + off); if (c > best) best = c; };
      if (2 ** pop(hi) <= vivas.length) { for (let w = hi; ; w = (w - 1) & hi) { tenta(w); if (w === 0) break; } }
      else for (const w of vivas) { if ((w & ~hi) === 0) tenta(w); else leituras++; }
      for (const w of novas) vivas.push(w);
    }
    for (const w of vivas) B[w] = 0; B[0] = 0;
    return best;
  };
  const resolve = (C, alvo) => { // devolve max(alvo, ω(G[C])); C é bitset
    if ((++nos & 0xFF) === 0 && agora() - t0 > TETO) throw new Estourou();
    const m = popB(C);
    if (m <= alvo) return alvo;
    if (m <= L) return folha(C, alvo);
    let res = alvo; const antes = new Uint32Array(nw), sub = new Uint32Array(nw);
    for (let i = 0; i < nw; i++) { let x = C[i]; while (x) {
      const b = x & -x; x ^= b; const k = i * 32 + 31 - Math.clz32(b), a = adj[k];
      for (let j = 0; j <= i; j++) sub[j] = a[j] & antes[j];   // N⁻(k) ∩ C: só palavras até a de k
      for (let j = i + 1; j < nw; j++) sub[j] = 0;
      antes[i] |= b;
      if (1 + popB(sub) <= res || 1 + coresAte(sub, res) <= res) continue;
      const r = resolve(sub.slice(), res - 1);
      if (r + 1 > res) res = r + 1;
    } }
    return res;
  };
  const C = new Uint32Array(nw); for (let v = 0; v < n; v++) C[v >>> 5] |= 1 << (v & 31);
  try { return { w: resolve(C, 0), nos, leituras, folhas }; } catch (e) { if (e instanceof Estourou) return { w: null, nos, leituras, folhas }; throw e; }
}
function bruto(g) { const { n } = g; let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let u = 0; u < n && ok; u++) if (T >> u & 1) for (let v = u + 1; v < n && ok; v++) if (T >> v & 1 && !liga(g, u, v)) ok = false; if (ok && pop(T) > best) best = pop(T); } return best; }
let falhou = false;
for (const n of [8, 12, 14]) {
  const lista = [...Array(200).keys()].map(s => aleatorio(n, [0.3, 0.5, 0.8, 0.95][s % 4], s * 7919 + n));
  const ok = lista.every(g => dobraLocalBits(g).w === bruto(g));
  if (!ok) falhou = true;
  console.log(`200 grafos de ${n} vértices: dobra local com bits = força bruta → ${ok ? "sim" : "NÃO"}`);
}
for (const [n, q] of [[40, 60], [70, 30]]) {
  const lista = [...Array(q).keys()].map(s => aleatorio(n, [0.3, 0.6, 0.8][s % 3], s * 104729 + n));
  const ok = lista.every(g => dobraLocalBits(g).w === ramificacao(g).w);
  if (!ok) falhou = true;
  console.log(`${q} grafos de ${n} vértices (L = ${L}, cruza a divisão de palavras de 32 bits): = ramificação → ${ok ? "sim" : "NÃO"}`);
}
console.log(`\nL = ${L}, teto = ${TETO} ms por método; mesmos grafos de dobra-local.js`);
console.log("grafo          | ω   | dobra local bits ms | divisões | folhas | ramificação ms | nós ramif. | razão (dobra / ramif.)");
for (const n of [50, 100, 200]) for (const p of [0.1, 0.3, 0.5, 0.7, 0.9]) {
  const g = aleatorio(n, p, 12345 + n);
  let t = agora(); const d = dobraLocalBits(g); const td = agora() - t;
  t = agora(); const r = ramificacao(g); const tr = agora() - t;
  const ok = d.w === null || r.w === null || d.w === r.w;
  if (!ok) falhou = true;
  const razao = d.w !== null && r.w !== null && tr > 0 ? (td / tr).toFixed(2) : "-";
  console.log(`${`G(${n}, ${p})`.padEnd(14)} | ${String(d.w ?? r.w ?? "?").padStart(3)} | ${(d.w === null ? "estourou" : td.toFixed(1)).padStart(19)} | ${String(d.nos).padStart(8)} | ${String(d.folhas).padStart(6)} | ${(r.w === null ? "estourou" : tr.toFixed(1)).padStart(14)} | ${String(r.nos).padStart(10)} | ${razao.padStart(22)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
