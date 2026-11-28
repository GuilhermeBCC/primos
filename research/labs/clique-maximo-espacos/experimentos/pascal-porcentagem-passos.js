// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-passos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28

// Quantos passos cada regra de pascal-porcentagem.js da para contar os cliques do grafo.
// Pergunta do Guilherme (2026-11-28): "quantos passos estamos dando para calcular os cliques do grafo?"
//
// Uso: node pascal-porcentagem-passos.js [ns=7,10,15,20,25] [ps=0.3,0.5,0.8] [grafos=100] [seed=1]
//
// Um PASSO = uma consulta de adjacencia OU uma conta num nivel j da linha de uma aresta.
// As contas seguem o mesmo laco de pascal-porcentagem.js, mas aqui so se CONTA (formula fechada
// do numero de iteracoes), sem executar. Assim da para medir n grande sem esperar.
//   R1: por aresta, olha as nao-arestas (1 passo cada) e, para cada vizinha, M+1 contas (M = n-2).
//   R2: por aresta, olha os n-2 outros vertices (2 consultas cada) e, para cada um que falta, M+1 contas.
//   R3: R2 + C(m,2) consultas dentro dos vizinhos comuns + (M+1) contas por nao-aresta distante.
//   R4: R2 + C(m,2) consultas + 2^d subconjuntos x (m+1) termos, d = nao-arestas distantes.
//   juntar: 1 soma por aresta e por nivel, para passar das arestas aos c_k.
// Comparacoes (executadas de verdade, contando cada consulta de adjacencia):
//   forca bruta: testa os 2^n subconjuntos; cada par conferido e 1 passo (para no primeiro par que falta).
//   crescer: gera cada clique uma vez, aumentando por vertices maiores; cada consulta e 1 passo.
//            Este e o piso natural: ele toca cada clique do grafo.

const ns = (process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.3,0.5,0.8').split(',').map(Number);
const G = +(process.argv[4] ?? 100);
const seed = +(process.argv[5] ?? 1);

function rng(a) { // mulberry32, o mesmo de pascal-porcentagem.js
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

function passosRegras(A) {
  const n = A.length, M = n - 2;
  const nonEdges = [];
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (!A[i][k]) nonEdges.push([i, k]);
  let r1 = 0, r2 = 0, r3 = 0, r4 = 0, edges = 0;
  for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
    if (!A[u][w]) continue;
    edges++;
    // R1
    let viz = 0;
    for (const [a, b] of nonEdges) if ((a === u || b === u) !== (a === w || b === w)) viz++;
    r1 += nonEdges.length + viz * (M + 1);
    // R2
    const common = [];
    for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) common.push(v);
    const m = common.length, faltam = M - m;
    const base = 2 * M + faltam * (M + 1);
    r2 += base;
    // distantes
    let d = 0;
    for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (!A[common[i]][common[k]]) d++;
    const pares = (m * (m - 1)) / 2;
    r3 += base + pares + d * (M + 1);
    r4 += base + pares + 2 ** d * (m + 1);
  }
  const juntar = edges * (M + 1);
  return { R1: r1 + juntar, R2: r2 + juntar, R3: r3 + juntar, R4: r4 + juntar };
}

function forcaBruta(A) { // conta de verdade, so para n pequeno
  const n = A.length; let passos = 0;
  for (let s = 0; s < 1 << n; s++) {
    const vs = []; for (let i = 0; i < n; i++) if (s >> i & 1) vs.push(i);
    ok: for (let i = 0; i < vs.length; i++) for (let k = i + 1; k < vs.length; k++) { passos++; if (!A[vs[i]][vs[k]]) break ok; }
  }
  return passos;
}

function crescer(A) { // gera cada clique uma vez
  const n = A.length; let passos = 0, cliques = 1;
  const rec = (cand) => { // cand = vertices que ainda estendem o clique atual
    for (let i = 0; i < cand.length; i++) {
      cliques++;
      const v = cand[i], novo = [];
      for (let k = i + 1; k < cand.length; k++) { passos++; if (A[v][cand[k]]) novo.push(cand[k]); }
      rec(novo);
    }
  };
  rec([...Array(n).keys()]);
  return { passos, cliques };
}

const fmt = x => x >= 1e6 ? x.toExponential(2) : Math.round(x).toString();
console.log(`Passos medios por grafo (media de ${G} grafos G(n,p), seed=${seed})`);
console.log('Um passo = uma consulta de adjacencia ou uma conta num nivel da linha.\n');
console.log('  n    p   cliques   crescer   forca bruta        R1         R2         R3         R4   R4/crescer  maior R4');
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  const s = { R1: 0, R2: 0, R3: 0, R4: 0, fb: 0, cr: 0, cl: 0 }; let maxR4 = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand);
    const r = passosRegras(A), c = crescer(A);
    for (const k of ['R1', 'R2', 'R3', 'R4']) s[k] += r[k];
    s.cr += c.passos; s.cl += c.cliques; maxR4 = Math.max(maxR4, r.R4);
    s.fb += n <= 16 ? forcaBruta(A) : NaN;
  }
  const m = k => s[k] / G;
  console.log(`${String(n).padStart(3)}  ${p.toFixed(1)}  ${fmt(m('cl')).padStart(8)}  ${fmt(m('cr')).padStart(8)}  ${(n <= 16 ? fmt(m('fb')) : '(n>16)').padStart(12)}` +
    ['R1', 'R2', 'R3', 'R4'].map(k => fmt(m(k)).padStart(11)).join('') + `  ${(m('R4') / m('cr')).toFixed(1).padStart(10)}  ${fmt(maxR4).padStart(9)}`);
}
