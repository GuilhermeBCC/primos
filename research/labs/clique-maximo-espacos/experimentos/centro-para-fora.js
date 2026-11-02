// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.centro-para-fora
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme (2026-11-02): "a solução é não sair do topo ou da base, mas do centro em direção ao topo e à base";
// e, como a linha de Pascal de um grafo com número ÍMPAR de vértices tem dois centros (5v: 1 5 10 10 5 1), dividir esse
// grafo em dois menores por uma aresta ausente {u,v} (G − u e G − v, cada um com n − 1 vértices, número par, um centro só).
// (O Guilherme escreveu "par"; a contagem acima, com K0, mostra que o centro duplo é do ímpar. Aplicado ao ímpar.)
// Leitura usada: a pergunta "existe clique com pelo menos k vértices?" (decisão D(k)) é feita primeiro na camada do
// centro, k = ⌈n/2⌉. Se sim, a resposta está acima e a busca sobe; se não, está abaixo e desce (busca binária em k).
// D(k) = ramificação MCQ com recorde inicial k − 1, que para no primeiro clique com k vértices.
// Mede: (1) quanto custa D(k) em cada camada k (onde fica o difícil); (2) o total de nós de cada estratégia:
//   MCQ          — otimização direta (linha de base)
//   centro       — busca binária em k começando em ⌈n/2⌉, intervalo [1, n]
//   centro-lim   — busca binária começando no centro do intervalo [clique guloso, cores gulosas]
//   centro-div   — n ímpar: divide por uma aresta ausente (vértice com mais ausentes e o vizinho ausente dele com mais
//                  ausentes) e faz "centro" em G − u e G − v; ω = o maior dos dois
// Uso: node centro-para-fora.js [teto_ms, padrão 20000]
const TETO = +(process.argv[2] || 20000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
class Estourou extends Error {}
class Achou extends Error {}
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
function mm(n) { const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i][j >>> 5] |= 1 << (j & 31); return { n, nw, adj }; }
const popB = P => { let c = 0; for (let i = 0; i < P.length; i++) c += pop(P[i]); return c; };
const cheio = g => { const C = new Uint32Array(g.nw); for (let v = 0; v < g.n; v++) C[v >>> 5] |= 1 << (v & 31); return C; };
const relogio = { t0: 0 };
// MCQ sobre o conjunto P; recorde inicial "piso"; se "alvo" é dado, para no primeiro clique com alvo vértices
function mcq(g, P0, piso, alvo, cont) {
  const { nw, adj } = g; let best = piso;
  const vazio = P => P.every(x => x === 0);
  const expande = (tam, P) => {
    if ((++cont.nos & 0x3FF) === 0 && agora() - relogio.t0 > TETO) throw new Estourou();
    if (vazio(P)) { if (tam > best) { best = tam; if (alvo && best >= alvo) throw new Achou(); } return; }
    const ordem = [], cor = [], U = P.slice(); let c = 0;
    while (!vazio(U)) { c++; const Q = U.slice(); for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & adj[v][j]; expande(tam + 1, N); P[v >>> 5] &= ~(1 << (v & 31)); }
  };
  try { expande(0, P0.slice()); return best; } catch (e) { if (e instanceof Achou) return best; throw e; }
}
const D = (g, P, k, cont) => mcq(g, P, k - 1, k, cont) >= k; // existe clique com ≥ k vértices dentro de P?
function binaria(g, P, lo, hi, inicio, cont) { // ω(G[P]) sabendo lo ≤ ω ≤ hi; primeira pergunta em "inicio"
  let k = Math.min(Math.max(inicio, lo + 1), hi);
  while (lo < hi) { if (D(g, P, k, cont)) lo = k; else hi = k - 1; k = Math.ceil((lo + hi + 1) / 2); }
  return lo;
}
function guloso(g, P) { const { nw, adj } = g; let best = 0; for (let i = 0; i < nw; i++) { let x = P[i]; while (x) { const b = x & -x; x ^= b; const s = i * 32 + 31 - Math.clz32(b); const Q = new Uint32Array(nw); for (let j = 0; j < nw; j++) Q[j] = P[j] & adj[s][j]; let t = 1; while (popB(Q)) { let m = -1, mg = -1; for (let a = 0; a < nw; a++) { let y = Q[a]; while (y) { const c = y & -y; y ^= c; const v = a * 32 + 31 - Math.clz32(c); let d = 0; for (let j = 0; j < nw; j++) d += pop(adj[v][j] & Q[j]); if (d > mg) { mg = d; m = v; } } } t++; for (let j = 0; j < nw; j++) Q[j] &= adj[m][j]; } if (t > best) best = t; } } return best; }
function cores(g, P) { const { nw, adj } = g, U = P.slice(); let c = 0; while (popB(U)) { c++; const Q = U.slice(); for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; } } return c; }
const ESTRATEGIAS = {
  "MCQ": g => { const c = { nos: 0 }; return { w: mcq(g, cheio(g), 0, 0, c), nos: c.nos }; },
  "centro": g => { const c = { nos: 0 }; return { w: binaria(g, cheio(g), 0, g.n, Math.ceil(g.n / 2), c), nos: c.nos }; },
  "centro-lim": g => { const c = { nos: 0 }, P = cheio(g), lo = guloso(g, P), hi = cores(g, P); return { w: binaria(g, P, lo, hi, Math.ceil((lo + hi) / 2), c), nos: c.nos }; },
  "centro-div": g => {
    const c = { nos: 0 }, P = cheio(g);
    if (g.n % 2 === 0) return { w: binaria(g, P, 0, g.n, g.n / 2, c), nos: c.nos };
    const aus = v => { let m = 0; for (let j = 0; j < g.nw; j++) m += pop(P[j] & ~g.adj[v][j]); return m - 1; };
    let u = -1, mu = -1; for (let v = 0; v < g.n; v++) { const m = aus(v); if (m > mu) { mu = m; u = v; } }
    if (mu <= 0) return { w: g.n, nos: 0 };
    let w = -1, mw = -1; for (let v = 0; v < g.n; v++) if (v !== u && !((g.adj[u][v >>> 5] >>> (v & 31)) & 1)) { const m = aus(v); if (m > mw) { mw = m; w = v; } }
    const semU = P.slice(); semU[u >>> 5] &= ~(1 << (u & 31));
    const semW = P.slice(); semW[w >>> 5] &= ~(1 << (w & 31));
    const m = (g.n - 1) / 2;
    const a = binaria(g, semU, 0, g.n - 1, m, c);
    const b = binaria(g, semW, a, g.n - 1, Math.max(m, a + 1), c); // o segundo já sabe que ω ≥ a
    return { w: Math.max(a, b), nos: c.nos };
  },
};
let falhou = false;
{ // correção
  let ok = true;
  for (const n of [15, 16, 25, 26]) for (let s = 0; s < 40; s++) { const g = aleatorio(n, [0.3, 0.6, 0.8, 0.95][s % 4], s * 7919 + n); relogio.t0 = agora(); const ws = Object.values(ESTRATEGIAS).map(f => f(g).w); if (!ws.every(x => x === ws[0])) ok = false; }
  if (!ok) falhou = true;
  console.log(`160 grafos de 15, 16, 25 e 26 vértices: as 4 estratégias dão o mesmo ω → ${ok ? "sim" : "NÃO"}`);
}
// (1) custo de D(k) por camada
console.log(`\n(1) custo, em nós, de responder "existe clique com ≥ k vértices?" em cada camada k (centro = ⌈n/2⌉)`);
for (const [nome, g] of [["G(51, 0.5)", aleatorio(51, 0.5, 999)], ["G(51, 0.9)", aleatorio(51, 0.9, 999)], ["G(100, 0.7)", aleatorio(100, 0.7, 999)]]) {
  relogio.t0 = agora(); const w = mcq(g, cheio(g), 0, 0, { nos: 0 }), ks = [];
  for (let k = Math.max(2, w - 4); k <= w + 3; k++) ks.push(k);
  const centro = Math.ceil(g.n / 2); if (!ks.includes(centro)) ks.push(centro);
  const lin = ks.map(k => { const c = { nos: 0 }; relogio.t0 = agora(); let r; try { r = D(g, cheio(g), k, c) ? "sim" : "não"; } catch (e) { r = "estourou"; } return `K${k}${k === centro ? "(centro)" : ""}:${r},${c.nos}`; });
  console.log(`${nome} ω=${w}: ${lin.join("  ")}`);
}
// (2) estratégias
console.log(`\n(2) total de nós (e ms); teto ${TETO} ms por estratégia`);
console.log("grafo          | n   | ω   | " + Object.keys(ESTRATEGIAS).map(k => k.padEnd(20)).join(" | "));
const casos = [];
for (const n of [50, 51, 100, 101]) for (const p of [0.5, 0.7, 0.9]) casos.push([`G(${n}, ${p})`, aleatorio(n, p, 2026 + n)]);
casos.push(["Moon–Moser 60", mm(60)], ["Moon–Moser 63", mm(63)]);
for (const [nome, g] of casos) {
  const cel = [], ws = [];
  for (const f of Object.values(ESTRATEGIAS)) { relogio.t0 = agora(); try { const r = f(g); ws.push(r.w); cel.push(`${r.nos} (${(agora() - relogio.t0).toFixed(1)} ms)`); } catch (e) { if (!(e instanceof Estourou)) throw e; cel.push("estourou"); } }
  const ok = ws.every(x => x === ws[0]); if (!ok) falhou = true;
  console.log(`${nome.padEnd(14)} | ${String(g.n).padStart(3)} | ${String(ws[0] ?? "?").padStart(3)} | ${cel.map(x => x.padEnd(20)).join(" | ")}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
