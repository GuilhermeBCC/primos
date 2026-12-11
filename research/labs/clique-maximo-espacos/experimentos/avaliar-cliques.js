// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.avaliar-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// Pedido do Guilherme (2026-12-10): "avaliar o chute". Para cada clique K (linhas "clique ..." da saída de
// chute-avaliacao.js), confere que é clique e conta, fora de K, quantos vértices têm falta 0 (estendem K) e falta 1
// (trocam). Compara com o esperado em G(n,p) com p = densidade medida: E[falta 0] = (n-k) p^k,
// E[falta 1] = (n-k) k p^(k-1) (1-p).
// Uso: node avaliar-cliques.js ARQ.clq SAIDA.txt
'use strict';
const fs = require('fs');
const [arq, saida] = process.argv.slice(2);
let n = 0; const E = [];
for (const l of fs.readFileSync(arq, 'utf8').split(/\r?\n/)) {
  if (l[0] === 'p') n = +l.trim().split(/\s+/)[2];
  else if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); E.push([+a - 1, +b - 1]); }
}
const adj = Array.from({ length: n }, () => new Uint8Array(n));
for (const [a, b] of E) { adj[a][b] = 1; adj[b][a] = 1; }
const p = E.length / (n * (n - 1) / 2);
const vistos = new Set();
for (const l of fs.readFileSync(saida, 'utf8').split(/\r?\n/)) {
  if (!l.startsWith('clique ')) continue;
  const K = l.slice(7).trim().split(' ').map(x => +x - 1); const chave = K.join(',');
  if (vistos.has(chave)) continue; vistos.add(chave);
  let ok = true; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) if (!adj[K[i]][K[j]]) ok = false;
  const inK = new Set(K); const h = [0, 0, 0];
  for (let v = 0; v < n; v++) if (!inK.has(v)) { let f = 0; for (const u of K) if (!adj[v][u]) f++; if (f <= 2) h[f]++; }
  const k = K.length;
  console.log(`k=${k} clique_ok=${ok} falta0=${h[0]} falta1=${h[1]} falta2=${h[2]} E_falta0=${((n - k) * p ** k).toFixed(3)} E_falta1=${((n - k) * k * p ** (k - 1) * (1 - p)).toFixed(2)}`);
}
console.log(`distintos=${vistos.size} p=${p.toFixed(5)}`);
