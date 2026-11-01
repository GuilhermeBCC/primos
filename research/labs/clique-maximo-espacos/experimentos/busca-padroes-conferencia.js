// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.busca-padroes-conferencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pedido do Guilherme (2026-11-01): buscar padrões gerais que diminuam a conferência de arestas na busca do clique
// máximo. "Conferência" aqui = uma consulta "u e v são vizinhos?" (adjQ), contada uma a uma.
//
// Parte 1 — busca de padrões. Em grafos pequenos (n = 8 a 12, chance de aresta p = 0,3 a 0,9), acha todos os
// cliques máximos por força bruta e confere, vértice por vértice, regras candidatas que NÃO usam ω. Cada regra
// imprime em quantos casos se aplicou e em quantos falhou. Regra com falha está refutada; regra sem falha só passou
// nesta amostra (a prova curta de cada uma, quando existe, está no comentário dela).
// Parte 2 — economia. Em grafos de 20 a 30 vértices, conta conferências e nós de quatro buscas exatas:
//   C       = sem v / com v, só vizinhos, corte por contagem (tam + |P| ≤ melhor);
//   C+red   = C depois de reduzir o grafo pelas regras que passaram na parte 1 (o custo da redução é contado);
//   D       = C com corte por cores gulosas (as conferências da coloração são contadas);
//   D+red   = D depois da mesma redução.
// As quatro têm de dar o mesmo ω; se não derem, o script falha.
// Uso: node busca-padroes-conferencia.js [amostras_por_caso]   (padrão 1500)
const AMOSTRAS = +(process.argv[2] || 1500);
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const baixo = x => 31 - Math.clz32(x & -x);
const bits = x => { const o = []; for (let r = x; r; r &= r - 1) o.push(baixo(r)); return o; };
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const moonMoser = m => [...Array(3 * m).keys()].map(v => [...Array(3 * m).keys()].reduce((a, u) => (Math.floor(u / 3) !== Math.floor(v / 3) ? a | (1 << u) : a), 0));
function plantado(n, p, k, semente) { const adj = aleatorio(n, p, semente), K = (1 << k) - 1; for (let i = 0; i < k; i++) adj[i] |= K & ~(1 << i); return adj; }

// ---------- Parte 1 ----------
function maximos(n, adj) { // ω, OR e AND dos cliques máximos
  const ok = new Uint8Array(1 << n); ok[0] = 1; let w = 0, algum = 0, todos = 0;
  for (let S = 1; S < 1 << n; S++) { const v = baixo(S), r = S & (S - 1); if (ok[r] && (adj[v] & r) === r) { ok[S] = 1; const k = pop(S); if (k > w) { w = k; algum = todos = S; } else if (k === w) { algum |= S; todos &= S; } } }
  return { w, algum, todos };
}
const regras = [
  { nome: "P1 vizinho de todos está em todo clique máximo", prova: "se K máximo não tem u, K+u ainda é clique: contradição",
    testa: (n, adj, M, u) => adj[u] === (((1 << n) - 1) & ~(1 << u)) ? [true, (M.todos >> u & 1) === 1] : [false] },
  { nome: "P2 falta só uma aresta {u,w}: algum clique máximo tem u", prova: "K máximo sem u tem w (senão K+u); K−w+u é clique do mesmo tamanho",
    testa: (n, adj, M, u) => pop(((1 << n) - 1) & ~(1 << u) & ~adj[u]) === 1 ? [true, (M.algum >> u & 1) === 1] : [false] },
  { nome: "P3 dominado: u,w sem aresta e N(u) ⊆ N(w): algum clique máximo evita u", prova: "K máximo com u não tem w; K−u ⊆ N(u) ⊆ N(w), então K−u+w é clique",
    testa: (n, adj, M, u) => { for (let w = 0; w < n; w++) if (w !== u && !(adj[u] >> w & 1) && (adj[u] & ~adj[w]) === 0) return [true, (M.todos >> u & 1) === 0]; return [false]; } },
  { nome: "P4 amarrado: u~w e N(u)−w ⊆ N(w): todo clique máximo com u tem w", prova: "K máximo com u e sem w: K−u ⊆ N(u)−w ⊆ N(w), então K+w é clique maior",
    testa: (n, adj, M, u, todosK) => { for (let w = 0; w < n; w++) if (w !== u && (adj[u] >> w & 1) && (adj[u] & ~(1 << w) & ~adj[w]) === 0) return [true, todosK.every(K => !(K >> u & 1) || (K >> w & 1))]; return [false]; } },
  { nome: "P5 (controle) o vértice de maior grau está em algum clique máximo", prova: "sem prova; candidata a ser refutada",
    testa: (n, adj, M, u) => { const g = adj.map(pop), mx = Math.max(...g); return g[u] === mx && g.indexOf(mx) === u ? [true, (M.algum >> u & 1) === 1] : [false]; } },
  { nome: "P6 (controle) o vértice em mais triângulos está em algum clique máximo", prova: "sem prova; candidata a ser refutada",
    testa: (n, adj, M, u) => { const t = adj.map((a, v) => bits(a).reduce((s, x) => s + pop(a & adj[x]), 0) / 2), mx = Math.max(...t); return t[u] === mx && t.indexOf(mx) === u ? [true, (M.algum >> u & 1) === 1] : [false]; } },
  { nome: "P7 (controle) o vértice de menor grau fica fora de todo clique máximo", prova: "sem prova; candidata a ser refutada",
    testa: (n, adj, M, u) => { const g = adj.map(pop), mn = Math.min(...g); return g[u] === mn && g.indexOf(mn) === u ? [true, (M.algum >> u & 1) === 0] : [false]; } },
];
function todosMaximos(n, adj, w) { const o = []; (function rec(P, K, k) { if (k === w) { o.push(K); return; } if (k + pop(P) < w) return; for (let r = P; r; r &= r - 1) { const v = baixo(r); rec(P & adj[v] & ~((1 << (v + 1)) - 1), K | 1 << v, k + 1); } })((1 << n) - 1, 0, 0); return o; }
const conta = regras.map(() => ({ aplicou: 0, falhou: 0, exemplo: null }));
let grafos = 0;
for (const n of [8, 9, 10, 11, 12]) for (const p of [0.3, 0.5, 0.7, 0.9]) for (let k = 1; k <= AMOSTRAS; k++) {
  const adj = aleatorio(n, p, k * 104729 + n * 31 + Math.round(p * 10)), M = maximos(n, adj), lista = todosMaximos(n, adj, M.w); grafos++;
  for (let u = 0; u < n; u++) regras.forEach((R, i) => { const [ap, ok] = R.testa(n, adj, M, u, lista); if (ap) { conta[i].aplicou++; if (!ok) { conta[i].falhou++; conta[i].exemplo ||= `n=${n} p=${p} semente ${k} vértice ${u + 1}`; } } });
}
console.log(`Parte 1 — ${grafos} grafos (n = 8 a 12; p = 0,3 0,5 0,7 0,9; ${AMOSTRAS} por caso), regra por vértice`);
regras.forEach((R, i) => console.log(`  ${R.nome}\n     aplicou ${conta[i].aplicou} vezes, falhou ${conta[i].falhou}${conta[i].falhou ? ` (primeira falha: ${conta[i].exemplo})` : ""} — ${R.prova}`));

// ---------- Parte 2 ----------
let Q = 0;
const viz = (adj, u, v) => { Q++; return (adj[u] >> v & 1) === 1; };
function coresQ(adj, P) { const cls = []; for (const v of bits(P)) { let c = 0; for (; c < cls.length; c++) { let bate = false; for (const x of bits(cls[c])) if (viz(adj, v, x)) { bate = true; break; } if (!bate) break; } if (c === cls.length) cls.push(0); cls[c] |= 1 << v; } return cls.length; }
function busca(adj, P0, tam0, melhor0, comCores) {
  let melhor = melhor0, nos = 0;
  (function rec(P, tam) {
    nos++;
    if (!P) { if (tam > melhor) melhor = tam; return; }
    if (tam + pop(P) <= melhor) return;
    if (comCores && tam + coresQ(adj, P) <= melhor) return;
    const v = baixo(P), sem = P & ~(1 << v); let Pv = 0;
    for (const w of bits(sem)) if (viz(adj, v, w)) Pv |= 1 << w;
    rec(Pv, tam + 1); rec(sem, tam);
  })(P0, tam0);
  return { w: melhor, nos };
}
// redução pelas regras que passaram: núcleo (grau < L não entra em clique maior que L), P1 (vizinho de todos entra),
// P3 (dominado sai). Tudo por consulta contada.
function reduz(n, adj) {
  let P = (1 << n) - 1, fixos = 0;
  const g = Array(n).fill(0);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (viz(adj, u, v)) { g[u]++; g[v]++; }
  let K = 0; // clique guloso, do maior grau para o menor
  for (const v of [...Array(n).keys()].sort((a, b) => g[b] - g[a])) if (bits(K).every(x => viz(adj, v, x))) K |= 1 << v;
  const L = pop(K);
  for (let mudou = true; mudou;) {
    mudou = false;
    for (const u of bits(P)) {
      if (!(P >> u & 1)) continue;
      if (g[u] + fixos < L) { P &= ~(1 << u); for (const w of bits(P)) if (viz(adj, u, w)) g[w]--; mudou = true; continue; }
      if (g[u] === pop(P) - 1) { P &= ~(1 << u); fixos++; for (const w of bits(P)) g[w]--; mudou = true; continue; }
      for (const w of bits(P & ~(1 << u))) {
        if (viz(adj, u, w)) continue;
        let dom = true; for (const x of bits(P & ~(1 << u) & ~(1 << w))) if (viz(adj, u, x) && !viz(adj, w, x)) { dom = false; break; }
        if (dom) { P &= ~(1 << u); for (const x of bits(P)) if (viz(adj, u, x)) g[x]--; mudou = true; break; }
      }
    }
  }
  return { P, fixos, L, restam: pop(P) };
}
function mede(n, adj) {
  const r = {};
  for (const [nome, cores, red] of [["C", false, false], ["C+red", false, true], ["D", true, false], ["D+red", true, true]]) {
    Q = 0; let qRed = 0, R = null, s;
    if (red) { R = reduz(n, adj); qRed = Q; s = busca(adj, R.P, R.fixos, R.L, cores); }
    else s = busca(adj, (1 << n) - 1, 0, 0, cores);
    r[nome] = { w: s.w, nos: s.nos, q: Q, qRed, restam: R ? R.restam : n, fixos: R ? R.fixos : 0 };
  }
  return r;
}
let falhou = conta.slice(0, 4).some(c => c.falhou > 0);
const familias = [];
for (const p of [0.3, 0.5, 0.7, 0.9]) familias.push([`G(30,${p})`, 30, k => aleatorio(30, p, k * 7919 + 30)]);
familias.push(["G(30,0.5)+K12 plantado", 30, k => plantado(30, 0.5, 12, k * 7919 + 30)]);
familias.push(["Moon–Moser n=27", 27, () => moonMoser(9)]);
familias.push(["G(20,0.95)", 20, k => aleatorio(20, 0.95, k * 7919 + 20)]);
console.log(`\nParte 2 — conferências de aresta (consultas "u~v?") e nós, média de 3 sementes (Moon–Moser: 1 grafo)`);
console.log("família                  | ω        | C: nós / conf.     | C+red: sobra fixos | red. conf. + busca conf. = total / nós | D: nós / conf.     | D+red: total / nós");
for (const [nome, n, gera] of familias) {
  const sem = nome.startsWith("Moon") ? [1] : [1, 2, 3], soma = {}, om = [];
  for (const k of sem) {
    const r = mede(n, gera(k)); om.push(r.C.w);
    if (Object.values(r).some(x => x.w !== r.C.w)) falhou = true;
    for (const [a, x] of Object.entries(r)) { soma[a] ||= { nos: 0, q: 0, qRed: 0, restam: 0, fixos: 0 }; for (const c of ["nos", "q", "qRed", "restam", "fixos"]) soma[a][c] += x[c] / sem.length; }
  }
  const f = x => Math.round(x).toString();
  console.log(`${nome.padEnd(24)} | ${om.join(" ").padEnd(8)} | ${(f(soma.C.nos) + " / " + f(soma.C.q)).padEnd(18)} | ${(f(soma["C+red"].restam) + " " + f(soma["C+red"].fixos)).padEnd(18)} | ${(f(soma["C+red"].qRed) + " + " + f(soma["C+red"].q - soma["C+red"].qRed) + " = " + f(soma["C+red"].q) + " / " + f(soma["C+red"].nos)).padEnd(38)} | ${(f(soma.D.nos) + " / " + f(soma.D.q)).padEnd(18)} | ${f(soma["D+red"].q)} / ${f(soma["D+red"].nos)}`);
}
console.log(falhou ? "\nFALHOU (regra com prova falhou, ou buscas deram ω diferentes)" : "\nPASSOU (P1–P4 sem falha; as quatro buscas deram o mesmo ω em todos)");
process.exit(falhou ? 1 : 0);
