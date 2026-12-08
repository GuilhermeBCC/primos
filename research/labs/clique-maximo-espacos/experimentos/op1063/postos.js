// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.postos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-08
// Triagem da OP-1063, segunda parte: lê a pasta de op1063/regenera.js e mede se o gerador antigo se comporta como
// uma semente qualquer.
// Teste de posto: alinha as saídas orig, novo0, novo1, novo2 de cada script linha a linha e token a token. Em cada
// token numérico que varia entre as quatro, o posto do original é 1 + (quantos dos três novos são menores) + (empates)/2.
// Se o gerador antigo for uma semente como outra, o posto é uniforme em {1, 2, 3, 4}, com média 2,5.
// Descarta: tempos ("<x> ms", "<x> s"); toda posição que muda entre orig e orig2 (duas rodadas do mesmo gerador:
// relógio, estouro de tempo); linhas com número de tokens diferente entre as rodadas.
// teto-limiar.js fica FORA dos agregados: as rodadas novo dele usam o ω fixo do grafo antigo (ver §3.1 do relatório).
// Números da mesma linha vêm do mesmo grafo e não são independentes. Por isso cada grupo sai em três unidades:
//   número — z = (média − 2,5)/sqrt(1,25/k), que trata os k números como independentes (superestima);
//   linha  — média dos postos de cada linha; t = (média das linhas − 2,5)/(dp/sqrt(L));
//   script — média dos postos de cada script no grupo; t idem, e quantos scripts ficam acima de 2,5.
// Grupos pela primeira ocorrência "G(n, p" da linha: n ≥ 146 (n(n−1)/2 > 10466, o período do ciclo), 100 ≤ n < 146,
// n < 100, sem G(n,p) na linha. Para n ≥ 100, também por p.
// Parte 3 lista as conferências (PASSOU, FALHOU, RESPOSTA ERRADA, "→ NÃO", FALHA) de cada rodada.
// Uso: node op1063/postos.js <pasta de regenera.js>
'use strict';
const fs = require('fs'), path = require('path');
const R = process.argv[2]; const M = ['orig', 'novo0', 'novo1', 'novo2'], FORA = new Set(['teto-limiar']);
const ler = (f, m) => { try { return fs.readFileSync(path.join(R, `${f}.${m}.txt`), 'utf8').split('\n'); } catch (e) { return null; } };
const tok = l => l.replace(/[\d.]+\s?(ms|s)\b/g, 'T').match(/-?\d+(\.\d+)?(e[+-]?\d+)?/g) || [];
const FS = [...new Set(fs.readFileSync(path.join(R, 'feitos.txt'), 'utf8').trim().split('\n').map(l => l.split(' ')[0]))].sort();
const REG = []; // {f, linha, grp, p, posto}
console.log('# Parte 1. Teste de posto por script (todos os números do script)');
for (const f of FS) {
  const L = M.map(m => ler(f, m)), O2 = ler(f, 'orig2');
  if (L.some(x => !x) || !O2) { console.log(`${f}: falta rodada`); continue; }
  const n = Math.min(...L.map(x => x.length)); let k = 0, soma = 0, desal = 0;
  for (let i = 0; i < n; i++) {
    const T = L.map(x => tok(x[i])); if (T.some(t => t.length !== T[0].length)) { desal++; continue; }
    const t2 = tok(O2[i] || ''), mg = /G\((\d+),\s*([\d.\/]+)/.exec(L[0][i]) || /G\((\d+)/.exec(L[0][i]);
    const gn = mg ? +mg[1] : -1, p = mg && mg[2] ? mg[2] : '?';
    const grp = gn < 0 ? 'sem G(n,p) na linha' : gn >= 146 ? 'G(n,p), n >= 146' : gn >= 100 ? 'G(n,p), 100 <= n < 146' : 'G(n,p), n < 100';
    for (let j = 0; j < T[0].length; j++) {
      if (t2[j] !== T[0][j]) continue;
      const v = T.map(t => Number(t[j])); if (v.every(x => x === v[0])) continue;
      const posto = 1 + v.slice(1).filter(x => x < v[0]).length + v.slice(1).filter(x => x === v[0]).length / 2;
      soma += posto; k++; REG.push({ f, linha: f + ':' + i, grp, p, n: gn, posto });
    }
  }
  console.log(`${f.padEnd(28)} variáveis=${String(k).padStart(4)} posto médio=${k ? (soma / k).toFixed(2) : '-'} linhas desalinhadas=${desal}${FORA.has(f) ? '  (fora dos agregados)' : ''}`);
}
const media = a => a.reduce((s, x) => s + x, 0) / a.length;
const tde = a => { if (a.length < 2) return NaN; const m = media(a), sd = Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); return (m - 2.5) / (sd / Math.sqrt(a.length)); };
const porChave = (rs, ch) => { const g = new Map(); for (const r of rs) { if (!g.has(r[ch])) g.set(r[ch], []); g.get(r[ch]).push(r.posto); } return [...g.values()].map(media); };
const resume = (nome, rs) => {
  if (!rs.length) return;
  const k = rs.length, m = media(rs.map(r => r.posto)), lin = porChave(rs, 'linha'), scr = porChave(rs, 'f');
  console.log(`${nome.padEnd(26)} números=${String(k).padStart(4)} média=${m.toFixed(3)} z=${((m - 2.5) / Math.sqrt(1.25 / k)).toFixed(1).padStart(5)} | linhas=${String(lin.length).padStart(3)} t=${tde(lin).toFixed(1).padStart(5)} | scripts=${String(scr.length).padStart(2)} média=${media(scr).toFixed(2)} t=${tde(scr).toFixed(1).padStart(5)} acima de 2,5: ${scr.filter(x => x > 2.5).length}`);
};
const DENTRO = REG.filter(r => !FORA.has(r.f));
console.log('\n# Parte 2. Por grupo, sem teto-limiar (z por número; t por linha; t por script)');
for (const g of ['sem G(n,p) na linha', 'G(n,p), n < 100', 'G(n,p), 100 <= n < 146', 'G(n,p), n >= 146']) resume(g, DENTRO.filter(r => r.grp === g));
resume('n >= 100 (juntos)', DENTRO.filter(r => r.n >= 100));
console.log('\n# Parte 2b. n >= 100, por p, sem teto-limiar');
for (const p of [...new Set(DENTRO.filter(r => r.n >= 100).map(r => r.p))].sort()) resume('p = ' + p, DENTRO.filter(r => r.n >= 100 && r.p === p));
console.log('\n# Parte 2c. Controle: os mesmos grupos COM teto-limiar');
for (const g of ['G(n,p), 100 <= n < 146', 'G(n,p), n >= 146']) resume(g, REG.filter(r => r.grp === g));
console.log('\n# Parte 3. Conferências por rodada (linhas com PASSOU, FALHOU, RESPOSTA ERRADA, "→ NÃO" ou FALHA)');
for (const f of FS) for (const m of ['orig', 'novo0', 'novo1', 'novo2', 'calc0', 'calc1', 'calc2']) {
  const L = ler(f, m); if (!L) continue;
  const c = k => L.filter(l => k.test(l)).length;
  console.log(`${f.padEnd(28)} ${m.padEnd(6)} PASSOU=${c(/PASSOU/)} FALHOU=${c(/FALHOU/)} ERRADA=${c(/RESPOSTA ERRADA/)} NÃO=${c(/→ NÃO/)} FALHA=${c(/^FALHA\b/)}`);
}
