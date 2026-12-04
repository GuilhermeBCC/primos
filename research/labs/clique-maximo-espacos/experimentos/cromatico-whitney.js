// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cromatico-whitney
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): testar o polinômio cromático pela fórmula de Whitney,
// P(G,x) = Σ_{F ⊆ E} (−1)^|F| · x^c(F), como par de 1/ζ(2) = Π(1 − 1/p²) em grafos (quadrados-vs-grafos-2026-11-30 §4).
// Dicionário testado: inteiro sorteado ↔ coloração sorteada com x cores; "p² | n" ↔ "aresta e monocromática";
// P(e mono) = 1/x ↔ 1/p²; livre de quadrados ↔ coloração própria.
// Mede, em todos os grafos rotulados com n ≤ N1 (Whitney por 2^m somas) e n ≤ N2 (o resto):
//  W. Whitney = contagem independente (partições em conjuntos independentes, P = Σ_k p_k·(x)_k);
//  I. P(todas as arestas de F mono) = x^(c(F) − n), por força bruta em K_n com x = 3, e é o produto Π 1/x
//     exatamente quando F é floresta;
//  E. P(G,x) = x^n·(1 − 1/x)^m (o "produto de Euler") exatamente quando G é floresta;
//  B. P(G,x) = x^c(G) · Π_blocos P(B,x)/x (fatoração por blocos, os "primos");
//  N. cancelamento: Σ_j |w_j| contra 2^m termos (Σ|w_j| = |P(G,−1)| = orientações acíclicas), e o mesmo para a
//     inclusão-exclusão dos cliques agrupada por t (todos os tamanhos k);
//  D. fração dos grafos conexos que são 2-conexos (um bloco só, sem fatoração).
// Uso: node cromatico-whitney.js [N1=5] [N2=7]
const N1 = +(process.argv[2] || 5), N2 = +(process.argv[3] || 7);
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const pmul = (a, b) => { const r = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
const trim = p => { const r = p.slice(); while (r.length > 1 && r[r.length - 1] === 0) r.pop(); return r; };
const peq = (a, b) => { a = trim(a); b = trim(b); return a.length === b.length && a.every((v, i) => v === b[i]); };
const pval = (p, x) => p.reduce((s, c, i) => s + c * x ** i, 0);
function pdivx(p) { if (p[0] !== 0) throw new Error('nao divide por x'); return p.slice(1); }
// queda (x)_k = x(x−1)…(x−k+1) na base de potências
const queda = k => { let r = [1]; for (let i = 0; i < k; i++) r = pmul(r, [-i, 1]); return r; };

function componentes(n, edges) { // número de componentes (union-find)
  const p = Array.from({ length: n }, (_, i) => i), f = x => p[x] === x ? x : (p[x] = f(p[x]));
  let c = n; for (const [u, v] of edges) { const a = f(u), b = f(v); if (a !== b) { p[a] = b; c--; } } return c;
}
function whitney(n, edges) { // coeficientes w_j = Σ_{c(F)=j} (−1)^|F|
  const m = edges.length, w = new Array(n + 1).fill(0);
  for (let F = 0; F < 1 << m; F++) { const sel = edges.filter((_, i) => F >> i & 1); w[componentes(n, sel)] += sel.length % 2 ? -1 : 1; }
  return w;
}
function porParticoes(n, adj) { // P = Σ_k p_k (x)_k, p_k = partições dos vértices em k conjuntos independentes
  const pk = new Array(n + 1).fill(0), blocos = [];
  (function rec(v) {
    if (v === n) { pk[blocos.length]++; return; }
    for (let i = 0; i < blocos.length; i++) if ((adj[v] & blocos[i]) === 0) { blocos[i] |= 1 << v; rec(v + 1); blocos[i] ^= 1 << v; }
    blocos.push(1 << v); rec(v + 1); blocos.pop();
  })(0);
  let P = [0]; pk.forEach((c, k) => { if (c) { const q = queda(k); P = trim(Array.from({ length: Math.max(P.length, q.length) }, (_, i) => (P[i] || 0) + c * (q[i] || 0))); } });
  return P;
}
function blocos(n, edges, adj) { // componentes biconexos (Tarjan), como listas de arestas
  const disc = new Array(n).fill(-1), low = new Array(n).fill(0), pilha = [], out = []; let t = 0;
  function dfs(u, pai) {
    disc[u] = low[u] = t++;
    for (let v = 0; v < n; v++) if (adj[u] >> v & 1) {
      if (disc[v] === -1) {
        pilha.push([u, v]); dfs(v, u); low[u] = Math.min(low[u], low[v]);
        if (low[v] >= disc[u]) { const b = []; let e; do { e = pilha.pop(); b.push(e); } while (!(e[0] === u && e[1] === v)); out.push(b); }
      } else if (v !== pai && disc[v] < disc[u]) { pilha.push([u, v]); low[u] = Math.min(low[u], disc[v]); }
    }
  }
  for (let s = 0; s < n; s++) if (disc[s] === -1) dfs(s, -1);
  return out;
}
function cromaticoDe(edges) { // P de um bloco, pelos vértices que ele usa (Whitney ou partições)
  const vs = [...new Set(edges.flat())], idx = new Map(vs.map((v, i) => [v, i])), k = vs.length, adj = new Array(k).fill(0);
  edges.forEach(([u, v]) => { adj[idx.get(u)] |= 1 << idx.get(v); adj[idx.get(v)] |= 1 << idx.get(u); });
  return porParticoes(k, adj);
}

// I. força bruta em K_n, x = 3: colorações com todas as arestas de F monocromáticas = 3^c(F)
for (let n = 2; n <= Math.min(N1, 5); n++) {
  const E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) E.push([u, v]);
  let iguais = 0, floresta = 0, prodOk = 0, cicloProd = 0; const x = 3;
  for (let F = 0; F < 1 << E.length; F++) {
    const sel = E.filter((_, i) => F >> i & 1); let cont = 0;
    for (let col = 0; col < x ** n; col++) { const c = []; let r = col; for (let i = 0; i < n; i++) { c.push(r % x); r = Math.floor(r / x); } if (sel.every(([u, v]) => c[u] === c[v])) cont++; }
    const cF = componentes(n, sel); if (cont === x ** cF) iguais++;
    const ehFloresta = sel.length === n - cF;
    const igualProduto = cont === x ** (n - sel.length);           // produto: x^n · (1/x)^|F|
    if (ehFloresta) { floresta++; if (igualProduto) prodOk++; } else if (igualProduto) cicloProd++;
  }
  console.log(`I n=${n} (K_n, x=3): #mono = x^c(F) em ${iguais}/${1 << E.length} F; produto Π1/x certo em ${prodOk}/${floresta} florestas e em ${cicloProd}/${(1 << E.length) - floresta} F com ciclo`);
}

for (let n = 2; n <= N2; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  const G = 2 ** pares.length;
  let wOk = 0, wTot = 0, eExato = 0, eFloresta = 0, florestas = 0, bOk = 0, conexos = 0, biconexos = 0;
  let acOk = 0, somaRazaoW = 0, somaRazaoC = 0, nRazao = 0;
  for (let g = 0; g < G; g++) {
    const edges = pares.filter((_, i) => g >> i & 1), m = edges.length, adj = new Array(n).fill(0);
    edges.forEach(([u, v]) => { adj[u] |= 1 << v; adj[v] |= 1 << u; });
    const P = porParticoes(n, adj), c = componentes(n, edges);
    // W e N (só n ≤ N1: 2^m somas)
    if (n <= N1) {
      wTot++; const w = whitney(n, edges); if (peq(w, P)) wOk++;
      if (w.reduce((s, v) => s + Math.abs(v), 0) === Math.abs(pval(P, -1))) acOk++;
      if (m > 0) {
        somaRazaoW += w.reduce((s, v) => s + Math.abs(v), 0) / 2 ** m;
        // cliques: IE sobre as não-arestas agrupada por t = vértices tocados, somando todos os k (C(G,1) − 1 termos)
        const non = pares.filter((_, i) => !(g >> i & 1)), mb = non.length;
        if (mb > 0) {
          const ct = new Array(n + 1).fill(0);
          for (let F = 0; F < 1 << mb; F++) { let V = 0, b = 0; non.forEach(([u, v], i) => { if (F >> i & 1) { V |= 1 << u | 1 << v; b++; } }); ct[pop(V)] += b % 2 ? -1 : 1; }
          somaRazaoC += ct.reduce((s, v) => s + Math.abs(v), 0) / 2 ** mb; nRazao++;
        }
      }
    }
    // E. "produto de Euler": P = x^(n−m)(x−1)^m
    let euler = [1]; for (let i = 0; i < m; i++) euler = pmul(euler, [-1, 1]); for (let i = 0; i < n - m; i++) euler = pmul(euler, [0, 1]);
    const ehFloresta = m === n - c; if (ehFloresta) florestas++;
    if (peq(euler, P)) { eExato++; if (ehFloresta) eFloresta++; }
    // B. blocos
    let Pb = [1]; for (let i = 0; i < c; i++) Pb = pmul(Pb, [0, 1]);
    const bl = blocos(n, edges, adj); for (const b of bl) Pb = pmul(Pb, pdivx(cromaticoDe(b)));
    if (peq(Pb, P)) bOk++;
    if (c === 1 && n >= 3) { conexos++; if (bl.length === 1) biconexos++; }
  }
  const linhaW = n <= N1 ? `W Whitney = particoes: ${wOk}/${wTot}; N cancelamento medio: cromatico Σ|w_j|/2^m = ${(somaRazaoW / (wTot - 1 || 1)).toFixed(4)}, cliques Σ|c_t|/2^m̄ = ${nRazao ? (somaRazaoC / nRazao).toFixed(4) : '—'}; Σ|w_j| = |P(G,−1)|: ${acOk}/${wTot}` : 'W/N: pulado (n > N1)';
  console.log(`n=${n} grafos=${G}`);
  console.log(`  ${linhaW}`);
  console.log(`  E P = x^(n-m)(x-1)^m: ${eExato} grafos, todos florestas: ${eFloresta === eExato ? 'sim' : 'NAO'}; florestas: ${florestas}`);
  console.log(`  B P = x^c · Π_blocos P(B)/x: ${bOk}/${G}`);
  console.log(`  D conexos (n>=3) que sao 2-conexos: ${biconexos}/${conexos}${conexos ? ' = ' + (biconexos / conexos).toFixed(4) : ''}`);
}
