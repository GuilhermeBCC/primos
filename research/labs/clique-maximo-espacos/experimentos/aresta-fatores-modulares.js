// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-fatores-modulares
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Continuação da ideia do Guilherme "a aresta carrega o seu clique" (aresta-cliques-maximais-2026-12-01.md): em vez de um
// primo por clique maximal, guardar FATORES que fundem maximais. Forma usada: decomposição modular.
//  série    (complemento desconexo, partes C_i): maximais = produto das listas das partes; ω = Σ ω(C_i)
//  paralelo (grafo desconexo, componentes C_i):  maximais = soma das listas;             ω = max ω(C_i)
//  primo    (nenhum dos dois): partes = módulos maximais; guarda a lista de maximais do quociente Q;
//           maximais = Σ_{K maximal de Q} ∏_{i ∈ K} maximais(C_i); ω = max_K Σ_{i ∈ K} ω(C_i)
//  tamanho comprimido = nós da árvore + Σ (maximais do quociente) nos nós primos
//  Controle: ω e contagem de maximais por Bron–Kerbosch quando cabe.
//  No fim: Moon–Moser com ruído (cada par troca com probabilidade ε): a compressão sobrevive?
//  Modo 'primo': grafos sem módulos e com muitos maximais, construídos a partir do Moon–Moser (t trios):
//   MM+x   = x ligado ao 1º vértice de cada trio (quebra a série; os outros dois do trio continuam gêmeos)
//   MM+x+y = também y ligado ao 2º vértice de cada trio (quebra os gêmeos); x e y não adjacentes
//   MM+r   = r quebradores, cada um ligado a um vértice sorteado de cada trio
//   "primo inteiro" = raiz primo com quociente de n vértices (nenhum módulo não trivial)
// Uso: node aresta-fatores-modulares.js [semente=1] [primo]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const B = i => 1n << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const bits = x => { const o = []; for (let i = 0; x; i++, x >>= 1n) if (x & 1n) o.push(i); return o; };

function maximaisBK(adj, V, teto = 2e6) {             // lista (ou só conta, se teto estourar → null) os maximais de G[V]
  let cont = 0, omega = 0, lista = [];
  const bk = (R, P, X) => { if (!P && !X) { cont++; omega = Math.max(omega, pc(R)); if (lista) { lista.push(R); if (lista.length > teto) lista = null; } if (cont > teto) throw new Error('teto'); return; }
    let piv = -1, best = -1; for (const u of bits(P | X)) { const c = pc(P & adj[u]); if (c > best) { best = c; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { bk(R | B(v), P & adj[v], X & adj[v]); P &= ~B(v); X |= B(v); } };
  bk(0n, V, 0n); return { cont, omega, lista };
}
function componentes(adj, V) { const out = []; let resto = V;
  while (resto) { let C = resto & -resto, fr = C; while (fr) { let nx = 0n; for (const v of bits(fr)) nx |= adj[v] & resto; nx &= ~C; C |= nx; fr = nx; } out.push(C); resto &= ~C; }
  return out; }
function fecho(adj, V, S) {                            // menor módulo de G[V] que contém S
  for (;;) { let achou = false;
    for (const x of bits(V & ~S)) { const viz = adj[x] & S; if (viz && viz !== S) { S |= B(x); achou = true; } }
    if (!achou) return S; } }
// devolve { tipo, filhos, omega, maximais (BigInt), tam (comprimido), nos }
function decompor(adj, adjC, V, est) {
  if (pc(V) === 1) return { omega: 1, maximais: 1n, tam: 1 };
  const comp = componentes(adj, V);
  if (comp.length > 1) { const f = comp.map(C => decompor(adj, adjC, C, est)); est.paralelo++;
    return { omega: Math.max(...f.map(x => x.omega)), maximais: f.reduce((s, x) => s + x.maximais, 0n), tam: 1 + f.reduce((s, x) => s + x.tam, 0) }; }
  const coc = componentes(adjC, V);
  if (coc.length > 1) { const f = coc.map(C => decompor(adj, adjC, C, est)); est.serie++;
    return { omega: f.reduce((s, x) => s + x.omega, 0), maximais: f.reduce((s, x) => s * x.maximais, 1n), tam: 1 + f.reduce((s, x) => s + x.tam, 0) }; }
  // nó primo: módulos maximais P(u) = u ∪ ⋃ { fecho(u, v) próprio }
  const vs = bits(V), mods = []; let feito = 0n;
  for (const u of vs) { if (feito & B(u)) continue; let M = B(u);
    for (const v of vs) if (v !== u) { const F = fecho(adj, V, B(u) | B(v)); if (F !== V) M |= F; }
    mods.push(M); feito |= M; }
  est.primo++;
  const f = mods.map(M => decompor(adj, adjC, M, est)), rep = mods.map(M => bits(M)[0]), k = mods.length;
  const q = Array(k).fill(0n); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j && (adj[rep[i]] & B(rep[j]))) q[i] |= B(j);
  const { lista } = maximaisBK(q, B(k) - 1n); est.maxQuociente = Math.max(est.maxQuociente, k);
  let omega = 0, cont = 0n; for (const K of lista) { const ks = bits(K); omega = Math.max(omega, ks.reduce((s, i) => s + f[i].omega, 0)); cont += ks.reduce((s, i) => s * f[i].maximais, 1n); }
  return { omega, maximais: cont, tam: 1 + lista.length + f.reduce((s, x) => s + x.tam, 0) };
}
function analisa(nome, n, adj) {
  const V = B(n) - 1n, adjC = adj.map((a, i) => V & ~a & ~B(i)), est = { serie: 0, paralelo: 0, primo: 0, maxQuociente: 0 };
  const d = decompor(adj, adjC, V, est);
  let ctrl = null; try { ctrl = maximaisBK(adj, V, 3e6); } catch (e) { if (e.message !== 'teto') throw e; }
  const bate = ctrl ? (ctrl.omega === d.omega && BigInt(ctrl.cont) === d.maximais) : null;
  console.log(`${nome.padEnd(30)} ${String(n).padEnd(4)} ${String(d.omega).padEnd(4)} ${String(d.maximais).padEnd(22)} ${String(d.tam).padEnd(10)} ${(est.serie + '/' + est.paralelo + '/' + est.primo).padEnd(10)} ${String(est.maxQuociente).padEnd(9)} ${bate === null ? 'sem controle (teto)' : bate ? 'sim' : '<<< DIVERGE'}`);
  return bate;
}
const vazio = n => Array(n).fill(0n);
const liga = (adj, i, j) => { adj[i] |= B(j); adj[j] |= B(i); };
function gnp(n, p) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(a, i, j); return a; }
function cografo(n) {                                   // une pedaços aleatórios por série (todas as arestas) ou paralelo (nenhuma)
  const a = vazio(n); let partes = [...Array(n).keys()].map(i => [i]);
  while (partes.length > 1) { const i = Math.floor(rnd() * partes.length); const A = partes.splice(i, 1)[0]; const j = Math.floor(rnd() * partes.length); const C = partes.splice(j, 1)[0];
    if (rnd() < 0.5) for (const x of A) for (const y of C) liga(a, x, y); partes.push([...A, ...C]); }
  return a; }
function inflado(t, s, p, tipo) {                       // H = G(t, p); cada vértice vira um módulo de s vértices (clique, independente ou aleatório)
  const H = gnp(t, p), n = t * s, a = vazio(n);
  for (let i = 0; i < t; i++) for (let j = 0; j < t; j++) if (i < j && (H[i] & B(j))) for (let x = 0; x < s; x++) for (let y = 0; y < s; y++) liga(a, i * s + x, j * s + y);
  for (let i = 0; i < t; i++) for (let x = 0; x < s; x++) for (let y = x + 1; y < s; y++) if (tipo === 'clique' || (tipo === 'aleatório' && rnd() < 0.5)) liga(a, i * s + x, i * s + y);
  return a; }

if (process.argv[3] === 'primo') {
  console.log('grafo                          n    ω    maximais               comprimido série/par/primo maior Q  bate com Bron–Kerbosch');
  let okP = 0, totP = 0, scP = 0; const contaP = b => { totP++; if (b === true) okP++; if (b === null) scP++; };
  const mm = (t, extra) => { const n = 3 * t + extra, a = vazio(n); for (let i = 0; i < 3 * t; i++) for (let j = i + 1; j < 3 * t; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return { n, a }; };
  for (const t of [3, 5, 7, 9, 11, 13]) {
    { const { n, a } = mm(t, 1); for (let i = 0; i < t; i++) liga(a, 3 * t, 3 * i); contaP(analisa(`MM+x, t=${t}`, n, a)); }
    { const { n, a } = mm(t, 2); for (let i = 0; i < t; i++) { liga(a, 3 * t, 3 * i); liga(a, 3 * t + 1, 3 * i + 1); } contaP(analisa(`MM+x+y, t=${t}`, n, a)); }
    for (const r of [3, 6]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3)); contaP(analisa(`MM+${r} quebradores, t=${t}`, n, a)); }
  }
  console.log(`
resumo primo: ${okP}/${totP - scP} grafos com controle iguais ao Bron–Kerbosch; ${scP} sem controle`);
  process.exit(0);
}
console.log('grafo                          n    ω    maximais               comprimido série/par/primo maior Q  bate com Bron–Kerbosch');
let ok = 0, tot = 0, sc = 0; const conta = b => { tot++; if (b === true) ok++; if (b === null) sc++; };
for (const n of [9, 15, 21, 30, 45, 60]) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); conta(analisa(`Moon–Moser n/3 trios`, n, a)); }
for (const [t, s] of [[3, 6], [4, 5], [6, 5]]) { const n = t * s, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / s) !== Math.floor(j / s)) liga(a, i, j); conta(analisa(`multipartido K_${s}^${t}`, n, a)); }
for (const n of [20, 40, 60]) for (let r = 0; r < 2; r++) conta(analisa(`cografo aleatório #${r}`, n, cografo(n)));
for (const [t, s, tipo] of [[8, 4, 'independente'], [8, 4, 'clique'], [8, 4, 'aleatório'], [10, 5, 'independente'], [12, 4, 'aleatório']]) conta(analisa(`inflado G(${t};0,5), módulo ${s} ${tipo}`, t * s, inflado(t, s, 0.5, tipo)));
for (const n of [10, 20, 30, 40]) for (const p of [0.5, 0.9]) conta(analisa(`G(${n}; ${p})`, n, gnp(n, p)));
console.log(`\nresumo: ${ok}/${tot - sc} grafos com controle têm ω e número de maximais iguais ao Bron–Kerbosch; ${sc} sem controle (teto de 3·10^6 maximais)`);

console.log('\n== Moon–Moser com ruído: cada par troca de estado com probabilidade ε ==');
console.log('grafo                          n    ω    maximais               comprimido série/par/primo maior Q  bate com Bron–Kerbosch');
for (const n of [21, 30]) for (const eps of [0.01, 0.03, 0.1]) for (let r = 0; r < 2; r++) {
  const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); }
  conta(analisa(`Moon–Moser ε=${eps} #${r}`, n, a)); }
console.log(`\nresumo com ruído: ${ok}/${tot - sc} grafos com controle iguais ao Bron–Kerbosch; ${sc} sem controle`);
