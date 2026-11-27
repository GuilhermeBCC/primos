// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-fatora-aprox
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
// §84 de claims-certas (etapa 4 do roteiro-2026-11-23): fatoração APROXIMADA do número da aresta.
// Para a aresta uv, W = N(u) ∩ N(v) e H = complemento de G[W]. Corta em H as arestas xy sem vizinho comum em H
// (nenhum z em W com xz e yz ausentes em G): o palpite é que as arestas tiradas entre as peças da junção são assim.
// Os pedaços W1..Wr são as componentes de H sem o corte F.
// Teto: ω(W) ≤ Σ ω(Wi) vale para QUALQUER partição (regra das peças, §8). Erro: um clique de cada Wi junta-se num
// clique de G[W] se não tiver par de F; tirar uma cobertura de vértices de F basta, então
// Σ ω(Wi) − ω(W) ≤ τ(F) ≤ cobertura gulosa de F. Com F vazio a fatoração é exata (§83).
// Mede, numa amostra de arestas por grafo: corte |F|, cobertura gulosa de F (cota do erro, em vértices de clique, min(|F|, 2·emparelhamento)),
// log2 do número de ramos do branching exato sobre F (conjuntos independentes do grafo de F), e bits líquidos = fora − ramos,
// vértices fora do maior pedaço (bits poupados se o custo fosse 2^tamanho; §83, M229), e as consultas.
// Uso: AMOSTRA=300 node aresta-fatora-aprox.js <arquivos .json de DUMP>
//      CONFERE=1 node aresta-fatora-aprox.js   (força bruta: Σ ω(Wi) − ω(W) ≤ cobertura de F, n ≤ 12)
const fs = require("fs");
let CQ = 0;
const AM = +(process.env.AMOSTRA || 300);
function rng(s) { s = s >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
function aprox(A, W) {
  const m = W.length, aus = [...Array(m)].map(() => new Array(m).fill(false));
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) { CQ++; if (!A[W[i]][W[j]]) aus[i][j] = aus[j][i] = true; }
  const F = [];
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (aus[i][j]) {
    let comum = false; for (let z = 0; z < m && !comum; z++) if (aus[i][z] && aus[j][z]) comum = true;
    if (!comum) F.push([i, j]); }
  const corta = new Set(F.map(([i, j]) => i * m + j)), visto = new Array(m).fill(false), comps = [];
  for (let s = 0; s < m; s++) { if (visto[s]) continue; const p = [s], c = []; visto[s] = true;
    while (p.length) { const i = p.pop(); c.push(i); for (let j = 0; j < m; j++) if (!visto[j] && aus[i][j] && !corta.has(Math.min(i, j) * m + Math.max(i, j))) { visto[j] = true; p.push(j); } }
    comps.push(c); }
  const qual = new Array(m); comps.forEach((c, k) => c.forEach(i => qual[i] = k));
  const Fx = F.filter(([i, j]) => qual[i] !== qual[j]);           // só as cortadas que ficaram entre pedaços contam
  const cob = new Set(); for (const [i, j] of Fx) if (!cob.has(i) && !cob.has(j)) { cob.add(i); cob.add(j); } // 2-aproximação
  // branching exato: o clique ótimo de G[W] corta cada aresta de F; ramificar sobre os conjuntos independentes do grafo
  // de F (nos vértices tocados por F) dá junções exatas. log2 do número desses conjuntos, por componente do grafo de F.
  const adjF = new Map(); for (const [i, j] of Fx) { if (!adjF.has(i)) adjF.set(i, []); if (!adjF.has(j)) adjF.set(j, []); adjF.get(i).push(j); adjF.get(j).push(i); }
  let lgInd = 0; const vf = new Set();
  for (const s0 of adjF.keys()) { if (vf.has(s0)) continue; const comp = [], p = [s0]; vf.add(s0);
    while (p.length) { const x = p.pop(); comp.push(x); for (const y of adjF.get(x)) if (!vf.has(y)) { vf.add(y); p.push(y); } }
    if (comp.length > 22) { lgInd += comp.length; continue; }   // cota 2^tamanho
    const ix = new Map(comp.map((x, k) => [x, k])), msk = comp.map(x => adjF.get(x).reduce((a, y) => a | 1 << ix.get(y), 0)); let c = 0;
    for (let S = 0; S < 1 << comp.length; S++) { let ok = true; for (let k = 0; k < comp.length && ok; k++) if (S >> k & 1 && S & msk[k]) ok = false; if (ok) c++; }
    lgInd += Math.log2(c); }
  return { lgInd, comps, F: Fx.length, cob: Math.min(cob.size, Fx.length), fora: m - Math.max(...comps.map(c => c.length)) }; }
function omega(A, V) { let b = 0; const n = V.length; for (let S = 1; S < 1 << n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(V[i]); if (v.length > b && v.every((x, a) => v.slice(a + 1).every(y => A[x][y]))) b = v.length; } return b; }
if (process.env.CONFERE) { const r = rng(9); let ok = 0, tot = 0, cortou = 0;
  for (let t = 0; t < 600; t++) { const n = 4 + (t % 9), A = [...Array(n)].map(() => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.5 + 0.3 * r()) A[i][j] = A[j][i] = true;
    const V = [...Array(n).keys()], a = aprox(A, V), soma = a.comps.reduce((s, c) => s + omega(A, c.map(i => V[i])), 0), w = omega(A, V);
    tot++; if (a.F > 0) cortou++; if (soma >= w && soma - w <= a.cob) ok++; }
  console.log(`CONFERE | omega <= soma dos pedacos <= omega + cobertura em ${ok} de ${tot} (com corte em ${cortou})`); process.exit(0); }
for (const arq of process.argv.slice(2)) {
  const g = JSON.parse(fs.readFileSync(arq, "utf8")), A = g.linhas.map(l => [...l].map(c => c === "1")), n = A.length, ar = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) ar.push([u, v]);
  const r = rng(17); for (let i = ar.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ar[i], ar[j]] = [ar[j], ar[i]]; }
  const am = ar.slice(0, AM); CQ = 0; let sLg = 0, sF = 0, sC = 0, sFo = 0, sFoEx = 0, comF0 = 0, partiu = 0; const cobs = [];
  for (const [u, v] of am) { const W = []; for (let w = 0; w < n; w++) if (w !== u && w !== v) { CQ += 2; if (A[u][w] && A[v][w]) W.push(w); }
    if (W.length < 2) { cobs.push(0); comF0++; continue; } const a = aprox(A, W);
    sF += a.F; sC += a.cob; sLg += a.lgInd; sFo += a.fora; cobs.push(a.cob); if (a.F === 0) comF0++; if (a.comps.length > 1) partiu++; }
  cobs.sort((x, y) => x - y); const k = am.length;
  console.log(`APROX | ${g.nome} | n ${n} | amostra ${k} | partiu ${(partiu / k).toFixed(3)} | sem corte ${(comF0 / k).toFixed(3)} | corte medio ${(sF / k).toFixed(2)} | erro<= cobertura: media ${(sC / k).toFixed(2)}, mediana ${cobs[k >> 1]}, max ${cobs[k - 1]} | fora do maior medio ${(sFo / k).toFixed(2)} | log2 ramos medio ${(sLg / k).toFixed(2)} | bits liquidos ${((sFo - sLg) / k).toFixed(2)} | consultas ${CQ}`); }
