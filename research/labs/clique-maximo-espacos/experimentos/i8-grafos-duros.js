// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-grafos-duros
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Gera a entrada de i8-exato.c: famílias fortemente regulares onde testes por contagem costumam empatar.
//   T8 = grafo triangular T(8) (arestas de K8, ligadas se dividem ponta), SRG(28,12,6,4);
//   Chang1..3 = troca de Seidel de T(8) pelo conjunto de vértices = arestas de: 4K2 (emparelhamento perfeito),
//     C8, C3+C5. Os três Chang têm os mesmos parâmetros e o mesmo espectro de T(8) e não são isomorfos a ele
//     [relato: de memória, NÃO LIDO — construção clássica de Chang/Seidel]; o script confere os parâmetros.
//   Paley25, LQ5grupo (quadrado latino cíclico), LQ5naogrupo: SRG(25,12,5,6). Torre4x4 e Shrikhande: SRG(16,6,2,2).
//   Controles positivos: T8ren e Chang1ren = os mesmos grafos com vértices renomeados (têm de dar I8 igual).
// Uso: node i8-grafos-duros.js > duros.txt
'use strict';
let seed = 99; const rnd = k => { seed = (seed * 1103515245 + 12345) >>> 0; return seed % k; };
const out = [];
const emite = (nome, n, A) => { const ar = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) ar.push(`${u}-${v}`); out.push(`${nome} ${n} ${ar.join(' ')}`); };
const vazia = n => Array.from({ length: n }, () => Array(n).fill(false));
const renomeia = A => { const n = A.length, p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  const B = vazia(n); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) B[p[u]][p[v]] = A[u][v]; return B; };
function srg(A) { const n = A.length, k = A[0].filter(Boolean).length; let lam = new Set(), mu = new Set();
  for (let u = 0; u < n; u++) { if (A[u].filter(Boolean).length !== k) return 'nao regular';
    for (let v = u + 1; v < n; v++) { let c = 0; for (let w = 0; w < n; w++) if (A[u][w] && A[v][w]) c++; (A[u][v] ? lam : mu).add(c); } }
  return lam.size === 1 && mu.size === 1 ? `SRG(${n},${k},${[...lam][0]},${[...mu][0]})` : 'nao SRG'; }
// T(8) e Chang
const E8 = []; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) E8.push([a, b]);
const T8 = vazia(28); for (let i = 0; i < 28; i++) for (let j = 0; j < 28; j++) if (i !== j) { const [a, b] = E8[i], [c, d] = E8[j]; T8[i][j] = a === c || a === d || b === c || b === d; }
const idx = (a, b) => E8.findIndex(([x, y]) => (x === Math.min(a, b) && y === Math.max(a, b)));
const troca = conj => { const B = T8.map(r => r.slice()), S = new Set(conj.map(([a, b]) => idx(a, b)));
  for (let i = 0; i < 28; i++) for (let j = 0; j < 28; j++) if (i !== j && S.has(i) !== S.has(j)) B[i][j] = !B[i][j]; return B; };
const chang1 = troca([[0, 1], [2, 3], [4, 5], [6, 7]]);
const chang2 = troca([[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]]);
const chang3 = troca([[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 6], [6, 7], [7, 3]]);
// Paley(25): GF(25) = F5[t]/(t^2 - 2)
const el = []; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) el.push([a, b]);
const mul = ([a, b], [c, d]) => [((a * c + 2 * b * d) % 5 + 5) % 5, ((a * d + b * c) % 5 + 5) % 5];
const quad = new Set(); for (const x of el) if (x[0] || x[1]) { const y = mul(x, x); quad.add(y.join()); }
const P25 = vazia(25); for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) if (i !== j) { const d = [((el[i][0] - el[j][0]) % 5 + 5) % 5, ((el[i][1] - el[j][1]) % 5 + 5) % 5]; P25[i][j] = quad.has(d.join()); }
// quadrados latinos de ordem 5: cíclico e um que não é grupo
const lq = L => { const A = vazia(25); for (let u = 0; u < 25; u++) for (let v = 0; v < 25; v++) if (u !== v) { const a = u / 5 | 0, b = u % 5, c = v / 5 | 0, d = v % 5; A[u][v] = a === c || b === d || L[a][b] === L[c][d]; } return A; };
const cicl = [...Array(5)].map((_, i) => [...Array(5)].map((_, j) => (i + j) % 5));
const naoGrupo = [[0, 1, 2, 3, 4], [1, 0, 3, 4, 2], [2, 3, 4, 0, 1], [3, 4, 1, 2, 0], [4, 2, 0, 1, 3]];
// torre 4x4 e Shrikhande
const co = v => [v >> 2, v & 3], D = [[1, 0], [3, 0], [0, 1], [0, 3], [1, 1], [3, 3]];
const torre = vazia(16), shri = vazia(16);
for (let u = 0; u < 16; u++) for (let v = 0; v < 16; v++) if (u !== v) { const [i, j] = co(u), [k, l] = co(v);
  torre[u][v] = i === k || j === l; shri[u][v] = D.some(([x, y]) => (i - k + 4) % 4 === x && (j - l + 4) % 4 === y); }
const G = { T8, Chang1: chang1, Chang2: chang2, Chang3: chang3, T8ren: renomeia(T8), Chang1ren: renomeia(chang1),
  Paley25: P25, LQ5grupo: lq(cicl), LQ5naogrupo: lq(naoGrupo), Torre4x4: torre, Shrikhande: shri };
for (const [nome, A] of Object.entries(G)) { console.error(`${nome}: ${srg(A)}`); emite(nome, A.length, A); }
console.log(out.join('\n'));
