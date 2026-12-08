// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.postos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Triagem da OP-1063, segunda parte: lê a pasta de op1063/regenera.js e mede se o gerador antigo se comporta como
// uma semente qualquer.
// Teste de posto: alinha as saídas orig, novo0, novo1, novo2 de cada script linha a linha e token a token. Em cada
// token numérico que varia entre as quatro, o posto do original é 1 + (quantos dos três novos são menores) + (empates)/2.
// Se o gerador antigo for uma semente como outra, o posto é uniforme em {1, 2, 3, 4}: média 2,5 e desvio-padrão da
// média sqrt(1,25/k). Descarta: tempos ("<x> ms", "<x> s"); toda posição que muda entre orig e orig2 (duas rodadas do
// mesmo gerador: relógio, estouro de tempo); linhas com número de tokens diferente entre as rodadas.
// Grupos por linha, pelo primeiro "G(n" dela: n ≥ 146 (n(n−1)/2 > 10466, o período do ciclo: o grafo repete o ciclo),
// 100 ≤ n < 146, n < 100, sem G(n,p) na linha.
// Também lista as conferências (linhas com PASSOU, FALHOU, RESPOSTA ERRADA, "→ NÃO") de cada rodada.
// Uso: node op1063/postos.js <pasta de regenera.js>
'use strict';
const fs = require('fs'), path = require('path');
const R = process.argv[2]; const M = ['orig', 'novo0', 'novo1', 'novo2'];
const ler = (f, m) => { try { return fs.readFileSync(path.join(R, `${f}.${m}.txt`), 'utf8').split('\n'); } catch (e) { return null; } };
const tok = l => l.replace(/[\d.]+\s?(ms|s)\b/g, 'T').match(/-?\d+(\.\d+)?(e[+-]?\d+)?/g) || [];
const FS = [...new Set(fs.readFileSync(path.join(R, 'feitos.txt'), 'utf8').trim().split('\n').map(l => l.split(' ')[0]))].sort();
let H = [0, 0, 0, 0], GN = 0, GS = 0; const GR = {};
console.log('# Parte 1. Teste de posto por script');
for (const f of FS) {
  const L = M.map(m => ler(f, m)), O2 = ler(f, 'orig2');
  if (L.some(x => !x) || !O2) { console.log(`${f}: falta rodada`); continue; }
  const n = Math.min(...L.map(x => x.length)); let h = [0, 0, 0, 0], k = 0, soma = 0, desal = 0;
  for (let i = 0; i < n; i++) {
    const T = L.map(x => tok(x[i])); if (T.some(t => t.length !== T[0].length)) { desal++; continue; }
    const t2 = tok(O2[i] || '');
    for (let j = 0; j < T[0].length; j++) {
      if (t2[j] !== T[0][j]) continue;
      const v = T.map(t => Number(t[j])); if (v.every(x => x === v[0])) continue;
      const posto = 1 + v.slice(1).filter(x => x < v[0]).length + v.slice(1).filter(x => x === v[0]).length / 2;
      soma += posto; k++; h[Math.min(3, Math.floor(posto - 0.5))]++;
      const mg = /G\((\d+)/.exec(L[0][i]), gn = mg ? +mg[1] : -1;
      const g = gn < 0 ? 'sem G(n,p) na linha' : gn >= 146 ? 'G(n,p), n >= 146' : gn >= 100 ? 'G(n,p), 100 <= n < 146' : 'G(n,p), n < 100';
      (GR[g] ||= [0, 0]); GR[g][0]++; GR[g][1] += posto;
    }
  }
  h.forEach((c, i) => H[i] += c); GN += k; GS += soma;
  console.log(`${f.padEnd(28)} variáveis=${String(k).padStart(4)} posto médio=${k ? (soma / k).toFixed(2) : '-'} hist=${h.join('/')} linhas desalinhadas=${desal}`);
}
const esp = GN / 4, chi = H.reduce((a, c) => a + (c - esp) ** 2 / esp, 0);
console.log(`AGREGADO variáveis=${GN} posto médio=${(GS / GN).toFixed(3)} (esperado 2,5; dp da média ${(Math.sqrt(1.25 / GN)).toFixed(3)}) hist=${H.join('/')} qui²(3 gl)=${chi.toFixed(2)} (5%: 7,81)`);
console.log('\n# Parte 2. Teste de posto por grupo (z = (média − 2,5)/sqrt(1,25/k))');
for (const g of ['sem G(n,p) na linha', 'G(n,p), n < 100', 'G(n,p), 100 <= n < 146', 'G(n,p), n >= 146']) if (GR[g]) {
  const [c, s] = GR[g]; console.log(`${g.padEnd(24)} variáveis=${String(c).padStart(4)} posto médio=${(s / c).toFixed(3)} z=${((s / c - 2.5) / Math.sqrt(1.25 / c)).toFixed(1)}`);
}
console.log('\n# Parte 3. Conferências por rodada (linhas com PASSOU, FALHOU, RESPOSTA ERRADA ou "→ NÃO")');
for (const f of FS) for (const m of ['orig', 'novo0', 'novo1', 'novo2', 'calc0', 'calc1', 'calc2']) {
  const L = ler(f, m); if (!L) continue;
  const c = k => L.filter(l => k.test(l)).length;
  console.log(`${f.padEnd(28)} ${m.padEnd(6)} PASSOU=${c(/PASSOU/)} FALHOU=${c(/FALHOU/)} ERRADA=${c(/RESPOSTA ERRADA/)} NÃO=${c(/→ NÃO/)}`);
}
