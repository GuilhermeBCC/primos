// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.clique-do-vertice
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07

// Pedido do Guilherme (2026-12-07): "eu quero identificar o clique maximo que aquele vertice pertence olhando os valores
// das arestas dele, depois vamos procurar uma forma de encurtar essa analise".
//
// Valor de uma aresta vw: a linha A_vw (cliques dentro de N(v) ∩ N(w), por tamanho), de aresta-dois-lados-pascal.js.
// Leitura do clique maximo de v pelos valores das arestas de v:
//   L1  omega_v = 2 + maior alcance (ultimo j com A_vw[j] > 0) entre as arestas de v      (1 se v nao tem aresta)
//   L2  h(w) = A_vw[omega_v - 2] = quantos cliques maximos de v contem w
//   L3  M_v = soma h(w) / (omega_v - 1) = quantos cliques maximos passam por v
//   L4  H_v = {w : h(w) > 0}. Se M_v = 1, o clique e {v} ∪ H_v (leitura direta, sem busca).
//       Nucleo: {w : h(w) = M_v} esta em todos os cliques maximos de v.
//   L5  Se M_v > 1: desce. Ancora S = {v}, candidatos H_v. Escolhe o candidato de maior valor (o mais "quente"),
//       poe na ancora, e os candidatos viram os vizinhos dele entre os candidatos. Na ancora nova, o valor de cada
//       candidato x e a linha de (candidatos ∩ N(x)) no nivel que falta. Repete ate fechar omega_v vertices.
// Tudo e conferido contra forca bruta (maior clique por v = maior clique de G[N(v)] + 1).
// Custo medido em nos: cada chamada da contagem de cliques (funcao linha) conta 1 no.
// Uso: node clique-do-vertice.js

const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const full = n => (n === 32 ? 0xFFFFFFFF : (1 << n) - 1) >>> 0;
function gnp(n, p, seed) { const r = rng(seed), adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
function paley(q) { const qr = new Set(); for (let x = 1; x < q; x++) qr.add(x * x % q); const adj = new Array(q).fill(0); for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) if (u !== v && qr.has(((v - u) % q + q) % q)) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
function plantado(n, p, k, seed) { const adj = gnp(n, p, seed), r = rng(seed + 77), ids = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } const S = ids.slice(0, k); for (const u of S) for (const v of S) if (u !== v) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }

let NOS = 0;
function linha(adj, P, row = [], d = 0) { NOS++; row[d] = (row[d] || 0) + 1; while (P) { const b = P & -P, v = 31 - Math.clz32(b); P = (P & ~b) >>> 0; linha(adj, (P & adj[v]) >>> 0, row, d + 1); } return row; }
const ultimo = r => r.findLastIndex(x => x > 0);
const bits = P => { const o = []; while (P) { const b = P & -P; o.push(31 - Math.clz32(b)); P = (P & ~b) >>> 0; } return o; };

// leitura do clique maximo de v pelos valores das arestas de v
function lerClique(adj, v) {
  const n0 = NOS, N = adj[v];
  if (!N) return { omega: 1, M: 1, clique: [v], H: 0, direta: true, passos: 0, nosLinhas: 0, nosDescida: 0, valores: [] };
  const valores = bits(N).map(w => ({ w, A: linha(adj, (N & adj[w]) >>> 0) }));
  const omega = 2 + Math.max(...valores.map(x => ultimo(x.A)));
  for (const x of valores) x.h = x.A[omega - 2] || 0;
  const soma = valores.reduce((s, x) => s + x.h, 0), M = soma / (omega - 1);
  const H = valores.filter(x => x.h > 0), nucleo = H.filter(x => x.h === M).map(x => x.w);
  const nosLinhas = NOS - n0;
  if (M === 1) return { omega, M, clique: [v, ...H.map(x => x.w)].sort((a, b) => a - b), H: H.length, nucleo, direta: true, passos: 0, nosLinhas, nosDescida: 0, valores };
  // L5 descida guiada pelos valores
  const n1 = NOS; let S = [v], cand = H.reduce((m, x) => (m | (1 << x.w)) >>> 0, 0), falta = omega - 1, passos = 0;
  let hAtual = new Map(H.map(x => [x.w, x.h]));
  while (falta > 0) {
    passos++;
    // escolhe o candidato mais quente; empate pelo menor id
    let best = -1, bh = -1; for (const x of bits(cand)) { const h = hAtual.get(x) || 0; if (h > bh) { bh = h; best = x; } }
    S.push(best); falta--; cand = (cand & adj[best]) >>> 0;
    if (falta === 0) break;
    // valores na ancora nova: linha de (cand ∩ N(x)) no nivel falta-1
    hAtual = new Map(); for (const x of bits(cand)) { const r = linha(adj, (cand & adj[x]) >>> 0); hAtual.set(x, r[falta - 1] || 0); }
  }
  return { omega, M, clique: S.sort((a, b) => a - b), H: H.length, nucleo, direta: false, passos, nosLinhas, nosDescida: NOS - n1, valores };
}
// forca bruta para conferir
function omegaV(adj, v) { const r = linha(adj, adj[v]); return ultimo(r) + 1; }
const ehClique = (adj, S) => S.every((a, i) => S.every((b, k) => i === k || (adj[a] >>> b & 1)));

const out = [], P = (...s) => out.push(s.join(' '));
const f2 = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));

// ---------- C0 exemplo com ids
P('# C0 exemplo: G(10, 0.5), seed 7 (o mesmo do S0 de aresta-dois-lados-pascal). Uma linha por vertice.');
{
  const adj = gnp(10, 0.5, 7);
  for (let v = 0; v < 10; v++) {
    const R = lerClique(adj, v);
    P(`v=${v} grau=${pop(adj[v])} omega_v=${R.omega} M_v=${R.M} | valores h(w)=A_vw[omega_v-2]: ${R.valores.map(x => `${x.w}:${x.h}`).join(' ')} | linhas: ${R.valores.map(x => `${x.w}:[${x.A.join(' ')}]`).join(' ')} | clique lido: {${R.clique.join(',')}} ${R.direta ? '(direto, M_v=1)' : `(descida, ${R.passos} passos)`} | nucleo: {${(R.nucleo || []).join(',')}}`);
  }
}

// ---------- C1 conferencia e estatistica
P('\n# C1 leitura contra forca bruta, por familia');
const familias = [
  ['G(24,0.3)', r => gnp(24, 0.3, 9000 + r), 10],
  ['G(24,0.5)', r => gnp(24, 0.5, 9000 + r), 10],
  ['G(24,0.7)', r => gnp(24, 0.7, 9000 + r), 10],
  ['G(24,0.9)', r => gnp(24, 0.9, 9000 + r), 10],
  ['G(30,0.5)', r => gnp(30, 0.5, 9100 + r), 10],
  ['plantado G(30,0.5)+K10', r => plantado(30, 0.5, 10, 7000 + r), 20],
  ['Paley(29)', () => paley(29), 1],
];
for (const [nome, ger, reps] of familias) {
  let vs = 0, erroOmega = 0, erroClique = 0, erroM = 0, diretas = 0, somaH = 0, somaD = 0, somaW = 0, somaM = 0, maxM = 0, passos = 0, desc = 0, nosL = 0, nosD = 0, nosViz = 0, nucleoCheio = 0;
  for (let r = 0; r < reps; r++) {
    const adj = ger(r), n = adj.length;
    for (let v = 0; v < n; v++) {
      vs++; const R = lerClique(adj, v), d = pop(adj[v]);
      const n0 = NOS; const om = omegaV(adj, v); const rv = linha(adj, adj[v]); nosViz += (NOS - n0) / 2; // duas contagens iguais acima; metade = uma enumeracao de G[N(v)]
      if (R.omega !== om) erroOmega++;
      if (R.clique.length !== om || !R.clique.includes(v) || !ehClique(adj, R.clique)) erroClique++;
      if (d > 0 && R.M !== rv[om - 1]) erroM++;
      if (R.direta) diretas++; else { passos += R.passos; desc++; }
      somaH += R.H; somaD += d; somaW += R.omega; somaM += R.M; maxM = Math.max(maxM, R.M); nosL += R.nosLinhas; nosD += R.nosDescida;
      if (R.nucleo && R.nucleo.length === R.omega - 1) nucleoCheio++;
    }
  }
  P(`${nome}: vertices=${vs} erros: omega_v=${erroOmega} clique_lido=${erroClique} M_v=${erroM} | leitura direta (M_v=1): ${diretas} (${(100 * diretas / vs).toFixed(1)}%) | media grau=${f2(somaD / vs)} |H_v|=${f2(somaH / vs)} omega_v=${f2(somaW / vs)} M_v=${f2(somaM / vs)} max M_v=${maxM} | descidas=${desc} passos medios=${desc ? f2(passos / desc) : '-'} | nos: linhas das arestas=${f2(nosL / vs)} descida=${f2(nosD / vs)} uma enumeracao de G[N(v)]=${f2(nosViz / vs)} por vertice`);
}
console.log(out.join('\n'));
