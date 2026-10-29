// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-goodman
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Confere duas coisas em colorações aleatórias:
// (1) fórmula de Goodman: triângulos monocromáticos = C(n,3) - (1/2) * soma_v azul(v)*vermelho(v)
// (2) ao trocar uv de azul p/ vermelho, o total de triângulos monocromáticos muda em RR - BB
//     (RR = vizinhos comuns vermelhos de u e v, BB = vizinhos comuns azuis)
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mono(col, n) { let m = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (col[a][b] === col[a][c] && col[a][b] === col[b][c]) m++; return m; }
function goodman(col, n) { let s = 0; for (let v = 0; v < n; v++) { let b = 0; for (let w = 0; w < n; w++) if (w !== v && col[v][w] === 0) b++; s += b * (n - 1 - b); } return n * (n - 1) * (n - 2) / 6 - s / 2; }
let casos = 0, erroG = 0, erroD = 0;
for (let seed = 1; seed <= 300; seed++) {
  const r = rng(seed), n = 4 + seed % 15;
  const col = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) col[i][j] = col[j][i] = r() < 0.5 ? 0 : 1;
  const u = Math.floor(r() * n); let v = (u + 1 + Math.floor(r() * (n - 1))) % n;
  casos++;
  if (mono(col, n) !== goodman(col, n)) erroG++;
  const c = col[u][v]; let same = 0, other = 0;
  for (let w = 0; w < n; w++) if (w !== u && w !== v && col[u][w] === col[v][w]) (col[u][w] === c ? same++ : other++);
  const antes = mono(col, n);
  col[u][v] = col[v][u] = 1 - c;
  if (mono(col, n) - antes !== other - same) erroD++;
}
console.log(`casos=${casos} erros_goodman=${erroG} erros_delta_triangulos=${erroD}`);
