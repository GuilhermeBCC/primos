// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.crescimento
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pergunta do Guilherme (2026-11-04): o que importa é o crescimento; se for polinomial, vence o exponencial quando n
// cresce. Teste: roda `pares-paralelos.js busca NMAX Q ordenado` e, para cada coluna, calcula entre n e n+2 o
// EXPOENTE LOCAL p = ln(passos(n+2)/passos(n)) / ln((n+2)/n). Polinomial de grau d: p fica perto de d (para).
// Exponencial: p sobe sem parar junto com n.
// Uso: node crescimento.js NMAX Q
'use strict';
const { execFileSync } = require('child_process');
const [NMAX, Q] = process.argv.slice(2);
const out = execFileSync('node', [__dirname + '/pares-paralelos.js', 'busca', NMAX, Q, 'ordenado'], { encoding: 'utf8' });
const L = out.trim().split('\n').slice(1).map(l => l.replace(/\|\|/g, '|').split('|').map(x => +x.trim()));
const col = { 'BK(G) denso': 1, "busca H' denso": 2, "montar H'": 4, 'BK(G) emp n/4': 5, "busca H' emp n/4": 6 };
console.log('expoente local p entre n e n+2 (polinomial: p para; exponencial: p sobe)');
console.log('n→n+2 | ' + Object.keys(col).join(' | '));
for (let i = 0; i + 1 < L.length; i++) {
  const n = L[i][0], m = L[i + 1][0];
  console.log(`${n}→${m} | ` + Object.values(col).map(c => (Math.log(L[i + 1][c] / L[i][c]) / Math.log(m / n)).toFixed(1)).join(' | '));
}
