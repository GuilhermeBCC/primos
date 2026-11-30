// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.algos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
'use strict';
const L = require('./lib.js');
const { C, MUT, popc, vazio, tem, liga, desliga, maior, menor, popcAcima, E, binom, colexDe, colexDecod, lexDe, lexDecod, colorirTopo, coresLab } = L;
class Estouro extends Error {}
const LIM = { nos: +(process.env.LIM_NOS || 2e8) };

// ===== Referência 1: BK pivô + cores (bkCores de dobra-indice-poda.js / linha "cores" de bk-poda-teto.js) =====
function bkCores(G) {
  const n = G.n, W = G.W; let best = 0, nos = 0; const b1 = new Uint32Array(W), b2 = new Uint32Array(W);
  (function rec(r, P, X) {
    C.passos++; if (++nos > LIM.nos) throw new Estouro();
    if (vazio(P) && vazio(X)) { if (r > best) best = r; return; }
    if (vazio(P)) return;
    if (r + coresLab(G, P, b1, b2) <= best) return;
    let piv = -1, m = -1, np = popc(P);
    for (let w = 0; w < W; w++) { let x = P[w] | X[w]; while (x) { const u = w * 32 + 31 - Math.clz32(x & -x); x &= x - 1; C.passos++; C.cons += np; let g = 0; for (let i = 0; i < W; i++) g += pc(P[i] & G.row[u][i]); if (g > m) { m = g; piv = u; } } }
    const fora = new Uint32Array(W); C.cons += np; for (let i = 0; i < W; i++) fora[i] = P[i] & ~G.row[piv][i];
    for (let w = 0; w < W; w++) { let x = fora[w]; while (x) { const v = w * 32 + 31 - Math.clz32(x & -x); x &= x - 1;
      const P2 = new Uint32Array(W), X2 = new Uint32Array(W); C.cons += popc(P) + popc(X);
      for (let i = 0; i < W; i++) { P2[i] = P[i] & G.row[v][i]; X2[i] = X[i] & G.row[v][i]; }
      rec(r + 1, P2, X2); desliga(P, v); liga(X, v); } }
  })(0, cheio(n, W), new Uint32Array(W));
  return { omega: best, nos };
}
const pc = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function cheio(n, W) { const m = new Uint32Array(W); for (let v = 0; v < n; v++) liga(m, v); return m; }
function abaixoDe(k1, W) { const m = new Uint32Array(W); for (let v = 0; v < k1; v++) liga(m, v); return m; } // {0..k1-1}

// ===== Referência 2 e variante B: a dobra de dobra-indice-poda.js (com poda) =====
// modo 'pos'  = como o lab: posição lex por naFrente (fórmula dos vértices, O(1)).
// modo 'arestas' (variante B) = R(T) = Σ_v C(n−v, 1 + d↑(v)) pela forma telescopada; o vértice novo k tem d↑ = |T|
//   e não muda o termo de ninguém (as descidas de T sobem juntas com o tamanho): R({k}∪T) = R(T) + C(n−k, |T|+1).
function dobra(G, modo) {
  const n = G.n, W = G.W, Cb = binom(n), b1 = new Uint32Array(W), b2 = new Uint32Array(W);
  const naFrente = (k, m, posT) => posT + (Cb(n, m + 1) - Cb(n - k + 1, m + 1)) - (Cb(n, m) - Cb(n - k, m));
  let rec = 0, recNome = null, recTam = 0; const acender = (K) => { if (K >= 2) C.passos++; };
  // guloso (literal do lab)
  { let melhor = n ? 1 : 0, mv = n ? [1] : [];
    for (let s = 0; s < n; s++) { const K = new Uint32Array(W); liga(K, s); const P = G.row[s].slice();
      while (!vazio(P)) { let b = -1, g = -1; const np = popc(P);
        for (let v = 0; v < n; v++) if (tem(P, v)) { C.passos++; C.cons += np; let x = 0; for (let i = 0; i < W; i++) x += pc(G.row[v][i] & P[i]); if (x > g) { g = x; b = v; } }
        liga(K, b); C.cons += popc(P); for (let i = 0; i < W; i++) P[i] &= G.row[b][i]; }
      if (popc(K) > melhor) { melhor = popc(K); mv = []; for (let v = 0; v < n; v++) if (tem(K, v)) mv.push(v + 1); } }
    rec = melhor; recTam = melhor;
    recNome = modo === 'arestas' ? (Cb(n, melhor) - Cb.u - lexDe(mv, n, Cb)) : lexDe(mv, n, Cb); if (melhor >= 2) acender(melhor); }
  let lista = [], guardados = 0, maxLista = 0;
  const fica = (tam, cand) => { C.passos++; if (tam + popc(cand) <= rec) return false; return tam + coresLab(G, cand, b1, b2) > rec; };
  for (let k = n; k >= 1; k--) {
    const ab = abaixoDe(k - 1, W), Nk = new Uint32Array(W); C.cons += k - 1; for (let i = 0; i < W; i++) Nk[i] = G.row[k - 1][i] & ab[i];
    const novos = [];
    if (1 > rec) { rec = 1; recTam = 1; recNome = modo === 'arestas' ? Cb(n, 1) - Cb.u - Cb(n - k, 1) : (Cb.big ? BigInt(k - 1) : k - 1); }
    const nome1 = modo === 'arestas' ? Cb(n - k, 1) : (Cb.big ? BigInt(k - 1) : k - 1);
    if (fica(1, Nk)) novos.push({ tam: 1, nome: nome1, cand: Nk });
    for (const t of lista) {
      C.passos++; if (!tem(t.cand, k - 1)) continue;
      const tam = t.tam + 1, nome = modo === 'arestas' ? t.nome + Cb(n - k, t.tam + 1) : naFrente(k, t.tam, t.nome);
      const cand = new Uint32Array(W); C.passos++; C.cons += popc(t.cand); for (let i = 0; i < W; i++) cand[i] = t.cand[i] & Nk[i];
      acender(tam);
      if (tam > rec) { rec = tam; recTam = tam; recNome = nome; }
      if (fica(tam, cand)) novos.push({ tam, nome, cand });
    }
    lista = lista.filter(t => { C.passos++; let x = 0; for (let i = 0; i < W; i++) x += pc(t.cand[i] & ab[i]); return t.tam + x > rec; });
    lista = lista.concat(novos); guardados += novos.length; maxLista = Math.max(maxLista, lista.length);
    if (lista.length > 3e6) throw new Estouro();
  }
  // nome → vértices (1-based)
  let pos = modo === 'arestas' ? Cb(n, recTam) - Cb.u - recNome : recNome;
  if (MUT === 'B' && modo === 'arestas') pos = pos + Cb.u;
  const S1 = recTam >= 1 ? lexDecod(pos, recTam, n, Cb) : [];
  return { omega: rec, clique: S1.map(v => v - 1), guardados, maxLista };
}

// ===== Variante A: busca crescente (filho v > max S), clique corrente = (colex, k), adjacência pela camada e(a,b) =====
// Poda por cores: coloração por classes tirando o MAIOR rótulo primeiro; ub(v) = maior cor em P ∩ {≥ v} limita o clique
// com primeiro vértice novo ≥ v. Filhos em ordem crescente; para no primeiro v com k + ub(v) ≤ recorde.
// opções: indice (mantém colex), memo (conjunto de colex já visitados, por k), linhas (usa linhas em bits em vez da camada;
//         mesmas consultas, só mais rápido), repP (conta P repetidos: onde um memo por subproblema pegaria).
function buscaA(G, op = {}) {
  const n = G.n, W = G.W, Cb = binom(n), b1 = new Uint32Array(W), b2 = new Uint32Array(W), col = new Int32Array(n);
  let best = 0, bestColex = Cb.z, nos = 0, hits = 0, repP = 0; const vis = op.memo ? new Map() : null, vistosP = op.repP ? new Set() : null;
  const usaIdx = op.indice !== false;
  function filho(P, v, dst) { // dst = P ∩ N(v) ∩ {>v}
    dst.fill(0); C.passos++;
    if (op.linhas) { C.cons += popcAcima(P, v); const r = G.row[v]; for (let i = 0; i < W; i++) dst[i] = P[i] & r[i]; for (let u = 0; u <= v; u++) desliga(dst, u); return; }
    for (let w = (v + 1) >>> 5; w < W; w++) { let x = P[w]; while (x) { const u = w * 32 + 31 - Math.clz32(x & -x); x &= x - 1; if (u > v && E(G, v, u)) liga(dst, u); } }
  }
  function colorir(P) { // como colorirTopo, mas lendo a camada quando !linhas
    if (op.linhas) return colorirTopo(G, P, col, b1, b2);
    b1.set(P); let k = 0;
    while (!vazio(b1)) { k++; b2.set(b1);
      while (!vazio(b2)) { C.passos++; const v = maior(b2); desliga(b2, v); desliga(b1, v); col[v] = k;
        for (let w = 0; w < W; w++) { let x = b2[w]; while (x) { const u = w * 32 + 31 - Math.clz32(x & -x); x &= x - 1; if (E(G, u, v)) desliga(b2, u); } } } }
    return k;
  }
  (function rec(k, colex, P) {
    C.passos++; if (++nos > LIM.nos) throw new Estouro();
    if (k > best) { best = k; bestColex = colex; }
    if (vazio(P)) return;
    if (vistosP) { const ch = P.join(','); if (vistosP.has(ch)) repP++; else vistosP.add(ch); }
    colorir(P);
    const vs = [], ub = []; let m = 0;
    for (let v = n - 1; v >= 0; v--) if (tem(P, v)) { if (col[v] > m) m = col[v]; vs.push(v); ub.push(m); }
    const lim = MUT === 'A2' ? 1 : 0;
    for (let i = vs.length - 1; i >= 0; i--) {
      if (k + ub[i] - lim <= best) break;
      const v = vs[i]; let c2 = colex;
      if (usaIdx) { c2 = colex + Cb(MUT === 'A' ? v + 1 : v, k + 1); // colex(S ∪ {v}) = colex(S) + C(v_1 − 1, k + 1), v_1 = v + 1
        if (vis) { let s = vis.get(k + 1); if (!s) vis.set(k + 1, s = new Set()); if (s.has(c2)) hits++; else s.add(c2); } }
      const P2 = new Uint32Array(W); filho(P, v, P2); rec(k + 1, c2, P2);
    }
  })(0, Cb.z, cheio(n, W));
  const clique = usaIdx && best ? colexDecod(bestColex, best, Cb, n).map(v => v - 1) : null;
  return { omega: best, clique, nos, hits, repP, colex: bestColex };
}

// ===== Referência 3: MCQ (ramifica na ordem das cores; o clique NÃO cresce em ordem de rótulo) =====
// [relato: esquema MCQ de Tomita-Seki, de memória, NÃO LIDO]. Índice colex mantido por inserção: custo = vértices acima de v + 1.
function mcq(G) {
  const n = G.n, W = G.W, b1 = new Uint32Array(W), b2 = new Uint32Array(W); let best = 0, nos = 0, idxOps = 0;
  (function rec(S, P) { // S = lista crescente de rótulos
    C.passos++; if (++nos > LIM.nos) throw new Estouro();
    if (S.length > best) best = S.length;
    if (vazio(P)) return;
    b1.set(P); const ord = [], cor = []; let k = 0;
    while (!vazio(b1)) { k++; b2.set(b1);
      while (!vazio(b2)) { C.passos++; const v = menor(b2); desliga(b2, v); desliga(b1, v); ord.push(v); cor.push(k);
        C.cons += popc(b2); for (let i = 0; i < W; i++) b2[i] &= ~G.row[v][i]; } }
    for (let i = ord.length - 1; i >= 0; i--) {
      if (S.length + cor[i] <= best) return;
      const v = ord[i], P2 = new Uint32Array(W); C.passos++; C.cons += popc(P); for (let j = 0; j < W; j++) P2[j] = P[j] & G.row[v][j];
      let a = 0; for (const s of S) if (s > v) a++; idxOps += a + 1;
      const S2 = S.concat([v]).sort((x, y) => x - y); rec(S2, P2); desliga(P, v);
    }
  })([], cheio(n, W));
  return { omega: best, nos, idxOps };
}

// ===== Variante C1: salto na fita. Decisão "há k-clique?" andando nos ÍNDICES lex da camada k. =====
// No prefixo (s_1..s_{p−1}), com a = s_{p−1}, o primeiro k-conjunto do bloco do candidato x tem índice
//   base + w_p(a, x),  w_p(a, x) = C(n−a, k−p+1) − C(n−x+1, k−p+1)  (o peso da aresta da corrente).
// Aresta ausente e(s_i, x) ⇒ o bloco inteiro de x é pulado (o próximo x já começa no índice certo).
// 'puro' : lê as arestas e(s_i, x), i < p, uma a uma, até a primeira ausente.
// 'cores': mantém P = vizinhos comuns acima de a; pula o bloco do prefixo se (p−1) + cores(P) < k.
// Confere: na falha o índice final é C(n,k) (a fita inteira coberta pelos saltos); no achado é o combToIndex.
// ω: decisões k = 2, 3, ... até a primeira falha.
function salto(G, modo) {
  const n = G.n, W = G.W, Cb = binom(n), b1 = new Uint32Array(W), b2 = new Uint32Array(W); let nos = 0, erros = 0;
  const w = (p, a, x, k) => Cb(n - a, k - p + 1) - Cb(n - x + 1, k - p + 1);
  function decide(k) {
    const S = [];
    function rec(p, a, base, P) {
      if (p > k) return { achou: true, idx: base, S: S.slice() };
      if (++nos > LIM.nos) throw new Estouro();
      const fimBloco = base + w(p, a, n + 1, k);
      if (modo === 'cores') { C.passos++; if ((p - 1) + coresLab(G, P, b1, b2) < k) return { achou: false, idx: fimBloco }; }
      for (let x = a + 1; x <= n - (k - p); x++) {
        if (modo === 'cores') { if (!tem(P, x - 1)) continue; }
        C.passos++;
        if (modo !== 'cores') { let ok = true; for (const s of S) if (!E(G, s - 1, x - 1)) { ok = false; break; } if (!ok) continue; }
        let P2 = null;
        if (modo === 'cores') { P2 = new Uint32Array(W); C.passos++; C.cons += popcAcima(P, x - 1); for (let i = 0; i < W; i++) P2[i] = P[i] & G.row[x - 1][i]; for (let u = 0; u < x; u++) desliga(P2, u); }
        S.push(x); const r = rec(p + 1, x, base + (MUT === 'C' && p === 2 ? Cb.u : Cb.z) + w(p, a, x, k), P2); S.pop();
        if (r.achou) return r;
      }
      return { achou: false, idx: fimBloco };
    }
    const r = rec(1, 0, Cb.z, modo === 'cores' ? cheio(n, W) : null);
    if (!r.achou && r.idx !== Cb(n, k)) erros++;
    return r;
  }
  let omega = n ? 1 : 0, clique = n ? [0] : [];
  for (let k = 2; k <= n; k++) {
    const r = decide(k); if (!r.achou) break;
    omega = k; clique = r.S.map(v => v - 1); if (lexDe(r.S, n, Cb) !== r.idx) erros++;
  }
  return { omega, clique, nos, erros };
}

module.exports = { bkCores, dobra, buscaA, mcq, salto, Estouro, LIM };

