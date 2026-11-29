// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-meio
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// Linha INTEIRA da aresta exata (todos os niveis, inclusive os do meio).
// Pedido do Guilherme (2026-11-29): "deixe os niveis do meio exatos tambem".
//
// H = grafo das nao-arestas distantes da aresta (vertices = os m vizinhos comuns).
// L[j] = conjuntos independentes de H com j vertices, ou seja, L = I(H; x), o polinomio de independencia de H.
// (No lab: C(G) = I(complemento de G; x) ja e a base de aresta-pascal-ausentes.js; aqui e o mesmo polinomio,
//  restrito aos vizinhos comuns de uma aresta.)
// Conta:
//   vertices sem nao-aresta: entram como (1+x)^isolados (linha de Pascal);
//   H partido em componentes: multiplica os polinomios das componentes;
//   componente sem aresta: (1+x)^tamanho;  senao, ramifica no vertice v de maior grau:
//     I(H) = I(H - v) + x * I(H - v - vizinhos de v)
//   memoria por conjunto de vertices (dentro de uma aresta).
// O topo do §12 sai daqui de graca: e o grau do polinomio, e L[topo] e o coeficiente de cima.
//
// Uso: node pascal-porcentagem-meio.js     (confere a linha inteira contra a contagem direta)
// Exporta linhaExata(m, lista) para pascal-porcentagem-formas.js.

const pascal = k => { const r = [1]; for (let i = 0; i < k; i++) { r.push(0); for (let j = r.length - 1; j > 0; j--) r[j] += r[j - 1]; } return r; };
const mult = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); for (let i = 0; i < a.length; i++) if (a[i]) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j]; return r; };
const soma = (a, b) => { const r = Array(Math.max(a.length, b.length)).fill(0); a.forEach((x, i) => r[i] += x); b.forEach((x, i) => r[i] += x); return r; };

function linhaExata(m, lista) {
  const adj = new Map(), add = (a, b) => { if (!adj.has(a)) adj.set(a, new Set()); adj.get(a).add(b); };
  for (const [a, b] of lista) { add(a, b); add(b, a); }
  const isolados = m - adj.size;
  let nos = 0, passos = 0;
  const memo = new Map();
  const componentes = vivos => {
    const vistos = new Set(), comps = [];
    for (const s of vivos) {
      if (vistos.has(s)) continue;
      const c = [], pilha = [s]; vistos.add(s);
      while (pilha.length) { const x = pilha.pop(); c.push(x); for (const y of adj.get(x)) { passos++; if (vivos.has(y) && !vistos.has(y)) { vistos.add(y); pilha.push(y); } } }
      comps.push(c);
    }
    return comps;
  };
  const I = vivos => { // vivos: Set
    nos++;
    const chave = [...vivos].sort((a, b) => a - b).join(',');
    if (memo.has(chave)) return memo.get(chave);
    let r;
    const comps = componentes(vivos);
    if (comps.length > 1) {
      r = [1]; for (const c of comps) r = mult(r, I(new Set(c)));
    } else {
      let v = -1, gv = -1;
      for (const x of vivos) { let g = 0; for (const y of adj.get(x)) if (vivos.has(y)) g++; passos++; if (g > gv) { gv = g; v = x; } }
      if (gv <= 0) r = pascal(vivos.size);
      else {
        const semV = new Set(vivos); semV.delete(v);
        const comV = new Set(semV); for (const y of adj.get(v)) comV.delete(y);
        r = soma(I(semV), [0, ...I(comV)]);
      }
    }
    passos += r.length;
    memo.set(chave, r);
    return r;
  };
  const L = mult(pascal(isolados), adj.size ? I(new Set(adj.keys())) : [1]);
  while (L.length > 1 && L[L.length - 1] === 0) L.pop();
  return { L, nos, passos };
}
module.exports = { linhaExata };

if (require.main === module) {
  function rng(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rand = rng(31);
  const direto = (m, B) => { // cliques dentro dos vizinhos comuns (sem nao-aresta), por tamanho, gerando cada um uma vez
    const c = Array(m + 1).fill(0); c[0] = 1;
    const rec = (cand, t) => { for (let i = 0; i < cand.length; i++) { c[t + 1]++; const v = cand[i], novo = []; for (let q = i + 1; q < cand.length; q++) if (!B[v][cand[q]]) novo.push(cand[q]); rec(novo, t + 1); } };
    rec([...Array(m).keys()], 0);
    while (c.length > 1 && c[c.length - 1] === 0) c.pop();
    return c;
  };
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  let certas = 0, total = 0;
  for (let g = 0; g < 300; g++) {
    const n = [14, 18, 22][g % 3], p = [0.5, 0.7, 0.8, 0.9][g % 4];
    const A = Array.from({ length: n }, () => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
    for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
      if (!A[u][w]) continue;
      const N = []; for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) N.push(v);
      const m = N.length, lista = [], B = Array.from({ length: m }, () => Array(m).fill(false));
      for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (!A[N[i]][N[k]]) { lista.push([N[i], N[k]]); B[i][k] = B[k][i] = true; }
      total++; if (igual(linhaExata(m, lista).L, direto(m, B))) certas++;
    }
  }
  console.log(`linha inteira exata, arestas de G(n,p): certa em ${certas} de ${total} arestas (300 grafos, n em {14,18,22}, p em {0.5,0.7,0.8,0.9})`);
  let c2 = 0, t2 = 0;
  for (let g = 0; g < 3000; g++) {
    const m = 1 + Math.floor(rand() * 18), q = rand(), rot = []; let x = 0;
    for (let i = 0; i < m; i++) { x += 1 + Math.floor(rand() * 3); rot.push(x); }
    const B = Array.from({ length: m }, () => Array(m).fill(false)), lista = [];
    for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (rand() < q) { B[i][k] = B[k][i] = true; lista.push([rot[i], rot[k]]); }
    t2++; if (igual(linhaExata(m, lista).L, direto(m, B))) c2++;
  }
  console.log(`linha inteira exata, H sorteado direto: certa em ${c2} de ${t2} casos (m de 1 a 18, densidade de H em [0,1])`);
  // o caso que o revisor do §12 montou: H esparso com muitas partes (m = 60)
  const m = 60, lista = []; const r2 = rng(5);
  while (lista.length < 113) { const a = Math.floor(r2() * m), b = Math.floor(r2() * m); if (a !== b && !lista.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) lista.push([a, b]); }
  const t0 = Date.now(), r = linhaExata(m, lista);
  console.log(`H esparso com m=60 e 113 nao-arestas: ${r.nos} nos, ${Date.now() - t0} ms, topo=${r.L.length - 1}`);
}
