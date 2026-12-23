// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-geral.extrapolar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-23
// atualizado_em: 2026-12-23
// Extrapola o custo da árvore de C500.9 <= 72 (alvo 73, modo prefixo) a partir do piloto: custo de CPU por raiz em
// função de |N+(v)|, interpolado em log entre as raízes do piloto (além da maior, com a inclinação dos dois últimos
// pontos), somado sobre os tamanhos reais das 500 raízes. Estimativa, não medição.
// Uso (da pasta experimentos/): node arvore-geral/extrapolar.js
'use strict';
const fs = require('fs'), path = require('path'), T = require('../theta-escala.js');
const { n, A } = T.lerDimacs(path.join(__dirname, '..', '..', 'dados', 'C500.9.clq'));
const vivo = new Uint8Array(n).fill(1), dg = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) dg[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || dg[u] < dg[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) dg[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const tam = ordem.map(v => { let c = 0; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) c++; return c; });
const custo = {}, mR = {};
for (const l of fs.readFileSync(path.join(__dirname, 'C500_9-alvo73-prefixo-piloto.tsv'), 'utf8').trim().split('\n').slice(1)) {
  const c = l.split('\t'), r = c[0].split('/')[0]; custo[r] = (custo[r] || 0) + +c[12]; if (!c[0].includes('/')) mR[r] = +c[1]; }
const P = Object.keys(mR).map(r => [mR[r], Math.max(custo[r], 1)]).sort((x, y) => x[0] - y[0]);
const f = m => { if (m <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (m <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return Math.exp(Math.log(y0) + (Math.log(y1) - Math.log(y0)) * (m - x0) / (x1 - x0)); }
  const [x0, y0] = P[P.length - 2], [x1, y1] = P[P.length - 1]; return Math.exp(Math.log(y1) + (Math.log(y1) - Math.log(y0)) * (m - x1) / (x1 - x0)); };
let tot = 0; const faixa = {}; for (const m of tam) { if (m <= 71) continue; const c = f(m) / 3.6e6; tot += c; const k = m > 400 ? '>400' : m > 350 ? '351-400' : m > 300 ? '301-350' : '<=300'; faixa[k] = (faixa[k] || 0) + c; }
console.log(`raizes_nao_livres ${tam.filter(m => m > 71).length} maior ${Math.max(...tam)}`);
console.log(`cpu_h_por_faixa ${JSON.stringify(Object.fromEntries(Object.entries(faixa).map(([k, v]) => [k, +v.toFixed(1)])))}`);
console.log(`TOTAL cpu_h ${tot.toFixed(1)} dias_11_workers ${(tot / 24 / 11).toFixed(2)}`);
