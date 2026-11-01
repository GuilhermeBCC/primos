// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.dobra-cores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Continuação de dobra-local-bits.js (ordem do Guilherme, 2026-11-01: "pode seguir"): usar as cores para escolher a ordem
// dentro de cada pedaço, como a ramificação faz.
// Em cada pedaço C: colorir G[C] de forma gulosa e pôr os vértices na ordem das cores. Se o vértice k está na posição i
// com cor c_i, então N⁻(k) (os vizinhos de k que vêm antes NA ORDEM DAS CORES) só tem cores < c_i, e um clique dentro
// de N⁻(k) ∪ {k} tem no máximo c_i vértices. Corte de graça: pula k quando c_i ≤ recorde. Pedaço com até L vértices
// vai para a peneira (dobra com poda, §16).
// Duas direções:
//   crescente   — da cor 1 para a última (a direção natural da dobra: N⁻(k) = os já vistos);
//   decrescente — da última cor para a 1, tirando cada vértice depois de usado (é a ramificação MCQ; com L = 0 deve
//                 reproduzi-la; com L > 0 isola o que a peneira nas folhas acrescenta).
// Uso: node dobra-cores.js [teto_ms, padrão 30000]
const TETO = +(process.argv[2] || 30000);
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
function dobraCores(g, L, crescente) {
  const { n, nw, adj } = g, t0 = agora();
  let nos = 0, folhas = 0;
  const B = new Uint32Array(2 ** Math.max(0, L - 5));
  const folha = (P, alvo) => { // dobra com poda (§16), igual à de dobra-local-bits.js; devolve max(alvo, ω(G[P]))
    folhas++;
    const vs = []; for (let i = 0; i < nw; i++) { let x = P[i]; while (x) { const b = x & -x; x ^= b; vs.push(i * 32 + 31 - Math.clz32(b)); } }
    const m = vs.length, la = vs.map(u => vs.reduce((a, v, j) => (liga(g, u, v) ? a | 1 << j : a), 0));
    const chi = la.map((a, k) => { let Q0 = a & ~((2 << k) - 1), c = 0; while (Q0) { c++; let Q = Q0; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~la[v]; Q0 &= ~b; } } return c; });
    let best = alvo, w0 = 1;
    for (let k = 0; k < Math.min(m, 5); k++) { const A = la[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) { const c = pop(t) + 1; if (c + chi[k] <= best) continue; novo |= 1 << (t | 1 << k); if (c > best) best = c; } w0 |= novo; }
    B[0] = w0 >>> 0; const vivas = B[0] ? [0] : [];
    for (let k = 5; k < m; k++) {
      const A = la[k] & ((1 << k) - 1), lo = SUB[A & 31], hi = A >>> 5, off = 1 << (k - 5), novas = [];
      const tenta = w => { const x = B[w] & lo; if (!x) return; const c = pop(w + off) + maiorNaPalavra(x); if (c + chi[k] <= best) return; B[w + off] = x; novas.push(w + off); if (c > best) best = c; };
      if (2 ** pop(hi) <= vivas.length) { for (let w = hi; ; w = (w - 1) & hi) { tenta(w); if (w === 0) break; } }
      else for (const w of vivas) if ((w & ~hi) === 0) tenta(w);
      for (const w of novas) vivas.push(w);
    }
    for (const w of vivas) B[w] = 0; B[0] = 0;
    return Math.max(best, alvo);
  };
  const resolve = (C, alvo) => { // devolve max(alvo, ω(G[C]))
    if ((++nos & 0x3FF) === 0 && agora() - t0 > TETO) throw new Estourou();
    const m = popB(C);
    if (m === 0) return Math.max(alvo, 0);
    if (m <= alvo) return alvo;
    if (m <= L) return folha(C, alvo);
    const ordem = [], cor = [], U = C.slice(); let c = 0; // coloração gulosa, vértices na ordem das cores
    for (let i0 = 0; i0 < nw; i0++) while (U[i0]) {
      c++; const Q = U.slice();
      for (let i = i0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; const a = adj[v]; for (let j = i; j < nw; j++) Q[j] &= ~a[j]; ordem.push(v); cor.push(c); }
    }
    if (c <= alvo) return alvo;
    let res = alvo; const sub = new Uint32Array(nw);
    if (crescente) {
      const antes = new Uint32Array(nw);
      for (let i = 0; i < ordem.length; i++) {
        const k = ordem[i], a = adj[k];
        if (cor[i] > res) { for (let j = 0; j < nw; j++) sub[j] = a[j] & antes[j]; const r = resolve(sub.slice(), res - 1); if (r + 1 > res) res = r + 1; }
        antes[k >>> 5] |= 1 << (k & 31);
      }
    } else {
      const P = C.slice();
      for (let i = ordem.length - 1; i >= 0; i--) {
        if (cor[i] <= res) break;
        const k = ordem[i], a = adj[k]; P[k >>> 5] &= ~(1 << (k & 31));
        for (let j = 0; j < nw; j++) sub[j] = a[j] & P[j];
        const r = resolve(sub.slice(), res - 1); if (r + 1 > res) res = r + 1;
      }
    }
    return res;
  };
  const C = new Uint32Array(nw); for (let v = 0; v < n; v++) C[v >>> 5] |= 1 << (v & 31);
  try { return { w: resolve(C, 0), nos, folhas }; } catch (e) { if (e instanceof Estourou) return { w: null, nos, folhas }; throw e; }
}
function bruto(g) { const { n } = g; let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let u = 0; u < n && ok; u++) if (T >> u & 1) for (let v = u + 1; v < n && ok; v++) if (T >> v & 1 && !liga(g, u, v)) ok = false; if (ok && pop(T) > best) best = pop(T); } return best; }
const VARIANTES = [["decrescente, L=0", 0, false], ["decrescente, L=12", 12, false], ["decrescente, L=20", 20, false], ["crescente, L=20", 20, true]];
let falhou = false;
for (const n of [8, 12, 14]) {
  const lista = [...Array(200).keys()].map(s => aleatorio(n, [0.3, 0.5, 0.8, 0.95][s % 4], s * 7919 + n));
  const ok = lista.every(g => { const b = bruto(g); return VARIANTES.every(([, L, c]) => dobraCores(g, L, c).w === b); });
  if (!ok) falhou = true;
  console.log(`200 grafos de ${n} vértices: as 4 variantes = força bruta → ${ok ? "sim" : "NÃO"}`);
}
{ const lista = [...Array(40).keys()].map(s => aleatorio(70, [0.3, 0.6, 0.8][s % 3], s * 104729 + 70));
  const ok = lista.every(g => { const r = ramificacao(g).w; return VARIANTES.every(([, L, c]) => dobraCores(g, L, c).w === r); });
  if (!ok) falhou = true;
  console.log(`40 grafos de 70 vértices: as 4 variantes = ramificação → ${ok ? "sim" : "NÃO"}`); }
console.log(`\nteto = ${TETO} ms; mesmos grafos de dobra-local.js; cada célula = ms (nós)`);
console.log("grafo          | ω   | ramificação MCQ        | " + VARIANTES.map(([nome]) => nome.padEnd(22)).join(" | "));
const casos = [];
for (const n of [100, 200]) for (const p of [0.5, 0.7, 0.9]) casos.push([n, p]);
casos.push([300, 0.5], [300, 0.7]);
for (const [n, p] of casos) {
  const g = aleatorio(n, p, 12345 + n), cel = [];
  let t = agora(); const r = ramificacao(g); cel.push(`${r.w === null ? "estourou" : (agora() - t).toFixed(1)} (${r.nos})`);
  const ws = [r.w];
  for (const [, L, c] of VARIANTES) { t = agora(); const d = dobraCores(g, L, c); cel.push(`${d.w === null ? "estourou" : (agora() - t).toFixed(1)} (${d.nos})`); ws.push(d.w); }
  const certos = ws.filter(x => x !== null), ok = certos.every(x => x === certos[0]);
  if (!ok) falhou = true;
  console.log(`${`G(${n}, ${p})`.padEnd(14)} | ${String(certos[0] ?? "?").padStart(3)} | ${cel.map(x => x.padEnd(22)).join(" | ")}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
