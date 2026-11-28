// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.dobra-indice-poda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
// Pedido do Guilherme (2026-11-28): juntar a DOBRA (peneira-sem-repeticao.js: construir em vez de apagar), o ÍNDICE
// (peneira-indice.js: bit = clique na ordem do combToIndex, arestas primeiro, depois triângulos…; o primeiro "1" do fim é
// o clique máximo) e a PODA (peneira-com-poda.js: não guardar o que já não pode bater o recorde).
// 1. Dobra de cima para baixo: os vértices chegam de n até 1; o vértice novo k é o MENOR do clique e entra na frente.
//    Cada clique guardado T leva cand(T) = vizinhos comuns de T abaixo de min(T). {k} ∪ T nasce se k ∈ cand(T), com
//    cand = cand(T) ∩ N(k) ∩ {1..k−1}. Cada clique nasce uma vez (no passo do seu menor vértice): sem repetição.
// 2. Índice em O(1) (dedução, pela soma do taco de hóquei): com m = |T| e todos os elementos de T maiores que k,
//      posição_{m+1}({k} ∪ T) = posição_m(T) + [C(n, m+1) − C(n−k+1, m+1)] − [C(n, m) − C(n−k, m)].
//    (o 1º termo é o que k soma na 1ª posição; o 2º desconta o que o 1º elemento de T somava quando começava do zero.)
//    O script confere a fórmula contra o combToIndex em todos os conjuntos de até 10 vértices.
// 3. Poda: T só fica na lista se |T| + cores gulosas de cand(T) > recorde (um clique pede uma cor por vértice).
//    Corte barato antes: |T| + |cand(T)| ≤ recorde. Recorde inicial: clique guloso a partir de cada vértice.
//    O clique do recorde sempre tem seu bit aceso, então o primeiro "1" do fim continua sendo o clique máximo.
// Passo = operação de máscara contada nos laços (mesma unidade de bk-poda-teto.js). A varredura final é contada à parte,
// de dois jeitos: do fim da cadeia inteira (como no algoritmo) e a partir da camada do recorde.
// Uso: node dobra-indice-poda.js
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
const ehClique = (adj, S) => S.every((u, i) => S.every((v, j) => j <= i || (adj[u - 1] >> (v - 1) & 1)));
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = (n, bit) => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };

// 0. a fórmula do índice contra o combToIndex
{
  let ok = 0, tot = 0;
  for (let n = 2; n <= 10; n++) { const { C } = tabelas(n);
    for (let S = 1; S < 1 << n; S++) { const vs = [...Array(n).keys()].filter(v => S >> v & 1).map(v => v + 1); if (vs.length < 2) continue;
      tot++; if (naFrente(C, n, vs[0], vs.length - 1, combToIndex(vs.slice(1), n, C)) === combToIndex(vs, n, C)) ok++; } }
  console.log(`FORMULA | posição({k} ∪ T) pela conta = combToIndex em ${ok}/${tot} conjuntos (n = 2..10)`);
}
// 1. o exemplo do lab, passo a passo
{
  const n = 5, adj = adjDe(n, () => 1); for (const [a, b] of [[1, 3], [4, 5]]) { adj[a - 1] &= ~(1 << b - 1); adj[b - 1] &= ~(1 << a - 1); }
  const { C, base, total } = tabelas(n);
  console.log(`EXEMPLO 5v sem {1,3},{4,5} (dobra de 5 até 1, sem poda):`);
  let lista = [];
  for (let k = n; k >= 1; k--) {
    const Nk = adj[k - 1] & ((1 << (k - 1)) - 1), novos = [{ vs: [k], pos: k - 1, cand: Nk }];
    for (const t of lista) if (t.cand >> (k - 1) & 1) novos.push({ vs: [k, ...t.vs], pos: naFrente(C, n, k, t.vs.length, t.pos), cand: t.cand & Nk });
    console.log(`  chega ${k}: nascem ${novos.map(s => `{${s.vs}}${s.vs.length >= 2 ? `→bit ${base[s.vs.length] + s.pos}` : ''}`).join(' ')}`);
    lista = lista.concat(novos);
  }
  const r = dobraIndice(n, adj, false); let s = ''; // refaz a cadeia para mostrar
  { const B = new Set(); for (const t of lista) if (t.vs.length >= 2) B.add(base[t.vs.length] + t.pos); for (let i = 0; i < total; i++) s += B.has(i) ? '1' : '0'; }
  console.log(`  cadeia (índice 0 à esquerda): ${s} | primeiro "1" do fim: {${r.clique}}`);
}
// 2. conferência
for (const n of [5, 6]) {
  let ok = 0, tot = 0;
  for (let g = 0; g < 2 ** (n * (n - 1) / 2); g++) {
    const adj = adjDe(n, e => (g >>> e) & 1), om = bkCores(n, adj);
    for (const p of [false, true]) { const { clique } = dobraIndice(n, adj, p); tot++; if (clique.length === om && ehClique(adj, clique)) ok++; }
  }
  console.log(`CONFERENCIA | n=${n} todos | dobra+índice, sem e com poda, acertam ω e devolvem clique em ${ok}/${tot}`);
}
{
  const r = rng(2811); let ok = 0, tot = 0;
  for (const n of [8, 12, 16, 20, 24]) for (let i = 0; i < 100; i++) {
    const q = 0.05 + 0.93 * r(), adj = adjDe(n, () => r() < q), om = bkCores(n, adj);
    for (const p of [false, true]) { const { clique } = dobraIndice(n, adj, p); tot++; if (clique.length === om && ehClique(adj, clique)) ok++; }
  }
  console.log(`CONFERENCIA | sorteados n=8..24 | acertos ${ok}/${tot}`);
}
// 3. passos médio / MÁXIMO (densidade sorteada, 200 grafos por n)
console.log('PASSOS medio / MAXIMO (densidade sorteada, 200 grafos por n; varredura à parte):');
for (const n of [10, 14, 18, 22, 26]) {
  const r = rng(91 + n), s = { 'dobra+indice': [0, 0], 'dobra+indice+poda': [0, 0], 'BK pivo+cores': [0, 0] }, vf = [0, 0], vc = [0, 0], gd = [0, 0];
  for (let i = 0; i < 200; i++) {
    const q = 0.05 + 0.93 * r(), adj = adjDe(n, () => r() < q);
    passos = 0; dobraIndice(n, adj, false); s['dobra+indice'][0] += passos; s['dobra+indice'][1] = Math.max(s['dobra+indice'][1], passos);
    passos = 0; const x = dobraIndice(n, adj, true); s['dobra+indice+poda'][0] += passos; s['dobra+indice+poda'][1] = Math.max(s['dobra+indice+poda'][1], passos);
    vf[0] += x.varreduraFim; vf[1] = Math.max(vf[1], x.varreduraFim); vc[0] += x.varreduraCamada; vc[1] = Math.max(vc[1], x.varreduraCamada); gd[1] = Math.max(gd[1], x.guardados);
    passos = 0; bkCores(n, adj); s['BK pivo+cores'][0] += passos; s['BK pivo+cores'][1] = Math.max(s['BK pivo+cores'][1], passos);
  }
  console.log(`  n=${n} | ` + Object.entries(s).map(([k, [t, m]]) => `${k}=${(t / 200).toFixed(0)}/${m}`).join(' | ') +
    ` || varredura (com poda) do fim: ${(vf[0] / 200).toFixed(0)}/${vf[1]} palavras, da camada do recorde: ${(vc[0] / 200).toFixed(0)}/${vc[1]} | cliques guardados com poda, max: ${gd[1]}`);
}
