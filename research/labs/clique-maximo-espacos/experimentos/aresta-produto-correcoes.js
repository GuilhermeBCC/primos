// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-produto-correcoes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Continuação da linha do Guilherme "a aresta carrega o seu clique" (aresta-fatores-modulares-2026-12-01.md): a forma
// PRODUTO COM CORREÇÕES. Escolhe-se um conjunto pequeno X de vértices de exceção; G − X vai para a decomposição modular,
// e cada clique Y dentro de X é uma correção:
//   ω(G) = max_{Y ⊆ X clique} |Y| + ω(G[C_Y]),   C_Y = vizinhos comuns de Y fora de X (C_∅ = V − X)
// cada ω(G[C_Y]) sai da forma fatorada (série/paralelo/primo). Tamanho da forma S(X) = Σ_Y (1 + comprimido(G[C_Y])).
// X é escolhido por guloso: a cada passo, o vértice que mais reduz S; até 3 vértices; para quando não melhora.
// Nó primo com mais de TETO maximais no quociente conta como tamanho infinito (forma inviável).
// O código de decomposição é cópia de aresta-fatores-modulares.js, com o teto.
// Uso: node aresta-produto-correcoes.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const B = i => 1n << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const bits = x => { const o = []; for (let i = 0; x; i++, x >>= 1n) if (x & 1n) o.push(i); return o; };
const TETO = 2e5;

function maximaisBK(adj, V, teto = TETO) {
  let cont = 0, omega = 0; const lista = [];
  const bk = (R, P, X) => { if (!P && !X) { cont++; omega = Math.max(omega, pc(R)); lista.push(R); if (cont > teto) throw new Error('teto'); return; }
    let piv = -1, best = -1; for (const u of bits(P | X)) { const c = pc(P & adj[u]); if (c > best) { best = c; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { bk(R | B(v), P & adj[v], X & adj[v]); P &= ~B(v); X |= B(v); } };
  bk(0n, V, 0n); return { cont, omega, lista };
}
function componentes(adj, V) { const out = []; let resto = V;
  while (resto) { let C = resto & -resto, fr = C; while (fr) { let nx = 0n; for (const v of bits(fr)) nx |= adj[v] & resto; nx &= ~C; C |= nx; fr = nx; } out.push(C); resto &= ~C; }
  return out; }
function fecho(adj, V, S) { for (;;) { let achou = false; for (const x of bits(V & ~S)) { const viz = adj[x] & S; if (viz && viz !== S) { S |= B(x); achou = true; } } if (!achou) return S; } }
function decompor(adj, adjC, V) {                       // { omega, tam } ; lança 'teto' se um quociente primo explode
  if (!V) return { omega: 0, tam: 0 };
  if (pc(V) === 1) return { omega: 1, tam: 1 };
  const comp = componentes(adj, V);
  if (comp.length > 1) { const f = comp.map(C => decompor(adj, adjC, C)); return { omega: Math.max(...f.map(x => x.omega)), tam: 1 + f.reduce((s, x) => s + x.tam, 0) }; }
  const coc = componentes(adjC, V);
  if (coc.length > 1) { const f = coc.map(C => decompor(adj, adjC, C)); return { omega: f.reduce((s, x) => s + x.omega, 0), tam: 1 + f.reduce((s, x) => s + x.tam, 0) }; }
  const vs = bits(V), mods = []; let feito = 0n;
  for (const u of vs) { if (feito & B(u)) continue; let M = B(u); for (const v of vs) if (v !== u) { const F = fecho(adj, V, B(u) | B(v)); if (F !== V) M |= F; } mods.push(M); feito |= M; }
  const f = mods.map(M => decompor(adj, adjC, M)), rep = mods.map(M => bits(M)[0]), k = mods.length;
  const q = Array(k).fill(0n); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j && (adj[rep[i]] & B(rep[j]))) q[i] |= B(j);
  const { lista } = maximaisBK(q, B(k) - 1n);
  let omega = 0; for (const K of lista) omega = Math.max(omega, bits(K).reduce((s, i) => s + f[i].omega, 0));
  return { omega, tam: 1 + lista.length + f.reduce((s, x) => s + x.tam, 0) };
}
function forma(adj, adjC, n, X) {                       // produto com correções: { omega, S } (S = Infinity se estoura)
  const V = B(n) - 1n, xs = bits(X); let omega = 0, S = 0;
  try {
    for (let m = 0; m < 1 << xs.length; m++) {
      const Y = xs.filter((_, i) => m >> i & 1);
      if (Y.some((a, i) => Y.some((b, j) => j > i && !(adj[a] & B(b))))) continue;   // Y tem de ser clique
      let C = V & ~X; for (const y of Y) C &= adj[y];
      const d = decompor(adj, adjC, C); omega = Math.max(omega, Y.length + d.omega); S += 1 + d.tam;
    }
  } catch (e) { if (e.message !== 'teto') throw e; return { omega: null, S: Infinity }; }
  return { omega, S };
}
function analisa(nome, n, adj) {
  const t0 = process.hrtime.bigint(), V = B(n) - 1n, adjC = adj.map((a, i) => V & ~a & ~B(i));
  let X = 0n, atual = forma(adj, adjC, n, 0n); const S0 = atual.S;
  for (let passo = 0; passo < 3; passo++) {
    let melhor = null, mv = -1; for (let v = 0; v < n; v++) if (!(X & B(v))) { const f = forma(adj, adjC, n, X | B(v)); if (!melhor || f.S < melhor.S) { melhor = f; mv = v; } }
    if (!melhor || !(melhor.S < atual.S)) break; X |= B(mv); atual = melhor;
  }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  let ctrl = null; try { ctrl = maximaisBK(adj, V, 3e6); } catch (e) { if (e.message !== 'teto') throw e; }
  const bate = ctrl ? ctrl.omega === atual.omega : null;
  const f = x => x === Infinity ? 'inviável' : String(x);
  console.log(`${nome.padEnd(30)} ${String(n).padEnd(4)} ${String(ctrl ? ctrl.cont : '>3e6').padEnd(10)} ${f(S0).padEnd(10)} ${String(pc(X)).padEnd(4)} ${f(atual.S).padEnd(10)} ${String(atual.omega).padEnd(4)} ${String(ctrl ? ctrl.omega : '-').padEnd(4)} ${ms.toFixed(0).padStart(8)} | ${bate === null ? 'sem controle' : bate ? 'sim' : '<<< DIVERGE'}`);
  return bate;
}
const vazio = n => Array(n).fill(0n);
const liga = (a, i, j) => { a[i] |= B(j); a[j] |= B(i); };
const mm = (t, extra) => { const n = 3 * t + extra, a = vazio(n); for (let i = 0; i < 3 * t; i++) for (let j = i + 1; j < 3 * t; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return { n, a }; };
function gnp(n, p) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(a, i, j); return a; }

console.log('grafo                          n    maximais   S sem X    |X|  S com X    ω    ω BK ms total | bate');
let ok = 0, tot = 0, sc = 0; const conta = b => { tot++; if (b === true) ok++; if (b === null) sc++; };
for (const t of [5, 7, 9, 11]) {
  { const { n, a } = mm(t, 2); for (let i = 0; i < t; i++) { liga(a, 3 * t, 3 * i); liga(a, 3 * t + 1, 3 * i + 1); } conta(analisa(`MM+x+y, t=${t}`, n, a)); }
  for (const r of [3, 6]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3)); conta(analisa(`MM+${r} quebradores, t=${t}`, n, a)); }
}
for (const t of [7, 9]) for (const eps of [0.01, 0.03]) { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); } conta(analisa(`Moon–Moser ε=${eps}, t=${t}`, n, a)); }
for (const n of [15, 20, 25]) for (const p of [0.5, 0.9]) conta(analisa(`G(${n}; ${p})`, n, gnp(n, p)));
console.log(`\nresumo: ${ok}/${tot - sc} grafos com controle têm ω igual ao Bron–Kerbosch; ${sc} sem controle`);
