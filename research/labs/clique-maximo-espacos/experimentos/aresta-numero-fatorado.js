// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-numero-fatorado
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Continuação de aresta-numero-posicional-2026-12-01.md, pedida pelo Guilherme: DE ONDE VEM o número da aresta (cliques
// que contêm uv, uma casa por tamanho, base b) sem contar os cliques um a um. Forma: produto com correções
// (aresta-produto-correcoes-2026-12-01.md) com a árvore modular calculando NÚMEROS em vez de listas.
// Na árvore de G[V], para cada nó:
//   folha v:   N = 1 + b, vert(v) = b
//   paralelo:  N = Σ N_i − (k − 1); vert e aresta herdados
//   série:     N = ∏ N_i; vert(v ∈ C_i) = vert_i(v)·N/N_i; aresta dentro de C_i: aresta_i·N/N_i;
//              aresta u ∈ C_i, v ∈ C_j: vert_i(u)·vert_j(v)·N/(N_i N_j)
//   primo:     w_i = N_i − 1, N = Σ_{K clique de Q} ∏_{l ∈ K} w_l; S_i = Σ_{K ∋ i} ∏_{l ≠ i} w_l; S_ij idem com i, j;
//              vert(v ∈ M_i) = vert_i(v)·S_i; aresta dentro de M_i: aresta_i·S_i; aresta u ∈ M_i, v ∈ M_j: vert_i(u)·vert_j(v)·S_ij
// Ou seja: o número da aresta é um PRODUTO de fatores ao longo do caminho dela na árvore.
// Exceções X: para cada clique Y ⊆ X, árvore de G[C_Y] (C_Y = vizinhos comuns de Y fora de X), e
//   N(G) = Σ_Y b^|Y| N(C_Y); aresta uv fora de X: Σ_Y b^|Y| aresta_{C_Y}(uv); u ∈ X: Σ_{Y ∋ u} b^|Y| vert_{C_Y}(v);
//   u, v ∈ X: Σ_{Y ⊇ uv} b^|Y| N(C_Y).
// Custo S = nós das árvores + cliques (todos, não só maximais) dos quocientes primos; teto TETO → inviável.
// X por guloso (até 3), como em aresta-produto-correcoes.js. Controle: contagem direta, N e números de aresta.
// Modo "plantado": X = os quebradores plantados (sem guloso), para separar o limite do guloso do limite da forma.
// Modo "distinguidores": guloso novo. Para cada par (a, c) fora de X, D = vértices que distinguem a de c
// (N(a) Δ N(c) − {a, c} − X). Se D ⊆ X, a e c viram gêmeos (módulo de 2). Pontua cada v por Σ 2^-(|D|−1) sobre os pares
// com v ∈ D e |D| ≤ 6; põe o de maior pontuação em X; repete até 8 vezes; fica com o prefixo de menor S. Compara com o
// guloso antigo (até 3, para quando um vértice sozinho não melhora) e com os quebradores plantados.
// Modo "distinguidores porque": diagnóstico da falha com r > t (tamanhos de D por classe de par, pontuação somada por
// classe de vértice, primeiro escolhido) e um guloso alternativo, PAR MAIS BARATO: pega o par (a, c) fora de X com menor
// |D − X| > 0, põe D inteiro em X, repete; fica com o prefixo de menor S (|X| ≤ 2n/3).
// Modo "distinguidores penaliza": a pontuação de v é dividida por uma penalidade de cliques em X.
//   A: c(G[X ∩ N(v)]) = quantos cliques novos v cria dentro de X (exato; 1 quando X está vazio);
//   B: 1 + Σ_{u ∈ N(v) fora de X} sc(u)/max sc — v é vizinho de outros candidatos fortes (antecipa os cliques futuros).
// Uso: node aresta-numero-fatorado.js [semente=1] [plantado | distinguidores [muitos | porque | penaliza]]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const B = i => 1n << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const bits = x => { const o = []; for (let i = 0; x; i++, x >>= 1n) if (x & 1n) o.push(i); return o; };
const TETO = 2e5;
const chave = (u, v) => u < v ? u + ',' + v : v + ',' + u;

function componentes(adj, V) { const out = []; let resto = V;
  while (resto) { let C = resto & -resto, fr = C; while (fr) { let nx = 0n; for (const v of bits(fr)) nx |= adj[v] & resto; nx &= ~C; C |= nx; fr = nx; } out.push(C); resto &= ~C; }
  return out; }
function fecho(adj, V, S) { for (;;) { let achou = false; for (const x of bits(V & ~S)) { const viz = adj[x] & S; if (viz && viz !== S) { S |= B(x); achou = true; } } if (!achou) return S; } }
function conta(adj, V) { const c = [1]; const rec = (P, k) => { for (const v of bits(P)) { c[k + 1] = (c[k + 1] || 0) + 1; P &= ~B(v); rec(P & adj[v], k + 1); } }; rec(V, 0); return c; }
const num = (c, b) => c.reduce((s, x, k) => s + BigInt(x) * b ** BigInt(k), 0n);

function arvore(adj, adjC, V, b, est) {
  est.nos++;
  if (pc(V) === 1) { const v = bits(V)[0]; return { N: 1n + b, vert: new Map([[v, b]]), ares: new Map() }; }
  const comp = componentes(adj, V);
  if (comp.length > 1) { const f = comp.map(C => arvore(adj, adjC, C, b, est)), vert = new Map(), ares = new Map();
    for (const r of f) { for (const [k, x] of r.vert) vert.set(k, x); for (const [k, x] of r.ares) ares.set(k, x); }
    return { N: f.reduce((s, r) => s + r.N, 0n) - BigInt(f.length - 1), vert, ares }; }
  const coc = componentes(adjC, V);
  if (coc.length > 1) { const f = coc.map(C => arvore(adj, adjC, C, b, est)), N = f.reduce((s, r) => s * r.N, 1n), vert = new Map(), ares = new Map();
    f.forEach(r => { const fa = N / r.N; for (const [k, x] of r.vert) vert.set(k, x * fa); for (const [k, x] of r.ares) ares.set(k, x * fa); });
    for (let i = 0; i < f.length; i++) for (let j = i + 1; j < f.length; j++) { const fa = N / (f[i].N * f[j].N);
      for (const [u, xu] of f[i].vert) for (const [v, xv] of f[j].vert) ares.set(chave(u, v), xu * xv * fa); }
    return { N, vert, ares }; }
  const vs = bits(V), mods = []; let feito = 0n;
  for (const u of vs) { if (feito & B(u)) continue; let M = B(u); for (const v of vs) if (v !== u) { const F = fecho(adj, V, B(u) | B(v)); if (F !== V) M |= F; } mods.push(M); feito |= M; }
  const f = mods.map(M => arvore(adj, adjC, M, b, est)), rep = mods.map(M => bits(M)[0]), k = mods.length;
  const q = Array(k).fill(0n); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j && (adj[rep[i]] & B(rep[j]))) q[i] |= B(j);
  const w = f.map(r => r.N - 1n), S = Array(k).fill(0n), Sij = new Map(); let N = 0n;
  const rec = (K, P, prod) => {                         // todos os cliques de Q, inclusive o vazio
    if (++est.cliquesQ > TETO) throw new Error('teto');
    N += prod; for (const i of K) S[i] += prod / w[i];
    for (let a = 0; a < K.length; a++) for (let c = a + 1; c < K.length; c++) { const kk = K[a] * k + K[c]; Sij.set(kk, (Sij.get(kk) || 0n) + prod / (w[K[a]] * w[K[c]])); }
    for (const v of bits(P)) { P &= ~B(v); rec([...K, v], P & q[v], prod * w[v]); } };
  rec([], B(k) - 1n, 1n);
  const vert = new Map(), ares = new Map();
  f.forEach((r, i) => { for (const [kk, x] of r.vert) vert.set(kk, x * S[i]); for (const [kk, x] of r.ares) ares.set(kk, x * S[i]); });
  for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) if (q[i] & B(j)) { const s = Sij.get(i * k + j);
    for (const [u, xu] of f[i].vert) for (const [v, xv] of f[j].vert) ares.set(chave(u, v), xu * xv * s); }
  return { N, vert, ares };
}
function forma(adj, adjC, n, X, b) {                    // { N, ares (Map), S } ; S = Infinity se estoura
  const V = B(n) - 1n, xs = bits(X), est = { nos: 0, cliquesQ: 0 }; let N = 0n; const ares = new Map();
  const soma = (kk, x) => ares.set(kk, (ares.get(kk) || 0n) + x);
  try {
    const cliquesX = [];                                // cliques Y dentro de X (inclusive o vazio), sem varrer 2^|X|
    const rx = (Y, P) => { cliquesX.push(Y); if (cliquesX.length > TETO) throw new Error('teto'); for (const v of bits(P)) { P &= ~B(v); rx([...Y, v], P & adj[v]); } };
    rx([], X); est.nY = cliquesX.length;
    for (const Y of cliquesX) {
      let C = V & ~X; for (const y of Y) C &= adj[y];
      const r = C ? arvore(adj, adjC, C, b, est) : { N: 1n, vert: new Map(), ares: new Map() }, by = b ** BigInt(Y.length);
      est.nos++; N += by * r.N;
      for (const [kk, x] of r.ares) soma(kk, by * x);
      for (const y of Y) for (const [v, x] of r.vert) soma(chave(y, v), by * x);
      for (let i = 0; i < Y.length; i++) for (let j = i + 1; j < Y.length; j++) soma(chave(Y[i], Y[j]), by * r.N);
    }
  } catch (e) { if (e.message !== 'teto') throw e; return { N: null, ares: null, S: Infinity }; }
  return { N, ares, S: est.nos + est.cliquesQ, nY: est.nY };
}
function analisa(nome, n, adj, maxCtrl = 60, Xfix = null) {
  const t0 = process.hrtime.bigint(), V = B(n) - 1n, adjC = adj.map((a, i) => V & ~a & ~B(i)), b = B(n);
  let X = 0n, atual = Xfix === null ? forma(adj, adjC, n, 0n, b) : { S: NaN }; const S0 = atual.S;
  if (Xfix !== null) { X = Xfix; atual = forma(adj, adjC, n, X, b); }
  else for (let passo = 0; passo < 3; passo++) {
    let melhor = null, mv = -1; for (let v = 0; v < n; v++) if (!(X & B(v))) { const f = forma(adj, adjC, n, X | B(v), b); if (!melhor || f.S < melhor.S) { melhor = f; mv = v; } }
    if (!melhor || !(melhor.S < atual.S)) break; X |= B(mv); atual = melhor;
  }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const c = conta(adj, V), tot = c.reduce((s, x) => s + x, 0);
  let okN = atual.N === num(c, b), okA = 0, nA = 0;
  if (atual.ares) { let E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (adj[u] & B(v)) E.push([u, v]);
    if (E.length > maxCtrl) { for (let i = E.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [E[i], E[j]] = [E[j], E[i]]; } E = E.slice(0, maxCtrl); }
    for (const [u, v] of E) { nA++; if ((atual.ares.get(chave(u, v)) || 0n) === b * b * num(conta(adj, adj[u] & adj[v]), b)) okA++; } }
  const f = x => x === Infinity ? 'inviável' : String(x);
  console.log(`${nome.padEnd(28)} ${String(n).padEnd(3)} ${String(tot).padEnd(9)} ${f(S0).padEnd(9)} ${String(pc(X)).padEnd(4)} ${f(atual.S).padEnd(9)} ${(okN ? 'sim' : 'NÃO').padEnd(4)} ${(okA + '/' + nA).padEnd(7)} ${ms.toFixed(0).padStart(7)}`);
  return okN && okA === nA && atual.S !== Infinity;
}
const vazio = n => Array(n).fill(0n);
const liga = (a, i, j) => { a[i] |= B(j); a[j] |= B(i); };
const mm = (t, extra) => { const n = 3 * t + extra, a = vazio(n); for (let i = 0; i < 3 * t; i++) for (let j = i + 1; j < 3 * t; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return { n, a }; };
function gnp(n, p) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(a, i, j); return a; }

if (process.argv[3] === 'distinguidores') {
  const muitos = process.argv[4] === 'muitos', DMAX = +(process.env.DMAX || 6), KMAX = (muitos || process.argv[4] === 'porque' || process.argv[4] === 'penaliza') ? 64 : 8;   // DMAX: corte de |D| (variável de ambiente; padrão 6)   // "muitos": sem o limite de 8 (para quando ninguém pontua)
  const gulosoAntigo = (adj, adjC, n, b) => { let X = 0n, atual = forma(adj, adjC, n, 0n, b); const S0 = atual.S;
    for (let passo = 0; passo < 3; passo++) { let melhor = null, mv = -1; for (let v = 0; v < n; v++) if (!(X & B(v))) { const f = forma(adj, adjC, n, X | B(v), b); if (!melhor || f.S < melhor.S) { melhor = f; mv = v; } }
      if (!melhor || !(melhor.S < atual.S)) break; X |= B(mv); atual = melhor; }
    return { X, f: atual, S0 }; };
  const porDistinguidores = (adj, adjC, n, b, pen = null) => {
    const V = B(n) - 1n; let X = 0n, melhor = { X: 0n, f: forma(adj, adjC, n, 0n, b) };
    for (let passo = 0; passo < KMAX; passo++) {
      const sc = Array(n).fill(0);
      for (let a = 0; a < n; a++) if (!(X & B(a))) for (let c = a + 1; c < n; c++) if (!(X & B(c))) {
        const D = (adj[a] ^ adj[c]) & V & ~X & ~B(a) & ~B(c), d = pc(D);
        if (d === 0 || d > DMAX) continue; const w = 1 / 2 ** (d - 1); for (const v of bits(D)) sc[v] += w; }
      if (pen) { const mx = sc.reduce((x, y) => Math.max(x, y), 0), pp = Array(n).fill(1);
        for (let i = 0; i < n; i++) if (!(X & B(i)) && sc[i] > 0) {
          if (pen === 'A') pp[i] = conta(adj, X & adj[i]).reduce((x, y) => x + y, 0);
          else { let q = 1; for (const u of bits(adj[i] & V & ~X)) q += sc[u] / mx; pp[i] = q; } }
        for (let i = 0; i < n; i++) sc[i] /= pp[i]; }
      let v = -1; for (let i = 0; i < n; i++) if (!(X & B(i)) && sc[i] > 0 && (v < 0 || sc[i] > sc[v])) v = i;
      if (v < 0) break; X |= B(v);
      const f = forma(adj, adjC, n, X, b); if (f.S < melhor.f.S) melhor = { X, f };
    }
    return melhor; };
  const controle = (adj, n, b, f) => { if (f.S === Infinity) return '-';
    const c = conta(adj, B(n) - 1n); if (f.N !== num(c, b)) return 'NÃO';
    let E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (adj[u] & B(v)) E.push([u, v]);
    for (let i = E.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [E[i], E[j]] = [E[j], E[i]]; }
    for (const [u, v] of E.slice(0, 40)) if ((f.ares.get(chave(u, v)) || 0n) !== b * b * num(conta(adj, adj[u] & adj[v]), b)) return 'NÃO';
    return 'sim'; };
  const fm = x => x === Infinity ? 'inviável' : String(x);
  if (process.argv[4] === 'penaliza') {
    console.log('grafo                     n   plantado S  sem penalidade: achados  S        A: achados  S        ms      B: achados  S        ms      controle (A/B)');
    const G = [];
    for (const [t, r] of [[7, 6], [7, 9], [7, 12], [7, 18], [9, 12], [9, 18], [9, 24], [11, 15], [11, 24]]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3));
      let X = 0n; for (let k = 0; k < r; k++) X |= B(3 * t + k); G.push([`MM+${r}, t=${t}`, 3 * t + r, a, X]); }
    for (const [t, eps] of [[7, 0.03], [9, 0.03], [9, 0.1]]) { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); } G.push([`Moon–Moser ε=${eps}, t=${t}`, n, a, null]); }
    for (const [n, p] of [[20, 0.5], [30, 0.5], [20, 0.9], [25, 0.9]]) G.push([`G(${n}; ${p})`, n, gnp(n, p), null]);
    for (const [nome, n, a, Xp] of G) {
      const V = B(n) - 1n, adjC = a.map((x, i) => V & ~x & ~B(i)), b = B(n);
      const pl = Xp === null ? null : forma(a, adjC, n, Xp, b), d0 = porDistinguidores(a, adjC, n, b);
      let t0 = process.hrtime.bigint(); const dA = porDistinguidores(a, adjC, n, b, 'A'), msA = Number(process.hrtime.bigint() - t0) / 1e6;
      t0 = process.hrtime.bigint(); const dB = porDistinguidores(a, adjC, n, b, 'B'), msB = Number(process.hrtime.bigint() - t0) / 1e6;
      const ach = d => Xp === null ? pc(d.X) + ' exc.' : pc(d.X & Xp) + '/' + pc(Xp);
      console.log(`${nome.padEnd(25)} ${String(n).padEnd(3)} ${(pl === null ? '-' : fm(pl.S)).padEnd(11)} ${ach(d0).padEnd(23)} ${fm(d0.f.S).padEnd(8)} ${ach(dA).padEnd(11)} ${fm(dA.f.S).padEnd(8)} ${msA.toFixed(0).padEnd(7)} ${ach(dB).padEnd(11)} ${fm(dB.f.S).padEnd(8)} ${msB.toFixed(0).padEnd(7)} ${controle(a, n, b, dA.f)}/${controle(a, n, b, dB.f)}`);
    }
    process.exit(0);
  }
  if (process.argv[4] === 'porque') {
    const parBarato = (adj, adjC, n, b) => {
      const V = B(n) - 1n; let X = 0n, melhor = { X: 0n, f: forma(adj, adjC, n, 0n, b) };
      for (;;) { let Dm = 0n, dm = Infinity;
        for (let a = 0; a < n; a++) if (!(X & B(a))) for (let c = a + 1; c < n; c++) if (!(X & B(c))) {
          const D = (adj[a] ^ adj[c]) & V & ~X & ~B(a) & ~B(c), d = pc(D); if (d > 0 && d < dm) { dm = d; Dm = D; } }
        if (dm === Infinity || pc(X | Dm) > 2 * n / 3) break; X |= Dm;
        const f = forma(adj, adjC, n, X, b); if (f.S < melhor.f.S) melhor = { X, f }; }
      return melhor; };
    const media = v => v.length ? (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1) : '-';
    console.log('grafo              n   |D| trio  |D| quebr.  pont. quebr.  pont. MM   1º escolhido  dist: achados  S        par barato: |X|  achados  S      ms     plantado S  controle (dist/par)');
    for (const [t, r] of [[7, 6], [7, 9], [7, 12], [7, 18], [9, 9], [9, 12], [9, 18], [9, 24], [11, 11], [11, 15], [11, 24]]) {
      const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3));
      let Xp = 0n; for (let k = 0; k < r; k++) Xp |= B(3 * t + k);
      const V = B(n) - 1n, adjC = a.map((x, i) => V & ~x & ~B(i)), b = B(n), dTrio = [], dQ = [], sc = Array(n).fill(0);
      for (let u = 0; u < n; u++) for (let c = u + 1; c < n; c++) { const D = (a[u] ^ a[c]) & V & ~B(u) & ~B(c), d = pc(D);
        if (c < 3 * t && Math.floor(u / 3) === Math.floor(c / 3)) dTrio.push(d); else if (u >= 3 * t) dQ.push(d);
        if (d > 0 && d <= DMAX) for (const v of bits(D)) sc[v] += 1 / 2 ** (d - 1); }
      let pq = 0, pm = 0, top = 0; for (let v = 0; v < n; v++) { if (v >= 3 * t) pq += sc[v]; else pm += sc[v]; if (sc[v] > sc[top]) top = v; }
      const d = porDistinguidores(a, adjC, n, b), t0 = process.hrtime.bigint(), pb = parBarato(a, adjC, n, b), ms = Number(process.hrtime.bigint() - t0) / 1e6, pl = forma(a, adjC, n, Xp, b);
      console.log(`${('MM+' + r + ', t=' + t).padEnd(18)} ${String(n).padEnd(3)} ${media(dTrio).padEnd(9)} ${media(dQ).padEnd(11)} ${pq.toExponential(2).padEnd(13)} ${pm.toExponential(2).padEnd(10)} ${(top >= 3 * t ? 'quebrador' : 'vértice MM').padEnd(13)} ${(pc(d.X & Xp) + '/' + r).padEnd(14)} ${fm(d.f.S).padEnd(8)} ${String(pc(pb.X)).padEnd(16)} ${(pc(pb.X & Xp) + '/' + r).padEnd(8)} ${fm(pb.f.S).padEnd(6)} ${ms.toFixed(0).padEnd(6)} ${fm(pl.S).padEnd(11)} ${controle(a, n, b, d.f)}/${controle(a, n, b, pb.f)}`);
    }
    process.exit(0);
  }
  if (muitos) {                                         // MM + r quebradores, soltos ou ligados entre si; X plantado e X dos distinguidores
    console.log('grafo                              n   cliques    plantado: cliques em X  S       dist: |X|  achados  S        ms      controle (plant/dist)');
    const linhas = [];
    for (const t of [7, 9, 11]) for (const r of [6, 12, 18, 24]) linhas.push([t, r, false]);
    for (const r of [6, 10, 14]) linhas.push([7, r, true]);
    for (const [t, r, ligados] of linhas) {
      const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3));
      if (ligados) for (let k = 0; k < r; k++) for (let l = k + 1; l < r; l++) liga(a, 3 * t + k, 3 * t + l);
      let Xp = 0n; for (let k = 0; k < r; k++) Xp |= B(3 * t + k);
      const V = B(n) - 1n, adjC = a.map((x, i) => V & ~x & ~B(i)), b = B(n);
      const pl = forma(a, adjC, n, Xp, b);
      const t0 = process.hrtime.bigint(), d = porDistinguidores(a, adjC, n, b), ms = Number(process.hrtime.bigint() - t0) / 1e6;
      const tot = conta(a, V).reduce((x, y) => x + y, 0);
      console.log(`${('MM+' + r + (ligados ? ' ligados' : ' soltos') + ', t=' + t).padEnd(34)} ${String(n).padEnd(3)} ${String(tot).padEnd(10)} ${String(pl.nY ?? '-').padEnd(23)} ${fm(pl.S).padEnd(7)} ${String(pc(d.X)).padEnd(10)} ${(pc(d.X & Xp) + '/' + r).padEnd(8)} ${fm(d.f.S).padEnd(8)} ${ms.toFixed(0).padEnd(7)} ${controle(a, n, b, pl)}/${controle(a, n, b, d.f)}`);
    }
    process.exit(0);
  }
  const G = [];
  for (const t of [7, 11]) { const { n, a } = mm(t, 2); for (let i = 0; i < t; i++) { liga(a, 3 * t, 3 * i); liga(a, 3 * t + 1, 3 * i + 1); } G.push([`MM+x+y, t=${t}`, n, a, B(3 * t) | B(3 * t + 1)]); }
  for (const [t, r] of [[7, 3], [11, 3], [7, 6], [9, 6], [11, 6], [9, 9]]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3));
    let X = 0n; for (let k = 0; k < r; k++) X |= B(3 * t + k); G.push([`MM+${r} quebradores, t=${t}`, n, a, X]); }
  for (const [t, eps] of [[7, 0.03], [9, 0.03], [9, 0.1]]) { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); } G.push([`Moon–Moser ε=${eps}, t=${t}`, n, a, null]); }
  for (const [n, p] of [[20, 0.5], [30, 0.5], [20, 0.9], [25, 0.9]]) G.push([`G(${n}; ${p})`, n, gnp(n, p), null]);
  console.log('grafo                        n   S sem X   antigo |X|:S   ms      distinguidores |X|:S  plantados em X  ms     plantado |X|:S  controle (antigo/dist/plant)');
  let melhorOuIgual = 0, estrito = 0;
  for (const [nome, n, a, Xp] of G) {
    const V = B(n) - 1n, adjC = a.map((x, i) => V & ~x & ~B(i)), b = B(n);
    let t0 = process.hrtime.bigint(); const g = gulosoAntigo(a, adjC, n, b); const msA = Number(process.hrtime.bigint() - t0) / 1e6;
    t0 = process.hrtime.bigint(); const d = porDistinguidores(a, adjC, n, b); const msD = Number(process.hrtime.bigint() - t0) / 1e6;
    const pl = Xp === null ? null : forma(a, adjC, n, Xp, b);
    if (d.f.S <= g.f.S) melhorOuIgual++; if (d.f.S < g.f.S) estrito++;
    console.log(`${nome.padEnd(28)} ${String(n).padEnd(3)} ${fm(g.S0).padEnd(9)} ${(pc(g.X) + ':' + fm(g.f.S)).padEnd(14)} ${msA.toFixed(0).padEnd(7)} ${(pc(d.X) + ':' + fm(d.f.S)).padEnd(21)} ${(Xp === null ? '-' : pc(d.X & Xp) + '/' + pc(Xp)).padEnd(15)} ${msD.toFixed(0).padEnd(6)} ${(pl === null ? '-' : pc(Xp) + ':' + fm(pl.S)).padEnd(15)} ${controle(a, n, b, g.f)}/${controle(a, n, b, d.f)}/${pl === null ? '-' : controle(a, n, b, pl)}`);
  }
  console.log(`
resumo: distinguidores ≤ antigo em ${melhorOuIgual}/${G.length}; estritamente menor em ${estrito}/${G.length}`);
  process.exit(0);
}
if (process.argv[3] === 'plantado') {
  console.log('== plantado: X = os r quebradores (S sem X não calculado)');
  console.log('grafo                        n   cliques   S sem X   |X|  S com X   N ok arestas ms');
  let ok = 0, tot = 0;
  for (const [t, r] of [[11, 3], [7, 6], [9, 6], [11, 6]]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3));
    let X = 0n; for (let k = 0; k < r; k++) X |= B(3 * t + k); tot++; if (analisa(`MM+${r} quebradores, t=${t}`, n, a, 60, X)) ok++; }
  console.log(`
resumo plantado: ${ok}/${tot} grafos com N e números de aresta conferidos e forma viável`);
  process.exit(0);
}
// E1: o exemplo do Guilherme, base 10, sem exceções
console.log('== E1. K4 e K4 sem cd, base 10: o número como produto de fatores');
for (const tira of [false, true]) {
  const a = vazio(4); for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (!(tira && i === 2 && j === 3)) liga(a, i, j);
  const V = B(4) - 1n, adjC = a.map((x, i) => V & ~x & ~B(i)), r = arvore(a, adjC, V, 10n, { nos: 0, cliquesQ: 0 });
  console.log(`${tira ? 'K4 sem cd' : 'K4'}: N = ${r.N}  (casas a partir das unidades: ${String(r.N).split('').reverse().join(' ')})`);
  for (const [kk, x] of [...r.ares].sort()) console.log(`  aresta ${kk.split(',').map(i => 'abcd'[i]).join('')}: ${x} = 100 · ${x / 100n}`);
}
console.log(`  fatores: K4 = (1+b)^4 = ${11n ** 4n}; K4 sem cd = (1+b)·(1+b)·(1+2b) = ${11n * 11n * 21n}; aresta ab sem cd = b·b·(1+2b) = ${10n * 10n * 21n}; aresta ac sem cd = b·b·(1+b) = ${10n * 10n * 11n}`);

console.log('\n== E2. famílias (b = 2^n); custo S = nós + cliques dos quocientes primos');
console.log('grafo                        n   cliques   S sem X   |X|  S com X   N ok arestas ms');
let ok = 0, tot = 0; const conta1 = r => { tot++; if (r) ok++; };
for (const t of [5, 7, 9, 11]) { const { n, a } = mm(t, 2); for (let i = 0; i < t; i++) { liga(a, 3 * t, 3 * i); liga(a, 3 * t + 1, 3 * i + 1); } conta1(analisa(`MM+x+y, t=${t}`, n, a)); }
for (const [t, r] of [[7, 3], [11, 3], [7, 6], [9, 6]]) { const { n, a } = mm(t, r); for (let k = 0; k < r; k++) for (let i = 0; i < t; i++) liga(a, 3 * t + k, 3 * i + Math.floor(rnd() * 3)); conta1(analisa(`MM+${r} quebradores, t=${t}`, n, a)); }
for (const [t, eps] of [[7, 0.03], [9, 0.03], [9, 0.1]]) { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const e = Math.floor(i / 3) !== Math.floor(j / 3); if (e !== (rnd() < eps)) liga(a, i, j); } conta1(analisa(`Moon–Moser ε=${eps}, t=${t}`, n, a)); }
for (const [n, p] of [[20, 0.5], [30, 0.5], [20, 0.9], [25, 0.9]]) conta1(analisa(`G(${n}; ${p})`, n, gnp(n, p)));
console.log(`\nresumo: ${ok}/${tot} grafos com N e todos os números de aresta conferidos iguais à contagem direta e forma viável`);
