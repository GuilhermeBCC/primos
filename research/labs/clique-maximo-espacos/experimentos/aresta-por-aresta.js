// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-por-aresta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §89 de claims-certas (etapa 4 do roteiro-2026-11-23, o caso por aresta que as notas das §86–§88 deixaram pendente).
// O ω do grafo pelos números das arestas: ω(G) = 2 + max sobre as arestas uv de ω(G[W]), W = N(u) ∩ N(v)
// (identidade da aresta: os cliques que contêm uv são {u,v} ∪ K, com K clique de G[W]).
//
// Dois escopos de W:
//   todas: W = N(u) ∩ N(v) inteiro (o número da aresta, literal). Cada clique aparece em todas as suas arestas.
//   ordem: ordem de degenerescência (menor grau por último); para a aresta ab com pos(a) < pos(b),
//          W = vizinhos comuns depois de b. Cada clique aparece uma vez, na aresta dos seus dois primeiros vértices.
// Dois jeitos de achar ω(W):
//   pedacos: porPedacos de aresta-pedacos-exato.js (corte da §84, CORTE=c da §88; exato por ramos), com lb.
//   direto:  o mesmo B&B (MET, padrão SEL+X) em G[W], com lb.
// As arestas vão em ordem de |W| decrescente; quando |W| + 2 ≤ melhor, as que faltam não podem ganhar e o laço para.
//
// Régua (§74): consultas de aresta. Conta-se a leitura do grafo inteiro uma vez (C(n,2)): dela saem as listas de
// vizinhos, a ordem e os W. Cada ω(W) conta as suas próprias leituras (a partição relê os pares de W e o B&B relê
// adj na preparação), o que conta a mais, contra o método, como na §86.
//
// Uso:
//   node aresta-por-aresta.js <modo> <escopo> <json>...      modo = pedacos | direto, escopo = todas | ordem
//   node aresta-por-aresta.js local <json>...                 diagnóstico: o corte vê a junção em W = V e em W de cada aresta?
//   CONFERE=1 node aresta-por-aresta.js                       ω por aresta = força bruta (os 4 jeitos)
//   MUTANTE=1 CONFERE=1 node aresta-por-aresta.js             controle quebrado (escopo ordem pula um vizinho): tem de falhar
// Envs: CAPT (teto global de consultas por grafo, padrão 2e10), MET, CORTE, ROTULOS (estes dois vão para porPedacos),
//       AMOSTRA (arestas do diagnóstico local, padrão 100).
const fs = require("fs"), lit = require("./literatura-consultas.js"), ped = require("./aresta-pedacos-exato.js");
const MET = process.env.MET || "SEL+X", bb = lit.metodos[MET], CORTE = +(process.env.CORTE || 0);
const CAPT = Number(process.env.CAPT || 2e10), MUTANTE = !!process.env.MUTANTE;
class Estouro extends Error {}
function rng(s) { s = s >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const sub = (A, V) => V.map(x => V.map(y => x !== y && A[x][y]));
function degenerescencia(A, n) { // ordem "menor grau por último", desfeita: pos[v] = posição de v
  const grau = [...Array(n).keys()].map(u => A[u].reduce((c, x, w) => c + (x && w !== u ? 1 : 0), 0)), vivo = Array(n).fill(true), fim = [];
  for (let t = 0; t < n; t++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v;
    vivo[m] = false; fim.push(m); for (let w = 0; w < n; w++) if (vivo[w] && A[m][w]) grau[w]--; }
  const ordem = fim.reverse(), pos = Array(n); ordem.forEach((v, i) => pos[v] = i); return pos; }
function arestasComW(A, n, escopo) {
  const pos = degenerescencia(A, n), L = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) {
    const [a, b] = pos[u] < pos[v] ? [u, v] : [v, u], W = [];
    for (let w = 0; w < n; w++) if (w !== a && w !== b && A[a][w] && A[b][w] && (escopo === "todas" || pos[w] > pos[b] + (MUTANTE ? 1 : 0))) W.push(w);
    if (escopo === "ordem") W.sort((x, y) => pos[x] - pos[y]);
    L.push({ a, b, W }); }
  return L.map((e, i) => [e, i]).sort((x, y) => y[0].W.length - x[0].W.length || x[1] - y[1]).map(x => x[0]); }
function omegaPorAresta(A, n, modo, escopo) {
  let q = n * (n - 1) / 2, melhor = n > 0 ? 1 : 0, avaliadas = 0, comCorte = 0, ramos = 0, maiorPedaco = 0;
  const L = arestasComW(A, n, escopo); if (L.length) melhor = 2;
  for (const { W } of L) {
    if (W.length + 2 <= melhor) break; // ordem decrescente de |W|: nenhuma das seguintes ganha
    avaliadas++; const lb = melhor - 2; let w;
    try {
      if (modo === "pedacos") { const r = ped.porPedacos(A, W, lb); q += r.q; w = r.w; ramos += r.ramos; if (r.Fx) comCorte++; if (r.pedacos > 1 && r.maior > maiorPedaco) maiorPedaco = r.maior; }
      else { lit.zera(); w = bb(W.length, sub(A, W), lb); q += lit.consultas(); }
    } catch (e) { if (e.constructor.name === "Teto") throw new Estouro(); throw e; }
    if (w + 2 > melhor) melhor = w + 2;
    if (q > CAPT) throw new Estouro(); }
  return { w: melhor, q, arestas: L.length, avaliadas, comCorte, ramos }; }
// Partição da §84 (corte = ausência com até CORTE vizinhos comuns no complemento), sem B&B: só para o diagnóstico.
function particao(A, W) {
  const m = W.length, aus = [...Array(m)].map(() => new Array(m).fill(false));
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (!A[W[i]][W[j]]) aus[i][j] = aus[j][i] = true;
  const corta = (i, j) => { let c = 0; for (let z = 0; z < m && c <= CORTE; z++) if (aus[i][z] && aus[j][z]) c++; return c <= CORTE; };
  const qual = new Array(m).fill(-1), tam = [];
  for (let s = 0; s < m; s++) { if (qual[s] >= 0) continue; const p = [s]; let t = 0; qual[s] = tam.length;
    while (p.length) { const i = p.pop(); t++; for (let j = 0; j < m; j++) if (qual[j] < 0 && aus[i][j] && !corta(i, j)) { qual[j] = tam.length; p.push(j); } }
    tam.push(t); }
  const maior = m ? Math.max(...tam) : 0; return { pedacos: tam.length, maior, fora: m - maior }; }
function omegaFB(A, V) { let b = 0; const n = V.length; for (let S = 1; S < 1 << n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(V[i]); if (v.length > b && v.every((x, a) => v.slice(a + 1).every(y => A[x][y]))) b = v.length; } return b; }

if (require.main === module) {
if (process.env.CONFERE) { const r = rng(7), ok = {}, jeitos = [["pedacos", "todas"], ["pedacos", "ordem"], ["direto", "todas"], ["direto", "ordem"]]; let tot = 0;
  for (let t = 0; t < 600; t++) { const n = 1 + (t % 14), A = [...Array(n)].map(() => Array(n).fill(false)), peca = [...Array(n)].map(() => Math.floor(r() * (1 + t % 4)));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const p = peca[i] === peca[j] ? 0.3 + 0.6 * r() : 0.85 + 0.15 * r(); if (r() < p) A[i][j] = A[j][i] = true; }
    const fb = omegaFB(A, [...Array(n).keys()]); tot++;
    for (const [m, e] of jeitos) { const k = m + "/" + e; ok[k] = (ok[k] || 0) + (omegaPorAresta(A, n, m, e).w === fb ? 1 : 0); } }
  console.log(`CONFERE | ${MET}${CORTE ? " CORTE=" + CORTE : ""}${MUTANTE ? " MUTANTE" : ""} | ` + jeitos.map(([m, e]) => `${m}/${e} ${ok[m + "/" + e]} de ${tot}`).join(", "));
  process.exit(0); }
const [modo, ...resto] = process.argv.slice(2);
const ler = arq => { const g = JSON.parse(fs.readFileSync(arq, "utf8")); return { nome: g.nome, A: g.linhas.map(l => [...l].map(c => c === "1")) }; };
if (modo === "local") { for (const arq of resto) { const { nome, A } = ler(arq), n = A.length, V = [...Array(n).keys()], gl = particao(A, V);
  const ar = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) ar.push([u, v]);
  const r = rng(17); for (let i = ar.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ar[i], ar[j]] = [ar[j], ar[i]]; }
  let k = 0, parte = 0, sW = 0, sMaior = 0, sFora = 0, sPed = 0;
  for (const [u, v] of ar.slice(0, +(process.env.AMOSTRA || 100))) { const W = []; for (let w = 0; w < n; w++) if (w !== u && w !== v && A[u][w] && A[v][w]) W.push(w);
    const p = particao(A, W); k++; sW += W.length; sMaior += p.maior; sFora += p.fora; sPed += p.pedacos; if (p.pedacos > 1) parte++; }
  console.log(`LOCAL | ${nome} | n ${n} | CORTE ${CORTE} | W=V: pedacos ${gl.pedacos}, maior ${gl.maior}, fora do maior ${gl.fora} | arestas ${k}: |W| medio ${(sW / k).toFixed(1)}, partem ${parte}, pedacos medio ${(sPed / k).toFixed(2)}, maior medio ${(sMaior / k).toFixed(1)}, fora do maior medio ${(sFora / k).toFixed(1)}`); } }
else { const escopo = resto.shift();
  for (const arq of resto) { const { nome, A } = ler(arq), n = A.length, t0 = Date.now(); let s;
    try { const x = omegaPorAresta(A, n, modo, escopo); s = `omega ${x.w} | consultas ${x.q} | arestas ${x.arestas}, avaliadas ${x.avaliadas}, com corte ${x.comCorte}, ramos ${x.ramos}`; }
    catch (e) { if (!(e instanceof Estouro)) throw e; s = `omega - | consultas >${CAPT} | estourou`; }
    console.log(`ARESTA | ${nome} | n ${n} | ${modo} | ${escopo} | ${MET}${CORTE ? " CORTE=" + CORTE : ""} | ${s} | ms ${Date.now() - t0}`); } }
}
module.exports = { omegaPorAresta, particao };
