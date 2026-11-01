// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.dobra-local
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Continuação de peneira-com-poda.js (ordem do Guilherme, 2026-11-01: "pode fazer"): tirar o limite de 30 vértices.
// Em vez de um vetor de 2^n bits, cada vértice guarda só os próprios cliques.
//   Todo clique tem um vértice "último" k (na ordem por degenerescência); o resto dele está em N⁻(k), os vizinhos de k
//   que vêm antes. Então ω(G[C]) = max_k 1 + ω(G[N⁻(k) ∩ C]).
//   - Se N⁻(k) é pequeno (≤ L vértices), resolve com a dobra com poda da §16 num vetor local de 2^L bits (reaproveitado).
//   - Se é grande, divide de novo do mesmo jeito.
//   - Corte: pula k quando 1 + (cores de uma coloração gulosa de N⁻(k)) não passa o recorde.
// Compara com a ramificação com coloração (MCQ, bitsets de qualquer tamanho). Cada método tem teto de tempo.
// Uso: node dobra-local.js [L, padrão 20] [teto_ms, padrão 30000]
const L = +(process.argv[2] || 20), TETO = +(process.argv[3] || 30000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const SUB = new Uint32Array(32), CAMADA = new Uint32Array(6);
for (let s = 0; s < 32; s++) { let b = 0; for (let t = 0; t < 32; t++) if ((t & ~s) === 0) b |= 1 << t; SUB[s] = b >>> 0; }
for (let t = 0; t < 32; t++) CAMADA[pop(t)] |= 1 << t;
const maiorNaPalavra = x => { for (let k = 5; k >= 0; k--) if (x & CAMADA[k]) return k; return -1; };
class Estourou extends Error {}
// ---- grafo com bitsets de qualquer tamanho ----
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
const liga = (g, u, v) => (g.adj[u][v >>> 5] >>> (v & 31)) & 1;
// ---- ramificação MCQ ----
function ramificacao(g) {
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
// ---- dobra local ----
function dobraLocal(g) {
  const t0 = agora(); let nos = 0, leituras = 0, folhas = 0;
  const B = new Uint32Array(2 ** Math.max(0, L - 5));
  const cores = C => { // coloração gulosa de G[C], C = lista de vértices
    const cor = new Int32Array(C.length).fill(0); let c = 0;
    for (let i = 0; i < C.length; i++) { const usadas = new Set(); for (let j = 0; j < i; j++) if (liga(g, C[i], C[j])) usadas.add(cor[j]); let k = 1; while (usadas.has(k)) k++; cor[i] = k; if (k > c) c = k; }
    return c;
  };
  const degen = C => { // devolve C na ordem por degenerescência (o último tirado primeiro)
    const m = C.length, vivo = Array(m).fill(true), grau = C.map(u => C.reduce((s, v) => s + liga(g, u, v), 0)), tirados = [];
    for (let i = 0; i < m; i++) { let k = -1; for (let j = 0; j < m; j++) if (vivo[j] && (k < 0 || grau[j] < grau[k])) k = j; vivo[k] = false; tirados.push(k); for (let j = 0; j < m; j++) if (vivo[j] && liga(g, C[k], C[j])) grau[j]--; }
    return tirados.reverse().map(j => C[j]);
  };
  const folha = (C, alvo) => { // dobra com poda (§16) num vetor local; devolve max(alvo, ω(G[C]))
    folhas++;
    const m = C.length, la = C.map(u => C.reduce((a, v, j) => (liga(g, u, v) ? a | 1 << j : a), 0));
    const chi = la.map((a, k) => { let P = a & ~((2 << k) - 1), c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~la[v]; P &= ~b; } } return c; });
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
  const resolve = (C, alvo) => { // devolve max(alvo, ω(G[C]))
    if ((++nos & 0xFF) === 0 && agora() - t0 > TETO) throw new Estourou();
    if (C.length <= alvo) return alvo;
    if (C.length <= L) return folha(C, alvo);
    const ord = degen(C); let res = alvo;
    for (let i = 0; i < ord.length; i++) {
      const k = ord[i], antes = [];
      for (let j = 0; j < i; j++) if (liga(g, k, ord[j])) antes.push(ord[j]);
      if (1 + antes.length <= res || 1 + cores(antes) <= res) continue;
      const r = resolve(antes, res - 1);
      if (r + 1 > res) res = r + 1;
    }
    return res;
  };
  try { return { w: resolve([...Array(g.n).keys()], 0), nos, leituras, folhas }; } catch (e) { if (e instanceof Estourou) return { w: null, nos, leituras, folhas }; throw e; }
}
function bruto(g) { const { n } = g; let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let u = 0; u < n && ok; u++) if (T >> u & 1) for (let v = u + 1; v < n && ok; v++) if (T >> v & 1 && !liga(g, u, v)) ok = false; if (ok && pop(T) > best) best = pop(T); } return best; }
let falhou = false;
// 1) correção
for (const n of [8, 12, 14]) {
  const lista = [...Array(200).keys()].map(s => aleatorio(n, [0.3, 0.5, 0.8, 0.95][s % 4], s * 7919 + n));
  const ok = lista.every(g => { const b = bruto(g); return dobraLocal(g).w === b && ramificacao(g).w === b; });
  if (!ok) falhou = true;
  console.log(`200 grafos de ${n} vértices: dobra local e ramificação = força bruta → ${ok ? "sim" : "NÃO"}`);
}
{ // folhas pequenas obrigam a dividir: confere o caminho recursivo contra a ramificação
  const lista = [...Array(60).keys()].map(s => aleatorio(40, [0.3, 0.6, 0.8][s % 3], s * 104729 + 40));
  const ok = lista.every(g => dobraLocal(g).w === ramificacao(g).w);
  if (!ok) falhou = true;
  console.log(`60 grafos de 40 vértices (L = ${L}): dobra local = ramificação → ${ok ? "sim" : "NÃO"}`);
}
// 2) medição
console.log(`\nL = ${L} (tamanho máximo da folha), teto = ${TETO} ms por método`);
console.log("grafo          | ω   | dobra local ms | divisões | folhas | leituras de palavra | ramificação ms | nós ramif.");
for (const n of [50, 100, 200]) for (const p of [0.1, 0.3, 0.5, 0.7, 0.9]) {
  const g = aleatorio(n, p, 12345 + n);
  let t = agora(); const d = dobraLocal(g); const td = agora() - t;
  t = agora(); const r = ramificacao(g); const tr = agora() - t;
  const ok = d.w === null || r.w === null || d.w === r.w;
  if (!ok) falhou = true;
  const w = d.w ?? r.w ?? "?";
  console.log(`${`G(${n}, ${p})`.padEnd(14)} | ${String(w).padStart(3)} | ${(d.w === null ? "estourou" : td.toFixed(1)).padStart(14)} | ${String(d.nos).padStart(8)} | ${String(d.folhas).padStart(6)} | ${String(d.leituras).padStart(19)} | ${(r.w === null ? "estourou" : tr.toFixed(1)).padStart(14)} | ${String(r.nos).padStart(10)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
