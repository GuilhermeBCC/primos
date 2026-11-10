// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-i7-ponte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Hipótese do Guilherme (2026-11-10): a zona cinzenta (histograma h[k][a], a(S) = ausentes dentro de S) e o
// polinômio I7 = Σ_S x^|S| y^e(S) são a mesma tabela. Para TODOS os grafos rotulados com n = 5..NMAX:
//  (a) confere h[k][a] = [x^k y^(C(k,2)−a)] I7, k ≥ 2, com os dois lados por código independente
//      (h: laço sobre pares ausentes; I7: recorrência e(S) = e(S−i) + |N(i)∩S|); conta falhas;
//  (b) confere a regra de remoção, para toda aresta uv de todo grafo:
//      I7(G) − I7(G−uv) = (y−1)·x²·Σ_{T ⊆ V∖{u,v}} x^|T| y^(e(T) + |N(u)∩T| + |N(v)∩T|)      (R1)
//                       = (y−1)·[I7(H) − I7(H−u) − I7(H−v) + I7(H−u−v)],  H = G−uv            (R2)
//      LHS: I7 de G e de G−uv calculados do zero; R1: soma sobre T; R2: I7 de 4 grafos menores reconstruídos;
//  (c) mede se a diferença é função só de G[N(u)∩N(v)] (como no polinômio de cliques) e, mais fino, de
//      (G[N(u)∩N(v)], nº de vizinhos de só um, nº de não-vizinhos); imprime o menor exemplo de ambiguidade.
// Uso: node zona-cinzenta-i7-ponte.js [n máximo = 7] [n máximo para R2 e (c) = 6]
'use strict';
const NMAX = +(process.argv[2] || 7), NAUX = +(process.argv[3] || 6);
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
const C2 = k => k * (k - 1) / 2;
const t0 = Date.now();
const W = 32; // índice de coeficiente: k*W + e  (e ≤ 21 < 32)

// I7 do zero por recorrência (lado "polinômio")
function i7(n, adj, out) { // out: Int32Array((n+1)*W) zerado; e: Uint8Array(2^n)
  const N = 1 << n, e = new Uint8Array(N); out[0]++;
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); e[S] = e[R] + pc(adj[i] & R); out[pc(S) * W + e[S]]++; }
  return e;
}
// I7 de um subgrafo induzido, reconstruído como grafo menor com rótulos 0..m−1
function i7Induzido(n, adj, keepMask, out, sinal) {
  const vs = []; for (let v = 0; v < n; v++) if (keepMask >> v & 1) vs.push(v);
  const m = vs.length, a2 = new Array(m).fill(0);
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (adj[vs[i]] >> vs[j] & 1) a2[i] |= 1 << j;
  const tmp = new Int32Array((m + 1) * W); i7(m, a2, tmp);
  for (let k = 0; k < tmp.length; k++) out[k] += sinal * tmp[k];
}
const polyStr = (arr, n) => { const t = []; for (let k = 0; k <= n; k++) for (let e = 0; e < W; e++) { const c = arr[k * W + e]; if (c) t.push(`${c}x^${k}y^${e}`); } return t.join('+') || '0'; };

// forma canônica de grafo pequeno com cores (força bruta por permutações)
const permsCache = {};
const perms = m => permsCache[m] || (permsCache[m] = (function p(x, r, acc) { if (!r.length) { acc.push(x); return acc; } r.forEach((y, i) => p([...x, y], [...r.slice(0, i), ...r.slice(i + 1)], acc)); return acc; })([], [...Array(m).keys()], []));
function canon(vs, adj, cor) { // vs: vértices; cor[v] inteiro; devolve string mínima
  const m = vs.length; let best = null;
  for (const p of perms(m)) { // p[i] = posição de vs[i]
    const q = new Array(m); for (let i = 0; i < m; i++) q[p[i]] = vs[i];
    let s = q.map(v => cor[v]).join('') + ':';
    for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) s += adj[q[i]] >> q[j] & 1 ? '1' : '0';
    if (best === null || s < best) best = s;
  }
  return m + '|' + (best || '');
}

const res = [];
for (let n = 5; n <= NMAX; n++) {
  const tn = Date.now();
  const P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  const NP = P.length, NG = 2 ** NP, N = 1 << n;
  let falhasA = 0, celulasA = 0, cinzaNaoNula = 0, remocoes = 0, falhasR1 = 0, falhasR2 = 0, remR2 = 0;
  const amb1 = new Map(), amb2 = new Map(); // chave -> {D, exemplo}
  let ex1 = null, ex2 = null;
  const pol = new Int32Array((n + 1) * W), polH = new Int32Array((n + 1) * W), D = new Int32Array((n + 1) * W);
  for (let g = 0; g < NG; g++) {
    const adj = new Array(n).fill(0);
    for (let i = 0; i < NP; i++) if (g >> i & 1 || (i >= 31 && Math.floor(g / 2 ** i) % 2)) { const [u, v] = P[i]; adj[u] |= 1 << v; adj[v] |= 1 << u; }
    // (a) h[k][a] por contagem direta de pares ausentes
    const h = []; for (let k = 0; k <= n; k++) h.push(new Int32Array(C2(k) + 1));
    for (let S = 0; S < N; S++) { const k = pc(S); if (k < 2) continue; let a = 0;
      for (let i = 0; i < NP; i++) { const [u, v] = P[i]; if ((S >> u & 1) && (S >> v & 1) && !(adj[u] >> v & 1)) a++; }
      h[k][a]++; }
    pol.fill(0); const eG = i7(n, adj, pol);
    for (let k = 2; k <= n; k++) for (let a = 0; a <= C2(k); a++) { celulasA++;
      if (h[k][a] !== pol[k * W + C2(k) - a]) falhasA++;
      if (k >= 3 && a > 0 && a < C2(k) && h[k][a]) cinzaNaoNula++; }
    // (b) regra de remoção para cada aresta uv
    for (const [u, v] of P) { if (!(adj[u] >> v & 1)) continue; remocoes++;
      const adjH = adj.slice(); adjH[u] &= ~(1 << v); adjH[v] &= ~(1 << u);
      polH.fill(0); i7(n, adjH, polH);
      for (let k = 0; k < D.length; k++) D[k] = pol[k] - polH[k];
      // R1
      const R1 = new Int32Array(D.length), resto = (N - 1) & ~(1 << u) & ~(1 << v);
      for (let T = resto; ; T = (T - 1) & resto) { const w = eG[T] + pc(adj[u] & T) + pc(adj[v] & T), k = pc(T) + 2;
        R1[k * W + w + 1]++; R1[k * W + w]--; if (T === 0) break; }
      let ok1 = true; for (let k = 0; k < D.length; k++) if (R1[k] !== D[k]) { ok1 = false; break; }
      if (!ok1) falhasR1++;
      if (n <= NAUX) { remR2++;
        const J = new Int32Array(D.length), all = N - 1;
        i7Induzido(n, adjH, all, J, 1); i7Induzido(n, adjH, all & ~(1 << u), J, -1);
        i7Induzido(n, adjH, all & ~(1 << v), J, -1); i7Induzido(n, adjH, all & ~(1 << u) & ~(1 << v), J, 1);
        const R2 = new Int32Array(D.length); // (y−1)·J
        for (let k = 0; k <= n; k++) for (let e = 0; e < W - 1; e++) { const c = J[k * W + e]; if (c) { R2[k * W + e + 1] += c; R2[k * W + e] -= c; } }
        let ok2 = true; for (let k = 0; k < D.length; k++) if (R2[k] !== D[k]) { ok2 = false; break; }
        if (!ok2) falhasR2++;
        // (c) a diferença é função de G[N(u)∩N(v)]? e de (G[C], |A|, |Z|)?
        const Cm = adj[u] & adj[v], Am = (adj[u] ^ adj[v]) & resto, Zm = resto & ~adj[u] & ~adj[v];
        const cs = []; for (let x = 0; x < n; x++) if (Cm >> x & 1) cs.push(x);
        const cg = canon(cs, adj, new Array(n).fill(0)), Ds = polyStr(D, n);
        const k1 = cg, k2 = cg + '/' + pc(Am) + '/' + pc(Zm);
        const desc = () => `n=${n} arestas=${P.filter(([a, b]) => adj[a] >> b & 1).map(([a, b]) => 'ABCDEFG'[a] + 'ABCDEFG'[b]).join(',')} uv=${'ABCDEFG'[u]}${'ABCDEFG'[v]} D=${Ds}`;
        for (const [mp, key, which] of [[amb1, k1, 1], [amb2, k2, 2]]) {
          const prev = mp.get(key);
          if (!prev) mp.set(key, { D: Ds, ex: desc() });
          else if (prev.D !== Ds) { if (which === 1 && !ex1) ex1 = [prev.ex, desc()]; if (which === 2 && !ex2) ex2 = [prev.ex, desc()]; }
        }
      }
    }
  }
  const dt = (Date.now() - tn) / 1000;
  console.log(`n=${n}: grafos=${NG} | (a) celulas h[k][a] (k>=2) conferidas=${celulasA} falhas=${falhasA} celulas_cinzentas_nao_nulas=${cinzaNaoNula}` +
    ` | (b) remocoes=${remocoes} falhas_R1=${falhasR1} remocoes_R2=${remR2} falhas_R2=${falhasR2} | ${dt.toFixed(1)}s`);
  if (n <= NAUX) {
    console.log(`   (c) chave G[N(u)∩N(v)]: ${ex1 ? 'AMBIGUA' : 'determina'}${ex1 ? '\n      ' + ex1.join('\n      ') : ''}`);
    console.log(`   (c) chave (G[N(u)∩N(v)], |so u ou so v|, |nenhum|): ${ex2 ? 'AMBIGUA' : 'determina'}${ex2 ? '\n      ' + ex2.join('\n      ') : ''}`);
  }
}
// menor exemplo da insuficiência de G[N(u)∩N(v)] (n=3, à mão, conferido pela mesma R1)
{ const ex = (adj, n) => { const p = new Int32Array((n + 1) * W), q = new Int32Array((n + 1) * W); i7(n, adj, p);
    const h = adj.slice(); h[0] &= ~2; h[1] &= ~1; i7(n, h, q); for (let k = 0; k < p.length; k++) p[k] -= q[k]; return polyStr(p, n); };
  console.log(`menor exemplo (n=3, uv=AB, N(A)∩N(B)=∅ nos dois): G1={AB}: D=${ex([2, 1, 0], 3)} ; G2={AB,AC}: D=${ex([6, 1, 1], 3)}`); }
console.log(`tempo total ${((Date.now() - t0) / 1000).toFixed(1)}s`);
