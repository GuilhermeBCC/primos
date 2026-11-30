// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.ref-original
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
'use strict';
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function tabelas(n) {
  const C = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
  for (let i = 0; i <= n + 1; i++) { C[i][0] = 1; for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j]; }
  const base = new Array(n + 2).fill(0);
  for (let k = 3; k <= n + 1; k++) base[k] = base[k - 1] + C[n][k - 1];
  return { C, base, total: base[n + 1] };
}
// combToIndex do lab (cliques-duas-cores.html), para conferir a fórmula
function combToIndex(termo, max, C) {
  const t = termo.length; let length = max, index = 0;
  for (let i = 0; i < t; i++) { const d = termo[i] - (termo[i - 1] + 1 || 1); for (let j = 0; j < d; j++) index += C[length - j - 1][t - i - 1]; length -= d + 1; }
  return index;
}
const naFrente = (C, n, k, m, posT) => posT + (C[n][m + 1] - C[n - k + 1][m + 1]) - (C[n][m] - C[n - k][m]);
function cores(S, adj) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function guloso(n, adj) { // recorde inicial: a partir de cada vértice, junta o vizinho comum de maior grau
  let melhor = { tam: n ? 1 : 0, vs: n ? [1] : [] };
  for (let s = 0; s < n; s++) {
    let K = 1 << s, P = adj[s];
    while (P) { let b = -1, g = -1; for (let v = 0; v < n; v++) if (P >> v & 1) { passos++; const x = pc(adj[v] & P); if (x > g) { g = x; b = v; } } K |= 1 << b; P &= adj[b]; }
    if (pc(K) > melhor.tam) melhor = { tam: pc(K), vs: [...Array(n).keys()].filter(v => K >> v & 1).map(v => v + 1) };
  }
  return melhor;
}
// devolve { clique (lista 1-based), passos, varreduraFim, varreduraCamada, guardados }
function dobraIndice(n, adj, comPoda) {
  const T = tabelas(n), { C, base } = T, B = new Int32Array(Math.ceil(T.total / 32) || 1);
  const acender = (K, pos) => { if (K >= 2) { const i = base[K] + pos; B[i >>> 5] |= 1 << (i & 31); passos++; } };
  let rec = 0;
  if (comPoda) { const g = guloso(n, adj); rec = g.tam; if (g.tam >= 2) acender(g.tam, combToIndex(g.vs, n, C)); }
  let lista = []; // { tam, pos, cand }  (cand: máscara 0-based)
  let guardados = 0;
  const fica = (tam, cand) => {
    if (!comPoda) return true;
    passos++; if (tam + pc(cand) <= rec) return false;
    return tam + cores(cand, adj) > rec;
  };
  for (let k = n; k >= 1; k--) {
    const abaixo = (1 << (k - 1)) - 1, Nk = adj[k - 1] & abaixo, novos = [];
    // {k} sozinho
    if (1 > rec) rec = 1;
    if (fica(1, Nk)) novos.push({ tam: 1, pos: k - 1, cand: Nk });
    for (const t of lista) {
      passos++;
      if (!(t.cand >> (k - 1) & 1)) continue;
      const tam = t.tam + 1, pos = naFrente(C, n, k, t.tam, t.pos), cand = t.cand & Nk; passos++;
      acender(tam, pos);
      if (tam > rec) rec = tam;
      if (fica(tam, cand)) novos.push({ tam, pos, cand });
    }
    if (comPoda) { lista = lista.filter(t => { passos++; return t.tam + pc(t.cand & abaixo) > rec; }); }
    lista = lista.concat(novos); guardados += novos.length;
  }
  const pAntes = passos;
  // varredura do fim da cadeia inteira, como no algoritmo do Guilherme
  let achado = -1, vf = 0;
  for (let w = B.length - 1; w >= 0 && achado < 0; w--) { vf++; if (B[w]) achado = w * 32 + 31 - Math.clz32(B[w]); }
  // varredura a partir da camada do recorde (o recorde já é ω no fim)
  let vc = 0; if (rec >= 2) { const fim = base[rec + 1] - 1; for (let w = fim >>> 5; w >= base[rec] >>> 5; w--) { vc++; if (B[w]) break; } }
  passos = pAntes;
  let clique = [1];
  if (achado >= 0) { let K = 2; while (base[K + 1] <= achado) K++; let resto = achado - base[K], prev = 0; clique = [];
    for (let i = 0; i < K; i++) { const r = K - i - 1; let x = prev + 1; while (C[n - x][r] <= resto) { resto -= C[n - x][r]; x++; } clique.push(x); prev = x; } }
  return { clique, varreduraFim: vf, varreduraCamada: vc, guardados };
}
function bkCores(n, adj) { // referência: BK com pivô e poda por cores (bk-poda-teto.js, linha "cores")
  let best = 0;
  (function rec(R, P, X) {
    passos++;
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (!P) return;
    if (pc(R) + cores(P, adj) <= best) return;
    let piv = -1, m = -1; for (let u = 0; u < n; u++) if ((P | X) >> u & 1) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (let v = 0; v < n; v++) if ((P & ~adj[piv]) >> v & 1) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}

module.exports = { dobraIndice, bkCores, getP: () => passos, setP: x => { passos = x; } };
