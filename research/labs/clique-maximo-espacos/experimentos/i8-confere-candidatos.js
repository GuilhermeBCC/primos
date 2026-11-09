// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-confere-candidatos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Confere, de forma independente do i8-amostra.c, cada par candidato (A, B) a contraexemplo do I8:
//   (1) I8 EXATO: tabelas por vértice T_v[s][e] calculadas aqui, comparadas como multiconjunto (sem hash);
//   (2) isomorfismo por OUTRO caminho: refinamento de cores 1-WL (grau, depois multiconjunto das cores vizinhas;
//       não usa I8) + busca exaustiva com conferência de TODOS os pares (presente e ausente);
//   (3) polinômio característico det(xI − A) exato (Bareiss em BigInt) em x = 0..n: valores diferentes provam
//       não isomorfismo sem depender de nenhuma busca.
// Entrada: linhas "CANDIDATO A n u-v ..." seguidas de "CANDIDATO B n u-v ...", ou "nome n u-v ..." com --pares a,b
// Uso: node i8-confere-candidatos.js <arquivo> [--pares nomeA,nomeB]
'use strict';
const fs = require('fs');
const [arq, flag, pares] = process.argv.slice(2);
const le = l => { const p = l.trim().split(/\s+/); const off = p[0] === 'CANDIDATO' ? 1 : 0; const nome = p[0] === 'CANDIDATO' ? p[1] : p[0];
  const n = +p[off + 1], A = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const t of p.slice(off + 2)) { const [u, v] = t.split('-').map(Number); A[u][v] = A[v][u] = 1; } return { nome, n, A }; };
function i8(G) { const { n, A } = G, adj = A.map(r => r.reduce((m, x, j) => m | (x << j), 0)), N = 1 << n;
  const e = new Uint16Array(N), sz = new Uint8Array(N), W = n * (n - 1) / 2 + 1, T = Array.from({ length: n }, () => new Int32Array((n + 1) * W));
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); let x = adj[i] & R, c = 0; while (x) { x &= x - 1; c++; }
    e[S] = e[R] + c; sz[S] = sz[R] + 1; for (let U = S; U; U &= U - 1) T[31 - Math.clz32(U & -U)][sz[S] * W + e[S]]++; }
  return T.map(t => t.join(',')).sort().join('|'); }
function cores(A) { const n = A.length; let c = A.map(r => String(r.reduce((s, x) => s + x, 0)));
  for (let it = 0; it < n; it++) { const novo = c.map((x, v) => x + '(' + c.filter((_, w) => A[v][w]).sort().join(',') + ')');
    const mapa = new Map([...new Set(novo)].sort().map((s, i) => [s, String(i)])); const c2 = novo.map(s => mapa.get(s) + ':' + s.length);
    if (new Set(c2).size === new Set(c).size) break; c = c2; }
  return c; }
function isomorfos(G, H) { if (G.n !== H.n) return false; const n = G.n, cg = cores(G.A), ch = cores(H.A);
  if ([...cg].sort().join() !== [...ch].sort().join()) return false;
  const mp = new Array(n), usado = new Array(n).fill(false);
  const bt = v => { if (v === n) return true;
    for (let w = 0; w < n; w++) if (!usado[w] && cg[v] === ch[w]) { let ok = true;
      for (let u = 0; u < v && ok; u++) if (G.A[v][u] !== H.A[w][mp[u]]) ok = false;
      if (ok) { mp[v] = w; usado[w] = true; if (bt(v + 1)) return true; usado[w] = false; } }
    return false; };
  return bt(0); }
function det(M) { const n = M.length, a = M.map(r => r.map(BigInt)); let prev = 1n, sinal = 1n;
  for (let k = 0; k < n - 1; k++) { if (a[k][k] === 0n) { let p = k + 1; while (p < n && a[p][k] === 0n) p++; if (p === n) return 0n; [a[k], a[p]] = [a[p], a[k]]; sinal = -sinal; }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) a[i][j] = (a[i][j] * a[k][k] - a[i][k] * a[k][j]) / prev; prev = a[k][k]; }
  return sinal * a[n - 1][n - 1]; }
const carac = G => { const v = []; for (let x = 0; x <= G.n; x++) v.push(String(det(G.A.map((r, i) => r.map((y, j) => (i === j ? x : 0) - y))))); return v.join(','); };
const linhas = fs.readFileSync(arq, 'utf8').split('\n').filter(l => l.trim() && (flag === '--pares' ? true : l.startsWith('CANDIDATO')));
let lista = [];
if (flag === '--pares') { const gs = Object.fromEntries(linhas.map(l => { const g = le(l); return [g.nome, g]; })); const [a, b] = pares.split(','); lista.push([gs[a], gs[b]]); }
else for (let i = 0; i + 1 < linhas.length; i += 2) lista.push([le(linhas[i]), le(linhas[i + 1])]);
lista.forEach(([G, H], k) => { const t0 = Date.now(); const igualI8 = G.n <= 22 ? i8(G) === i8(H) : '(n>22: ver i8-exato.c)';
  const iso = isomorfos(G, H), cp = carac(G) === carac(H);
  console.log(`par ${k + 1} (n=${G.n}, arestas ${G.A.flat().reduce((s, x) => s + x, 0) / 2}): I8 exato igual=${igualI8}  isomorfos=${iso}  pol. característico igual=${cp}  (${Date.now() - t0} ms)`); });
