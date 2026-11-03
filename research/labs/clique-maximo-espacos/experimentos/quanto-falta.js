// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.quanto-falta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): usar a casa do modo contador como "quanto falta" para guiar a busca até os
// quase-cliques (proposta da seção "O que a visão de contador revela").
// Busca guiada: para um k fixo, guarda UM grupo S de k vértices e o seu "quanto falta" D = C(k,2) - e(S)
// (arestas ausentes dentro de S). A cada passo troca o vértice de S com mais ausentes dentro por um vértice de
// fora que faria D cair mais (com lista tabu curta para não voltar). D = 0 => S é K_k. Achou: k sobe 1.
// Não guarda nenhuma camada inteira: anda de casa em casa, só olhando a casa onde está.
// Compara com a ramificação com cores (a mesma da §28 do relatório):
//   - ms até a ramificação TER ω em mãos (o "sim") e ms até ela PROVAR (o "sim" + o "não");
//   - ms da busca guiada até chegar a ω. Ela não prova nada: quando para, não sabe se existe K_{ω+1}.
//   - JUNTAS: a guiada dá o recorde inicial e a ramificação só prova (ou acha maior). Total = guiada + prova.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function grafo(n, q, pl, r) { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, pl); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
function ramificacao(A, inicial = 0) { const n = A.length, t0 = performance.now(); let best = inicial, msBest = 0;
  function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) { best = t; msBest = performance.now() - t0; } return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]);
  return { w: best, msSim: msBest, msProva: performance.now() - t0 }; }
// busca guiada pelo "quanto falta" para um k; devolve o grupo ou null
function guiada(A, k, passos, r) { const n = A.length; const dentro = new Uint8Array(n), c = new Int32Array(n), tabu = new Int32Array(n);
  const ord = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, k); for (const v of ord) dentro[v] = 1;
  for (let v = 0; v < n; v++) for (const u of ord) if (u !== v && A[v][u]) c[v]++;
  let S = ord, D = 0; for (const v of S) D += (k - 1) - c[v]; D /= 2;
  for (let p = 1; p <= passos; p++) { if (D === 0) return S;
    let u = -1, mu = -1; for (const v of S) { const m = (k - 1) - c[v]; if (m > mu || (m === mu && r() < 0.5)) { mu = m; u = v; } }
    let v = -1, mv = 1e9; for (let x = 0; x < n; x++) if (!dentro[x] && tabu[x] < p) { const m = (k - 1) - (c[x] - A[x][u]); if (m < mv || (m === mv && r() < 0.3)) { mv = m; v = x; } }
    if (v < 0) return null;
    D += mv - mu; dentro[u] = 0; dentro[v] = 1; S = S.map(x => x === u ? v : x); tabu[u] = p + 7 + Math.floor(r() * 5);
    for (let x = 0; x < n; x++) { if (A[x][u]) c[x]--; if (A[x][v]) c[x]++; } }
  return D === 0 ? S : null; }
function ehClique(A, S) { for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!A[S[i]][S[j]]) return false; return true; }
const r = rng(97);
console.log("CASO | grafo | ω | ramificação: ms até ter ω / ms até provar | guiada: maior k achado / ms até ω (ou - se não chegou) | juntas: ms guiada + ms prova = total, ω");
let ganhou = 0;
let chegou = 0, tot = 0;
for (const [n, q, pl] of [[100, 0.5, 0], [100, 0.7, 0], [100, 0.9, 0], [150, 0.5, 0], [150, 0.7, 0], [200, 0.5, 0], [200, 0.5, 30], [200, 0.7, 25], [120, 0.9, 0], [300, 0.5, 0]]) {
  const A = grafo(n, q, pl, r), R = ramificacao(A); tot++;
  const t0 = performance.now(); let k = 2, msW = null;
  for (;;) { let S = null; for (let tent = 0; tent < 5 && !S; tent++) S = guiada(A, k + 1, 20000, r); if (!S) break; if (!ehClique(A, S)) throw new Error("guiada devolveu não-clique"); k++; if (k === R.w && msW === null) msW = performance.now() - t0; }
  if (k > R.w) throw new Error("guiada passou de ω");
  if (msW !== null) chegou++;
  const msG = performance.now() - t0, P = ramificacao(A, k - 1), wJ = Math.max(k, P.w); if (wJ !== R.w) throw new Error("juntas erraram ω"); if (msG + P.msProva < R.msProva) ganhou++;
  console.log(`CASO | G(${n},${q})${pl ? "+K" + pl : ""} | ${R.w} | ${R.msSim.toFixed(1)} / ${R.msProva.toFixed(1)} | ${k} / ${msW === null ? "-" : msW.toFixed(1)} | ${msG.toFixed(1)} + ${P.msProva.toFixed(1)} = ${(msG + P.msProva).toFixed(1)}, ${wJ}`); }
console.log(`GUIADA CHEGOU A ω em ${chegou} de ${tot} grafos | JUNTAS mais rapidas que a ramificacao sozinha em ${ganhou} de ${tot}`);
