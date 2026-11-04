// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.passada-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Algoritmo em construção do Guilherme (2026-11-04), PARTE 1: a passada pelas arestas.
//   Fita L4: um bit por 4-conjunto (C(n,4) bits), todos ligados no começo.
//   Fita de ligações: uma ligação = dois 4-conjuntos que dividem 3 vértices. Ela é o par (S, {u,v}): S = os 5 vértices
//   da união, {u,v} = o par de fora. Por isso há 10·C(n,5) ligações (cada 5-conjunto tem 10 pares).
//   Passada: para cada par {u,v} (1 passo para olhar se é aresta); se FALTA:
//     a. apaga os 4-conjuntos que contêm u e v: C(n−2,2) passos;
//     b. apaga as ligações cujo par de fora é {u,v}: C(n−2,3) passos.
//   Leitura final: uma ligação vive se o bit dela está ligado e os dois 4-conjuntos das pontas vivem (1 passo por ligação).
// Teto (dedução): passos ≤ C(n,4) + 10·C(n,5) [ligar as fitas] + C(n,2) + C(n,2)·(C(n−2,2) + C(n−2,3)) + 10·C(n,5)
//   = O(n^5). O pior caso é o grafo vazio (todo par falta). O script conta os passos de verdade e compara com o teto.
// Confere: 4-conjuntos vivos = 4-cliques; ligações vivas = exatamente as 10 ligações de cada 5-clique (força bruta).
// Uso: node passada-arestas.js N1,N2,...   (para cada n: grafo vazio, G(n,1/2) semente fixa, grafo completo)
'use strict';
const LISTA = process.argv[2].split(',').map(Number);
const Cb = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function idx(A, n) { const k = A.length; let r = 0, prev = -1; for (let i = 0; i < k; i++) { for (let x = prev + 1; x < A[i]; x++) r += Cb(n - 1 - x, k - i - 1); prev = A[i]; } return r; } // A crescente, vértices 0..n−1
const PAR = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
const posPar = (i, j) => PAR.findIndex(([a, b]) => a === i && b === j);
const ordena = v => v.slice().sort((x, y) => x - y);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function grafo(n, tipo) {
  const A = Array.from({ length: n }, () => new Uint8Array(n)), r = rng(2026 + n);
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const e = tipo === 'completo' ? 1 : tipo === 'vazio' ? 0 : (r() < 0.5 ? 1 : 0); A[a][b] = A[b][a] = e; }
  return A;
}
function passada(A, n) {
  let passos = 0;
  const L4 = new Uint8Array(Cb(n, 4)).fill(1); passos += L4.length;
  const LG = new Uint8Array(10 * Cb(n, 5)).fill(1); passos += LG.length;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    passos++; if (A[u][v]) continue;
    const resto = []; for (let x = 0; x < n; x++) if (x !== u && x !== v) resto.push(x);
    for (let i = 0; i < resto.length; i++) for (let j = i + 1; j < resto.length; j++) { passos++; L4[idx(ordena([u, v, resto[i], resto[j]]), n)] = 0; }
    for (let i = 0; i < resto.length; i++) for (let j = i + 1; j < resto.length; j++) for (let k = j + 1; k < resto.length; k++) {
      passos++; const S = ordena([u, v, resto[i], resto[j], resto[k]]);
      LG[idx(S, n) * 10 + posPar(S.indexOf(u), S.indexOf(v))] = 0;
    }
  }
  // leitura final: ligação viva = bit dela + as duas pontas vivas
  const vivas = new Uint8Array(LG.length); let nViva = 0;
  for (let s = 0, S = [0, 1, 2, 3, 4]; s < Cb(n, 5); s++) {
    for (let p = 0; p < 10; p++) {
      passos++; const [i, j] = PAR[p];
      const pontaU = S.filter((_, t) => t !== j), pontaV = S.filter((_, t) => t !== i);
      if (LG[s * 10 + p] && L4[idx(pontaU, n)] && L4[idx(pontaV, n)]) { vivas[s * 10 + p] = 1; nViva++; }
    }
    // próximo 5-conjunto em ordem lexicográfica
    let t = 4; while (t >= 0 && S[t] === n - 5 + t) t--; if (t >= 0) { S[t]++; for (let q = t + 1; q < 5; q++) S[q] = S[q - 1] + 1; }
  }
  return { passos, L4, vivas, nViva };
}
function conferir(A, n, R) {
  const ehClique = S => { for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!A[S[i]][S[j]]) return false; return true; };
  let erros = 0, c4 = 0, c5 = 0;
  for (let s = 0, S = [0, 1, 2, 3]; s < Cb(n, 4); s++) { const c = ehClique(S); c4 += c; if (c !== !!R.L4[s]) erros++; let t = 3; while (t >= 0 && S[t] === n - 4 + t) t--; if (t >= 0) { S[t]++; for (let q = t + 1; q < 4; q++) S[q] = S[q - 1] + 1; } }
  for (let s = 0, S = [0, 1, 2, 3, 4]; s < Cb(n, 5); s++) { const c = ehClique(S); c5 += c; for (let p = 0; p < 10; p++) if (c !== !!R.vivas[s * 10 + p]) erros++; let t = 4; while (t >= 0 && S[t] === n - 5 + t) t--; if (t >= 0) { S[t]++; for (let q = t + 1; q < 5; q++) S[q] = S[q - 1] + 1; } }
  return { erros, c4, c5 };
}
const teto = n => Cb(n, 4) + 20 * Cb(n, 5) + Cb(n, 2) + Cb(n, 2) * (Cb(n - 2, 2) + Cb(n - 2, 3));
console.log('n | grafo | passos contados | teto O(n^5) | passos/teto | 4-cliques | 5-cliques | ligações vivas (=10×5-cliques?) | erros na conferência | p (expoente local, grafo vazio)');
let ant = null;
for (const n of LISTA) for (const tipo of ['vazio', 'meio', 'completo']) {
  const A = grafo(n, tipo), R = passada(A, n), C = conferir(A, n, R);
  const p = tipo === 'vazio' && ant ? (Math.log(R.passos / ant.p) / Math.log(n / ant.n)).toFixed(2) : '-';
  console.log(`${n} | ${tipo === 'meio' ? 'G(n,1/2)' : tipo} | ${R.passos} | ${teto(n)} | ${(R.passos / teto(n)).toFixed(3)} | ${C.c4} | ${C.c5} | ${R.nViva} (${R.nViva === 10 * C.c5 ? 'sim' : 'NÃO'}) | ${C.erros} | ${p}`);
  if (tipo === 'vazio') ant = { n, p: R.passos };
}
