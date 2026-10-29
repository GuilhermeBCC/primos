// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.experimento-visao-local
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Experimento (ideia do Guilherme): pega uma aresta uv ao acaso e só olha as arestas que tocam u ou v.
// Pergunta: dá para saber m(uv) = maior clique que contém uv?
//
// Parte 1 (sem números): a visão local mostra A = vizinhos comuns de u e v, mas não as arestas DENTRO de A.
//   - limites: 2 + (A não vazio) <= m(uv) <= 2 + |A|
//   - gêmeo: copia o grafo, troca só arestas dentro de A (A vazio por dentro / A completo). A visão local
//     é idêntica, mas m(uv) muda -> nenhuma regra que use só a visão local acerta os dois.
// Parte 2 (com números + mod): cada vértice x recebe um primo p_x e o rótulo L_x = produto dos primos de
//   N[x] (ele e os vizinhos). Lendo os rótulos dos vizinhos (que chegam pelas arestas de u e v),
//   y ~ x  <=>  L_x mod p_y == 0. Isso recupera as arestas dentro de A. Depois ainda é preciso achar o
//   maior clique em A: contamos os passos dessa busca.
const SEED = +(process.argv[2] || 1), AMOSTRAS = +(process.argv[3] || 300);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const primes = []; for (let k = 2; primes.length < 40; k++) if (primes.every(p => k % p)) primes.push(k);
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const bits = x => { const o = []; while (x) { const v = 31 - Math.clz32(x & -x); x &= x - 1; o.push(v); } return o; };
function maxClique(adj, mask) {
  let best = 0, nos = 0;
  (function rec(cand, s) { nos++; if (s > best) best = s; if (s + pop(cand) <= best) return;
    while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; rec(cand & adj[v], s + 1); } })(mask, 0);
  return { best, nos };
}
console.log("n | p | amostras | media_|A| | determinado_pela_visao_local | gemeo_com_m_diferente | m_vazio..m_cheio(media) | erros_mod | media_ops_mod | media_nos_busca | max_nos_busca");
for (const [n, p] of [[10, 0.5], [16, 0.5], [22, 0.5], [30, 0.5], [30, 0.8]]) {
  let somaA = 0, det = 0, gemeo = 0, errosMod = 0, ops = 0, nos = 0, maxNos = 0, sV = 0, sC = 0;
  for (let t = 0; t < AMOSTRAS; t++) {
    const adj = Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
    const edges = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (adj[i] >> j & 1) edges.push([i, j]);
    if (!edges.length) { t--; continue; }
    const [u, v] = edges[Math.floor(r() * edges.length)];
    const A = adj[u] & adj[v], a = pop(A);
    const real = 2 + maxClique(adj, A).best;
    somaA += a;
    if ((a > 0 ? 3 : 2) === 2 + a) det++;
    // gêmeos: mesma visão local, interior de A trocado
    const vazio = adj.slice(), cheio = adj.slice();
    for (const x of bits(A)) { vazio[x] &= ~A; cheio[x] |= A & ~(1 << x); }
    const mV = 2 + maxClique(vazio, A).best, mC = 2 + maxClique(cheio, A).best;
    sV += mV; sC += mC;
    if (mV !== mC) gemeo++;
    // rótulos com primos e mod
    const L = Array.from({ length: n }, (_, x) => bits(adj[x] | 1 << x).reduce((acc, y) => acc * BigInt(primes[y]), 1n));
    const rec = Array(n).fill(0); let k = 0;
    const As = bits(A);
    for (const x of As) for (const y of As) if (x < y) { k++; if (L[x] % BigInt(primes[y]) === 0n) { rec[x] |= 1 << y; rec[y] |= 1 << x; } }
    const busca = maxClique(rec, A);
    if (2 + busca.best !== real) errosMod++;
    ops += k; nos += busca.nos; maxNos = Math.max(maxNos, busca.nos);
  }
  const f = x => (x / AMOSTRAS).toFixed(2), pc = x => (100 * x / AMOSTRAS).toFixed(1) + "%";
  console.log(`${n} | ${p} | ${AMOSTRAS} | ${f(somaA)} | ${pc(det)} | ${pc(gemeo)} | ${f(sV)}..${f(sC)} | ${errosMod} | ${f(ops)} | ${f(nos)} | ${maxNos}`);
}
