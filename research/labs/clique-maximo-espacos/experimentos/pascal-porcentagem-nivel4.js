// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-nivel4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// Nivel j=4 exato da linha da aresta, a partir das nao-arestas distantes (grafo H dos ausentes dentro de N(e)).
// Pedido do Guilherme (2026-11-29): "deixar o nivel 4 exato tambem".
//
// L[4] = quantos 4-subconjuntos dos m vizinhos comuns nao tem nao-aresta distante dentro.
// Inclusao-exclusao sobre os conjuntos F de nao-arestas com |V(F)| <= 4, agrupados por forma:
//   L4 = C(m,4) - d C(m-2,2) + s (m-3) + t - tri (m-3) - estrela3 - P4 + C4 + pata - diamante + K4
//   (cada forma conta subgrafos de H, nao induzidos; |V(F)| = 3 vale (m-3) escolhas do 4o vertice, |V(F)| = 4 vale 1)
//   d = arestas de H;  s = pares com vertice comum = soma C(g_v,2);  t = C(d,2) - s
//   tri = triangulos;  estrela3 = soma C(g_v,3);  P4 = soma_{(b,c) em H} (g_b-1)(g_c-1) - 3 tri
//   C4 = soma_{pares {a,c}} C(codeg(a,c),2) / 2;  pata = soma_{triangulos} soma_{v no triangulo} (g_v - 2)
//   diamante = soma_{(a,b) em H} C(codeg(a,b),2);  K4 = 4-cliques de H
// O custo depende do numero de NAO-arestas d, nao de C(m,4): o laco e sobre a lista de ausentes.
//
// Uso: node pascal-porcentagem-nivel4.js            (confere a formula contra a contagem direta)
// Exporta nivel4(m, lista) para pascal-porcentagem-formas.js.

const C = (a, b) => { if (b < 0 || a < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };

function nivel4(m, lista) {
  const H = new Map(), add = (a, b) => { if (!H.has(a)) H.set(a, new Set()); H.get(a).add(b); };
  for (const [a, b] of lista) { add(a, b); add(b, a); }
  const g = v => (H.get(v) ? H.get(v).size : 0);
  const d = lista.length;
  let s = 0, est3 = 0; for (const [, viz] of H) { s += C(viz.size, 2); est3 += C(viz.size, 3); }
  const t = C(d, 2) - s;
  const vs = [...H.keys()];
  const codeg = (a, b) => { let c = 0; const A = H.get(a), B = H.get(b); for (const x of A) if (B.has(x)) c++; return c; };
  // triangulos, pata, K4
  let tri = 0, pata = 0, K4 = 0, passos = 0;
  for (const [a, b] of lista) {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    for (const c of H.get(lo)) { passos++; if (c > hi && H.get(hi).has(c)) {
      tri++; pata += (g(lo) - 2) + (g(hi) - 2) + (g(c) - 2);
      for (const x of H.get(c)) { passos++; if (x > c && H.get(lo).has(x) && H.get(hi).has(x)) K4++; }
    } }
  }
  let P4 = 0, diam = 0;
  for (const [a, b] of lista) { P4 += (g(a) - 1) * (g(b) - 1); const k = codeg(a, b); diam += C(k, 2); passos += g(a); }
  P4 -= 3 * tri;
  let C4x2 = 0;
  for (let i = 0; i < vs.length; i++) for (let k = i + 1; k < vs.length; k++) { C4x2 += C(codeg(vs[i], vs[k]), 2); passos += g(vs[i]); }
  const C4 = C4x2 / 2;
  const L4 = C(m, 4) - d * C(m - 2, 2) + s * (m - 3) + t - tri * (m - 3) - est3 - P4 + C4 + pata - diam + K4;
  return { L4, passos, formas: { d, s, t, tri, est3, P4, C4, pata, diam, K4 } };
}
module.exports = { nivel4 };

if (require.main === module) {
  function rng(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rand = rng(11); let arestas = 0, certas = 0; const ruins = [];
  for (let g = 0; g < 300; g++) {
    const n = [12, 14, 16][g % 3], p = [0.3, 0.5, 0.8, 0.9][g % 4];
    const A = Array.from({ length: n }, () => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
    for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
      if (!A[u][w]) continue; arestas++;
      const N = []; for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) N.push(v);
      const m = N.length, lista = [];
      for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (!A[N[i]][N[k]]) lista.push([N[i], N[k]]);
      let direto = 0;
      for (let a = 0; a < m; a++) for (let b = a + 1; b < m; b++) if (A[N[a]][N[b]])
        for (let c = b + 1; c < m; c++) if (A[N[a]][N[c]] && A[N[b]][N[c]])
          for (let x = c + 1; x < m; x++) if (A[N[a]][N[x]] && A[N[b]][N[x]] && A[N[c]][N[x]]) direto++;
      const r = nivel4(m, lista);
      if (Math.abs(r.L4 - direto) < 1e-9) certas++; else if (ruins.length < 3) ruins.push({ m, d: lista.length, direto, L4: r.L4, ...r.formas });
    }
  }
  console.log(`nivel j=4: formula certa em ${certas} de ${arestas} arestas (300 grafos, n em {12,14,16}, p em {0.3,0.5,0.8,0.9})`);
  for (const x of ruins) console.log('ERRADA:', JSON.stringify(x));
  // 2o teste: H sorteado direto (m de 4 a 16, densidade de H uniforme em [0,1], rotulos nao contiguos),
  // para cobrir H denso e com muitos K4, que G(n,p) com n <= 16 quase nao produz.
  let certas2 = 0, total2 = 0;
  for (let g = 0; g < 3000; g++) {
    const m = 4 + Math.floor(rand() * 13), q = rand(), rot = []; let x = 0;
    for (let i = 0; i < m; i++) { x += 1 + Math.floor(rand() * 3); rot.push(x); }
    const B = Array.from({ length: m }, () => Array(m).fill(false)), lista = [];
    for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (rand() < q) { B[i][k] = B[k][i] = true; lista.push([rot[i], rot[k]]); }
    let direto = 0;
    for (let a = 0; a < m; a++) for (let b = a + 1; b < m; b++) if (!B[a][b])
      for (let c = b + 1; c < m; c++) if (!B[a][c] && !B[b][c])
        for (let y = c + 1; y < m; y++) if (!B[a][y] && !B[b][y] && !B[c][y]) direto++;
    total2++; if (Math.abs(nivel4(m, lista).L4 - direto) < 1e-9) certas2++;
  }
  console.log(`nivel j=4, H sorteado direto: formula certa em ${certas2} de ${total2} casos (m de 4 a 16, densidade de H em [0,1])`);
}
