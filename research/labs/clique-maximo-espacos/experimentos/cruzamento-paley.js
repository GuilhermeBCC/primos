// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cruzamento-paley
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Sondagem rápida para cruzar este lab com os labs de Paley (sato-tate e ramsey-paley-clique).
// (a) Paley é autocomplementar: as arestas AUSENTES formam outro Paley. Então o binômio corrigido
//     (inclusão-exclusão nas ausentes) vira uma relação do Paley consigo mesmo.
//     Teste mínimo, k=3: c3 + c3(complemento) = C(n,3) - (1/2) * soma d(n-1-d)  (Goodman, por relato)
//     => c3(P_p) = metade disso. Compara com contagem direta.
// (b) Filtro do nível 3 (triângulos) em Paley: limite para omega vs omega exato.
const sq = p => { const s = new Set(); for (let x = 1; x < p; x++) s.add(x * x % p); return s; };
const paley = p => { const Q = sq(p); return Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => i !== j && Q.has(((i - j) % p + p) % p) ? 1 : 0)); };
const C = (n, k) => { let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
function contar(A, kmax) { const n = A.length, c = Array(kmax + 1).fill(0); (function rec(cand, s) { if (s <= kmax) c[s]++; else return; cand.forEach((v, i) => rec(cand.slice(i + 1).filter(w => A[v][w]), s + 1)); })([...Array(n).keys()], 0); return c; }
function omega(A) { let b = 0; (function rec(cand, s) { if (s > b) b = s; if (s + cand.length <= b) return; cand.forEach((v, i) => { if (s + cand.length - i > b) rec(cand.slice(i + 1).filter(w => A[v][w]), s + 1); }); })([...Array(A.length).keys()], 0); return b; }
function tri(A, k) {
  const n = A.length, id = (a, b, c) => { const s = [a, b, c].sort((x, y) => x - y); return (s[0] * n + s[1]) * n + s[2]; };
  const alive = new Uint8Array(n * n * n), list = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (A[a][b]) for (let c = b + 1; c < n; c++) if (A[a][c] && A[b][c]) { alive[id(a, b, c)] = 1; list.push([a, b, c]); }
  let ch = true, vivos = list.length;
  while (ch) { ch = false; for (const [a, b, c] of list) { if (!alive[id(a, b, c)]) continue; let cnt = 0; for (let w = 0; w < n; w++) if (w !== a && w !== b && w !== c && A[a][w] && A[b][w] && A[c][w] && alive[id(a, b, w)] && alive[id(a, c, w)] && alive[id(b, c, w)]) cnt++; if (cnt < k - 3) { alive[id(a, b, c)] = 0; ch = true; vivos--; } } }
  return vivos;
}
const limTri = A => { let k = 3; while (tri(A, k + 1) > 0) k++; return k; };
console.log("p | c3_direto | c3_pela_formula | omega | limite_nivel3 | limite_nivel2(truss=todas arestas iguais)");
for (const p of [13, 17, 29, 37, 41, 53, 61]) {
  const A = paley(p), d = (p - 1) / 2, c = contar(A, 3);
  const formula = (C(p, 3) - p * d * (p - 1 - d) / 2) / 2;
  const lam = (p - 5) / 4; // vizinhos comuns de toda aresta em Paley (SRG)
  console.log(`${p} | ${c[3]} | ${formula} | ${omega(A)} | ${limTri(A)} | ${lam + 2}`);
}
