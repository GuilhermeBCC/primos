// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arestas-ordenadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Proposta do Guilherme (2026-11-02): "ordenar por aresta de maior conectividade; ao encontrar um clique, excluir todos
// os de mesmo tamanho e os menores da lista de verificação".
// Conectividade da aresta uv = |N(u) ∩ N(v)| (vizinhos comuns = triângulos que passam por ela). Um clique que contém uv
// tem no máximo 2 + |N(u) ∩ N(v)| vértices (limite).
//   1. ordena as arestas da maior conectividade para a menor;
//   2. pega a próxima aresta; se 2 + conectividade ≤ recorde, PARA: nenhuma aresta que falta pode dar clique maior
//      (é o "excluir os de mesmo tamanho e os menores");
//   3. senão, procura o maior clique que contém uv dentro de N(u) ∩ N(v) (busca com cores, só aceita > recorde);
//   4. tira a aresta uv do grafo: todo clique que a contém já foi visto, então nenhum clique é visto duas vezes.
// Variante "atualizada": ao pegar uma aresta, recalcula a conectividade no grafo que sobrou (arestas já tiradas baixam
// o número); se baixou, ela volta para a fila com o valor novo. O limite fica mais justo.
// Compara com a ramificação MCQ (por vértice) das §17–§19.
// Uso: node arestas-ordenadas.js [teto_ms, padrão 30000]
const TETO = +(process.argv[2] || 30000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
class Estourou extends Error {}
function aleatorio(n, p, semente) { // idêntico ao de dobra-local.js
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
const liga = (g, u, v) => (g.adj[u][v >>> 5] >>> (v & 31)) & 1;
const ligar = (g, u, v) => { g.adj[u][v >>> 5] |= 1 << (v & 31); g.adj[v][u >>> 5] |= 1 << (u & 31); };
function planta(g, k, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const vs = new Set(); while (vs.size < k) vs.add(Math.floor(rnd() * g.n)); const a = [...vs]; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) ligar(g, a[i], a[j]); return g; }
function moonMoser(n) { const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)), g = { n, nw, adj }; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) ligar(g, i, j); return g; }
// busca com cores (MCQ) a partir de um conjunto P, com tamanho inicial "tam"; atualiza o recorde em ctx.best
function expandeMCQ(adj, nw, tam, P, ctx) {
  if ((++ctx.nos & 0x3FF) === 0 && agora() - ctx.t0 > TETO) throw new Estourou();
  let vazio = true; for (let i = 0; i < nw; i++) if (P[i]) { vazio = false; break; }
  if (vazio) { if (tam > ctx.best) ctx.best = tam; return; }
  const ordem = [], cor = [], U = P.slice(); let c = 0;
  for (let i0 = 0; i0 < nw; i0++) while (U[i0]) {
    c++; const Q = U.slice();
    for (let i = i0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; const a = adj[v]; for (let j = i; j < nw; j++) Q[j] &= ~a[j]; ordem.push(v); cor.push(c); }
  }
  for (let i = ordem.length - 1; i >= 0; i--) {
    if (tam + cor[i] <= ctx.best) return;
    const v = ordem[i], a = adj[v], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & a[j];
    expandeMCQ(adj, nw, tam + 1, N, ctx); P[v >>> 5] &= ~(1 << (v & 31));
  }
}
function ramificacao(g) {
  const ctx = { best: 0, nos: 0, t0: agora() }, P = new Uint32Array(g.nw); for (let v = 0; v < g.n; v++) P[v >>> 5] |= 1 << (v & 31);
  try { expandeMCQ(g.adj, g.nw, 0, P, ctx); return { w: ctx.best, nos: ctx.nos }; } catch (e) { if (e instanceof Estourou) return { w: null, nos: ctx.nos }; throw e; }
}
function arestasOrdenadas(g0, atualizada) {
  const { n, nw } = g0, adj = g0.adj.map(a => a.slice()), ctx = { best: 0, nos: 0, t0: agora() };
  const comum = (u, v) => { let c = 0; for (let j = 0; j < nw; j++) c += pop(adj[u][j] & adj[v][j]); return c; };
  // fila de prioridade (heap de máximo) por conectividade
  const H = []; const sobe = i => { while (i) { const p = (i - 1) >> 1; if (H[p][0] >= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } };
  const desce = i => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < H.length && H[l][0] > H[m][0]) m = l; if (r < H.length && H[r][0] > H[m][0]) m = r; if (m === i) return; [H[m], H[i]] = [H[i], H[m]]; i = m; } };
  const poe = x => { H.push(x); sobe(H.length - 1); }, tira = () => { const t = H[0], u = H.pop(); if (H.length) { H[0] = u; desce(0); } return t; };
  let arestas = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (liga(g0, u, v)) { arestas++; poe([comum(u, v), u, v]); }
  if (arestas) ctx.best = 2; else ctx.best = n ? 1 : 0;
  let examinadas = 0, buscadas = 0, reinseridas = 0;
  try {
    while (H.length) {
      if (2 + H[0][0] <= ctx.best) break; // as que sobraram não podem passar o recorde: saem da lista
      const [c, u, v] = tira(); examinadas++;
      if (atualizada) { const c2 = comum(u, v); if (c2 < c) { reinseridas++; poe([c2, u, v]); continue; } }
      buscadas++;
      const P = new Uint32Array(nw); for (let j = 0; j < nw; j++) P[j] = adj[u][j] & adj[v][j];
      expandeMCQ(adj, nw, 2, P, ctx);
      adj[u][v >>> 5] &= ~(1 << (v & 31)); adj[v][u >>> 5] &= ~(1 << (u & 31)); // tira a aresta: seus cliques já foram vistos
    }
  } catch (e) { if (e instanceof Estourou) return { w: null, nos: ctx.nos, arestas, examinadas, buscadas, reinseridas }; throw e; }
  return { w: ctx.best, nos: ctx.nos, arestas, examinadas, buscadas, reinseridas };
}
function bruto(g) { const { n } = g; let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let u = 0; u < n && ok; u++) if (T >> u & 1) for (let v = u + 1; v < n && ok; v++) if (T >> v & 1 && !liga(g, u, v)) ok = false; if (ok && pop(T) > best) best = pop(T); } return best; }
let falhou = false;
for (const n of [6, 9, 12, 14]) {
  const lista = [...Array(300).keys()].map(s => aleatorio(n, [0.1, 0.3, 0.5, 0.8, 0.95][s % 5], s * 7919 + n));
  const ok = lista.every(g => { const b = bruto(g); return arestasOrdenadas(g, false).w === b && arestasOrdenadas(g, true).w === b; });
  if (!ok) falhou = true;
  console.log(`300 grafos de ${n} vértices: arestas ordenadas (fixa e atualizada) = força bruta → ${ok ? "sim" : "NÃO"}`);
}
{ const lista = [...Array(40).keys()].map(s => aleatorio(70, [0.3, 0.6, 0.8][s % 3], s * 104729 + 70));
  const ok = lista.every(g => { const r = ramificacao(g).w; return arestasOrdenadas(g, false).w === r && arestasOrdenadas(g, true).w === r; });
  if (!ok) falhou = true;
  console.log(`40 grafos de 70 vértices: = ramificação → ${ok ? "sim" : "NÃO"}`); }
console.log(`\nteto = ${TETO} ms por método. "olhadas" = arestas tiradas da fila antes de parar; "buscas" = arestas que abriram busca`);
console.log("grafo                  | ω   | arestas | olhadas (fixa) | nós (fixa) | ms (fixa)  | olhadas (atual.) | buscas (atual.) | nós (atual.) | ms (atual.) | nós ramif. | ms ramif.");
const casos = [];
for (const n of [100, 200]) for (const p of [0.5, 0.7, 0.9]) casos.push([`G(${n}, ${p})`, aleatorio(n, p, 12345 + n)]);
casos.push(["G(300, 0.5)", aleatorio(300, 0.5, 12345 + 300)], ["G(300, 0.7)", aleatorio(300, 0.7, 12345 + 300)]);
casos.push(["G(200, 0.5) + K20", planta(aleatorio(200, 0.5, 12345 + 200), 20, 777)], ["G(300, 0.7) + K40", planta(aleatorio(300, 0.7, 12345 + 300), 40, 777)]);
casos.push(["Moon–Moser 60", moonMoser(60)]);
const fmt = (r, ms) => (r.w === null ? "estourou" : ms.toFixed(1));
for (const [nome, g] of casos) {
  let t = agora(); const f = arestasOrdenadas(g, false); const tf = agora() - t;
  t = agora(); const a = arestasOrdenadas(g, true); const ta = agora() - t;
  t = agora(); const r = ramificacao(g); const tr = agora() - t;
  const ws = [f.w, a.w, r.w].filter(x => x !== null), ok = ws.every(x => x === ws[0]);
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(22)} | ${String(ws[0] ?? "?").padStart(3)} | ${String(f.arestas).padStart(7)} | ${String(f.examinadas).padStart(14)} | ${String(f.nos).padStart(10)} | ${fmt(f, tf).padStart(10)} | ${String(a.examinadas).padStart(16)} | ${String(a.buscadas).padStart(15)} | ${String(a.nos).padStart(12)} | ${fmt(a, ta).padStart(11)} | ${String(r.nos).padStart(10)} | ${fmt(r, tr).padStart(9)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
