// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.excecoes-otimo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Continuação da forma "produto com correções" (aresta-produto-correcoes-2026-12-01.md), pedida pelo Guilherme:
//  1. quantas exceções cada grafo exige: d = distância de vértices até cografo (menor X com G − X cografo), exata por
//     busca em subconjuntos de tamanho crescente (n ≤ 20). Num cografo a forma fatorada não tem nó primo, então
//     S(X_cog) ≤ 2^d · (tamanho linear) — a cota que d dá.
//  2. guloso (até 3 exceções) contra o X ótimo entre todos os X com até 3 vértices.
//  Controle: ω da forma = ω do Bron–Kerbosch, para o X do guloso, do ótimo e do X_cog.
// O núcleo (decomposição, forma) é cópia de aresta-produto-correcoes.js.
// Uso: node excecoes-otimo.js [semente=1]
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

function ehCografo(adj, adjC, V) {                     // todo induzido com ≥ 2 vértices é desconexo ou co-desconexo
  if (pc(V) <= 1) return true;
  const c = componentes(adj, V); if (c.length > 1) return c.every(C => ehCografo(adj, adjC, C));
  const k = componentes(adjC, V); if (k.length > 1) return k.every(C => ehCografo(adj, adjC, C));
  return false;
}
function distCografo(adj, adjC, n) {                   // menor |X| com G − X cografo; devolve { d, X }
  const V = B(n) - 1n;
  for (let k = 0; k <= n; k++) {
    if (k === 0) { if (ehCografo(adj, adjC, V)) return { d: 0, X: 0n }; continue; }
    let s = (1 << k) - 1;                              // Gosper: todos os subconjuntos de tamanho k
    while (s < 1 << n) { const X = BigInt(s); if (ehCografo(adj, adjC, V & ~X)) return { d: k, X };
      const c = s & -s, r = s + c; s = (((r ^ s) >> 2) / c) | r; }
  }
}
function analisa(nome, n, adj) {
  const V = B(n) - 1n, adjC = adj.map((a, i) => V & ~a & ~B(i));
  const ctrl = maximaisBK(adj, V, 3e6);
  const S0 = forma(adj, adjC, n, 0n);
  let X = 0n, gul = S0;                                // guloso
  for (let passo = 0; passo < 3; passo++) { let melhor = null, mv = -1;
    for (let v = 0; v < n; v++) if (!(X & B(v))) { const f = forma(adj, adjC, n, X | B(v)); if (!melhor || f.S < melhor.S) { melhor = f; mv = v; } }
    if (!melhor || !(melhor.S < gul.S)) break; X |= B(mv); gul = melhor; }
  let otimo = S0, Xo = 0n;                             // ótimo entre |X| ≤ 3
  for (let a = 0; a < n; a++) for (let b = a; b < n; b++) for (let c = b; c < n; c++) {
    const Xt = B(a) | B(b) | B(c); const f = forma(adj, adjC, n, Xt); if (f.S < otimo.S || (f.S === otimo.S && pc(Xt) < pc(Xo))) { otimo = f; Xo = Xt; } }
  const dc = distCografo(adj, adjC, n), cog = forma(adj, adjC, n, dc.X);
  const bate = [gul, otimo, cog].every(f => f.omega === ctrl.omega);
  const fmt = x => x === Infinity ? 'inviável' : String(x);
  console.log(`${nome.padEnd(26)} ${String(n).padEnd(3)} ${String(ctrl.cont).padEnd(8)} ${fmt(S0.S).padEnd(8)} ${(pc(X) + ':' + fmt(gul.S)).padEnd(9)} ${(pc(Xo) + ':' + fmt(otimo.S)).padEnd(9)} ${String(dc.d).padEnd(3)} ${(dc.d / n).toFixed(2).padEnd(5)} ${fmt(cog.S).padEnd(8)} | ${bate ? 'sim' : '<<< DIVERGE'}`);
  return { bate, d: dc.d, n, gul: gul.S, ot: otimo.S };
}
const vazio = n => Array(n).fill(0n);
const liga = (a, i, j) => { a[i] |= B(j); a[j] |= B(i); };
const mm = (t, extra) => { const n = 3 * t + extra, a = vazio(n); for (let i = 0; i < 3 * t; i++) for (let j = i + 1; j < 3 * t; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return { n, a }; };
function gnp(n, p) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(a, i, j); return a; }

console.log('grafo                      n   maximais S sem X  gul |X|:S ótimo≤3   d   d/n   S(X_cog) | ω bate');
const R = [];
for (const t of [4, 5, 6]) { const { n, a } = mm(t, 2); for (let i = 0; i < t; i++) { liga(a, 3 * t, 3 * i); liga(a, 3 * t + 1, 3 * i + 1); } R.push(analisa(`MM+x+y, t=${t}`, n, a)); }
for (const [t, r] of [[4, 3], [5, 3], [4, 6]]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3)); R.push(analisa(`MM+${r} quebradores, t=${t}`, n, a)); }
for (const eps of [0.03, 0.1]) { const n = 18, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); } R.push(analisa(`Moon–Moser ε=${eps}, t=6`, n, a)); }
for (const n of [12, 16, 20]) for (const p of [0.3, 0.5, 0.7, 0.9]) R.push(analisa(`G(${n}; ${p})`, n, gnp(n, p)));
console.log(`
resumo: ${R.filter(r => r.bate).length}/${R.length} com ω igual ao Bron–Kerbosch (guloso, ótimo ≤ 3 e X_cog); guloso = ótimo ≤ 3 em ${R.filter(r => r.gul === r.ot).length}/${R.length}`);
