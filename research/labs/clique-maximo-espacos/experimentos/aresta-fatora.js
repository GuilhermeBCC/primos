// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-fatora
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
// Etapa 4 do roteiro-2026-11-23 (§83 de claims-certas). Para cada aresta uv, W = N(u) ∩ N(v), o número da aresta é
// x²·C(G[W]). Se o complemento de G[W] se parte em pedaços W1..Wr, G[W] é a junção deles e
// C(G[W]) = Π C(G[Wi]): o número da aresta fatora, e ω(W) = Σ ω(Wi).
// Mede, por grafo: quantas arestas têm número que fatora (r ≥ 2), a distribuição de r e o maior pedaço relativo a |W|.
// §83, nota do revisor: também, sobre todas as arestas, quantos vértices ficam fora do maior pedaço, quantas arestas
// fatoram de forma não trivial (2 ou mais fora) e log2(2^|W| / Σ 2^|Wi|), o ganho se o custo fosse 2^tamanho.
// Conta consultas como na §74: cada leitura de par conta 1, presente ou ausente.
// Uso: node aresta-fatora.js <arquivos .json gravados por DUMP de corrida-final.js>
//      CONFERE=1 node aresta-fatora.js  (produto dos polinômios = polinômio da junção, em grafos pequenos)
const fs = require("fs");
let CQ = 0;
function pedacosDoComplemento(A, W) { // componentes do complemento de G[W]
  const m = W.length, visto = new Array(m).fill(false), comps = [];
  for (let s = 0; s < m; s++) { if (visto[s]) continue; const pilha = [s], c = []; visto[s] = true;
    while (pilha.length) { const i = pilha.pop(); c.push(W[i]);
      for (let j = 0; j < m; j++) if (!visto[j]) { CQ++; if (!A[W[i]][W[j]]) { visto[j] = true; pilha.push(j); } } }
    comps.push(c); }
  return comps; }
function polinomio(A, V) { // C(G[V]) por força bruta: coef[k] = número de cliques de k vértices
  const n = V.length, c = new Array(n + 1).fill(0);
  for (let S = 0; S < 1 << n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(V[i]);
    if (v.every((x, a) => v.slice(a + 1).every(y => A[x][y]))) c[v.length]++; }
  return c; }
const mult = (p, q) => { const r = new Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => r[i + j] += a * b)); return r; };
if (process.env.CONFERE) { let s = 3, ok = 0, tot = 0; const r = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296);
  for (let t = 0; t < 400; t++) { const n = 3 + (t % 10), A = [...Array(n)].map(() => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.6) A[i][j] = A[j][i] = true;
    const V = [...Array(n).keys()], comps = pedacosDoComplemento(A, V);
    const prod = comps.map(c => polinomio(A, c)).reduce(mult), dir = polinomio(A, V);
    tot++; if (prod.length >= dir.length && dir.every((x, i) => x === prod[i]) && prod.slice(dir.length).every(x => x === 0)) ok++; }
  console.log(`CONFERE | produto dos pedacos = polinomio do grafo em ${ok} de ${tot}`); process.exit(0); }
for (const arq of process.argv.slice(2)) {
  const g = JSON.parse(fs.readFileSync(arq, "utf8")), A = g.linhas.map(l => [...l].map(c => c === "1")), n = A.length;
  CQ = 0; let fora = 0, foraMed = [], naoTriv = 0, log2gan = 0, arestas = 0, fatora = 0, somaR = 0, maxR = 0, somaMaior = 0, somaW = 0; const hist = {};
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { CQ++; if (!A[u][v]) continue; arestas++;
    const W = []; for (let w = 0; w < n; w++) if (w !== u && w !== v) { CQ += 2; if (A[u][w] && A[v][w]) W.push(w); }
    somaW += W.length; if (W.length < 2) { foraMed.push(0); continue; }
    const comps = pedacosDoComplemento(A, W), r = comps.length; hist[r] = (hist[r] || 0) + 1;
    const mx = Math.max(...comps.map(c => c.length)), fo = W.length - mx; fora += fo; foraMed.push(fo); if (fo >= 2) naoTriv++;
    log2gan += W.length - Math.log2(comps.reduce((a, c) => a + 2 ** (c.length - mx), 0)) - mx;
    if (r >= 2) { fatora++; somaR += r; maxR = Math.max(maxR, r); somaMaior += Math.max(...comps.map(c => c.length)) / W.length; } }
  const top = Object.entries(hist).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([r, c]) => `r${r}:${c}`).join(" ");
  console.log(`FATORA | ${g.nome} | n ${n} | arestas ${arestas} | fatoram ${fatora} (${(fatora / arestas).toFixed(3)}) | r medio ${fatora ? (somaR / fatora).toFixed(2) : "-"} | r max ${maxR} | maior pedaco/|W| medio ${fatora ? (somaMaior / fatora).toFixed(3) : "-"} | |W| medio ${(somaW / arestas).toFixed(1)} | ${top} | nao triviais ${naoTriv} (${(naoTriv / arestas).toFixed(3)}) | fora do maior: media ${(fora / arestas).toFixed(2)}, mediana ${foraMed.sort((a, b) => a - b)[foraMed.length >> 1]} | log2(2^|W| / soma 2^|Wi|) medio ${(log2gan / arestas).toFixed(2)} | consultas ${CQ}`); }
