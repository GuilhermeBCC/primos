// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-linha-estrito
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-30

// F22: a linha inteira L_e de toda aresta, no MODELO ESTRITO.
// Pedido do Guilherme (2026-11-29): "agora deixe mais barata tambem no modelo estrito".
//
// Modelo estrito (relatorio §16b): 1 por consulta de adjacencia, 1 por coeficiente escrito ou somado,
// 1 por vertice guardado em lista, 1 por anotacao. Nada fica de graca, nos DOIS metodos.
// Na LISTA: 1 por consulta, 1 por clique visitado, 1 por vertice guardado em "novo".
//
// Onde F21 (pascal-porcentagem-linha-esparso.js) pagava a mais no estrito: por triangulo {a<b<c}, 1 vertice
// guardado (c em P_ab) mais 3 anotacoes; por K4, 1 guardado mais 6 anotacoes; e as falhas guardadas na arvore.
// F22 corta o que da:
//   - triangulo: guarda c em P_ab (precisa, para o 3o nivel) e soma 1 em L_ac[1] e em L_bc[1];
//     a aresta (a,b) recebe |P_ab| de uma vez so, no fim do laco de b (1 soma por aresta, nao por triangulo);
//   - K4 {a,b,c,d}: guarda d em P_abc e soma 1 em L[2] das 5 arestas sem ser (a,b); (a,b) recebe a soma de uma vez;
//   - cliques de 5 ou mais: arvore de F19, folhas de Pascal, so termos de grau >= 3 (como F21), tudo cobrado.
// Ordem: F22 roda na ordem natural, e a LISTA tambem. Uma segunda coluna roda as DUAS na ordem de grau crescente
// (a ordenacao nao e cobrada de nenhuma, porque e a mesma nas duas). Assim nenhuma das comparacoes da a um lado
// uma vantagem que o outro nao tem.
//
// Uso: node pascal-porcentagem-linha-estrito.js [ns=7,10,15,20,25] [ps=0.1,0.2,0.3,0.5] [grafos=100] [seed=1]
//      node pascal-porcentagem-linha-estrito.js exaustivo [N=7]
// Mesmos grafos dos outros scripts pascal-porcentagem-* (mesmo gerador, mesma semente por linha).

if (process.argv[2] === 'exaustivo') process.env.EXAUSTIVO = process.argv[3] ?? '7';
const ns = (process.env.EXAUSTIVO ? '' : process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.1,0.2,0.3,0.5').split(',').map(Number);
const G = +(process.argv[4] ?? 100);
const seed = +(process.argv[5] ?? 1);

function rng(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomGraph(n, p, rand) {
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
  return A;
}

// LISTA: copia de exato() de pascal-porcentagem-formas.js. Custo estrito = consultas + visitas + vertices guardados.
// Tambem monta as linhas de referencia (fora do custo) e conta triangulos e K4 (fora do custo).
function lista(A) {
  const n = A.length; let estrito = 0, tri = 0, k4 = 0; const L = new Map();
  const rec = (cand, K) => {
    for (let i = 0; i < cand.length; i++) {
      estrito++; // visita
      const v = cand[i], novo = [], K2 = [...K, v], k = K2.length;
      if (k === 3) tri++; if (k === 4) k4++;
      for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
        const key = Math.min(K2[a], K2[b]) * n + Math.max(K2[a], K2[b]);
        let r = L.get(key); if (!r) L.set(key, r = []); while (r.length <= k - 2) r.push(0); r[k - 2]++;
      }
      for (let q = i + 1; q < cand.length; q++) { estrito++; if (A[v][cand[q]]) { novo.push(cand[q]); estrito++; } }
      rec(novo, K2);
    }
  };
  rec([...Array(n).keys()], []);
  return { L, estrito, tri, k4 };
}

const PASCAL = [[1]];
for (let k = 1; k <= 64; k++) { const r = [1]; for (let j = 1; j < k; j++) r.push(PASCAL[k - 1][j - 1] + PASCAL[k - 1][j]); r.push(1); PASCAL.push(r); }

function f22(A) {
  const n = A.length; let c = 0, comP = 0;
  const key = (x, y) => Math.min(x, y) * n + Math.max(x, y);
  const L = new Map();
  const soma = (x, y, j, v) => { const r = L.get(key(x, y)); while (r.length <= j) r.push(0); r[j] += v; c++; };
  // 1o nivel: consulta, guarda o vizinho, escreve L[0] = 1
  const Np = [];
  for (let u = 0; u < n; u++) {
    const r = [];
    for (let w = u + 1; w < n; w++) { c++; if (A[u][w]) { r.push(w); c++; L.set(key(u, w), [1]); c++; } }
    Np.push(r);
  }
  // cliques de 5 ou mais: arvore de F19, tudo cobrado (consulta, vertice guardado, coeficiente)
  const avisa = (x, y, s, b) => {
    const r = L.get(key(x, y));
    for (let j = 0; j <= b; j++) { const g = s + j; if (g < 3) continue; while (r.length <= g) r.push(0); r[g] += PASCAL[b][j]; c++; }
  };
  const folha = (H, Q) => {
    const h = H.length, q = Q.length;
    for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) avisa(H[i], H[k], h - 2, q);
    for (const y of H) for (const z of Q) avisa(y, z, h - 1, q - 1);
    for (let i = 0; i < q; i++) for (let k = i + 1; k < q; k++) avisa(Q[i], Q[k], h, q - 2);
  };
  const rec = (S, H, Q) => {
    if (H.length + Q.length + S.length < 5) return;
    if (S.length === 0) { folha(H, Q); return; }
    const p = S[0], Nq = [], aus = [];
    for (let i = 1; i < S.length; i++) { c++; c++; if (A[p][S[i]]) Nq.push(S[i]); else aus.push(S[i]); } // consulta + guarda
    if (aus.length > 1) { c += S.length - 1; rec(Nq, [...H, p], Q); rec(S.slice(1), H, Q); return; } // S sem p: copia cobrada
    rec(Nq, H, [...Q, p]);
    const fora = new Set([p]);
    for (const v of aus) {
      const C = [];
      for (const x of S) { if (x === v || fora.has(x)) continue; c++; if (A[v][x]) { C.push(x); c++; } }
      rec(C, [...H, v], Q); fora.add(v);
    }
  };
  for (let a = 0; a < n; a++) {
    const S = Np[a];
    for (let i = 0; i < S.length; i++) {
      const b = S[i], P = [];
      // 2o nivel: cada sucesso e o triangulo {a,b,x}
      for (let j = i + 1; j < S.length; j++) {
        c++;
        if (A[b][S[j]]) { const x = S[j]; P.push(x); c++; soma(a, x, 1, 1); soma(b, x, 1, 1); }
      }
      if (P.length) { soma(a, b, 1, P.length); comP++; }
      // 3o nivel: cada sucesso e o K4 {a,b,y,d}
      let k4ab = 0;
      for (let x = 0; x < P.length; x++) {
        const y = P[x], P3 = [];
        for (let z = x + 1; z < P.length; z++) {
          c++;
          if (A[y][P[z]]) { const d = P[z]; P3.push(d); c++; for (const [u, v] of [[a, y], [a, d], [b, y], [b, d], [y, d]]) soma(u, v, 2, 1); }
        }
        if (P3.length) { k4ab += P3.length; c++; } // somar no contador local da aresta (a,b) tambem e cobrado
        if (P3.length >= 2) rec(P3, [a, b, y], []);
      }
      if (k4ab) soma(a, b, 2, k4ab);
    }
  }
  return { L, custo: c, comP };
}

const igualL = (X, Y) => {
  const corta = r => { const a = r.slice(); while (a.length && !a[a.length - 1]) a.pop(); return a; };
  if (X.size !== Y.size) return false;
  for (const [k, r] of X) { const s = Y.get(k); if (!s) return false; const a = corta(r), b = corta(s); if (a.length !== b.length || a.some((x, i) => x !== b[i])) return false; }
  return true;
};
const ordemGrau = A => { const g = A.map(r => r.filter(Boolean).length); return [...A.keys()].sort((x, y) => g[x] - g[y] || x - y); };
const renumera = (A, ord) => Array.from({ length: A.length }, (_, i) => Array.from({ length: A.length }, (_, k) => A[ord[i]][ord[k]]));
const desfaz = (L, ord, n) => { const R = new Map(); for (const [k, r] of L) { const x = ord[Math.floor(k / n)], y = ord[k % n]; R.set(Math.min(x, y) * n + Math.max(x, y), r); } return R; };

if (process.env.EXAUSTIVO) {
  const N = +process.env.EXAUSTIVO; let semK4 = 0, violaId = 0, tot = 0, errado = 0, abaixo = 0, igual = 0, acima = 0, pior = 0, piorG = null;
  for (let n = 1; n <= N; n++) {
    const pares = []; for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) pares.push([i, k]);
    for (let mask = 0; mask < 2 ** pares.length; mask++) {
      const A = Array.from({ length: n }, () => Array(n).fill(false));
      pares.forEach(([i, k], b) => { if (mask >> b & 1) A[i][k] = A[k][i] = true; });
      const Li = lista(A), F = f22(A); tot++;
      if (!igualL(Li.L, F.L)) errado++;
      if (Li.k4 === 0) { semK4++; if (F.custo - Li.estrito !== Li.tri + F.comP - n) violaId++; }
      if (F.custo < Li.estrito) abaixo++; else if (F.custo === Li.estrito) igual++; else acima++;
      const r = F.custo / Li.estrito; if (r > pior) { pior = r; piorG = { n, ausentes: pares.filter((_, b) => !(mask >> b & 1)), LISTA: Li.estrito, F22: F.custo }; }
    }
  }
  console.log(`exaustivo, modelo estrito, ordem natural nos dois: todo grafo rotulado com 1 a ${N} vertices (${tot} grafos)`);
  console.log(`linhas erradas: ${errado}`);
  console.log(`identidade sem K4 (F22 - LISTA = T + comP - n): ${semK4} grafos sem K4, ${violaId} violacoes`);
  console.log(`F22 abaixo da LISTA em ${abaixo}, igual em ${igual}, acima em ${acima}; pior razao F22/LISTA ${pior.toFixed(4)}; pior grafo ${JSON.stringify(piorG)}`);
  process.exit(0);
}

console.log(`F22 contra LISTA no MODELO ESTRITO: ${G} grafos G(n,p) por linha, seed=${seed} (mesmos grafos dos outros scripts pascal-porcentagem-*)`);
console.log('nat = as duas na ordem natural;  grau = as duas na ordem de grau crescente (ordenacao nao cobrada de nenhuma)');
console.log('T = triangulos;  K4 = cliques de 4;  comP = arestas (a,b) com P_ab nao vazio (recebem |P_ab| de uma vez)\n');
console.log('n   p     LISTA-nat  F22-nat  <LISTA | LISTA-grau F22-grau  <LISTA |      n      T     K4   comP | exatas');
let todas = true;
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  let ln = 0, fn = 0, an = 0, lg = 0, fg = 0, ag = 0, ok = 0, T = 0, K = 0, CP = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand), Li = lista(A), F = f22(A);
    const ord = ordemGrau(A), B = renumera(A, ord), LB = lista(B), FB = f22(B);
    ln += Li.estrito; fn += F.custo; lg += LB.estrito; fg += FB.custo; T += Li.tri; K += Li.k4; CP += F.comP;
    if (F.custo < Li.estrito) an++; if (FB.custo < LB.estrito) ag++;
    if (igualL(Li.L, F.L) && igualL(Li.L, desfaz(FB.L, ord, n))) ok++; else todas = false;
  }
  const f = (x, w = 9) => String(Math.round(x / G)).padStart(w);
  console.log(`${String(n).padEnd(3)} ${p.toFixed(2)} ${f(ln, 10)}${f(fn)}  ${String(an).padStart(6)} | ${f(lg, 10)}${f(fg)}  ${String(ag).padStart(6)} | ${f(n * G, 6)} ${f(T, 6)} ${f(K, 6)} ${f(CP, 6)} | ${ok}/${G}`);
}
console.log(`\ntodas as linhas exatas (F22, nas duas ordens, contra as linhas montadas pela LISTA): ${todas ? 'sim' : 'NAO'}`);
