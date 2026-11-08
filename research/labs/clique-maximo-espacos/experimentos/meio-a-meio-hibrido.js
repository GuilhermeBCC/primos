// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.meio-a-meio-hibrido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Escolha do Guilherme: juntar as cores com o meio a meio (meio-a-meio-2026-11-08.md, última seção).
// Híbrido: ramifica só nos vértices de A (inclui / exclui), com cota por coloração gulosa em bits do conjunto
// inteiro de candidatos P a cada nó; quando P não tem mais vértice de A, P ⊆ B e a resposta é tam + ω(P), com
// ω(P) guardado em memória (calculado por BBMC exato, uma vez por P). A memória é o que sobra do meio a meio:
// o mesmo pedaço de B pedido por cliques diferentes de A. Mesma unidade de operação que meio-a-meio-vs-bbmc.js.
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const vazio = n => [...Array(n)].map(() => Array(n).fill(false));
const liga = (a, i, j) => { a[i][j] = a[j][i] = true; };
const aleat = p => (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) liga(a, i, j); return a; };
const fam = {
  'G(n,0.5)': aleat(.5), 'G(n,0.7)': aleat(.7), 'G(n,0.9)': aleat(.9),
  'Kn-emp': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) liga(a, i, j); return a; },
  'Kn-C3s': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return a; },
  'plantado': (n, s) => { const r = rng(s), a = vazio(n), k = Math.floor(n / 3); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5 || j < k) liga(a, i, j); return a; },
};
const B1 = 1n, Z = 0n;
const bit = i => B1 << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - B1; c++; } return c; };            // popcount: conta 1 op
const alto = x => x.toString(2).length - 1;                                           // maior bit: 1 op
const baixo = x => alto(x & -x);                                                       // menor bit: 1 op
const mascaras = (adj, de, para) => de.map(u => para.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
function bruta(n, adj) { let best = 0;
  for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); if (v.length <= best) continue;
    let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; }
    if (ok) best = v.length; } return best; }
// ---- meio a meio só até ω, lado A com tabela ----
function tabela(nb, cont) { const memo = new Map();
  const w = T => { cont.ops++; if (T === Z) return 0; const m = memo.get(T); if (m !== undefined) return m;
    const v = alto(T), sem = T & ~bit(v), r = Math.max(w(sem), 1 + w(sem & nb[v])); cont.ops += 3; memo.set(T, r); return r; };
  return w; }
function mam(n, adj) { const cont = { ops: 0 };
  const na = n >> 1, A = [...Array(na).keys()], B = [...Array(n - na).keys()].map(i => i + na);
  const wB = tabela(mascaras(adj, B, B), cont), wA = tabela(mascaras(adj, A, A), cont), numA = mascaras(adj, A, B), nbA = mascaras(adj, A, A);
  let best = 0;
  const desce = (cand, mB, tam) => { const r = tam + wB(mB); if (r > best) best = r;
    let c = cand; while (c) { const v = alto(c); c &= ~bit(v); const c2 = c & nbA[v], m2 = mB & numA[v]; cont.ops += 4;
      cont.ops += 2; if (tam + 1 + pc(c2) + pc(m2) <= best) continue;
      if (tam + 1 + wA(c2) + wB(m2) <= best) continue;
      desce(c2, m2, tam + 1); } };
  desce((B1 << BigInt(na)) - B1, (B1 << BigInt(B.length)) - B1, 0);
  return { omega: best, ops: cont.ops };
}
// ---- ramifica-e-limita com coloração em bits (estilo BBMC) ----
function bbmc(n, adj) { let ops = 0, best = 0, nos = 0;
  const ordem = [...Array(n).keys()].sort((a, b) => adj[b].filter(Boolean).length - adj[a].filter(Boolean).length); // grau decrescente
  const pos = []; ordem.forEach((v, i) => pos[v] = i);
  const N = ordem.map(u => ordem.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
  const desce = (P, tam) => { nos++; if (tam > best) best = tam;
    // coloração gulosa em bits: cada classe é um conjunto independente tirado de U
    const vs = [], cor = []; let U = P, k = 0;
    while (U) { k++; let Q = U; ops++;
      while (Q) { const v = baixo(Q); ops++; Q &= ~N[v] & ~bit(v); U &= ~bit(v); ops += 2; vs.push(v); cor.push(k); } }
    let R = P;
    for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i];
      const P2 = R & N[v]; ops++; desce(P2, tam + 1); R &= ~bit(v); ops++; } };
  desce((B1 << BigInt(n)) - B1, 0);
  return { omega: best, ops, nos };
}
// ---- híbrido ----
function colorir(P, N, cont) { let U = P, k = 0; while (U) { k++; let Q = U; cont.ops++;
  while (Q) { const v = baixo(Q); cont.ops++; Q &= ~N[v] & ~bit(v); U &= ~bit(v); cont.ops += 2; } } return k; }
function bbmcSub(P0, N, cont) { let best = 0;                       // ω exato de G[P0], em bits
  const desce = (P, tam) => { if (tam > best) best = tam; const vs = [], cor = []; let U = P, k = 0;
    while (U) { k++; let Q = U; cont.ops++; while (Q) { const v = baixo(Q); cont.ops++; Q &= ~N[v] & ~bit(v); U &= ~bit(v); cont.ops += 2; vs.push(v); cor.push(k); } }
    let R = P; for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i]; cont.ops++; desce(R & N[v], tam + 1); R &= ~bit(v); cont.ops++; } };
  desce(P0, 0); return best; }
function hibrido(n, adj) { const cont = { ops: 0 }, N = [...Array(n).keys()].map(u => adj[u].reduce((m, e, j) => e && j !== u ? m | bit(j) : m, Z));
  const na = n >> 1, mA = (B1 << BigInt(na)) - B1, memo = new Map(); let best = 0, pedidos = 0, acertos = 0;
  const wB = P => { pedidos++; cont.ops++; const m = memo.get(P); if (m !== undefined) { acertos++; return m; } const r = bbmcSub(P, N, cont); memo.set(P, r); return r; };
  const desce = (P, tam) => {
    if (tam + colorir(P, N, cont) <= best) return;
    const PA = P & mA; cont.ops++;
    if (!PA) { const r = tam + wB(P); if (r > best) best = r; return; }
    const v = alto(PA); cont.ops++;
    desce(P & N[v], tam + 1); cont.ops++;                            // com v
    desce(P & ~bit(v), tam); cont.ops++;                              // sem v
  };
  desce((B1 << BigInt(n)) - B1, 0);
  return { omega: best, ops: cont.ops, pedidos, acertos, memo: memo.size };
}
let ok = 0, tot = 0;
for (let n = 2; n <= 16; n++) for (const f of Object.values(fam)) for (let s = 0; s < 2; s++) { const adj = f(n, n * 31 + s + 1), o = bruta(n, adj);
  tot++; if (mam(n, adj).omega === o && bbmc(n, adj).omega === o && hibrido(n, adj).omega === o) ok++; }
console.log('conferencia: omega (meio a meio, BBMC e hibrido) = forca bruta em', ok, 'de', tot);
console.log('n | grafo | omega | ops meio a meio | ops BBMC | ops hibrido | hibrido/BBMC | pedidos a B | acertos de memoria');
for (const n of [32, 40, 44, 50, 56]) for (const [nome, f] of Object.entries(fam)) { const adj = f(n, n * 31 + 1);
  const r = mam(n, adj), b = bbmc(n, adj), h = hibrido(n, adj);
  if (new Set([r.omega, b.omega, h.omega]).size > 1) console.log('DIVERGE', n, nome, r.omega, b.omega, h.omega);
  console.log(`${n} | ${nome} | ${r.omega} | ${r.ops} | ${b.ops} | ${h.ops} | ${(h.ops / b.ops).toFixed(2)} | ${h.pedidos} | ${h.acertos}`); }
