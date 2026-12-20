// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.raio-j
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-20
// atualizado_em: 2026-12-20
// Pedido do Guilherme (2026-12-10, "Sim, seguir" em 2026-12-20): avaliar o chute pela falta 2 em diante.
// Fronteira: fronteira.md §7. Literatura: Lavnikevich arXiv:1704.00908 (troca (1,k), lida em 2026-12-20).
//
// Avaliação de raio j de um clique K: F_j = {v fora de K : |K \ N(v)| <= j}. Calcula ω(G[K ∪ F_j]) exato.
//   - se ω > |K|: o clique maior sai daqui (melhora a distância de troca limitada por F_j);
//   - se ω = |K|: K é ótimo em G[K ∪ F_j], e isso cobre toda troca (r, t) com r <= j vértices tirados.
//     Prova curta: se K' = (K \ R) ∪ T é clique com |R| <= j, cada t em T só deixa de ver vértices de R,
//     então falta(t) <= |R| <= j e t está em F_j; logo K' está dentro de G[K ∪ F_j].
// O exato é branch-and-bound com cota por coloração gulosa (estilo MCQ de Tomita), em bitset Uint32.
//
// Uso: node raio-j.js ARQ.clq SAIDA.txt JMAX [LIMITE_S]
//   lê as linhas "clique ..." de SAIDA.txt (saída de chute-avaliacao.js) e avalia cada clique distinto
//   para j = 1..JMAX; LIMITE_S (padrão 600) corta o exato e imprime "corte".
'use strict';
const fs = require('fs');

function ler(arq) {
  let n = 0; const E = [];
  for (const l of fs.readFileSync(arq, 'utf8').split(/\r?\n/)) {
    if (l[0] === 'p') n = +l.trim().split(/\s+/)[2];
    else if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); E.push([+a - 1, +b - 1]); }
  }
  const adj = Array.from({ length: n }, () => new Uint8Array(n));
  for (const [a, b] of E) { adj[a][b] = 1; adj[b][a] = 1; }
  return { n, adj };
}

// Exato em subgrafo de vértices V (lista), com piso inicial lb. Devolve {omega, clique, nos, corte}.
function exato(adj, V, lb, limiteMs) {
  const m = V.length, W = (m + 31) >>> 5;
  const A = Array.from({ length: m }, (_, i) => { const r = new Uint32Array(W); for (let j = 0; j < m; j++) if (i !== j && adj[V[i]][V[j]]) r[j >>> 5] |= 1 << (j & 31); return r; });
  let melhor = [], nos = 0, corte = false; const t0 = Date.now();
  const pop = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
  const lista = P => { const r = []; for (let w = 0; w < W; w++) { let x = P[w]; while (x) { const b = x & -x; r.push((w << 5) + (31 - Math.clz32(b))); x ^= b; } } return r; };
  function colorir(P) { // ordem e cor por classes gulosas; devolve [verts, cores] em cor crescente
    const U = P.slice(), vs = [], cs = []; let k = 0;
    while (U.some(x => x)) {
      k++; const Q = U.slice();
      while (Q.some(x => x)) {
        let v = -1; for (let w = 0; w < W && v < 0; w++) if (Q[w]) v = (w << 5) + (31 - Math.clz32(Q[w] & -Q[w]));
        U[v >>> 5] &= ~(1 << (v & 31)); Q[v >>> 5] &= ~(1 << (v & 31));
        for (let w = 0; w < W; w++) Q[w] &= ~A[v][w];
        vs.push(v); cs.push(k);
      }
    }
    return [vs, cs];
  }
  const C = [];
  function expandir(P) {
    nos++; if ((nos & 1023) === 0 && Date.now() - t0 > limiteMs) corte = true;
    if (corte) return;
    const [vs, cs] = colorir(P);
    for (let i = vs.length - 1; i >= 0; i--) {
      if (C.length + cs[i] <= Math.max(lb, melhor.length)) return;
      const v = vs[i];
      C.push(v);
      const N = new Uint32Array(W); let vazio = true;
      for (let w = 0; w < W; w++) { N[w] = P[w] & A[v][w]; if (N[w]) vazio = false; }
      if (vazio) { if (C.length > Math.max(lb, melhor.length)) melhor = C.slice(); }
      else expandir(N);
      C.pop(); P[v >>> 5] &= ~(1 << (v & 31));
      if (corte) return;
    }
  }
  const P = new Uint32Array(W); for (let i = 0; i < m; i++) P[i >>> 5] |= 1 << (i & 31);
  expandir(P);
  return { omega: Math.max(lb, melhor.length), clique: melhor.map(i => V[i]), nos, corte, ms: Date.now() - t0 };
}

function avaliar(G, K, j, limiteMs) {
  const inK = new Uint8Array(G.n); for (const v of K) inK[v] = 1;
  const F = []; const hist = new Array(j + 1).fill(0);
  for (let v = 0; v < G.n; v++) if (!inK[v]) { let f = 0; for (const u of K) if (!G.adj[v][u]) { f++; if (f > j) break; } if (f <= j) { F.push(v); hist[f]++; } }
  const r = exato(G.adj, K.concat(F), K.length, limiteMs);
  return { F: F.length, hist, ...r };
}

if (require.main === module) {
  const [arq, saida, jmax, lim] = process.argv.slice(2);
  const G = ler(arq); const vistos = new Set();
  for (const l of fs.readFileSync(saida, 'utf8').split(/\r?\n/)) {
    if (!l.startsWith('clique ')) continue;
    const K = l.slice(7).trim().split(' ').map(x => +x - 1); const ch = K.join(','); if (vistos.has(ch)) continue; vistos.add(ch);
    for (let j = 1; j <= +jmax; j++) {
      const r = avaliar(G, K, j, (+lim || 600) * 1000);
      let ok = true; for (let a = 0; a < r.clique.length; a++) for (let b = a + 1; b < r.clique.length; b++) if (!G.adj[r.clique[a]][r.clique[b]]) ok = false;
      console.log(`clique#${vistos.size} k=${K.length} j=${j} |F_j|=${r.F} falta=${JSON.stringify(r.hist)} omega_sub=${r.omega}${r.corte ? ' corte' : ''} nos=${r.nos} ms=${r.ms}${r.clique.length > K.length ? ` MELHORA clique_ok=${ok} clique ${r.clique.map(v => v + 1).sort((a, b) => a - b).join(' ')}` : ''}`);
      if (r.corte) break;
    }
  }
}
module.exports = { ler, exato, avaliar };
