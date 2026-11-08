// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-pascal
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pergunta do Guilherme: trocar o total de cliques pela lista de cliques por tamanho usando linhas do triângulo
// de Pascal. Fórmula: a_k = Σ_p c_p · C(n−p, k−p), com c_p = Σ_{F ⊆ ausentes, |V(F)|=p} (−1)^|F|.
// Confere contra força bruta (K5 inteiro + grafos aleatórios) e confere c_2 = −m e c_3 = cerejas − triângulos de H.
const C = (a, b) => (b < 0 || b > a) ? 0 : [...Array(b)].reduce((r, _, i) => r * (a - i) / (i + 1), 1);
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
function bruta(n, H) { const a = Array(n + 1).fill(0); a[0] = 1;
  for (let S = 1; S < 1 << n; S++) if (!H.some(([u, v]) => S >> u & 1 && S >> v & 1)) a[pop(S)]++; return a; }
function cVet(n, H) { const c = Array(n + 1).fill(0);
  for (let F = 0; F < 1 << H.length; F++) { let V = 0, k = 0; H.forEach((e, x) => { if (F >> x & 1) { k++; V |= 1 << e[0] | 1 << e[1]; } });
    c[pop(V)] += k % 2 ? -1 : 1; } return c; }
const pascal = (n, c) => [...Array(n + 1).keys()].map(k => c.reduce((s, cp, p) => s + cp * C(n - p, k - p), 0));
function local(n, H) { // c_2 e c_3 por contagem local em H
  const g = Array(n).fill(0); H.forEach(([u, v]) => { g[u]++; g[v]++; });
  const cer = g.reduce((s, d) => s + d * (d - 1) / 2, 0);
  const has = (u, v) => H.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  let tri = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (has(i, j) && has(j, k) && has(i, k)) tri++;
  return [-H.length, cer - tri]; // cada cereja (2 arestas, 3 vértices) entra com +1; cada triângulo (3 arestas) com −1
}
let ok = 0, okLocal = 0, tot = 0;
const E5 = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) E5.push([i, j]);
const casos = [];
for (let r = 0; r < 1024; r++) casos.push([5, E5.filter((_, k) => r >> k & 1)]);
for (let t = 0; t < 300; t++) { const n = 4 + t % 6, H = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < .5) H.push([i, j]); casos.push([n, H]); }
for (const [n, H] of casos) { tot++; const c = cVet(n, H);
  if (String(pascal(n, c)) === String(bruta(n, H))) ok++;
  const [c2, c3] = local(n, H); if (c[2] === c2 && c[3] === c3) okLocal++; }
console.log('casos:', tot, '(1024 de K5 + 300 aleatorios n=4..9) | Pascal = forca bruta em', ok, '| c2=-m e c3=cerejas-tri em', okLocal);
for (const [nome, H] of [['(0,1)+(0,2)', [[0, 1], [0, 2]]], ['(0,1)+(2,3)', [[0, 1], [2, 3]]]]) {
  const c = cVet(5, H); console.log(nome, 'c =', JSON.stringify(c), '-> por tamanho', JSON.stringify(pascal(5, c).slice(1)));
  c.forEach((cp, p) => { if (cp) console.log('   ', cp, 'x linha', 5 - p, 'de Pascal', JSON.stringify([...Array(6 - p).keys()].map(i => C(5 - p, i))), 'deslocada', p); });
}
