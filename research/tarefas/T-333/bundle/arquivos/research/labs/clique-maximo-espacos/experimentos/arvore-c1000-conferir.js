// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c1000-conferir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-05
// atualizado_em: 2026-12-05
// Conferência estrutural da rodada de arvore-c1000.js. Não confia no driver. Reconstrói a árvore do zero a partir de
// dados/C1000.9.clq, com a mesma ordem de degenerescência mas recalculada aqui, e exige três coisas:
//   1. todo nó exigido pelo argumento (os 1000 nós de vértice e, recursivamente, os filhos dos que não saíram)
//      tem uma linha no TSV, com o mesmo tamanho |S| e o mesmo a;
//   2. a linha diz como o nó saiu, e a saída é coerente:
//      - livre: |S| ≤ a;
//      - dsatur: o número de cores (coluna dsatur) é ≤ a, e a coloração é REFEITA aqui sem usar theta-escala.js:
//        - primeiro por uma gulosa por grau, própria por construção;
//        - se ela passar de a, pelo DSATUR deste arquivo, cuja coloração é conferida aresta por aresta;
//        - a conferência exige ≤ a cores numa das duas;
//      - theta: λ (Ritz) < a + 1. O certificado em si é a Cholesky feita na rodada, e ela não fica guardada;
//        a conferência dela é por reexecução (arvore-c1000-reexecutar.js);
//      - grande ou falhou: o nó ramifica, e todos os filhos entram na conferência;
//   3. nenhum nó tem a < 1 (profundidade esgotada).
// Também lista as linhas do TSV que não correspondem a nó nenhum da árvore.
// Uso, da pasta experimentos/:  node arvore-c1000-conferir.js [ALVO=115] [tsv]
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./theta-escala.js');

const ALVO = +(process.argv[2] || 115);
const tsv = process.argv[3] || path.join(__dirname, 'arvore-c1000', `rodada-alvo${ALVO}.tsv`);
const { n, A } = T.lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq'));

// ordem de degenerescência, recalculada (desempate pelo menor índice, como no driver)
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n);
for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = [];
for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);

const linhas = new Map(); let dup = 0;
for (const l of fs.readFileSync(tsv, 'utf8').split('\n')) { const c = l.split('\t'); if (c.length < 8 || c[0] === 'chave') continue; if (linhas.has(c[0])) dup++; linhas.set(c[0], { m: +c[1], a: +c[2], st: c[3], d: c[4] === '' ? null : +c[4], lam: c[5] === '' ? null : +c[5], it: c[6] }); }

// gulosa independente (ordem de grau decrescente), só para conferir as saídas por dsatur
function gulosa(S) {
  const m = S.length, gr = S.map(x => S.reduce((s, y) => s + A[x * n + y], 0)), idx = [...S.keys()].sort((i, j) => gr[j] - gr[i]);
  const cor = new Int32Array(m).fill(-1); let k = 0;
  for (const i of idx) { const usada = new Uint8Array(k + 1); for (let j = 0; j < m; j++) if (cor[j] >= 0 && A[S[i] * n + S[j]]) usada[cor[j]] = 1; let c = 0; while (usada[c]) c++; cor[i] = c; if (c + 1 > k) k = c + 1; }
  return k;
}

// DSATUR próprio deste arquivo (não usa theta-escala.js): devolve a coloração, e quem chama confere que ela é própria
function dsaturProprio(S) {
  const m = S.length, cor = new Int32Array(m).fill(-1), grau = new Int32Array(m), satur = Array.from({ length: m }, () => new Set());
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i !== j && A[S[i] * n + S[j]]) grau[i]++;
  for (let passo = 0; passo < m; passo++) {
    let b = -1; for (let i = 0; i < m; i++) if (cor[i] < 0 && (b < 0 || satur[i].size > satur[b].size || (satur[i].size === satur[b].size && grau[i] > grau[b]))) b = i;
    let c = 0; while (satur[b].has(c)) c++; cor[b] = c;
    for (let j = 0; j < m; j++) if (j !== b && cor[j] < 0 && A[S[b] * n + S[j]]) satur[j].add(c);
  }
  return cor;
}
function coresSeProrpia(S, cor) { // número de cores se a coloração é própria; -1 se alguma aresta tem as duas pontas da mesma cor
  const m = S.length; for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (A[S[i] * n + S[j]] && cor[i] === cor[j]) return -1;
  return Math.max(...cor) + 1;
}
const conta = {}, erros = [], visitados = new Set(); let nos = 0, dsaturRefeito = 0, gulosaFalhou = 0, maxLamFolga = { folga: Infinity };
const pilha = [];
for (const v of ordem) { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); S.sort((x, y) => pos[x] - pos[y]); pilha.push({ chave: `${v + 1}`, S, a: ALVO - 2 }); }
while (pilha.length) {
  const { chave, S, a } = pilha.pop(); nos++; visitados.add(chave);
  if (a < 1) { erros.push(`${chave}: profundidade esgotada`); continue; }
  const L = linhas.get(chave);
  if (!L) { erros.push(`${chave}: ausente do TSV (|S| ${S.length}, a ${a})`); continue; }
  if (L.m !== S.length || L.a !== a) { erros.push(`${chave}: TSV diz |S| ${L.m} a ${L.a}, árvore diz |S| ${S.length} a ${a}`); continue; }
  conta[L.st] = (conta[L.st] || 0) + 1;
  if (L.st === 'livre') { if (S.length > a) erros.push(`${chave}: livre com |S| ${S.length} > a ${a}`); }
  else if (L.st === 'dsatur') {
    if (!(L.d <= a)) { erros.push(`${chave}: dsatur ${L.d} > a ${a}`); continue; }
    const g = gulosa(S);
    if (g > a) { gulosaFalhou++; const k = coresSeProrpia(S, dsaturProprio(S)); dsaturRefeito++; if (k < 0 || k > a) erros.push(`${chave}: DSATUR próprio deu ${k < 0 ? 'coloração imprópria' : k + ' cores'} > a ${a}`); }
  } else if (L.st === 'theta') {
    if (!(L.lam < a + 1)) erros.push(`${chave}: theta com λ ${L.lam} ≥ ${a + 1}`);
    const folga = a + 1 - L.lam; if (folga < maxLamFolga.folga) maxLamFolga = { folga, chave, lam: L.lam, a, m: S.length };
  } else if (L.st === 'grande' || L.st === 'falhou') {
    for (const w of S) pilha.push({ chave: `${chave}/${w + 1}`, S: S.filter(x => pos[x] > pos[w] && A[w * n + x]), a: a - 1 });
  } else erros.push(`${chave}: estado desconhecido ${L.st}`);
}
const sobra = [...linhas.keys()].filter(k => !visitados.has(k));
console.log(`TSV ${path.basename(tsv)}: ${linhas.size} linhas (${dup} chaves repetidas) | nós exigidos pela árvore: ${nos}`);
console.log(`saídas: ${JSON.stringify(conta)}`);
console.log(`dsatur: ${gulosaFalhou} nós em que a gulosa por grau não bastou; DSATUR próprio, com a coloração conferida aresta por aresta, em ${dsaturRefeito}`);
console.log(`menor folga do theta: ${maxLamFolga.folga.toFixed(4)} (nó ${maxLamFolga.chave}, |S| ${maxLamFolga.m}, a ${maxLamFolga.a}, λ ${maxLamFolga.lam})`);
console.log(`linhas do TSV fora da árvore: ${sobra.length}${sobra.length ? ' — ' + sobra.slice(0, 5).join(', ') : ''}`);
console.log(`erros: ${erros.length}`); erros.slice(0, 20).forEach(e => console.log('  ' + e));
console.log(erros.length === 0 ? `CONFERIDO: todo nó exigido para ω(C1000.9) ≤ ${ALVO - 1} tem saída coerente no TSV` : 'NÃO CONFERIDO');
