// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.peneira-com-poda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Continuação de peneira-sem-repeticao.js (ordem do Guilherme, 2026-11-01: "pode continuar"): juntar a peneira por dobra
// com o corte por cores da ramificação, para a peneira não montar cliques que já não podem bater o recorde.
// Na dobra, uma palavra criada no passo k guarda cliques cujo maior vértice é k; elas só crescem com vértices de
// N⁺(k) = vizinhos de k que vêm depois. Então
//   tamanho final ≤ (tamanho atual) + χ⁺(k),   χ⁺(k) = cores de uma coloração gulosa de G[N⁺(k)]  (limite válido:
//   um clique precisa de uma cor por vértice).
// Se pop(número da palavra) + maior popcount dentro dela + χ⁺(k) ≤ recorde, a palavra não é escrita (poda).
// Recorde inicial: clique guloso a partir de cada vértice. Compara com a dobra sem poda e com a ramificação.
// Uso: node peneira-com-poda.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const SUB = new Uint32Array(32), CAMADA = new Uint32Array(6);
for (let s = 0; s < 32; s++) { let b = 0; for (let t = 0; t < 32; t++) if ((t & ~s) === 0) b |= 1 << t; SUB[s] = b >>> 0; }
for (let t = 0; t < 32; t++) CAMADA[pop(t)] |= 1 << t;
const maiorNaPalavra = x => { for (let k = 5; k >= 0; k--) if (x & CAMADA[k]) return k; return -1; };
const cores = (P, adj) => { let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; P &= ~b; } } return c; };
function guloso(n, adj) { let best = 0; for (let s = 0; s < n; s++) { let P = adj[s], t = 1; while (P) { let m = -1, mg = -1, Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q ^= b; const g = pop(adj[v] & P); if (g > mg) { mg = g; m = v; } } t++; P &= adj[m]; } if (t > best) best = t; } return best; }
function reordena(n, adj) { // degenerescência (o último tirado vira o vértice 0)
  const vivo = Array(n).fill(true), grau = adj.map(a => pop(a)), tirados = [];
  for (let i = 0; i < n; i++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v; vivo[m] = false; tirados.push(m); for (let v = 0; v < n; v++) if (vivo[v] && adj[m] >> v & 1) grau[v]--; }
  const novo = Array(n); tirados.forEach((v, i) => (novo[v] = n - 1 - i));
  const r = Array(n).fill(0); for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) if (adj[v] >> u & 1) r[novo[v]] |= 1 << novo[u];
  return r;
}
function dobra(n, adj, podar) {
  const todos = n === 31 ? -1 : (1 << n) - 1;
  const chi = [...Array(n).keys()].map(k => cores(adj[k] & todos & ~((2 << k) - 1), adj));
  let best = podar ? guloso(n, adj) : 0, ops = 0, podadas = 0;
  const W = 2 ** Math.max(0, n - 5), B = new Uint32Array(W);
  let w0 = 1;
  for (let k = 0; k < Math.min(n, 5); k++) { const A = adj[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) { const c = pop(t) + 1; if (podar && c + chi[k] <= best) { podadas++; continue; } novo |= 1 << (t | 1 << k); if (c > best) best = c; } w0 |= novo; ops++; }
  B[0] = w0 >>> 0;
  const vivas = B[0] ? [0] : []; // números das palavras não vazias, para não varrer palavra vazia
  for (let k = 5; k < n; k++) {
    const A = adj[k] & ((1 << k) - 1), lo = SUB[A & 31], hi = A >>> 5, off = 1 << (k - 5), novas = [];
    const tenta = w => {
      const x = B[w] & lo; ops++;
      if (!x) return;
      const c = pop(w + off) + maiorNaPalavra(x);
      if (podar && c + chi[k] <= best) { podadas++; return; }
      B[w + off] = x; novas.push(w + off); if (c > best) best = c;
    };
    if (2 ** pop(hi) <= vivas.length) { for (let w = hi; ; w = (w - 1) & hi) { tenta(w); if (w === 0) break; } } // poucos subconjuntos: enumera
    else for (const w of vivas) if ((w & ~hi) === 0) tenta(w); else ops++;                                          // poucas vivas: percorre a lista
    for (const w of novas) vivas.push(w);
  }
  return { w: best, ops, podadas, vivas: vivas.length };
}
function ramificacao(n, adj) {
  let best = 0, ops = 0;
  const expande = (tam, P) => {
    ops++; if (!P) { if (tam > best) best = tam; return; }
    const ordem = [], cor = []; let U = P, c = 0;
    while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, n === 31 ? -1 : (1 << n) - 1);
  return { w: best, ops };
}
function bruto(n, adj) { let best = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let v = 0; v < n && ok; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok && pop(T) > best) best = pop(T); } return best; }
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
let falhou = false;
for (const n of [5, 8, 10, 12, 14]) {
  const lista = [...Array(400).keys()].map(s => aleatorio(n, [0.3, 0.5, 0.8, 0.95][s % 4], s * 7919 + n));
  const ok = lista.every(adj => { const b = bruto(n, adj), r = reordena(n, adj); return dobra(n, adj, true).w === b && dobra(n, r, true).w === b && dobra(n, adj, false).w === b; });
  if (!ok) falhou = true;
  console.log(`400 grafos de ${n} vértices (densidades 0.3, 0.5, 0.8, 0.95): dobra com e sem poda = força bruta → ${ok ? "sim" : "NÃO"}`);
}
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const casos = [];
for (const p of [0.3, 0.5, 0.7, 0.9, 0.95]) casos.push([`G(30, ${p})`, 30, aleatorio(30, p, 12345 + 30)]);
casos.push(["Moon–Moser", 30, mm(30)]);
console.log("\n\"ops\" = palavra de 32 bits lida (dobra), nó da busca (ramificação). Ordem: natural / degenerescência.");
console.log("grafo        | ω  | dobra sem poda ops | dobra+poda ops (nat.) | podadas | dobra+poda ops (degen.) | palavras guardadas sem/com poda | ms poda degen. | nós ramif. | ms ramif.");
for (const [nome, n, adj] of casos) {
  const med = f => { const t = agora(); const r = f(); return [r, agora() - t]; };
  const r = reordena(n, adj);
  const [s] = med(() => dobra(n, r, false));
  const [pn] = med(() => dobra(n, adj, true));
  const [pd, tpd] = med(() => dobra(n, r, true));
  const [rm, trm] = med(() => ramificacao(n, adj));
  const ok = s.w === pn.w && pn.w === pd.w && pd.w === rm.w;
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(12)} | ${String(s.w).padStart(2)} | ${String(s.ops).padStart(18)} | ${String(pn.ops).padStart(21)} | ${String(pn.podadas).padStart(7)} | ${String(pd.ops).padStart(23)} | ${(s.vivas+" / "+pd.vivas).padStart(31)} | ${tpd.toFixed(1).padStart(14)} | ${String(rm.ops).padStart(10)} | ${trm.toFixed(1).padStart(9)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
