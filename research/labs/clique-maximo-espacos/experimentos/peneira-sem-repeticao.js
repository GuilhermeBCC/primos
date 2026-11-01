// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.peneira-sem-repeticao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pedido do Guilherme (2026-11-01): "procure uma forma de melhorar a peneira, se tivermos uma forma de diminuir ou zerar
// as repetições". Na peneira de peneira-bits-cliques.js um subconjunto com várias arestas ausentes é apagado várias vezes.
// Peneira por dobra (sem repetição): em vez de APAGAR, CONSTRÓI o vetor de bits um vértice por vez.
//   B_0 = {conjunto vazio}.  Ao chegar o vértice k:  B_{k+1} = B_k  ∪  { T ∪ {k} : T em B_k e T ⊆ N(k) }.
//   Prova curta: T ∪ {k} é clique ⟺ T é clique e todo vértice de T é vizinho de k.
// Cada palavra do vetor é ESCRITA no máximo uma vez (o destino w + 2^(k−5) é diferente para cada k e cada w), e só se
// escrevem as palavras cujo número é subconjunto dos vizinhos de k já vistos: o trabalho é Σ_k 2^(vizinhos anteriores de k
// acima do vértice 5), não (arestas ausentes) × 2^(n−2).
// Ordem dos vértices: natural, ou por degenerescência (tira sempre o de menor grau; o último tirado vira o vértice 0),
// que deixa cada vértice com poucos vizinhos anteriores.
// Uso: node peneira-sem-repeticao.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const SUPER = new Uint32Array(32), SUB = new Uint32Array(32), CAMADA = new Uint32Array(6);
for (let s = 0; s < 32; s++) { let a = 0, b = 0; for (let t = 0; t < 32; t++) { if ((t & s) === s) a |= 1 << t; if ((t & ~s) === 0) b |= 1 << t; } SUPER[s] = a >>> 0; SUB[s] = b >>> 0; }
for (let t = 0; t < 32; t++) CAMADA[pop(t)] |= 1 << t;
const maiorNaPalavra = x => { for (let k = 5; k >= 0; k--) if (x & CAMADA[k]) return k; return -1; };
function peneiraAntiga(n, adj) { // a de peneira-bits-cliques.js; conta bits apagados (com repetição)
  const W = 2 ** (n - 5), B = new Uint32Array(W).fill(0xFFFFFFFF); let ops = 0, apagados = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(adj[u] >> v & 1)) {
    const S = (1 << u) | (1 << v), m = ~SUPER[S & 31], hi = S >>> 5;
    for (let w = hi; w < W; w = (w + 1) | hi) { B[w] &= m; ops++; }
    apagados += 2 ** (n - 2);
  }
  let best = 0, vivos = 0;
  for (let w = 0; w < W; w++) { ops++; const x = B[w]; if (!x) continue; vivos += pop(x); const k = pop(w) + maiorNaPalavra(x); if (k > best) best = k; }
  return { w: best, ops, apagados, distintos: 2 ** n - vivos };
}
function reordena(n, adj) { // degenerescência
  const vivo = Array(n).fill(true), grau = adj.map(a => pop(a)), tirados = [];
  for (let i = 0; i < n; i++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v; vivo[m] = false; tirados.push(m); for (let v = 0; v < n; v++) if (vivo[v] && adj[m] >> v & 1) grau[v]--; }
  const novo = Array(n); tirados.forEach((v, i) => (novo[v] = n - 1 - i));
  const r = Array(n).fill(0); for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) if (adj[v] >> u & 1) r[novo[v]] |= 1 << novo[u];
  return r;
}
function peneiraDobra(n, adj) {
  const W = 2 ** Math.max(0, n - 5), B = new Uint32Array(W); let ops = 0, best = 0;
  let w0 = 1; // palavra 0, vértices 0..4: começa só com o vazio
  for (let k = 0; k < Math.min(n, 5); k++) { const A = adj[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) novo |= 1 << (t | 1 << k); w0 |= novo; ops++; }
  B[0] = w0 >>> 0; best = maiorNaPalavra(B[0] | 0);
  for (let k = 5; k < n; k++) {
    const A = adj[k] & ((1 << k) - 1), lo = SUB[A & 31], hi = A >>> 5, off = 1 << (k - 5);
    for (let w = hi; ; w = (w - 1) & hi) { // todos os subconjuntos de hi
      const x = B[w] & lo; ops++;
      if (x) { B[w + off] = x; const c = pop(w + off) + maiorNaPalavra(x); if (c > best) best = c; }
      if (w === 0) break;
    }
  }
  return { w: best, ops };
}
function ramificacao(n, adj) {
  let best = 0, ops = 0;
  const expande = (tam, P) => {
    ops++; if (!P) { if (tam > best) best = tam; return; }
    const ordem = [], cor = []; let U = P, c = 0;
    while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, (1 << n) - 1);
  return { w: best, ops };
}
function bruto(n, adj) { let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let v = 0; v < n && ok; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok && pop(T) > best) best = pop(T); } return best; }
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
let falhou = false;
// 1) correção (a dobra também conta as cliques por camada; confere o máximo e, em 5 vértices, o vetor inteiro)
const g5 = [...Array(1024).keys()].map(g => { const adj = Array(5).fill(0); let e = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++, e++) if (g >> e & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; });
const vetor5 = adj => { let x = 0; for (let T = 0; T < 32; T++) { let ok = true; for (let v = 0; v < 5; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok) x |= 1 << T; } return x >>> 0; };
const ok5 = g5.every(adj => { const W = new Uint32Array(1); let w0 = 1; for (let k = 0; k < 5; k++) { const A = adj[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) novo |= 1 << (t | 1 << k); w0 |= novo; } W[0] = w0; return W[0] === vetor5(adj); });
console.log(`todos os 1024 grafos de 5 vértices: vetor da dobra = vetor de cliques da força bruta → ${ok5 ? "sim" : "NÃO"}`);
if (!ok5) falhou = true;
for (const n of [8, 10, 12]) {
  const lista = [...Array(300).keys()].map(s => aleatorio(n, [0.3, 0.5, 0.8][s % 3], s * 7919 + n));
  const ok = lista.every(adj => { const b = bruto(n, adj); return peneiraDobra(n, adj).w === b && peneiraDobra(n, reordena(n, adj)).w === b && peneiraAntiga(n, adj).w === b && ramificacao(n, adj).w === b; });
  if (!ok) falhou = true;
  console.log(`300 grafos de ${n} vértices (densidades 0.3, 0.5, 0.8): todos os métodos = força bruta → ${ok ? "sim" : "NÃO"}`);
}
// 2) medição
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const casos = [];
for (const n of [20, 24, 27, 30]) for (const p of [0.3, 0.5, 0.9]) casos.push([`G(${n}, ${p})`, n, aleatorio(n, p, 12345 + n)]);
casos.push(["Moon–Moser", 27, mm(27)], ["Moon–Moser", 30, mm(30)]);
console.log("\n\"op\" = palavra de 32 bits lida ou escrita (peneiras), nó da busca (ramificação). Repetição = bits apagados / bits distintos apagados (peneira antiga).");
console.log("grafo          | n  | ω  | repetição antiga | ops antiga  | ms antiga | ops dobra   | ms dobra | ops dobra+degen. | ms dobra+degen. | nós ramif. | ms ramif.");
for (const [nome, n, adj] of casos) {
  const med = f => { const t = agora(); const r = f(); return [r, agora() - t]; };
  const [a, ta] = med(() => peneiraAntiga(n, adj));
  const [d, td] = med(() => peneiraDobra(n, adj));
  const adjR = reordena(n, adj);
  const [g, tg] = med(() => peneiraDobra(n, adjR));
  const [r, tr] = med(() => ramificacao(n, adj));
  const ok = a.w === d.w && d.w === g.w && g.w === r.w;
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(14)} | ${String(n).padStart(2)} | ${String(a.w).padStart(2)} | ${(a.apagados / a.distintos).toFixed(2).padStart(16)} | ${String(a.ops).padStart(11)} | ${ta.toFixed(1).padStart(9)} | ${String(d.ops).padStart(11)} | ${td.toFixed(1).padStart(8)} | ${String(g.ops).padStart(16)} | ${tg.toFixed(1).padStart(15)} | ${String(r.ops).padStart(10)} | ${tr.toFixed(1).padStart(9)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
