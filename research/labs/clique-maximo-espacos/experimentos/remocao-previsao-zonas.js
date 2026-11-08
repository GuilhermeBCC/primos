// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-previsao-zonas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme (2026-11-08): saber EXATAMENTE, antes de remover a aresta uv de G, o que entra na zona cinzenta
// e no grafo oposto (complemento). Regra testada, olhando so G antes da remocao:
//   C = vizinhos comuns de u e v;  M = nao-vizinhos comuns (fora u, v)
//   G -> cinzenta, tamanho k>=3   = cliques de tamanho k-2 dentro de C          (S = uv + T, T clique em C)
//   cinzenta -> oposto, tamanho k>=3 = conjuntos independentes de tamanho k-2 em M (S = uv + T, T sem aresta, tudo ausente)
//   G -> oposto direto            = so o par {u,v} (k=2)
//   cinzenta -> cinzenta: S = uv + T sobe de a para a+1, com a = a(T) + |T fora de N(u)| + |T fora de N(v)|
// Confere contra a medicao direta (antes x depois) em todo grafo e toda aresta presente.
// Uso: node remocao-previsao-zonas.js todos 6 | node remocao-previsao-zonas.js amostra 7 Q | node remocao-previsao-zonas.js exemplo
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2);
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
const C2 = k => k * (k - 1) / 2;
function histogramas(n, adj) { // h[k][a] de todos os grupos k>=2, a = ausentes dentro
  const NG = 1 << n, a = new Uint8Array(NG), h = []; for (let k = 0; k <= n; k++) h.push(new Array(C2(k) + 1).fill(0));
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(R & ~adj[v]); if (pc(S) >= 2) h[pc(S)][a[S]]++; }
  return { h, a };
}
function prever(n, adj, u, v, a) { // so G antes da remocao
  const tudo = (1 << n) - 1, fora = tudo & ~(1 << u | 1 << v), C = adj[u] & adj[v] & fora, M = fora & ~adj[u] & ~adj[v];
  const gParaCinza = new Array(n + 1).fill(0), cinzaParaOp = new Array(n + 1).fill(0), sobe = []; for (let k = 0; k <= n; k++) sobe.push(new Array(C2(k) + 1).fill(0));
  // T percorre subconjuntos de 'fora'; a(uv+T) antes = a(T) + |T sem N(u)| + |T sem N(v)|
  for (let T = fora; ; T = (T - 1) & fora) {
    const k = pc(T) + 2, aa = a[T] + pc(T & ~adj[u]) + pc(T & ~adj[v]);
    sobe[k][aa]++;
    if ((T & ~C) === 0 && a[T] === 0 && k >= 3) gParaCinza[k]++;           // T clique em C
    if ((T & ~M) === 0 && a[T] === C2(k - 2) && k >= 3) cinzaParaOp[k]++;  // T independente em M
    if (T === 0) break;
  }
  return { gParaCinza, cinzaParaOp, sobe, C, M };
}
const nomes = (n, m) => [...Array(n).keys()].filter(i => m >> i & 1).map(i => 'ABCDEFGHIJ'[i]).join('') || '-';
function conferir(n, adj, st) {
  const { h: h0, a } = histogramas(n, adj);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { if (!(adj[u] >> v & 1)) continue;
    const p = prever(n, adj, u, v, a);
    const adj2 = adj.slice(); adj2[u] &= ~(1 << v); adj2[v] &= ~(1 << u);
    const { h: h1 } = histogramas(n, adj2); st.testes++;
    let ok = true;
    for (let k = 2; k <= n; k++) { const t = C2(k);
      // medido
      const saiG = h0[k][0] - h1[k][0], entraOp = h1[k][t] - h0[k][t];
      // previsto
      const pSaiG = k === 2 ? 1 : p.gParaCinza[k], pEntraOp = k === 2 ? 1 : p.cinzaParaOp[k];
      if (saiG !== pSaiG || entraOp !== pEntraOp) ok = false;
      for (let j = 0; j <= t; j++) { const prev = h0[k][j] - p.sobe[k][j] + (j > 0 ? p.sobe[k][j - 1] : 0); if (prev !== h1[k][j]) ok = false; }
      if (k >= 3) { const cinza0 = h0[k].slice(1, t).reduce((s, x) => s + x, 0), cinza1 = h1[k].slice(1, t).reduce((s, x) => s + x, 0);
        if (cinza1 - cinza0 !== p.gParaCinza[k] - p.cinzaParaOp[k]) ok = false; }
    }
    if (!ok) st.falhas++;
  }
}
if (modo === 'exemplo') {
  for (const [n, desc, ausentes] of [[5, 'K5, remove AB', []], [6, 'G com ausentes AC,BC,AD,BD,CD; remove AB', [[0, 2], [1, 2], [0, 3], [1, 3], [2, 3]]]]) {
    const adj = new Array(n).fill((1 << n) - 1).map((x, i) => x & ~(1 << i)); for (const [x, y] of ausentes) { adj[x] &= ~(1 << y); adj[y] &= ~(1 << x); }
    const { a } = histogramas(n, adj); const p = prever(n, adj, 0, 1, a);
    console.log(`EXEMPLO ${desc}: C (vizinhos comuns)=${nomes(n, p.C)}  M (nao-vizinhos comuns)=${nomes(n, p.M)}`);
    console.log(`  G -> cinzenta por k: ${p.gParaCinza.slice(3).map((x, i) => `k${i + 3}:${x}`).join(' ')}`);
    console.log(`  cinzenta -> oposto por k: ${p.cinzaParaOp.slice(3).map((x, i) => `k${i + 3}:${x}`).join(' ')}   (+ o par AB, k2, direto)`);
  }
} else {
  const n = +nArg, Q = +(qArg || 0), P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  const st = { testes: 0, falhas: 0 }; let s = 77 + n; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const total = modo === 'todos' ? 2 ** P.length : Q;
  for (let it = 0; it < total; it++) { const adj = new Array(n).fill(0); const q = r();
    P.forEach(([x, y], i) => { const bit = modo === 'todos' ? (it >> i & 1) : (r() < q); if (bit) { adj[x] |= 1 << y; adj[y] |= 1 << x; } });
    conferir(n, adj, st); }
  console.log(`${modo.toUpperCase()} n=${n} grafos=${total} remocoes_testadas=${st.testes} falhas=${st.falhas}`);
}
