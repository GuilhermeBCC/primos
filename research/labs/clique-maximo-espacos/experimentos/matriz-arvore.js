// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.matriz-arvore
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): testar o Teorema Matriz-Árvore, o caso em que uma inclusão-exclusão exponencial
// colapsa num determinante (cromatico-whitney-2026-11-30 §4, quadrados-vs-grafos-2026-11-30 §4).
// τ(G) = número de árvores geradoras = det do Laplaciano sem uma linha e uma coluna (L0).
// Mede:
//  T. det(L0) = contagem direta (subconjuntos de n−1 arestas que conectam), todos os grafos rotulados n ≤ N1;
//  S. onde está o colapso: na expansão det = Σ_σ sgn(σ)·Π L0[i,σi], quantos termos são não nulos, Σ|termo| contra τ,
//     e o permanente (mesma soma sem sinais) contra τ;
//  B. τ(G) = Π_blocos τ(B) (os "primos" de novo);
//  C. proibições de uma inclusão-exclusão direta: τ = #{F, |F| = n−1, sem ciclo}; nº de ciclos de K_n, n ≤ 7
//     (a IE teria 2^#ciclos termos);
//  P. tempo do determinante exato (Bareiss, BigInt) em G(n, 1/2), n até N3, contra C(m, n−1) da contagem direta.
// Uso: node matriz-arvore.js [N1=6] [N3=320]
const N1 = +(process.argv[2] || 6), N3 = +(process.argv[3] || 320);
const binomBig = (a, b) => { if (b < 0 || b > a) return 0n; let r = 1n; for (let i = 1n; i <= BigInt(b); i++) r = r * (BigInt(a) - BigInt(b) + i) / i; return r; };

function detBareiss(M) { // determinante exato de matriz inteira (BigInt), O(k³)
  const k = M.length; if (k === 0) return 1n;
  const A = M.map(r => r.map(BigInt)); let sinal = 1n, prev = 1n;
  for (let i = 0; i < k - 1; i++) {
    if (A[i][i] === 0n) { let s = i + 1; while (s < k && A[s][i] === 0n) s++; if (s === k) return 0n; [A[i], A[s]] = [A[s], A[i]]; sinal = -sinal; }
    for (let r = i + 1; r < k; r++) for (let c = i + 1; c < k; c++) A[r][c] = (A[r][c] * A[i][i] - A[r][i] * A[i][c]) / prev;
    prev = A[i][i];
  }
  return sinal * A[k - 1][k - 1];
}
function laplaciano0(n, edges) { const L = Array.from({ length: n }, () => new Array(n).fill(0)); for (const [u, v] of edges) { L[u][u]++; L[v][v]++; L[u][v]--; L[v][u]--; } return L.slice(1).map(r => r.slice(1)); }
function conecta(n, sel) { const p = Array.from({ length: n }, (_, i) => i), f = x => p[x] === x ? x : (p[x] = f(p[x])); let c = n; for (const [u, v] of sel) { const a = f(u), b = f(v); if (a !== b) { p[a] = b; c--; } } return c === 1; }
function tauDireto(n, edges) { // subconjuntos de n−1 arestas que conectam
  const m = edges.length, k = n - 1; if (k === 0) return 1; let t = 0;
  (function rec(i, sel) { if (sel.length === k) { if (conecta(n, sel)) t++; return; } for (let j = i; j <= m - (k - sel.length); j++) { sel.push(edges[j]); rec(j + 1, sel); sel.pop(); } })(0, []);
  return t;
}
function expansao(M) { // termos da expansão de Leibniz: não nulos, Σ|termo|, det, permanente
  const k = M.length, perm = [...Array(k).keys()]; let naoNulos = 0, somaAbs = 0, det = 0, per = 0, total = 0;
  (function rec(i, usado, sgn, prod) {
    if (i === k) { total++; if (prod !== 0) { naoNulos++; somaAbs += Math.abs(prod); det += sgn * prod; per += prod; } return; }
    for (let j = 0; j < k; j++) if (!(usado >> j & 1)) {
      let inv = 0; for (let t = 0; t < j; t++) if (!(usado >> t & 1)) inv++;   // sinal por inversões
      rec(i + 1, usado | 1 << j, inv % 2 ? -sgn : sgn, prod * M[i][j]);
    }
  })(0, 0, 1, 1);
  return { total, naoNulos, somaAbs, det, per };
}
function blocos(n, adj) { // componentes biconexos (Tarjan), listas de arestas
  const disc = new Array(n).fill(-1), low = new Array(n).fill(0), pilha = [], out = []; let t = 0;
  function dfs(u, pai) {
    disc[u] = low[u] = t++;
    for (let v = 0; v < n; v++) if (adj[u] >> v & 1) {
      if (disc[v] === -1) { pilha.push([u, v]); dfs(v, u); low[u] = Math.min(low[u], low[v]);
        if (low[v] >= disc[u]) { const b = []; let e; do { e = pilha.pop(); b.push(e); } while (!(e[0] === u && e[1] === v)); out.push(b); } }
      else if (v !== pai && disc[v] < disc[u]) { pilha.push([u, v]); low[u] = Math.min(low[u], disc[v]); }
    }
  }
  for (let s = 0; s < n; s++) if (disc[s] === -1) dfs(s, -1);
  return out;
}
function tauDeArestas(edges) { const vs = [...new Set(edges.flat())], ix = new Map(vs.map((v, i) => [v, i])); return detBareiss(laplaciano0(vs.length, edges.map(([u, v]) => [ix.get(u), ix.get(v)]))); }

// T, S, B: todos os grafos com n ≤ N1
for (let n = 2; n <= N1; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  const G = 2 ** pares.length; let tOk = 0, bOk = 0, bConexos = 0, perIgual = 0, comArvore = 0;
  let somaNaoNulos = 0, somaRazao = 0, maxRazao = 0, totalTermos = 0;
  for (let g = 0; g < G; g++) {
    const edges = pares.filter((_, i) => g >> i & 1), adj = new Array(n).fill(0);
    edges.forEach(([u, v]) => { adj[u] |= 1 << v; adj[v] |= 1 << u; });
    const L0 = laplaciano0(n, edges), d = detBareiss(L0), t = tauDireto(n, edges);
    if (d === BigInt(t)) tOk++;
    if (t > 0) {
      comArvore++; bConexos++;
      let pb = 1n; for (const b of blocos(n, adj)) pb *= tauDeArestas(b);
      if (pb === d) bOk++;
      const e = expansao(L0); totalTermos = e.total; somaNaoNulos += e.naoNulos;
      const r = e.somaAbs / t; somaRazao += r; if (r > maxRazao) maxRazao = r;
      if (e.per === t) perIgual++;
    }
  }
  console.log(`n=${n} grafos=${G}`);
  console.log(`  T det(L0) = contagem direta: ${tOk}/${G}`);
  console.log(`  B τ = Π_blocos τ(B), conexos: ${bOk}/${bConexos}`);
  console.log(`  S expansao de ${totalTermos} = ${n - 1}! termos, conexos: nao nulos em media ${(somaNaoNulos / comArvore).toFixed(2)}; Σ|termo|/τ media ${(somaRazao / comArvore).toFixed(3)}, max ${maxRazao.toFixed(3)}; permanente = τ em ${perIgual}/${comArvore}`);
}

// C: ciclos de K_n (subconjuntos de arestas conexos com todos os graus 2)
for (let n = 3; n <= 7; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  let ciclos = 0;
  for (let F = 1; F < 2 ** pares.length; F++) {
    const sel = pares.filter((_, i) => F >> i & 1), grau = new Array(n).fill(0); sel.forEach(([u, v]) => { grau[u]++; grau[v]++; });
    if (!grau.every(x => x === 0 || x === 2)) continue;
    const vs = grau.map((x, i) => x ? i : -1).filter(i => i >= 0), ix = new Map(vs.map((v, i) => [v, i]));
    if (conecta(vs.length, sel.map(([u, v]) => [ix.get(u), ix.get(v)]))) ciclos++;
  }
  console.log(`C K_${n}: ${ciclos} ciclos (IE direta sobre ciclos: 2^${ciclos} termos); τ(K_${n}) = ${detBareiss(laplaciano0(n, pares))} = n^(n-2) = ${n ** (n - 2)}`);
}

// P: tempo do determinante exato em G(n, 1/2)
let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let n = 20; n <= N3; n *= 2) {
  const edges = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (rnd() < 0.5) edges.push([u, v]);
  const t0 = process.hrtime.bigint(); const d = detBareiss(laplaciano0(n, edges)); const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const direta = binomBig(edges.length, n - 1);
  console.log(`P G(${n},1/2) m=${edges.length}: det em ${ms.toFixed(1)} ms; τ tem ${d.toString().length} digitos; contagem direta olharia C(m,n-1) com ${direta.toString().length} digitos`);
}
