// research-meta
// id: research.evidencias.regularidade-arestas-cone
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02), olhando o cone "Todos os cliques em 3D" de cliques-duas-cores.html:
// nos grafos com aritmética mod p (circulante, Paley) os cliques são mais simétricos? Uma aresta tem relação
// mais regular com as outras?
// No cone, dois k-cliques da mesma linha se ligam quando trocam um vértice e a união é um (k+1)-clique; o número
// na ligação é a aresta {u,w} dos dois vértices trocados. Então "quantas ligações da linha k levam o número da
// aresta e" = quantos (k+1)-cliques contêm e. Medimos, para cada linha, quantos valores diferentes isso assume
// entre as arestas (1 valor = toda aresta se relaciona igual com as outras) e o coeficiente de variação.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(5);
function porAresta(n, A, M) { // cont[m][u*n+w] = nº de m-cliques que contêm a aresta {u,w}
  const cont = {}; for (let m = 3; m <= M; m++) cont[m] = new Map();
  (function rec(cand, C) {
    if (C.length >= 3) { const mp = cont[C.length]; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const k = C[i] * n + C[j]; mp.set(k, (mp.get(k) || 0) + 1); } }
    if (C.length === M) return;
    cand.forEach((v, i) => rec(cand.slice(i + 1).filter(w => A[v][w]), [...C, v]));
  })([...Array(n).keys()], []);
  const arestas = []; for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) if (A[u][w]) arestas.push(u * n + w);
  const out = {};
  for (let m = 3; m <= M; m++) {
    const v = arestas.map(k => cont[m].get(k) || 0), media = v.reduce((a, b) => a + b, 0) / v.length;
    const dp = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
    out[m] = { distintos: new Set(v).size, cv: media ? dp / media : 0, media };
  }
  return { out, arestas: arestas.length };
}
const circ = (n, D) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j && D.has(((j - i) % n + n) % n)));
function circAleat(n) { const D = new Set(); for (let d = 1; d <= n / 2; d++) if (r() < 0.5) { D.add(d); D.add(n - d); } return { A: circ(n, D), classes: [...D].filter(d => d <= n / 2).length }; }
function gnp(n) { const A = Array.from({ length: n }, () => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.5) A[i][j] = A[j][i] = true; return A; }
const paley = p => { const Q = new Set(); for (let x = 1; x < p; x++) Q.add(x * x % p); return circ(p, Q); };
const M = 5;
console.log("grafo | arestas | classes_de_distancia | linha K3: valores_distintos/cv/media | K4 | K5");
const linha = (nome, n, A, cl) => { const { out, arestas } = porAresta(n, A, M); console.log(`${nome} | ${arestas} | ${cl} | ` + [3, 4, 5].map(m => `${out[m].distintos}/${out[m].cv.toFixed(3)}/media=${out[m].media.toFixed(1)}`).join(" | ")); };
for (const p of [29, 37, 41]) linha(`Paley ${p}`, p, paley(p), "-");
for (const n of [29, 31, 28, 30]) for (let t = 0; t < 2; t++) { const c = circAleat(n); linha(`circulante n=${n}${[29, 31].includes(n) ? " (primo)" : ""}`, n, c.A, c.classes); }
for (let t = 0; t < 2; t++) linha("aleatorio G(29,1/2)", 29, gnp(29), "-");
